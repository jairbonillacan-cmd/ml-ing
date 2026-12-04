// Carga y validación del catálogo de contenido.
// Solo se importa desde Server Components / generateStaticParams: lee el
// sistema de archivos en el build (el sitio se exporta estático).
import fs from 'node:fs';
import path from 'node:path';
import {
  areasFileSchema,
  rutaFileSchema,
  verificacionRegistroSchema,
  estadoVerificacion,
  type Area,
  type Modulo,
  type Ruta,
  type Tema,
  type VerificacionRegistro,
} from './schema.ts';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const RUTAS_DIR = path.join(CONTENT_DIR, 'rutas');

export class ContenidoInvalidoError extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = 'ContenidoInvalidoError';
  }
}

function leerJson(rutaArchivo: string): unknown {
  let texto: string;
  try {
    texto = fs.readFileSync(rutaArchivo, 'utf8');
  } catch (error) {
    throw new ContenidoInvalidoError(`No se pudo leer ${rutaArchivo}: ${String(error)}`);
  }
  try {
    return JSON.parse(texto) as unknown;
  } catch (error) {
    throw new ContenidoInvalidoError(`JSON inválido en ${rutaArchivo}: ${String(error)}`);
  }
}

function parsearOFallar<T>(
  esquema: {safeParse: (datos: unknown) => {success: boolean; error?: {issues: unknown[]}}},
  datos: unknown,
  archivo: string,
): T {
  const resultado = esquema.safeParse(datos) as {
    success: boolean;
    error?: {issues: unknown[]};
  };
  if (!resultado.success) {
    throw new ContenidoInvalidoError(
      `El archivo ${archivo} no cumple el esquema: ${JSON.stringify(resultado.error?.issues, null, 2)}`,
    );
  }
  return datos as T;
}

// ── Registro de verificación de enlaces ──────────────────────────────────────

function leerRegistroVerificacion(): VerificacionRegistro {
  const archivo = path.join(CONTENT_DIR, 'verificacion-enlaces.json');
  return parsearOFallar<VerificacionRegistro>(
    verificacionRegistroSchema,
    leerJson(archivo),
    'content/verificacion-enlaces.json',
  );
}

// ── Catálogo ─────────────────────────────────────────────────────────────────

export interface UbicacionTema {
  tema: Tema;
  modulo: Modulo;
  ruta: Ruta;
}

export interface Catalogo {
  areas: Area[];
  rutas: Ruta[];
  rutaPorId: Map<string, Ruta>;
  areaDeRuta: Map<string, Area>;
  temaPorId: Map<string, UbicacionTema>;
  /** Todos los temas del catálogo, en orden de rutas y módulos. */
  todosLosTemas(): UbicacionTema[];
  /** Temas de una ruta en orden, con su ubicación. */
  temasDeRuta(rutaId: string): UbicacionTema[];
  rutaDeTema(temaId: string): UbicacionTema | undefined;
  /** Temas hermanos (anterior/siguiente) dentro del módulo. */
  vecinos(temaId: string): {anterior?: UbicacionTema; siguiente?: UbicacionTema};
}

