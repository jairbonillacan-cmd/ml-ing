// Pruebas de la lógica pura de progreso: toggle, avances, carga defensiva.
import {describe, it, expect} from 'vitest';
import {
  PROGRESO_VERSION,
  progresoVacio,
  esTemaCompletado,
  alternarTemaCompletado,
  avanceDeTemas,
  avanceDeModulo,
  avanceDeRuta,
  avanceDeRutas,
  siguienteTemaPendiente,
  minutosRestantes,
  combinarProgreso,
  parsearProgreso,
  serializarProgreso,
} from '../src/progress/model';

const AHORA = '2026-12-04T12:00:00.000Z';

describe('estado inicial', () => {
  it('empieza vacío y en la versión actual', () => {
    const estado = progresoVacio();
    expect(estado.version).toBe(PROGRESO_VERSION);
    expect(estado.completados).toEqual({});
    expect(esTemaCompletado(estado, 'tema-x')).toBe(false);
  });
});

describe('alternarTemaCompletado', () => {
  it('marca un tema con la fecha dada', () => {
    const estado = alternarTemaCompletado(progresoVacio(), 'tema-a', AHORA);
    expect(esTemaCompletado(estado, 'tema-a')).toBe(true);
    expect(estado.completados['tema-a'].completadoEn).toBe(AHORA);
    expect(estado.updatedAt).toBe(AHORA);
  });

  it('desmarca en el segundo toggle', () => {
    const marcado = alternarTemaCompletado(progresoVacio(), 'tema-a', AHORA);
    const desmarcado = alternarTemaCompletado(marcado, 'tema-a', '2026-12-05T00:00:00.000Z');
    expect(esTemaCompletado(desmarcado, 'tema-a')).toBe(false);
    expect(desmarcado.updatedAt).toBe('2026-12-05T00:00:00.000Z');
  });

  it('es inmutable: no muta el estado de entrada', () => {
    const original = progresoVacio();
    const nuevo = alternarTemaCompletado(original, 'tema-b', AHORA);
    expect(esTemaCompletado(original, 'tema-b')).toBe(false);
    expect(original).not.toBe(nuevo);
    expect(original.completados).not.toBe(nuevo.completados);
  });
});

describe('avances', () => {
  const estado = (() => {
    let e = progresoVacio();
    for (const id of ['t1', 't3']) e = alternarTemaCompletado(e, id, AHORA);
    return e;
  })();

  it('cuenta completados sobre el total y da ratio 0..1', () => {
    const avance = avanceDeTemas(estado, ['t1', 't2', 't3', 't4']);
    expect(avance).toEqual({completados: 2, total: 4, ratio: 0.5});
  });

  it('ratio 0 cuando no hay temas', () => {
    expect(avanceDeTemas(estado, [])).toEqual({completados: 0, total: 0, ratio: 0});
  });

  it('agrega por módulo, ruta y conjunto de rutas', () => {
    const moduloA = {temas: [{id: 't1'}, {id: 't2'}]};
    const moduloB = {temas: [{id: 't3'}, {id: 't4'}, {id: 't5'}]};
    expect(avanceDeModulo(estado, moduloA)).toEqual({completados: 1, total: 2, ratio: 0.5});
    const ruta = {modulos: [moduloA, moduloB]};
    expect(avanceDeRuta(estado, ruta)).toEqual({completados: 2, total: 5, ratio: 0.4});
    expect(avanceDeRutas(estado, [ruta])).toEqual({completados: 2, total: 5, ratio: 0.4});
  });
});

describe('parsearProgreso (carga defensiva)', () => {
  it('acepta un estado válido', () => {
    const estado = alternarTemaCompletado(progresoVacio(), 'tema-a', AHORA);
    expect(parsearProgreso(JSON.parse(serializarProgreso(estado)))).toEqual(estado);
  });

  it('rechaza null, arrays y no-objetos', () => {
    expect(parsearProgreso(null)).toBeNull();
    expect(parsearProgreso([])).toBeNull();
    expect(parsearProgreso('hola')).toBeNull();
    expect(parsearProgreso(42)).toBeNull();
  });

  it('rechaza otra versión (arrancar limpio, no romper)', () => {
    expect(parsearProgreso({version: 99, updatedAt: AHORA, completados: {}})).toBeNull();
    expect(parsearProgreso({updatedAt: AHORA, completados: {}})).toBeNull();
  });

  it('descarta entradas corruptas sin perder las buenas', () => {
    const bruto = {
      version: 1,
      updatedAt: AHORA,
      completados: {
        'tema-bueno': {completadoEn: AHORA},
        'tema-sin-fecha': {},
        'tema-fecha-basura': {completadoEn: 'no-es-fecha'},
        'tema-null': null,
      },
    };
    const estado = parsearProgreso(bruto);
    expect(estado).not.toBeNull();
    expect(Object.keys(estado!.completados)).toEqual(['tema-bueno']);
  });

  it('la serialización es JSON plano (futura sincronización)', () => {
    const estado = alternarTemaCompletado(progresoVacio(), 'tema-a', AHORA);
    const texto = serializarProgreso(estado);
    expect(() => JSON.parse(texto)).not.toThrow();
    expect(texto).toContain('tema-a');
  });
});

describe('siguienteTemaPendiente, minutosRestantes y combinarProgreso', () => {
  it('encuentra el primer tema sin completar en orden', () => {
    let estado = progresoVacio();
    estado = alternarTemaCompletado(estado, 't1', AHORA);
    expect(siguienteTemaPendiente(estado, ['t1', 't2', 't3'])).toBe('t2');
    estado = alternarTemaCompletado(estado, 't2', AHORA);
    estado = alternarTemaCompletado(estado, 't3', AHORA);
    expect(siguienteTemaPendiente(estado, ['t1', 't2', 't3'])).toBeUndefined();
  });

  it('calcula minutos restantes excluyendo los temas completados', () => {
    const estado = alternarTemaCompletado(progresoVacio(), 't1', AHORA);
    const temas = [
      {id: 't1', minutosEstimados: 60},
      {id: 't2', minutosEstimados: 90},
      {id: 't3'},
    ];
    expect(minutosRestantes(estado, temas)).toBe(90);
  });

  it('combina dos estados sin perder temas y conserva la fecha más temprana', () => {
    let local = progresoVacio();
    local = alternarTemaCompletado(local, 't1', '2026-12-04T12:00:00.000Z');
    local = alternarTemaCompletado(local, 't2', '2026-12-04T15:00:00.000Z');

    let respaldo = progresoVacio();
    respaldo = alternarTemaCompletado(respaldo, 't2', '2026-12-01T08:00:00.000Z');
    respaldo = alternarTemaCompletado(respaldo, 't3', '2026-12-02T09:00:00.000Z');

    const combinado = combinarProgreso(local, respaldo, '2026-12-05T00:00:00.000Z');
    expect(Object.keys(combinado.completados).sort()).toEqual(['t1', 't2', 't3']);
    expect(combinado.completados.t2.completadoEn).toBe('2026-12-01T08:00:00.000Z');
    expect(combinado.updatedAt).toBe('2026-12-05T00:00:00.000Z');
  });
});
