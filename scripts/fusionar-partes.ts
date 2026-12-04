// Fusiona las partes producidas en content/_partes/<id-de-ruta>/m-*.json en
// content/rutas/<id-de-ruta>.json y une sus registros de verificación con
// content/verificacion-enlaces.json. Al final valida el catálogo completo.
// Todo o nada: si alguna parte tiene errores, no se escribe ningún archivo.
// Uso: node scripts/fusionar-partes.ts [--rutas id,id] [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import {
  rutaFileSchema,
  verificacionRegistroSchema,
  estadoVerificacion,
  type Ruta,
  type Recurso,
  type VerificacionRegistro,
} from '../src/content/schema.ts';
import {getCatalogo, ContenidoInvalidoError} from '../src/content/load.ts';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const PARTES_DIR = path.join(CONTENT_DIR, '_partes');
const RUTAS_DIR = path.join(CONTENT_DIR, 'rutas');
const REGISTRO = path.join(CONTENT_DIR, 'verificacion-enlaces.json');

type EntradaRegistro = VerificacionRegistro['verificaciones'][number];

// Campos que deben coincidir en todas las partes de una misma ruta.
const CAMPOS_CABECERA = ['id', 'nombre', 'descripcion', 'publico', 'requisitos'] as const;

function leerJson(archivo: string): unknown {
  return JSON.parse(fs.readFileSync(archivo, 'utf8')) as unknown;
}

function escribirJson(archivo: string, datos: unknown) {
  fs.mkdirSync(path.dirname(archivo), {recursive: true});
  fs.writeFileSync(archivo, `${JSON.stringify(datos, null, 2)}\n`, 'utf8');
}

function formatear(issues: {path: PropertyKey[]; message: string}[]): string {
  return issues.map((i) => `    ${String(i.path.join('.'))}: ${i.message}`).join('\n');
}

function cabecera(ruta: Ruta): string {
  return JSON.stringify(CAMPOS_CABECERA.map((campo) => ruta[campo]));
}

// modulo-<prefijo>-<mm>-<slug> → <mm>
function numeroDeModulo(id: string): number | null {
  const coincidencia = /^modulo-[a-z0-9]+-(\d+)-/.exec(id);
  return coincidencia ? Number.parseInt(coincidencia[1], 10) : null;
}

function recursosDe(ruta: Ruta): Recurso[] {
  return ruta.modulos.flatMap((modulo) => modulo.temas.flatMap((t) => t.recursos));
}

