// Pruebas unitarias del motor socrático (escala 0–5, reglas estrictas de
// promoción, repaso espaciado, render ASCII y puente save state / resume from:).
import {describe, it, expect} from 'vitest';
import {
  SOCRATICO_VERSION,
  construirColaRepaso,
  evaluarRespuestaSocratica,
  generarPromptTutorSocratico,
  importarMapaAsciiATema,
  obtenerPreguntaSocratica,
  parsearSocratico,
  registrarDiagnosticoTema,
  renderizarMapaAscii,
  resumenDominioTema,
  seleccionarSiguientePregunta,
  serializarSocratico,
  socraticoVacio,
} from '../src/progress/socratico';

const T0 = '2026-12-04T12:00:00.000Z';
const T1 = '2026-12-05T12:00:00.000Z';
const T_MAS_10_DIAS = '2026-12-14T12:00:00.000Z';

describe('diagnóstico y evaluación estricta 0–5', () => {
  it('en diagnóstico no regala 4/5 sin comprobación: coloca en 3 con 1 check', () => {
    const estado = registrarDiagnosticoTema(socraticoVacio(), 'tema-a', [0, 2, 4, 5], T0);
    const subs = estado.temas['tema-a'].subhabilidades;
    expect(subs['0'].nivel).toBe(0);
    expect(subs['1'].nivel).toBe(2);
    expect(subs['2'].nivel).toBe(3);
    expect(subs['2'].verificacionesIndependientes).toBe(1);
    expect(subs['3'].nivel).toBe(3);
  });

  it('exige 2 comprobaciones independientes para subir de 3 a 4 y abogado del diablo para 5', () => {
    let e = registrarDiagnosticoTema(socraticoVacio(), 'tema-a', [3], T0);
    // Primer acierto sólido: sube verificaciones a 1 pero se mantiene en 3
    const p1 = evaluarRespuestaSocratica(e, 'tema-a', 0, 'solida', 'aplicacion', T0);
    expect(p1.nivelNuevo).toBe(3);
    e = p1.estado;

    // Segundo acierto independiente: gana 4/5
    const p2 = evaluarRespuestaSocratica(e, 'tema-a', 0, 'solida', 'explicacion', T1);
    expect(p2.nivelNuevo).toBe(4);
    e = p2.estado;

    // Tercero SIN abogado del diablo no sube a 5/5
    const p3 = evaluarRespuestaSocratica(e, 'tema-a', 0, 'solida', 'aplicacion', T1);
    expect(p3.nivelNuevo).toBe(4);
    e = p3.estado;

    // Con abogado del diablo sí alcanza 5/5
    const p4 = evaluarRespuestaSocratica(e, 'tema-a', 0, 'solida', 'abogado-diablo', T1);
    expect(p4.nivelNuevo).toBe(5);
  });

  it('baja de nivel y reinicia comprobaciones cuando falla un repaso', () => {
    let e = registrarDiagnosticoTema(socraticoVacio(), 'tema-a', [4], T0);
    e = evaluarRespuestaSocratica(e, 'tema-a', 0, 'solida', 'aplicacion', T0).estado;
    expect(e.temas['tema-a'].subhabilidades['0'].nivel).toBe(4);

    const fallo = evaluarRespuestaSocratica(e, 'tema-a', 0, 'incorrecto', 'repaso-espaciado', T1);
    expect(fallo.nivelNuevo).toBe(3);
    expect(fallo.estado.temas['tema-a'].subhabilidades['0'].verificacionesIndependientes).toBe(0);
  });

  it('una respuesta parcial nunca sube más allá de 3/5', () => {
    const e = registrarDiagnosticoTema(socraticoVacio(), 'tema-a', [3], T0);
    const parcial = evaluarRespuestaSocratica(e, 'tema-a', 0, 'parcial', 'aplicacion', T0);
    expect(parcial.nivelNuevo).toBe(3);
  });
});

describe('repaso espaciado y selección de preguntas', () => {
  it('prioriza repasos vencidos sobre preguntas normales', () => {
    let e = registrarDiagnosticoTema(socraticoVacio(), 'tema-a', [4, 1], T0);
    // Subhabilidad 0 gana 4/5 (próximo repaso en 7 días)
    e = evaluarRespuestaSocratica(e, 'tema-a', 0, 'solida', 'aplicacion', T0).estado;

    // 10 días después, subhabilidad 0 está vencida y tiene prioridad de repaso sorpresa
    const siguiente = seleccionarSiguientePregunta(e.temas['tema-a'], 2, 4, T_MAS_10_DIAS);
    expect(siguiente?.indiceSub).toBe(0);
    expect(siguiente?.esRepasoEspaciado).toBe(true);

    const cola = construirColaRepaso(
      e,
      [
        {
          id: 'tema-a',
          titulo: 'Gradiente',
          rutaId: 'ruta-ml',
          rutaNombre: 'ML',
          moduloNombre: 'Mate',
          ideasClave: ['Idea 1', 'Idea 2'],
        },
      ],
      T_MAS_10_DIAS,
    );
    expect(cola.length).toBeGreaterThanOrEqual(1);
    expect(cola[0].vencido).toBe(true);
    expect(cola[0].indiceSub).toBe(0);
  });
});