function construirCatalogo(): Catalogo {
  const archivoAreas = path.join(CONTENT_DIR, 'areas.json');
  const {areas} = parsearOFallar<{areas: Area[]}>(
    areasFileSchema,
    leerJson(archivoAreas),
    'content/areas.json',
  );

  const rutas: Ruta[] = [];
  if (fs.existsSync(RUTAS_DIR)) {
    const archivos = fs
      .readdirSync(RUTAS_DIR)
      .filter((f) => f.endsWith('.json'))
      .sort();
    for (const archivo of archivos) {
      const ruta = parsearOFallar<Ruta>(
        rutaFileSchema,
        leerJson(path.join(RUTAS_DIR, archivo)),
        `content/rutas/${archivo}`,
      );
      if (ruta.id !== archivo.replace(/\.json$/, '')) {
        throw new ContenidoInvalidoError(
          `El archivo content/rutas/${archivo} debe llamarse igual que la ruta que define (${ruta.id}).json`,
        );
      }
      rutas.push(ruta);
    }
  }

  // ── Consistencia referencial ──
  const rutaPorId = new Map(rutas.map((r) => [r.id, r]));
  const idsDeArea = new Set(areas.map((a) => a.id));
  if (idsDeArea.size !== areas.length) {
    throw new ContenidoInvalidoError('Hay ids de área duplicados en content/areas.json');
  }
  for (const area of areas) {
    for (const pathId of area.pathIds) {
      if (!rutaPorId.has(pathId)) {
        throw new ContenidoInvalidoError(
          `El área "${area.id}" referencia a la ruta "${pathId}", que no existe en content/rutas/.`,
        );
      }
    }
  }
  const rutaIds = new Set(rutas.map((r) => r.id));
  if (rutaIds.size !== rutas.length) {
    throw new ContenidoInvalidoError('Hay rutas duplicadas (mismo id en dos archivos).');
  }

  // Orden canónico de currículo: respetar el orden declarado en content/areas.json
  // (en lugar del orden alfabético de nombres de archivo).
  const ordenCanonica = new Map<string, number>();
  areas.forEach((area) => {
    area.pathIds.forEach((pathId) => {
      if (!ordenCanonica.has(pathId)) {
        ordenCanonica.set(pathId, ordenCanonica.size);
      }
    });
  });
  rutas.sort(
    (a, b) =>
      (ordenCanonica.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
      (ordenCanonica.get(b.id) ?? Number.MAX_SAFE_INTEGER),
  );

  const areaDeRuta = new Map<string, Area>();
  for (const area of areas) {
    for (const pathId of area.pathIds) {
      areaDeRuta.set(pathId, area);
    }
  }

  const temaPorId = new Map<string, UbicacionTema>();
  for (const ruta of rutas) {
    for (const modulo of ruta.modulos) {
      for (const tema of modulo.temas) {
        const existente = temaPorId.get(tema.id);
        if (existente) {
          throw new ContenidoInvalidoError(
            `El id de tema "${tema.id}" está duplicado (${existente.ruta.id}/${existente.modulo.id} y ${ruta.id}/${modulo.id}). Los ids de tema son la clave del progreso y deben ser globales.`,
          );
        }
        temaPorId.set(tema.id, {tema, modulo, ruta});
      }
    }
  }

  // ── Cruce con el registro de verificación de enlaces ──
  const registro = leerRegistroVerificacion();
  const registroPorUrl = new Map(registro.verificaciones.map((v) => [v.url, v]));
  for (const {tema} of temaPorId.values()) {
    for (const recurso of tema.recursos) {
      const estado = estadoVerificacion(recurso);
      const entrada = registroPorUrl.get(recurso.url);
      if (estado !== 'unverified' && !entrada) {
        throw new ContenidoInvalidoError(
          `El recurso "${recurso.titulo}" (${recurso.url}) de "${tema.id}" está marcado ${estado} pero no aparece en content/verificacion-enlaces.json.`,
        );
      }
      if (
        entrada &&
        estado !== 'unverified' &&
        recurso.verification?.lastVerified &&
        recurso.verification.lastVerified !== entrada.verificadoEn
      ) {
        throw new ContenidoInvalidoError(
          `Fechas de verificación distintas para ${recurso.url}: ${recurso.verification.lastVerified} en el recurso vs ${entrada.verificadoEn} en el registro.`,
        );
      }
    }
  }

  const todosLosTemas = (): UbicacionTema[] =>
    rutas.flatMap((ruta) =>
      ruta.modulos.flatMap((modulo) =>
        modulo.temas.map((tema) => ({tema, modulo, ruta})),
      ),
    );

  const temasDeRuta = (rutaId: string): UbicacionTema[] => {
    const ruta = rutaPorId.get(rutaId);
    if (!ruta) return [];
    return ruta.modulos.flatMap((modulo) =>
      modulo.temas.map((tema) => ({tema, modulo, ruta})),
    );
  };

  const rutaDeTema = (temaId: string): UbicacionTema | undefined =>
    temaPorId.get(temaId);

  const vecinos = (temaId: string): {anterior?: UbicacionTema; siguiente?: UbicacionTema} => {
    const ubicacion = temaPorId.get(temaId);
    if (!ubicacion) return {};
    const planos = temasDeRuta(ubicacion.ruta.id);
    const indice = planos.findIndex((u) => u.tema.id === temaId);
    return {
      anterior: indice > 0 ? planos[indice - 1] : undefined,
      siguiente: indice >= 0 && indice < planos.length - 1 ? planos[indice + 1] : undefined,
    };
  };

  return {
    areas,
    rutas,
    rutaPorId,
    areaDeRuta,
    temaPorId,
    todosLosTemas,
    temasDeRuta,
    rutaDeTema,
    vecinos,
  };
}

// Memoizado por proceso: se lee y valida una sola vez (el export estático
// prerrenderiza todas las páginas con este catálogo).
let catalogoCache: Catalogo | null = null;

export function getCatalogo(): Catalogo {
  if (!catalogoCache) {
    catalogoCache = construirCatalogo();
  }
  return catalogoCache;
}
