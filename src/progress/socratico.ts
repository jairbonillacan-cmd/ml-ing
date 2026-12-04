// Motor puro de estudio socrático basado en la skill `socratic-tutor` de Jane Street:
// - Escala estricta 0–5 por subhabilidad (cada idea clave de un tema)
// - Diagnóstico inicial de nivel
// - Promoción estricta: nivel 4/5 requiere ≥2 comprobaciones independientes;
//   nivel 5/5 exige superar un caso borde / abogado del diablo
// - Repaso espaciado intercalado (fallar un repaso baja el nivel y reencola)
// - Evaluación final mixta al alcanzar el objetivo en todas las subhabilidades
// - Renderizado ASCII con bloques █/░ y puente bidireccional `save state` / `resume from:`
import type {PreguntaSocratica} from '../content/schema';

export const SOCRATICO_VERSION = 1 as const;

export type NivelDominio = 0 | 1 | 2 | 3 | 4 | 5;
export type ObjetivoDominio = 4 | 5;

export type ResultadoEvaluacion = 'incorrecto' | 'parcial' | 'solida';

export type TipoPreguntaSocratica =
  | 'prediccion'
  | 'explicacion'
  | 'aplicacion'
  | 'abogado-diablo'
  | 'repaso-espaciado';

export const NIVEL_ETIQUETAS: Record<NivelDominio, string> = {
  0: 'Sin iniciar',
  1: 'Me suena',
  2: 'Puedo seguirlo',
  3: 'Con ayuda',
  4: 'Independiente',
  5: 'Puedo enseñarlo',
};

export const TIPO_PREGUNTA_META: Record<
  TipoPreguntaSocratica,
  {titulo: string; consigna: string; ayuda: string}
> = {
  prediccion: {
    titulo: 'Predicción e intuición',
    consigna:
      'Antes de ver la referencia: ¿qué problema resuelve esta idea o cómo esperarías que se comporte en un caso real?',
    ayuda: 'Escribe tu intuición aunque no estés seguro; razonar primero fija mucho mejor el concepto.',
  },
  explicacion: {
    titulo: 'Explica el porqué',
    consigna:
      'Explícalo con tus propias palabras sin mirar el resumen: ¿por qué es cierto y qué pasaría si cambiara una pieza?',
    ayuda: 'Evita repetir palabras sueltas; busca la relación causa-efecto.',
  },
  aplicacion: {
    titulo: 'Aplicación y detección de fallos',
    consigna:
      '¿Cómo aplicarías esta idea en código o diseño, y cuál es el error típico que alguien cometería si la pasa por alto?',
    ayuda: 'Piensa en un ejemplo concreto o en un bug real que esta idea evita.',
  },
  'abogado-diablo': {
    titulo: 'Abogado del diablo (nivel 5)',
    consigna:
      'Defiende esta idea bajo presión: ¿en qué caso borde o límite falla una versión simplificada, y cómo se la explicarías claramente a un colega?',
    ayuda: 'Para ganar 5/5 debes sostener tu explicación frente a un contraejemplo.',
  },
  'repaso-espaciado': {
    titulo: 'Repaso espaciado sorpresa',
    consigna:
      'Sin mirar apuntes ni el resumen: reconstruye esta idea desde cero y da un ejemplo propio para confirmar que sigue firme.',
    ayuda: 'Si dudas o te equivocas, el nivel bajará un paso para reforzarla a tiempo.',
  },
};

export interface PreguntaResuelta {
  titulo: string;
  consigna: string;
  ayuda: string;
  pista?: string;
  esAutoral: boolean;
}

function extraerAnclaSinSpoiler(temaTitulo: string, idea: string, indiceSub: number): string {
  const limpia = idea.replace(/\s+/g, ' ').trim();
  const dosPuntos = limpia.indexOf(':');
  if (dosPuntos >= 4 && dosPuntos <= 55) {
    return `«${limpia.slice(0, dosPuntos).trim()}»`;
  }
  return `«${temaTitulo}» (subhabilidad ${indiceSub + 1})`;
}

export function buscarPreguntaAutoral(
  preguntasSocraticas: readonly PreguntaSocratica[] | undefined,
  indiceSub: number,
): PreguntaSocratica | undefined {
  if (!preguntasSocraticas || preguntasSocraticas.length === 0) return undefined;
  const explicita = preguntasSocraticas.find((p) => p.subhabilidad === indiceSub);
  if (explicita) return explicita;
  const posicional = preguntasSocraticas[indiceSub];
  if (posicional && (posicional.subhabilidad === undefined || posicional.subhabilidad === indiceSub)) {
    return posicional;
  }
  return undefined;
}

