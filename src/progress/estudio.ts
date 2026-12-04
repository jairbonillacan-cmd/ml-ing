// Modelo puro para el espacio de estudio interactivo local:
// - Checklists de práctica (pasos y criterios de logro marcados por tema)
// - Ideas clave marcadas como dominadas en el modo de repaso activo
// - Notas personales por tema
// - Cálculo de racha de días y actividad reciente a partir del progreso
import type {ProgressState} from './model';

export const ESTUDIO_VERSION = 1 as const;

export interface StudyState {
  version: typeof ESTUDIO_VERSION;
  updatedAt: string;
  /** temaId -> lista de claves de pasos/criterios marcados ("paso-0", "criterio-1", ...) */
  pasosMarcados: Record<string, string[]>;
  /** temaId -> índices de ideas clave marcadas como dominadas */
  ideasDominadas: Record<string, number[]>;
  /** temaId -> notas personales en texto plano */
  notas: Record<string, string>;
}

export function estudioVacio(): StudyState {
  return {
    version: ESTUDIO_VERSION,
    updatedAt: '',
    pasosMarcados: {},
    ideasDominadas: {},
    notas: {},
  };
}

export function alternarPasoPractica(
  estado: StudyState,
  temaId: string,
  clavePaso: string,
  ahora: string,
): StudyState {
  const actuales = estado.pasosMarcados[temaId] ?? [];
  const existe = actuales.includes(clavePaso);
  const siguientes = existe
    ? actuales.filter((c) => c !== clavePaso)
    : [...actuales, clavePaso];

  const pasosMarcados = {...estado.pasosMarcados};
  if (siguientes.length === 0) {
    delete pasosMarcados[temaId];
  } else {
    pasosMarcados[temaId] = siguientes;
  }
  return {...estado, updatedAt: ahora, pasosMarcados};
}

export function alternarIdeaDominada(
  estado: StudyState,
  temaId: string,
  indiceIdea: number,
  ahora: string,
): StudyState {
  const actuales = estado.ideasDominadas[temaId] ?? [];
  const existe = actuales.includes(indiceIdea);
  const siguientes = existe
    ? actuales.filter((i) => i !== indiceIdea)
    : [...actuales, indiceIdea].sort((a, b) => a - b);

  const ideasDominadas = {...estado.ideasDominadas};
  if (siguientes.length === 0) {
    delete ideasDominadas[temaId];
  } else {
    ideasDominadas[temaId] = siguientes;
  }
  return {...estado, updatedAt: ahora, ideasDominadas};
}

export function actualizarNotaTema(
  estado: StudyState,
  temaId: string,
  texto: string,
  ahora: string,
): StudyState {
  const notas = {...estado.notas};
  if (texto.trim().length === 0) {
    delete notas[temaId];
  } else {
    notas[temaId] = texto;
  }
  return {...estado, updatedAt: ahora, notas};
}

export function parsearEstudio(bruto: unknown): StudyState | null {
  if (bruto === null || typeof bruto !== 'object' || Array.isArray(bruto)) return null;
  const c = bruto as Record<string, unknown>;
  if (c.version !== ESTUDIO_VERSION) return null;
  if (typeof c.updatedAt !== 'string') return null;

  const pasosMarcados: Record<string, string[]> = {};
  if (c.pasosMarcados && typeof c.pasosMarcados === 'object' && !Array.isArray(c.pasosMarcados)) {
    for (const [temaId, lista] of Object.entries(c.pasosMarcados as Record<string, unknown>)) {
      if (Array.isArray(lista)) {
        const validos = lista.filter((v): v is string => typeof v === 'string');
        if (validos.length > 0) pasosMarcados[temaId] = validos;
      }
    }
  }

  const ideasDominadas: Record<string, number[]> = {};
  if (
    c.ideasDominadas &&
    typeof c.ideasDominadas === 'object' &&
    !Array.isArray(c.ideasDominadas)
  ) {
    for (const [temaId, lista] of Object.entries(c.ideasDominadas as Record<string, unknown>)) {
      if (Array.isArray(lista)) {
        const validos = lista.filter(
          (v): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0,
        );
        if (validos.length > 0) ideasDominadas[temaId] = validos;
      }
    }
  }

  const notas: Record<string, string> = {};
  if (c.notas && typeof c.notas === 'object' && !Array.isArray(c.notas)) {
    for (const [temaId, texto] of Object.entries(c.notas as Record<string, unknown>)) {
      if (typeof texto === 'string' && texto.trim().length > 0) {
        notas[temaId] = texto;
      }
    }
  }

  return {
    version: ESTUDIO_VERSION,
    updatedAt: c.updatedAt,
    pasosMarcados,
    ideasDominadas,
    notas,
  };
}