function fusionarRuta(
  idRuta: string,
  errores: string[],
): {ruta: Ruta; entradas: EntradaRegistro[]} | null {
  const carpeta = path.join(PARTES_DIR, idRuta);
  const archivos = fs.readdirSync(carpeta).sort();

  const partes: {archivo: string; datos: Ruta}[] = [];
  for (const archivo of archivos.filter((f) => /^m-\d+\.json$/.test(f))) {
    const resultado = rutaFileSchema.safeParse(leerJson(path.join(carpeta, archivo)));
    if (!resultado.success) {
      errores.push(
        `${idRuta}/${archivo}: no cumple el esquema:\n${formatear(resultado.error.issues)}`,
      );
    } else if (resultado.data.modulos.length !== 1) {
      errores.push(`${idRuta}/${archivo}: cada parte debe traer exactamente un módulo`);
    } else {
      partes.push({archivo, datos: resultado.data});
    }
  }
  if (partes.length === 0) {
    errores.push(`${idRuta}: no tiene partes válidas (archivos m-<mm>.json)`);
    return null;
  }

  const entradas: EntradaRegistro[] = [];
  for (const archivo of archivos.filter((f) => /^verificaciones-m-\d+\.json$/.test(f))) {
    const resultado = verificacionRegistroSchema.safeParse(
      leerJson(path.join(carpeta, archivo)),
    );
    if (resultado.success) {
      entradas.push(...resultado.data.verificaciones);
    } else {
      errores.push(
        `${idRuta}/${archivo}: registro de verificación inválido:\n${formatear(resultado.error.issues)}`,
      );
    }
  }

  const primera = partes[0].datos;
  if (primera.id !== idRuta) {
    errores.push(`${idRuta}: las partes definen la ruta "${primera.id}"`);
  }
  for (const {archivo, datos} of partes.slice(1)) {
    if (cabecera(datos) !== cabecera(primera)) {
      errores.push(
        `${idRuta}/${archivo}: la cabecera de la ruta no coincide con la de ${partes[0].archivo}`,
      );
    }
  }

  const modulos = partes.flatMap((p) => p.datos.modulos);
  const numeros = modulos
    .map((m) => numeroDeModulo(m.id))
    .filter((n): n is number => n !== null)
    .sort((a, b) => a - b);
  const faltantes: number[] = [];
  for (let n = 1; n <= (numeros[numeros.length - 1] ?? 0); n++) {
    if (!numeros.includes(n)) faltantes.push(n);
  }
  if (faltantes.length > 0) {
    errores.push(`${idRuta}: faltan los módulos ${faltantes.join(', ')}`);
  }
  if (numeros.length !== modulos.length) {
    errores.push(`${idRuta}: hay ids de módulo que no siguen la forma modulo-<prefijo>-<mm>-<slug>`);
  }
  if (new Set(modulos.map((m) => m.id)).size !== modulos.length) {
    errores.push(`${idRuta}: hay ids de módulo repetidos entre las partes`);
  }

  const ruta: Ruta = {...primera, modulos};
  for (const recurso of recursosDe(ruta)) {
    const estado = estadoVerificacion(recurso);
    const entrada = entradas.find((e) => e.url === recurso.url);
    const fecha = recurso.verification?.lastVerified;
    if (estado !== 'unverified' && !entrada) {
      errores.push(
        `${idRuta}: "${recurso.titulo}" (${recurso.url}) está marcado ${estado} pero no aparece en los registros de verificación de la carpeta`,
      );
    }
    if (entrada && estado !== 'unverified' && fecha && fecha !== entrada.verificadoEn) {
      errores.push(
        `${idRuta}: fechas de verificación distintas para ${recurso.url} (${fecha} en el recurso vs ${entrada.verificadoEn} en el registro)`,
      );
    }
  }

  return {ruta, entradas};
}