/**
 * Resuelve la pregunta socrática para una subhabilidad:
 * - Si el tema incluye `preguntasSocraticas` autorales para esa subhabilidad,
 *   usa la pregunta concreta o el reto de abogado del diablo del autor.
 * - Si no, genera una consigna contextual sin revelar el inicio de la respuesta.
 */
export function obtenerPreguntaSocratica({
  temaTitulo,
  ideasClave,
  indiceSub,
  tipo,
  preguntasSocraticas,
}: {
  temaTitulo: string;
  ideasClave: readonly string[];
  indiceSub: number;
  tipo: TipoPreguntaSocratica;
  preguntasSocraticas?: readonly PreguntaSocratica[];
}): PreguntaResuelta {
  const meta = TIPO_PREGUNTA_META[tipo];
  const autoral = buscarPreguntaAutoral(preguntasSocraticas, indiceSub);

  if (autoral) {
    return {
      titulo: meta.titulo,
      consigna: tipo === 'abogado-diablo' ? autoral.abogadoDelDiablo : autoral.pregunta,
      ayuda: meta.ayuda,
      pista: autoral.pista,
      esAutoral: true,
    };
  }

  const idea = ideasClave[indiceSub] ?? '';
  const ancla = extraerAnclaSinSpoiler(temaTitulo, idea, indiceSub);

  const consignasFallback: Record<TipoPreguntaSocratica, string> = {
    prediccion: `Sobre ${ancla}: antes de mirar la referencia, ¿qué problema resuelve o qué comportamiento esperarías en un caso real?`,
    explicacion: `Sobre ${ancla}: explícalo con tus propias palabras — ¿por qué funciona así y qué cambiaría si alteraras una pieza?`,
    aplicacion: `Sobre ${ancla}: ¿cómo lo aplicarías en código o diseño, y qué fallo típico aparece cuando se pasa por alto?`,
    'abogado-diablo': `Abogado del diablo sobre ${ancla}: ¿en qué caso borde falla una explicación simplificada y cómo defenderías tu postura ante un colega?`,
    'repaso-espaciado': `Repaso sin mirar apuntes sobre ${ancla}: reconstruye la idea desde cero y da un ejemplo propio.`,
  };

  return {
    titulo: meta.titulo,
    consigna: consignasFallback[tipo],
    ayuda: meta.ayuda,
    esAutoral: false,
  };
}

export interface SubhabilidadProgreso {
  nivel: NivelDominio;
  verificacionesIndependientes: number;
  casoBordeSuperado: boolean;
  ultimaRevision: string;
  proximoRepaso: string;
  ultimoFallo?: string;
}

export interface SocraticTemaState {
  diagnosticoHecho: boolean;
  evaluacionFinalSuperada: boolean;
  subhabilidades: Record<string, SubhabilidadProgreso>;
}

export interface SocraticState {
  version: typeof SOCRATICO_VERSION;
  updatedAt: string;
  objetivo: ObjetivoDominio;
  temas: Record<string, SocraticTemaState>;
}

export function socraticoVacio(objetivo: ObjetivoDominio = 4): SocraticState {
  return {
    version: SOCRATICO_VERSION,
    updatedAt: '',
    objetivo,
    temas: {},
  };
}

export function subhabilidadInicial(): SubhabilidadProgreso {
  return {
    nivel: 0,
    verificacionesIndependientes: 0,
    casoBordeSuperado: false,
    ultimaRevision: '',
    proximoRepaso: '',
  };
}

export function temaSocraticoVacio(): SocraticTemaState {
  return {
    diagnosticoHecho: false,
    evaluacionFinalSuperada: false,
    subhabilidades: {},
  };
}

function sumarHorasIso(baseIso: string, horas: number): string {
  const ms = Date.parse(baseIso);
  if (Number.isNaN(ms)) return baseIso;
  return new Date(ms + horas * 3_600_000).toISOString();
}

function horasHastaSiguienteRepaso(nivel: NivelDominio): number {
  switch (nivel) {
    case 0:
      return 0;
    case 1:
      return 12;
    case 2:
      return 24;
    case 3:
      return 48;
    case 4:
      return 24 * 7;
    case 5:
      return 24 * 21;
  }
}