export function serializarEstudio(estado: StudyState): string {
  return JSON.stringify(estado);
}

// ── Extractor de "Criterios de logro" del enunciado Markdown ─────────────────

export interface PracticaDesglosada {
  /** Texto del enunciado previo a los criterios de logro. */
  introduccion: string;
  /** Lista de criterios individuales para mostrar como checklist interactivo. */
  criterios: string[];
}

const REGEX_ENCABEZADO_CRITERIOS =
  /(?:^|\n+)\s*(?:(?:\*\*|#{3,4}\s+)Criterios de logro(?::)?(?:\*\*)?\s*:?|Criterios de logro\s*:)\s*\n+/i;

/**
 * Limpia formato Markdown en línea (`código`, **negrita**, *cursiva*) para
 * textos planos en controles como CheckboxInput, preservando snake_case.
 */
export function limpiarInlineMarkdown(texto: string): string {
  return texto
    .replace(/«`([^`]+)`»/g, '«$1»')
    .replace(/`([^`]+)`/g, '«$1»')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s.,;:!?)]|$)/g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Separa el bloque "**Criterios de logro**" y sus viñetas `- ...` del
 * enunciado de la práctica para convertirlos en casillas autoevaluables.
 * Si el formato no coincide o no hay viñetas, devuelve todo en `introduccion`.
 */
export function extraerCriteriosDeLogro(enunciado: string): PracticaDesglosada {
  const match = REGEX_ENCABEZADO_CRITERIOS.exec(enunciado);
  if (!match) {
    return {introduccion: enunciado, criterios: []};
  }

  const introduccion = enunciado.slice(0, match.index).trim();
  const resto = enunciado.slice(match.index + match[0].length);
  const lineas = resto.split('\n');
  const criterios: string[] = [];

  for (const linea of lineas) {
    const limpia = linea.trim();
    if (limpia.length === 0) continue;
    const item = /^[-*]\s+(.+)$/.exec(limpia);
    if (item) {
      criterios.push(item[1].trim());
    } else if (criterios.length > 0) {
      // Continuación de la viñeta anterior.
      criterios[criterios.length - 1] = `${criterios[criterios.length - 1]} ${limpia}`;
    } else {
      // Contenido no esperado: no partir el enunciado para no perder texto.
      return {introduccion: enunciado, criterios: []};
    }
  }

  if (criterios.length === 0) {
    return {introduccion: enunciado, criterios: []};
  }
  return {introduccion, criterios};
}

// ── Actividad reciente y racha de estudio ────────────────────────────────────

export interface ActividadReciente {
  temaId: string;
  completadoEn: string;
}

export interface ResumenActividad {
  rachaDias: number;
  diasActivos: number;
  recientes: ActividadReciente[];
}

function claveDiaUtc(iso: string): string | null {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return null;
  return new Date(ms).toISOString().slice(0, 10);
}

/**
 * Calcula días distintos con actividad, racha consecutiva terminando hoy o ayer
 * y los últimos temas completados ordenados del más reciente al más antiguo.
 */
export function calcularActividadEstudio(
  progreso: ProgressState,
  hoyIso: string,
  maxRecientes = 4,
): ResumenActividad {
  const entradas: ActividadReciente[] = Object.entries(progreso.completados)
    .map(([temaId, reg]) => ({temaId, completadoEn: reg.completadoEn}))
    .filter((e) => !Number.isNaN(Date.parse(e.completadoEn)))
    .sort((a, b) => Date.parse(b.completadoEn) - Date.parse(a.completadoEn));

  const dias = new Set<string>();
  for (const e of entradas) {
    const d = claveDiaUtc(e.completadoEn);
    if (d) dias.add(d);
  }

  const hoyMs = Date.parse(hoyIso);
  let rachaDias = 0;
  if (!Number.isNaN(hoyMs) && dias.size > 0) {
    const unDiaMs = 86_400_000;
    const hoyClave = new Date(hoyMs).toISOString().slice(0, 10);
    const ayerClave = new Date(hoyMs - unDiaMs).toISOString().slice(0, 10);

    let cursorMs = dias.has(hoyClave)
      ? Date.parse(`${hoyClave}T00:00:00.000Z`)
      : dias.has(ayerClave)
        ? Date.parse(`${ayerClave}T00:00:00.000Z`)
        : Number.NaN;

    while (!Number.isNaN(cursorMs)) {
      const clave = new Date(cursorMs).toISOString().slice(0, 10);
      if (!dias.has(clave)) break;
      rachaDias += 1;
      cursorMs -= unDiaMs;
    }
  }

  return {
    rachaDias,
    diasActivos: dias.size,
    recientes: entradas.slice(0, maxRecientes),
  };
}
