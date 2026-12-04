// Valida una parte de ruta antes de fusionarla en content/rutas/: comprueba el
// esquema de ruta, que los ids no se repitan entre las partes entregadas y que
// todo recurso verificado tenga entrada en el registro con la misma fecha.
// Uso: node scripts/validar-parte.ts <parte.json>... [verificaciones.json]
// El archivo cuyo primer nivel tiene "verificaciones" se toma como registro.
// Sale con código 1 si hay errores; los avisos de calidad no fallan.
import fs from 'node:fs';
import {
  rutaFileSchema,
  verificacionRegistroSchema,
  estadoVerificacion,
  type Ruta,
  type Tema,
} from '../src/content/schema.ts';

interface Aviso {
  donde: string;
  mensaje: string;
}

function leerJson(archivo: string): unknown {
  try {
    return JSON.parse(fs.readFileSync(archivo, 'utf8'));
  } catch (error) {
    console.error(`No se pudo leer ${archivo}: ${String(error)}`);
    process.exit(1);
  }
}

function formatear(issues: {path: PropertyKey[]; message: string}[]): string {
  return issues.map((i) => `    ${String(i.path.join('.'))}: ${i.message}`).join('\n');
}

function temasDe(datos: Ruta): {modulo: string; tema: Tema}[] {
  return datos.modulos.flatMap((m) => m.temas.map((t) => ({modulo: m.id, tema: t})));
}

function contarPalabras(texto: string): number {
  return texto.trim().split(/\s+/).filter(Boolean).length;
}