function acotarNivel(n: number): NivelDominio {
  if (n <= 0) return 0;
  if (n >= 5) return 5;
  return Math.round(n) as NivelDominio;
}

/**
 * Registra el diagnóstico inicial de un tema.
 * Regla estricta de socratic-tutor ("levels are earned, not given"): si la
 * persona se autocalifica en 4 o 5 durante el diagnóstico sin prueba previa,
 * se ubica en 3 con 1 verificación acumulada para que gane 4/5 al demostrarlo
 * en una comprobación real.
 */
export function registrarDiagnosticoTema(
  estado: SocraticState,
  temaId: string,
  nivelesDeclarados: readonly NivelDominio[],
  ahora: string,
): SocraticState {
  const subhabilidades: Record<string, SubhabilidadProgreso> = {};
  nivelesDeclarados.forEach((declarado, indice) => {
    const nivelColocado: NivelDominio = declarado >= 4 ? 3 : declarado;
    const checksIniciales = declarado >= 4 ? 1 : 0;
    subhabilidades[String(indice)] = {
      nivel: nivelColocado,
      verificacionesIndependientes: checksIniciales,
      casoBordeSuperado: false,
      ultimaRevision: ahora,
      proximoRepaso: sumarHorasIso(ahora, nivelColocado >= 3 ? 0 : horasHastaSiguienteRepaso(nivelColocado)),
    };
  });

  return {
    ...estado,
    updatedAt: ahora,
    temas: {
      ...estado.temas,
      [temaId]: {
        diagnosticoHecho: true,
        evaluacionFinalSuperada: false,
        subhabilidades,
      },
    },
  };
}

export interface ResultadoPasoSocratico {
  estado: SocraticState;
  nivelAnterior: NivelDominio;
  nivelNuevo: NivelDominio;
  mensajeFeedback: string;
}

/**
 * Aplica las reglas estrictas de evaluación de `socratic-tutor`:
 * - `incorrecto`: baja un nivel (mín. 0), reinicia verificaciones independientes
 *   y deja la subhabilidad lista para repaso inmediato.
 * - `parcial`: nunca sube más allá de 3/5; si estaba en 4 o 5, retrocede un paso.
 * - `solida`: incrementa verificaciones independientes; 3→4 exige ≥2 comprobaciones
 *   independientes; 4→5 exige ≥3 y superar una pregunta de abogado del diablo.
 */
