// Modelo de progreso, sin dependencias y sin I/O: todas las funciones son
// puras e inmutables, para poder probarlas y, más adelante, sincronizarlas
// con un servidor si se decide (la clave del progreso es el id del tema).
// Versión del esquema: si algún día cambia la forma, la migración va aquí.

export const PROGRESO_VERSION = 1 as const;

export interface TemaCompletado {
  /** Fecha ISO en que se marcó completado. */
  completadoEn: string;
}

export interface ProgressState {
  version: typeof PROGRESO_VERSION;
  /** Fecha ISO de la última modificación. */
  updatedAt: string;
  /** topicId → registro de completado. */
  completados: Record<string, TemaCompletado>;
}

export function progresoVacio(): ProgressState {
  return {version: PROGRESO_VERSION, updatedAt: '', completados: {}};
}

/** ¿Está completado el tema? */
export function esTemaCompletado(estado: ProgressState, temaId: string): boolean {
  return Object.prototype.hasOwnProperty.call(estado.completados, temaId);
}

/**
 * Marca o desmarca un tema y devuelve un estado nuevo (inmutable).
 * `ahora` se inyecta para que las pruebas sean deterministas.
 */
export function alternarTemaCompletado(
  estado: ProgressState,
  temaId: string,
  ahora: string,
): ProgressState {
  const completados = {...estado.completados};
  if (Object.prototype.hasOwnProperty.call(completados, temaId)) {
    delete completados[temaId];
  } else {
    completados[temaId] = {completadoEn: ahora};
  }
  return {...estado, version: PROGRESO_VERSION, updatedAt: ahora, completados};
}

// ── Cálculos de avance ───────────────────────────────────────────────────────

export interface Avance {
  /** Temas completados. */
  completados: number;
  /** Temas totales. */
  total: number;
  /** Ratio 0..1; 0 si no hay temas. */
  ratio: number;
}

export function avanceDeTemas(
  estado: ProgressState,
  temaIds: readonly string[],
): Avance {
  const total = temaIds.length;
  let completados = 0;
  for (const id of temaIds) {
    if (esTemaCompletado(estado, id)) completados += 1;
  }
  return {completados, total, ratio: total === 0 ? 0 : completados / total};
}

interface ConTemas {
  temas: readonly {id: string}[];
}

export function avanceDeModulo(estado: ProgressState, modulo: ConTemas): Avance {
  return avanceDeTemas(estado, modulo.temas.map((t) => t.id));
}

export function avanceDeRuta(
  estado: ProgressState,
  ruta: {modulos: readonly ConTemas[]},
): Avance {
  const ids = ruta.modulos.flatMap((m) => m.temas.map((t) => t.id));
  return avanceDeTemas(estado, ids);
}

export function avanceDeRutas(
  estado: ProgressState,
  rutas: readonly {modulos: readonly ConTemas[]}[],
): Avance {
  const ids = rutas.flatMap((r) => r.modulos.flatMap((m) => m.temas.map((t) => t.id)));
  return avanceDeTemas(estado, ids);
}

/** Devuelve el primer temaId de la lista que aún no está completado. */
export function siguienteTemaPendiente(
  estado: ProgressState,
  temaIds: readonly string[],
): string | undefined {
  return temaIds.find((id) => !esTemaCompletado(estado, id));
}

/** Suma los minutos estimados de los temas que aún no están completados. */
export function minutosRestantes(
  estado: ProgressState,
  temas: readonly {id: string; minutosEstimados?: number}[],
): number {
  let total = 0;
  for (const tema of temas) {
    if (!esTemaCompletado(estado, tema.id)) {
      total += tema.minutosEstimados ?? 0;
    }
  }
  return total;
}

/**
 * Combina dos estados de progreso sin perder temas completados en ninguno.
 * Si un tema aparece en ambos, conserva la fecha más temprana válida.
 */
export function combinarProgreso(
  actual: ProgressState,
  importado: ProgressState,
  ahora: string,
): ProgressState {
  const completados: Record<string, TemaCompletado> = {...actual.completados};
  for (const [temaId, registro] of Object.entries(importado.completados)) {
    const existente = completados[temaId];
    if (!existente) {
      completados[temaId] = registro;
    } else {
      const tActual = Date.parse(existente.completadoEn);
      const tImportado = Date.parse(registro.completadoEn);
      if (!Number.isNaN(tImportado) && (Number.isNaN(tActual) || tImportado < tActual)) {
        completados[temaId] = registro;
      }
    }
  }
  return {
    version: PROGRESO_VERSION,
    updatedAt: ahora,
    completados,
  };
}

// ── Serialización y carga defensiva ──────────────────────────────────────────

/**
 * Carga defensiva desde un valor desconocido (localStorage, futuro backend).
 * Devuelve null si la forma no corresponde a la versión actual: la UI arranca
 * limpio en ese caso, en lugar de romper.
 */
export function parsearProgreso(bruto: unknown): ProgressState | null {
  if (bruto === null || typeof bruto !== 'object' || Array.isArray(bruto)) return null;
  const candidato = bruto as Record<string, unknown>;
  if (candidato.version !== PROGRESO_VERSION) return null;
  if (typeof candidato.updatedAt !== 'string') return null;
  if (candidato.completados === null || typeof candidato.completados !== 'object' || Array.isArray(candidato.completados)) {
    return null;
  }
  const completadosBruto = candidato.completados as Record<string, unknown>;
  const completados: Record<string, TemaCompletado> = {};
  for (const [temaId, valor] of Object.entries(completadosBruto)) {
    // Entradas corruptas se descartan, no rompen la carga.
    if (
      valor !== null &&
      typeof valor === 'object' &&
      typeof (valor as Record<string, unknown>).completadoEn === 'string'
    ) {
      const completadoEn = (valor as Record<string, unknown>).completadoEn as string;
      if (!Number.isNaN(Date.parse(completadoEn))) {
        completados[temaId] = {completadoEn};
      }
    }
  }
  return {
    version: PROGRESO_VERSION,
    updatedAt: candidato.updatedAt,
    completados,
  };
}

export function serializarProgreso(estado: ProgressState): string {
  return JSON.stringify(estado);
}