describe('mapa ASCII, puente resume from: y serialización', () => {
  it('renderiza bloques Unicode █/░ y reimporta niveles N/5 correctamente', () => {
    let e = registrarDiagnosticoTema(socraticoVacio(), 'tema-a', [4, 1, 0], T0);
    e = evaluarRespuestaSocratica(e, 'tema-a', 0, 'solida', 'aplicacion', T0).estado;

    const ideas = ['Vectores como datos', 'Producto punto', 'Norma y distancia'];
    const mapa = renderizarMapaAscii('Álgebra lineal', ideas, e.temas['tema-a'], 4);
    expect(mapa).toContain('█');
    expect(mapa).toContain('░');
    expect(mapa).toContain('4/5');
    expect(mapa).toContain('<- foco actual');

    const prompt = generarPromptTutorSocratico(
      {id: 'tema-a', titulo: 'Álgebra lineal', rutaNombre: 'ML', moduloNombre: 'Mate', ideasClave: ideas},
      e.temas['tema-a'],
      4,
      'Confundo * con @ en NumPy',
    );
    expect(prompt).toContain('resume from:');
    expect(prompt).toContain('socratic-tutor');
    expect(prompt).toContain('Confundo * con @');

    // Simula importar un mapa actualizado por el tutor IA
    const mapaActualizado = [
      '1. Vectores como datos   [██████████] 5/5 * dominio total',
      '2. Producto punto        [████████░░] 4/5 * independiente',
      '3. Norma y distancia     [██████░░░░] 3/5',
    ].join('\n');
    const {estado: importado, actualizadas} = importarMapaAsciiATema(
      socraticoVacio(),
      'tema-a',
      mapaActualizado,
      3,
      T1,
    );
    expect(actualizadas).toBe(3);
    expect(importado.temas['tema-a'].subhabilidades['0'].nivel).toBe(5);
    expect(importado.temas['tema-a'].subhabilidades['1'].nivel).toBe(4);
    expect(importado.temas['tema-a'].subhabilidades['2'].nivel).toBe(3);

    const resumen = resumenDominioTema(importado.temas['tema-a'], 3, 4);
    expect(resumen.alcanzaronObjetivo).toBe(2);
    expect(resumen.listoParaEvaluacionFinal).toBe(false);

    const restaurado = parsearSocratico(JSON.parse(serializarSocratico(importado)));
    expect(restaurado).toEqual(importado);
    expect(restaurado?.version).toBe(SOCRATICO_VERSION);
  });
});

describe('obtenerPreguntaSocratica', () => {
  it('prioriza preguntas autorales y abogado del diablo cuando existen', () => {
    const preguntas = [
      {
        subhabilidad: 0,
        pregunta: '¿Por qué un pipe evita archivos temporales al procesar logs grandes?',
        abogadoDelDiablo: '¿En qué caso sí conviene materializar un archivo intermedio en disco?',
        pista: 'Piensa en memoria y reintentos.',
      },
    ];

    const normal = obtenerPreguntaSocratica({
      temaTitulo: 'Shell',
      ideasClave: ['Los pipes conectan stdout con stdin sin pasar por disco.'],
      indiceSub: 0,
      tipo: 'prediccion',
      preguntasSocraticas: preguntas,
    });
    expect(normal.esAutoral).toBe(true);
    expect(normal.consigna).toContain('pipe evita archivos temporales');
    expect(normal.pista).toContain('memoria');

    const diablo = obtenerPreguntaSocratica({
      temaTitulo: 'Shell',
      ideasClave: ['Los pipes conectan stdout con stdin sin pasar por disco.'],
      indiceSub: 0,
      tipo: 'abogado-diablo',
      preguntasSocraticas: preguntas,
    });
    expect(diablo.consigna).toContain('archivo intermedio');
  });

  it('usa ancla sin spoiler cuando no hay pregunta autoral', () => {
    const fallback = obtenerPreguntaSocratica({
      temaTitulo: 'Vectores',
      ideasClave: ['Broadcasting: alinea dimensiones desde la derecha sin copiar memoria.'],
      indiceSub: 0,
      tipo: 'explicacion',
    });
    expect(fallback.esAutoral).toBe(false);
    expect(fallback.consigna).toContain('«Broadcasting»');
    expect(fallback.consigna).not.toContain('alinea dimensiones');
  });
});