export function evaluarRespuestaSocratica(
  estado: SocraticState,
  temaId: string,
  indiceSub: number,
  resultado: ResultadoEvaluacion,
  tipoPregunta: TipoPreguntaSocratica,
  ahora: string,
): ResultadoPasoSocratico {
  const temaActual = estado.temas[temaId] ?? temaSocraticoVacio();
  const clave = String(indiceSub);
  const previa = temaActual.subhabilidades[clave] ?? subhabilidadInicial();
  const nivelAnterior = previa.nivel;

  let nivelNuevo: NivelDominio = nivelAnterior;
  let verificaciones = previa.verificacionesIndependientes;
  let casoBorde = previa.casoBordeSuperado;
  let proximoRepaso = ahora;
  let ultimoFallo = previa.ultimoFallo;
  let mensajeFeedback = '';

  if (resultado === 'incorrecto') {
    nivelNuevo = acotarNivel(nivelAnterior - 1);
    verificaciones = 0;
    casoBorde = false;
    proximoRepaso = ahora;
    ultimoFallo = ahora;
    mensajeFeedback =
      nivelNuevo < nivelAnterior
        ? `Bajó a ${nivelNuevo}/5 (${NIVEL_ETIQUETAS[nivelNuevo]}). La volveremos a probar pronto desde otro ángulo.`
        : `Sigue en ${nivelNuevo}/5 (${NIVEL_ETIQUETAS[nivelNuevo]}). Revisa la referencia e inténtalo de nuevo sin mirar.`;
  } else if (resultado === 'parcial') {
    if (nivelAnterior >= 4) {
      nivelNuevo = acotarNivel(nivelAnterior - 1);
      verificaciones = Math.min(verificaciones, 1);
      mensajeFeedback = `Respuesta parcial en un punto dominado: baja a ${nivelNuevo}/5 para consolidarlo sin pistas.`;
    } else {
      nivelNuevo = acotarNivel(Math.min(3, nivelAnterior + 1));
      mensajeFeedback = `Avanza a ${nivelNuevo}/5 (${NIVEL_ETIQUETAS[nivelNuevo]}). Para alcanzar 4/5 necesitas resolverlo sin ayuda.`;
    }
    proximoRepaso = sumarHorasIso(ahora, 24);
  } else {
    // Respuesta sólida e independiente
    verificaciones += 1;
    if (tipoPregunta === 'abogado-diablo') {
      casoBorde = true;
    }

    if (nivelAnterior <= 1) {
      nivelNuevo = 2;
      mensajeFeedback = `Buena explicación inicial: sube a 2/5 (${NIVEL_ETIQUETAS[2]}).`;
    } else if (nivelAnterior === 2) {
      nivelNuevo = 3;
      mensajeFeedback = `Razonamiento claro: sube a 3/5 (${NIVEL_ETIQUETAS[3]}). Una comprobación independiente más desbloquea 4/5.`;
    } else if (nivelAnterior === 3) {
      if (verificaciones >= 2) {
        nivelNuevo = 4;
        mensajeFeedback = `Ganaste 4/5 (${NIVEL_ETIQUETAS[4]}) tras ${verificaciones} comprobaciones independientes.`;
      } else {
        nivelNuevo = 3;
        mensajeFeedback = `Se mantiene en 3/5: necesitas una segunda comprobación independiente sin mirar para confirmar 4/5.`;
      }
    } else if (nivelAnterior === 4) {
      if (casoBorde && verificaciones >= 3) {
        nivelNuevo = 5;
        mensajeFeedback = `¡Nivel 5/5 (${NIVEL_ETIQUETAS[5]})! Defendiste el caso borde y puedes enseñarlo con claridad.`;
      } else {
        nivelNuevo = 4;
        mensajeFeedback = casoBorde
          ? 'Sigue en 4/5: una comprobación más en repaso espaciado confirmará el 5/5.'
          : 'Sigue en 4/5: supera una pregunta de «Abogado del diablo» para alcanzar 5/5.';
      }
    } else {
      nivelNuevo = 5;
      mensajeFeedback = `Nivel 5/5 confirmado en repaso espaciado. Próxima revisión en 21 días.`;
    }

    proximoRepaso = sumarHorasIso(ahora, horasHastaSiguienteRepaso(nivelNuevo));
  }

  const siguienteTema: SocraticTemaState = {
    ...temaActual,
    diagnosticoHecho: true,
    evaluacionFinalSuperada:
      resultado === 'incorrecto' ? false : temaActual.evaluacionFinalSuperada,
    subhabilidades: {
      ...temaActual.subhabilidades,
      [clave]: {
        nivel: nivelNuevo,
        verificacionesIndependientes: verificaciones,
        casoBordeSuperado: casoBorde,
        ultimaRevision: ahora,
        proximoRepaso,
        ...(ultimoFallo ? {ultimoFallo} : {}),
      },
    },
  };

  return {
    estado: {
      ...estado,
      updatedAt: ahora,
      temas: {
        ...estado.temas,
        [temaId]: siguienteTema,
      },
    },
    nivelAnterior,
    nivelNuevo,
    mensajeFeedback,
  };
}

export function registrarEvaluacionFinal(
  estado: SocraticState,
  temaId: string,
  aprobada: boolean,
  ahora: string,
): SocraticState {
  const actual = estado.temas[temaId] ?? temaSocraticoVacio();
  return {
    ...estado,
    updatedAt: ahora,
    temas: {
      ...estado.temas,
      [temaId]: {
        ...actual,
        diagnosticoHecho: true,
        evaluacionFinalSuperada: aprobada,
      },
    },
  };
}

export function cambiarObjetivoDominio(
  estado: SocraticState,
  objetivo: ObjetivoDominio,
  ahora: string,
): SocraticState {
  return {...estado, objetivo, updatedAt: ahora};
}

// ── Resumen y selección de la siguiente pregunta ─────────────────────────────

export interface ResumenDominioTema {
  porcentaje: number;
  nivelPromedio: number;
  alcanzaronObjetivo: number;
  total: number;
  listoParaEvaluacionFinal: boolean;
  focoActual: number | null;
  vencidasRepaso: number;
}