function revisarCalidad(archivo: string, tema: Tema, avisos: Aviso[]) {
  const donde = `${archivo} → ${tema.id}`;
  const resumen = contarPalabras(tema.resumen);
  if (resumen < 150) {
    avisos.push({donde, mensaje: `resumen muy corto (${resumen} palabras; se esperan unas 250 a 450)`});
  }
  if (resumen > 700) {
    avisos.push({donde, mensaje: `resumen muy largo (${resumen} palabras); considera partir el tema`});
  }
  if (tema.ideasClave.length < 4 || tema.ideasClave.length > 6) {
    avisos.push({donde, mensaje: `ideasClave tiene ${tema.ideasClave.length} ideas (se esperan de 4 a 6)`});
  }
  if (contarPalabras(tema.practica.enunciado) < 40) {
    avisos.push({donde, mensaje: 'práctica muy corta: falta el enunciado o los criterios de logro'});
  }
  if (!tema.minutosEstimados) {
    avisos.push({donde, mensaje: 'falta minutosEstimados'});
  }
  if (tema.recursos.length < 2) {
    avisos.push({donde, mensaje: 'el tema tiene un solo recurso; se esperan de 2 a 4'});
  }
  const campos: [string, string][] = [
    ['resumen', tema.resumen],
    ['practica.enunciado', tema.practica.enunciado],
  ];
  for (const [campo, texto] of campos) {
    if (/\]\(\s*https?:/.test(texto)) {
      avisos.push({donde, mensaje: `${campo} contiene enlaces: los enlaces van en recursos`});
    }
    if (/!\[/.test(texto)) {
      avisos.push({donde, mensaje: `${campo} contiene imágenes: no se admiten`});
    }
    if (/<[a-zA-Z][a-zA-Z0-9-]*(\s|>|\/)/.test(texto)) {
      avisos.push({donde, mensaje: `${campo} parece contener HTML o tipos genéricos: usa solo Markdown`});
    }
  }
  for (const recurso of tema.recursos) {
    for (const campo of ['provider', 'kind', 'access', 'license', 'roles', 'idioma'] as const) {
      if (!recurso[campo]) {
        avisos.push({donde, mensaje: `recurso "${recurso.titulo}" sin ${campo}`});
      }
    }
    if (!recurso.descripcion) {
      avisos.push({donde, mensaje: `recurso "${recurso.titulo}" sin descripcion (qué es y para qué sirve aquí)`});
    }
  }
}

function main() {
  const archivos = process.argv.slice(2);
  if (archivos.length === 0) {
    console.error('Uso: node scripts/validar-parte.ts <parte.json>... [verificaciones.json]');
    process.exit(2);
  }

  const partes: {archivo: string; datos: Ruta}[] = [];
  const registro: {url: string; verificadoEn: string}[] = [];
  const errores: string[] = [];
  const avisos: Aviso[] = [];

  for (const archivo of archivos) {
    const datos = leerJson(archivo);
    if (datos && typeof datos === 'object' && 'verificaciones' in datos) {
      const resultado = verificacionRegistroSchema.safeParse(datos);
      if (!resultado.success) {
        errores.push(`${archivo}: registro de verificación inválido:\n${formatear(resultado.error.issues)}`);
      } else {
        registro.push(...resultado.data.verificaciones);
      }
      continue;
    }
    const resultado = rutaFileSchema.safeParse(datos);
    if (!resultado.success) {
      errores.push(`${archivo}: no cumple el esquema de ruta:\n${formatear(resultado.error.issues)}`);
      continue;
    }
    partes.push({archivo, datos: resultado.data});
  }

  // Ids repetidos entre las partes entregadas (los ids de tema son la clave del
  // progreso y deben ser globales).
  const idsVistos = new Map<string, string>();
  const registrar = (tipo: string, id: string, archivo: string) => {
    const anterior = idsVistos.get(`${tipo}:${id}`);
    if (anterior) {
      errores.push(`${archivo}: el id de ${tipo} "${id}" ya aparece en ${anterior}`);
    }
    idsVistos.set(`${tipo}:${id}`, archivo);
  };
  for (const {archivo, datos} of partes) {
    for (const modulo of datos.modulos) registrar('modulo', modulo.id, archivo);
    for (const {tema} of temasDe(datos)) registrar('tema', tema.id, archivo);
  }

  // Cruce con el registro de verificación (misma regla que src/content/load.ts).
  const registroPorUrl = new Map(registro.map((v) => [v.url, v]));
  for (const {archivo, datos} of partes) {
    for (const {tema} of temasDe(datos)) {
      for (const recurso of tema.recursos) {
        const estado = estadoVerificacion(recurso);
        const entrada = registroPorUrl.get(recurso.url);
        if (estado !== 'unverified' && !entrada) {
          errores.push(
            `${archivo} → ${tema.id} → "${recurso.titulo}": está marcado ${estado} pero no hay entrada para ${recurso.url} en el registro entregado`,
          );
        }
        if (
          entrada &&
          estado !== 'unverified' &&
          recurso.verification?.lastVerified &&
          recurso.verification.lastVerified !== entrada.verificadoEn
        ) {
          errores.push(
            `${archivo} → ${tema.id}: fechas de verificación distintas para ${recurso.url} (${recurso.verification.lastVerified} en el recurso vs ${entrada.verificadoEn} en el registro)`,
          );
        }
      }
      revisarCalidad(archivo, tema, avisos);
    }
  }

  for (const {archivo, datos} of partes) {
    const temas = temasDe(datos);
    const recursos = temas.flatMap((t) => t.tema.recursos);
    const verificados = recursos.filter((r) => estadoVerificacion(r) !== 'unverified').length;
    const minutos = temas.reduce((n, t) => n + (t.tema.minutosEstimados ?? 0), 0);
    console.log(
      `${datos.id} (${archivo}): ${datos.modulos.length} módulo(s), ${temas.length} temas, ${recursos.length} recursos (${verificados} verificados, ${recursos.length - verificados} sin verificar), ${minutos} min`,
    );
    for (const modulo of datos.modulos) {
      console.log(`  - ${modulo.id}: ${modulo.nombre} (${modulo.temas.length} temas)`);
    }
  }

  if (errores.length > 0) {
    console.error(`\n${errores.length} error(es):`);
    for (const error of errores) console.error(`  - ${error}`);
  }
  if (avisos.length > 0) {
    console.log(`\n${avisos.length} aviso(s) de calidad (corrige antes de entregar):`);
    for (const aviso of avisos) console.log(`  - ${aviso.donde}: ${aviso.mensaje}`);
  }
  if (errores.length === 0) {
    console.log('\nParte válida.');
  }
  process.exit(errores.length > 0 ? 1 : 0);
}

main();
