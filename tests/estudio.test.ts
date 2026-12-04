// Pruebas unitarias del modelo de estudio interactivo: checklist de práctica,
// ideas dominadas, notas personales, extracción de criterios y racha diaria.
import {describe, it, expect} from 'vitest';
import {
  ESTUDIO_VERSION,
  actualizarNotaTema,
  alternarIdeaDominada,
  alternarPasoPractica,
  calcularActividadEstudio,
  estudioVacio,
  extraerCriteriosDeLogro,
  limpiarInlineMarkdown,
  parsearEstudio,
  serializarEstudio,
} from '../src/progress/estudio';
import {alternarTemaCompletado, progresoVacio} from '../src/progress/model';

const AHORA = '2026-12-04T12:00:00.000Z';

describe('estado de estudio interactivo', () => {
  it('marca y desmarca pasos de práctica e ideas dominadas de forma inmutable', () => {
    const e0 = estudioVacio();
    const e1 = alternarPasoPractica(e0, 'tema-a', 'paso-0', AHORA);
    expect(e1.pasosMarcados['tema-a']).toEqual(['paso-0']);
    expect(e0.pasosMarcados['tema-a']).toBeUndefined();

    const e2 = alternarPasoPractica(e1, 'tema-a', 'paso-0', AHORA);
    expect(e2.pasosMarcados['tema-a']).toBeUndefined();

    const e3 = alternarIdeaDominada(e2, 'tema-a', 2, AHORA);
    const e4 = alternarIdeaDominada(e3, 'tema-a', 0, AHORA);
    expect(e4.ideasDominadas['tema-a']).toEqual([0, 2]);
  });

  it('guarda y limpia notas personales por tema y sobrevive a serializar/parsear', () => {
    const conNota = actualizarNotaTema(estudioVacio(), 'tema-x', 'Repasar autograd', AHORA);
    expect(conNota.notas['tema-x']).toBe('Repasar autograd');

    const restaurado = parsearEstudio(JSON.parse(serializarEstudio(conNota)));
    expect(restaurado).toEqual(conNota);
    expect(restaurado?.version).toBe(ESTUDIO_VERSION);

    const borrada = actualizarNotaTema(conNota, 'tema-x', '   ', AHORA);
    expect(borrada.notas['tema-x']).toBeUndefined();
  });

  it('rechaza payloads inválidos en parsearEstudio', () => {
    expect(parsearEstudio(null)).toBeNull();
    expect(parsearEstudio({version: 99, updatedAt: AHORA})).toBeNull();
  });
});

describe('extraerCriteriosDeLogro', () => {
  it('separa la introducción y las viñetas de Criterios de logro', () => {
    const enunciado = [
      'Construye un clasificador en scikit-learn sobre el dataset elegido.',
      '',
      '**Criterios de logro**',
      '- El notebook corre completo sin intervención.',
      '- Muestra matriz de confusión y F1 en test.',
      '- Documenta un error detectado en la validación.',
    ].join('\n');

    const {introduccion, criterios} = extraerCriteriosDeLogro(enunciado);
    expect(introduccion).toBe('Construye un clasificador en scikit-learn sobre el dataset elegido.');
    expect(criterios).toEqual([
      'El notebook corre completo sin intervención.',
      'Muestra matriz de confusión y F1 en test.',
      'Documenta un error detectado en la validación.',
    ]);
  });

  it('reconoce encabezados con dos puntos dentro de negritas y texto plano', () => {
    const conDosPuntosDentro = [
      'Entrena un modelo lineal.',
      '',
      '**Criterios de logro:**',
      '- Reporta RMSE en validación.',
      '- Compara contra una línea base.',
    ].join('\n');
    expect(extraerCriteriosDeLogro(conDosPuntosDentro).criterios).toEqual([
      'Reporta RMSE en validación.',
      'Compara contra una línea base.',
    ]);

    const sinNegritas = [
      'Implementa un filtro de datos.',
      '',
      'Criterios de logro:',
      '- Corre con datos vacíos sin romperse.',
    ].join('\n');
    expect(extraerCriteriosDeLogro(sinNegritas).criterios).toEqual([
      'Corre con datos vacíos sin romperse.',
    ]);
  });

  it('conserva todo el enunciado si no existe bloque de criterios', () => {
    const texto = 'Escribe un script pequeño para medir tiempos de ejecución.';
    expect(extraerCriteriosDeLogro(texto)).toEqual({introduccion: texto, criterios: []});
  });
});

describe('limpiarInlineMarkdown', () => {
  it('elimina backticks y negritas sin romper snake_case', () => {
    expect(
      limpiarInlineMarkdown(
        'Ejecutas `bash analisis.sh` con **batch_size=32** y *learning_rate* estable.',
      ),
    ).toBe('Ejecutas «bash analisis.sh» con batch_size=32 y learning_rate estable.');
  });
});

describe('calcularActividadEstudio', () => {
  it('calcula racha consecutiva y ordena los completados más recientes primero', () => {
    let p = progresoVacio();
    p = alternarTemaCompletado(p, 't-1', '2026-12-02T10:00:00.000Z');
    p = alternarTemaCompletado(p, 't-2', '2026-12-03T15:00:00.000Z');
    p = alternarTemaCompletado(p, 't-3', '2026-12-04T09:00:00.000Z');

    const actividad = calcularActividadEstudio(p, '2026-12-04T18:00:00.000Z');
    expect(actividad.rachaDias).toBe(3);
    expect(actividad.diasActivos).toBe(3);
    expect(actividad.recientes.map((r) => r.temaId)).toEqual(['t-3', 't-2', 't-1']);
  });

  it('devuelve racha 0 si el último estudio fue hace más de un día', () => {
    const p = alternarTemaCompletado(progresoVacio(), 't-1', '2026-11-20T10:00:00.000Z');
    const actividad = calcularActividadEstudio(p, '2026-12-04T18:00:00.000Z');
    expect(actividad.rachaDias).toBe(0);
    expect(actividad.diasActivos).toBe(1);
  });
});