export function resumenDominioTema(
  temaEstado: SocraticTemaState | undefined,
  totalSubhabilidades: number,
  objetivo: ObjetivoDominio,
  ahoraIso?: string,
): ResumenDominioTema {
  if (totalSubhabilidades <= 0) {
    return {
      porcentaje: 0,
      nivelPromedio: 0,
      alcanzaronObjetivo: 0,
      total: 0,
      listoParaEvaluacionFinal: false,
      focoActual: null,
      vencidasRepaso: 0,
    };
  }

  let sumaNiveles = 0;
  let alcanzaronObjetivo = 0;
  let focoActual: number | null = null;
  let menorNivel = 6;
  let vencidasRepaso = 0;
  const ahoraMs = ahoraIso ? Date.parse(ahoraIso) : Number.NaN;

  for (let i = 0; i < totalSubhabilidades; i++) {
    const sub = temaEstado?.subhabilidades[String(i)] ?? subhabilidadInicial();
    sumaNiveles += sub.nivel;
    if (sub.nivel >= objetivo) alcanzaronObjetivo += 1;
    if (sub.nivel < objetivo && sub.nivel < menorNivel) {
      menorNivel = sub.nivel;
      focoActual = i;
    }
    if (!Number.isNaN(ahoraMs) && sub.proximoRepaso && sub.ultimaRevision) {
      const repasoMs = Date.parse(sub.proximoRepaso);
      if (!Number.isNaN(repasoMs) && repasoMs <= ahoraMs) {
        vencidasRepaso += 1;
      }
    }
  }

  const nivelPromedio = sumaNiveles / totalSubhabilidades;
  const porcentaje = Math.round((sumaNiveles / (totalSubhabilidades * 5)) * 100);

  return {
    porcentaje,
    nivelPromedio,
    alcanzaronObjetivo,
    total: totalSubhabilidades,
    listoParaEvaluacionFinal: alcanzaronObjetivo === totalSubhabilidades,
    focoActual,
    vencidasRepaso,
  };
}

export interface PreguntaSiguiente {
  indiceSub: number;
  tipo: TipoPreguntaSocratica;
  esRepasoEspaciado: boolean;
}

/**
 * Elige la siguiente pregunta del bucle socrático:
 * 1. Prioriza repasos espaciados vencidos (especialmente subhabilidades ya
 *    trabajadas que toca re-verificar sin aviso).
 * 2. Luego toma la subhabilidad de menor nivel por debajo del objetivo,
 *    evitando repetir inmediatamente la misma si hay otra disponible.
 */
export function seleccionarSiguientePregunta(
  temaEstado: SocraticTemaState | undefined,
  totalSubhabilidades: number,
  objetivo: ObjetivoDominio,
  ahoraIso: string,
  ultimoIndice?: number,
): PreguntaSiguiente | null {
  if (totalSubhabilidades <= 0) return null;
  const ahoraMs = Date.parse(ahoraIso);

  const indices = Array.from({length: totalSubhabilidades}, (_, i) => i);
  const candidatos =
    totalSubhabilidades > 1 && ultimoIndice !== undefined
      ? indices.filter((i) => i !== ultimoIndice)
      : indices;

  // 1. Repaso espaciado vencido en subhabilidades con nivel >= 3
  if (!Number.isNaN(ahoraMs)) {
    const vencidas = candidatos
      .map((i) => ({i, sub: temaEstado?.subhabilidades[String(i)] ?? subhabilidadInicial()}))
      .filter(({sub}) => {
        if (!sub.ultimaRevision || !sub.proximoRepaso || sub.nivel < 3) return false;
        const ms = Date.parse(sub.proximoRepaso);
        return !Number.isNaN(ms) && ms <= ahoraMs;
      })
      .sort((a, b) => Date.parse(a.sub.proximoRepaso) - Date.parse(b.sub.proximoRepaso));

    if (vencidas.length > 0) {
      const elegida = vencidas[0];
      return {
        indiceSub: elegida.i,
        tipo: elegida.sub.nivel >= 4 && !elegida.sub.casoBordeSuperado ? 'abogado-diablo' : 'repaso-espaciado',
        esRepasoEspaciado: true,
      };
    }
  }

  // 2. Subhabilidad de menor nivel debajo del objetivo
  const pendientes = candidatos
    .map((i) => ({i, sub: temaEstado?.subhabilidades[String(i)] ?? subhabilidadInicial()}))
    .filter(({sub}) => sub.nivel < objetivo)
    .sort((a, b) => a.sub.nivel - b.sub.nivel || a.i - b.i);

  const objetivoElegido =
    pendientes[0] ??
    candidatos
      .map((i) => ({i, sub: temaEstado?.subhabilidades[String(i)] ?? subhabilidadInicial()}))
      .sort((a, b) => a.sub.nivel - b.sub.nivel || a.i - b.i)[0];

  if (!objetivoElegido) return null;

  const nivel = objetivoElegido.sub.nivel;
  const tipo: TipoPreguntaSocratica =
    nivel <= 1
      ? 'prediccion'
      : nivel === 2
        ? 'explicacion'
        : nivel === 3
          ? 'aplicacion'
          : nivel === 4
            ? 'abogado-diablo'
            : 'repaso-espaciado';

  return {
    indiceSub: objetivoElegido.i,
    tipo,
    esRepasoEspaciado: false,
  };
}