function main() {
  const argumentos = process.argv.slice(2);
  const dryRun = argumentos.includes('--dry-run');
  const conIgual = argumentos.find((a) => a.startsWith('--rutas='));
  const indiceRutas = argumentos.indexOf('--rutas');
  const solicitadas =
    conIgual !== undefined
      ? conIgual.slice('--rutas='.length).split(',').filter(Boolean)
      : indiceRutas !== -1 && argumentos[indiceRutas + 1] !== undefined
        ? argumentos[indiceRutas + 1].split(',').filter(Boolean)
        : null;

  const carpetas = fs.existsSync(PARTES_DIR)
    ? fs
        .readdirSync(PARTES_DIR)
        .filter((n) => fs.statSync(path.join(PARTES_DIR, n)).isDirectory())
        .sort()
    : [];
  const idsAFusionar = solicitadas ?? carpetas;
  const errores: string[] = idsAFusionar
    .filter((id) => !carpetas.includes(id))
    .map((id) => `${id}: no existe content/_partes/${id}`);

  const rutas: Ruta[] = [];
  const entradasNuevas: EntradaRegistro[] = [];
  for (const idRuta of idsAFusionar) {
    if (!carpetas.includes(idRuta)) continue;
    const fusion = fusionarRuta(idRuta, errores);
    if (!fusion) continue;
    rutas.push(fusion.ruta);
    entradasNuevas.push(...fusion.entradas);
    const temas = fusion.ruta.modulos.flatMap((m) => m.temas);
    const recursos = recursosDe(fusion.ruta);
    const sinVerificar = recursos.filter((r) => estadoVerificacion(r) === 'unverified').length;
    const minutos = temas.reduce((n, t) => n + (t.minutosEstimados ?? 0), 0);
    console.log(
      `${fusion.ruta.id}: ${fusion.ruta.modulos.length} módulos, ${temas.length} temas, ${recursos.length} recursos (${sinVerificar} sin verificar), ${Math.round(minutos / 60)} h`,
    );
    for (const modulo of fusion.ruta.modulos) {
      console.log(`  - ${modulo.id}: ${modulo.nombre} (${modulo.temas.length} temas)`);
    }
  }

  // Las rutas que ya existen y no se reescriben conservan sus URL en el registro.
  const reescritas = new Set(rutas.map((r) => `${r.id}.json`));
  const urlsEnUso = new Set(rutas.flatMap((r) => recursosDe(r).map((x) => x.url)));
  const archivosRutas = fs.existsSync(RUTAS_DIR)
    ? fs.readdirSync(RUTAS_DIR)
        .filter((f) => f.endsWith('.json'))
        .sort()
    : [];
  for (const archivo of archivosRutas) {
    if (reescritas.has(archivo)) continue;
    const resultado = rutaFileSchema.safeParse(leerJson(path.join(RUTAS_DIR, archivo)));
    if (!resultado.success) {
      errores.push(
        `content/rutas/${archivo}: no cumple el esquema:\n${formatear(resultado.error.issues)}`,
      );
      continue;
    }
    for (const url of recursosDe(resultado.data).map((x) => x.url)) urlsEnUso.add(url);
  }

  // Registro: se parte del actual; las entradas nuevas reemplazan a las antiguas
  // para la misma URL; se descartan las URL que ya no usa ningún recurso.
  const registroActual = fs.existsSync(REGISTRO)
    ? (leerJson(REGISTRO) as VerificacionRegistro)
    : {verificaciones: []};
  const porUrl = new Map<string, EntradaRegistro>();
  for (const entrada of registroActual.verificaciones) porUrl.set(entrada.url, entrada);
  const nuevasPorUrl = new Map<string, EntradaRegistro>();
  for (const entrada of entradasNuevas) nuevasPorUrl.set(entrada.url, entrada);
  const reemplazadas = [...nuevasPorUrl.keys()].filter((url) => porUrl.has(url)).length;
  for (const [url, entrada] of nuevasPorUrl) porUrl.set(url, entrada);
  const registro: VerificacionRegistro = {
    verificaciones: [...porUrl.values()].filter((v) => urlsEnUso.has(v.url)),
  };
  const descartadas = porUrl.size - registro.verificaciones.length;
  console.log(
    `Registro de verificación: ${registroActual.verificaciones.length} entradas actuales + ${nuevasPorUrl.size - reemplazadas} nuevas + ${reemplazadas} reemplazadas - ${descartadas} de URL en desuso = ${registro.verificaciones.length}.`,
  );

  if (errores.length > 0) {
    console.error(`\n${errores.length} error(es); no se escribió nada:`);
    for (const error of errores) console.error(`  - ${error}`);
    process.exit(1);
  }
  if (dryRun) {
    console.log('\nEnsayo: no se escribió nada.');
    return;
  }

  for (const ruta of rutas) escribirJson(path.join(RUTAS_DIR, `${ruta.id}.json`), ruta);
  escribirJson(REGISTRO, registro);
  console.log(`\nEscritas ${rutas.length} ruta(s) y content/verificacion-enlaces.json.`);

  try {
    const catalogo = getCatalogo();
    console.log(
      `Catálogo válido: ${catalogo.areas.length} áreas, ${catalogo.rutas.length} rutas, ${catalogo.temaPorId.size} temas.`,
    );
    for (const ruta of catalogo.rutas) {
      if (!catalogo.areas.some((a) => a.pathIds.includes(ruta.id))) {
        console.log(`  Aviso: la ruta ${ruta.id} no pertenece a ninguna área (revisa content/areas.json).`);
      }
    }
  } catch (error) {
    if (error instanceof ContenidoInvalidoError) {
      console.error(`Catálogo inválido tras la fusión: ${error.message}`);
    } else {
      console.error('Error inesperado validando el catálogo:', error);
    }
    process.exit(1);
  }
}

main();