// ── Cola global de repaso espaciado (/estudiar) ──────────────────────────────

export interface ItemColaRepaso {
  temaId: string;
  temaTitulo: string;
  rutaNombre: string;
  moduloNombre: string;
  indiceSub: number;
  ideaTexto: string;
  nivel: NivelDominio;
  tipo: TipoPreguntaSocratica;
  vencido: boolean;
  preguntaAutoral?: PreguntaSocratica;
}

export interface TemaCatalogoSocratico {
  id: string;
  titulo: string;
  rutaId: string;
  rutaNombre: string;
  moduloNombre: string;
  ideasClave: string[];
  preguntasSocraticas?: PreguntaSocratica[];
}

export function construirColaRepaso(
  estado: SocraticState,
  temas: readonly TemaCatalogoSocratico[],
  ahoraIso: string,
  maxItems = 20,
): ItemColaRepaso[] {
  const ahoraMs = Date.parse(ahoraIso);
  const cola: (ItemColaRepaso & {prioridad: number})[] = [];

  for (const tema of temas) {
    const temaEst = estado.temas[tema.id];
    if (!temaEst) continue;

    tema.ideasClave.forEach((ideaTexto, indiceSub) => {
      const sub = temaEst.subhabilidades[String(indiceSub)];
      if (!sub || !sub.ultimaRevision) return;
      const repasoMs = sub.proximoRepaso ? Date.parse(sub.proximoRepaso) : Number.NaN;
      const vencido = !Number.isNaN(ahoraMs) && !Number.isNaN(repasoMs) && repasoMs <= ahoraMs;
      const debajoObjetivo = sub.nivel < estado.objetivo;
      if (!vencido && !debajoObjetivo) return;

      const tipo: TipoPreguntaSocratica = vencido
        ? sub.nivel >= 4 && !sub.casoBordeSuperado
          ? 'abogado-diablo'
          : 'repaso-espaciado'
        : sub.nivel <= 1
          ? 'prediccion'
          : sub.nivel === 2
            ? 'explicacion'
            : sub.nivel === 3
              ? 'aplicacion'
              : 'abogado-diablo';

      // Priorizar primero repasos vencidos de nivel más alto (consolidación),
      // y entre no vencidos los niveles más bajos por debajo del objetivo.
      const prioridad = vencido ? 5 - sub.nivel : 100 + sub.nivel;
      const preguntaAutoral = buscarPreguntaAutoral(tema.preguntasSocraticas, indiceSub);
      cola.push({
        temaId: tema.id,
        temaTitulo: tema.titulo,
        rutaNombre: tema.rutaNombre,
        moduloNombre: tema.moduloNombre,
        indiceSub,
        ideaTexto,
        nivel: sub.nivel,
        tipo,
        vencido,
        ...(preguntaAutoral ? {preguntaAutoral} : {}),
        prioridad,
      });
    });
  }

  return cola
    .sort((a, b) => a.prioridad - b.prioridad)
    .slice(0, maxItems)
    .map(({prioridad: _p, ...item}) => item);
}

// ── Mapa ASCII (bloques U+2588 / U+2591) y puente `save state` / `resume from:` ─

function barraBloques(nivel: NivelDominio): string {
  const llenos = nivel * 2;
  return `${'█'.repeat(llenos)}${'░'.repeat(10 - llenos)}`;
}

function barraGlobal(porcentaje: number): string {
  const llenos = Math.round(Math.max(0, Math.min(100, porcentaje)) / 10);
  return `${'█'.repeat(llenos)}${'░'.repeat(10 - llenos)}`;
}

function recortarEtiqueta(texto: string, max = 38): string {
  const limpio = texto.replace(/\s+/g, ' ').trim();
  if (limpio.length <= max) return limpio;
  return `${limpio.slice(0, max - 1)}…`;
}

/**
 * Renderiza el mapa de habilidades exacto de `socratic-tutor` usando bloques
 * sólidos/claros (U+2588 / U+2591) para mostrarlo en la UI o pegarlo en una
 * sesión de tutoría con IA.
 */
export function renderizarMapaAscii(
  tituloTema: string,
  ideasClave: readonly string[],
  temaEstado: SocraticTemaState | undefined,
  objetivo: ObjetivoDominio,
): string {
  const resumen = resumenDominioTema(temaEstado, ideasClave.length, objetivo);
  const cabecera = `Tema: ${tituloTema}   global: ${barraGlobal(resumen.porcentaje)} ${resumen.porcentaje}%`;
  const separador = '-'.repeat(Math.max(65, Math.min(80, cabecera.length)));

  const filas = ideasClave.map((idea, idx) => {
    const sub = temaEstado?.subhabilidades[String(idx)] ?? subhabilidadInicial();
    const etiqueta = `${idx + 1}. ${recortarEtiqueta(idea, 34)}`.padEnd(38, ' ');
    const marca =
      sub.nivel >= 5
        ? '* dominio total'
        : sub.nivel >= 4
          ? '* independiente'
          : resumen.focoActual === idx
            ? '<- foco actual'
            : '';
    return `${etiqueta} [${barraBloques(sub.nivel)}]  ${sub.nivel}/5${marca ? `  ${marca}` : ''}`;
  });

  return [cabecera, separador, ...filas, separador].join('\n');
}

/**
 * Genera el bloque `resume from:` listo para pegar en cualquier agente o chat
 * con la skill `socratic-tutor` instalada (o sin ella) y continuar la tutoría
 * socrática exactamente desde el mapa actual del estudiante.
 */
export function generarPromptTutorSocratico(
  tema: {id: string; titulo: string; rutaNombre: string; moduloNombre: string; ideasClave: string[]},
  temaEstado: SocraticTemaState | undefined,
  objetivo: ObjetivoDominio,
  notas?: string,
): string {
  const mapa = renderizarMapaAscii(tema.titulo, tema.ideasClave, temaEstado, objetivo);
  const notasBloque = notas?.trim() ? `\nNotas personales del estudiante:\n${notas.trim()}\n` : '';

  return [
    'Actúa como mi tutor personal usando la skill `socratic-tutor` (método socrático estricto en español latinoamericano, una sola pregunta a la vez, sin dar la respuesta antes de tiempo, niveles 0-5 con objetivo ' +
      `${objetivo}/5, abogado del diablo y repaso espaciado).`,
    '',
    'resume from:',
    `topic_id: ${tema.id}`,
    `ruta: ${tema.rutaNombre} · ${tema.moduloNombre}`,
    `objetivo: ${objetivo}/5`,
    '',
    mapa,
    '',
    'Subhabilidades completas del tema:',
    ...tema.ideasClave.map((idea, i) => `${i + 1}. ${idea}`),
    notasBloque.trimEnd(),
    '',
    'Empieza directamente con tu primera pregunta socrática sobre el foco actual.',
  ]
    .filter((linea, i, arr) => !(linea === '' && arr[i - 1] === ''))
    .join('\n');
}

/**
 * Importa niveles `N/5` desde un bloque `save state` / mapa ASCII pegado por el
 * estudiante después de una sesión de tutoría con IA.
 * Devuelve cuántos niveles se actualizaron (0 si el texto no contenía filas válidas).
 */
export function importarMapaAsciiATema(
  estado: SocraticState,
  temaId: string,
  textoMapa: string,
  totalSubhabilidades: number,
  ahora: string,
): {estado: SocraticState; actualizadas: number} {
  const temaActual = estado.temas[temaId] ?? temaSocraticoVacio();
  const nuevasSubs: Record<string, SubhabilidadProgreso> = {...temaActual.subhabilidades};
  let actualizadas = 0;

  const lineas = textoMapa.split('\n');
  let indiceSecuencial = 0;

  for (const linea of lineas) {
    const matchNivel = /\b([0-5])\s*\/\s*5\b/.exec(linea);
    if (!matchNivel) continue;
    // Ignorar encabezados como "objetivo: 4/5"
    if (/^\s*objetivo\s*:/i.test(linea)) continue;

    const nivel = Number.parseInt(matchNivel[1], 10) as NivelDominio;
    const matchNumero = /^\s*(\d+)\.\s+/.exec(linea);
    const indice = matchNumero
      ? Number.parseInt(matchNumero[1], 10) - 1
      : indiceSecuencial;
    indiceSecuencial += 1;

    if (indice < 0 || indice >= totalSubhabilidades) continue;

    const previa = nuevasSubs[String(indice)] ?? subhabilidadInicial();
    nuevasSubs[String(indice)] = {
      nivel,
      verificacionesIndependientes: Math.max(
        previa.verificacionesIndependientes,
        nivel >= 5 ? 3 : nivel >= 4 ? 2 : nivel >= 3 ? 1 : 0,
      ),
      casoBordeSuperado: previa.casoBordeSuperado || nivel === 5,
      ultimaRevision: ahora,
      proximoRepaso: sumarHorasIso(ahora, horasHastaSiguienteRepaso(nivel)),
    };
    actualizadas += 1;
  }

  if (actualizadas === 0) {
    return {estado, actualizadas: 0};
  }

  return {
    actualizadas,
    estado: {
      ...estado,
      updatedAt: ahora,
      temas: {
        ...estado.temas,
        [temaId]: {
          ...temaActual,
          diagnosticoHecho: true,
          subhabilidades: nuevasSubs,
        },
      },
    },
  };
}

// ── Serialización y carga defensiva ──────────────────────────────────────────

export function parsearSocratico(bruto: unknown): SocraticState | null {
  if (bruto === null || typeof bruto !== 'object' || Array.isArray(bruto)) return null;
  const c = bruto as Record<string, unknown>;
  if (c.version !== SOCRATICO_VERSION) return null;
  if (typeof c.updatedAt !== 'string') return null;
  const objetivo: ObjetivoDominio = c.objetivo === 5 ? 5 : 4;
  if (!c.temas || typeof c.temas !== 'object' || Array.isArray(c.temas)) return null;

  const temas: Record<string, SocraticTemaState> = {};
  for (const [temaId, rawTema] of Object.entries(c.temas as Record<string, unknown>)) {
    if (!rawTema || typeof rawTema !== 'object' || Array.isArray(rawTema)) continue;
    const t = rawTema as Record<string, unknown>;
    const subs: Record<string, SubhabilidadProgreso> = {};
    if (t.subhabilidades && typeof t.subhabilidades === 'object' && !Array.isArray(t.subhabilidades)) {
      for (const [clave, rawSub] of Object.entries(t.subhabilidades as Record<string, unknown>)) {
        if (!rawSub || typeof rawSub !== 'object' || Array.isArray(rawSub)) continue;
        const s = rawSub as Record<string, unknown>;
        if (typeof s.nivel !== 'number' || s.nivel < 0 || s.nivel > 5) continue;
        subs[clave] = {
          nivel: acotarNivel(s.nivel),
          verificacionesIndependientes:
            typeof s.verificacionesIndependientes === 'number' && s.verificacionesIndependientes >= 0
              ? Math.floor(s.verificacionesIndependientes)
              : 0,
          casoBordeSuperado: Boolean(s.casoBordeSuperado),
          ultimaRevision: typeof s.ultimaRevision === 'string' ? s.ultimaRevision : '',
          proximoRepaso: typeof s.proximoRepaso === 'string' ? s.proximoRepaso : '',
          ...(typeof s.ultimoFallo === 'string' ? {ultimoFallo: s.ultimoFallo} : {}),
        };
      }
    }
    temas[temaId] = {
      diagnosticoHecho: Boolean(t.diagnosticoHecho),
      evaluacionFinalSuperada: Boolean(t.evaluacionFinalSuperada),
      subhabilidades: subs,
    };
  }

  return {
    version: SOCRATICO_VERSION,
    updatedAt: c.updatedAt,
    objetivo,
    temas,
  };
}

export function serializarSocratico(estado: SocraticState): string {
  return JSON.stringify(estado);
}
