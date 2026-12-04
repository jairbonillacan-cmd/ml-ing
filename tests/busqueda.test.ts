// Pruebas unitarias de la búsqueda por texto sobre el catálogo.
import {describe, it, expect} from 'vitest';
import {
  normalizarTexto,
  palabrasDeConsulta,
  limpiarMarkdownSimple,
  construirIndiceBusqueda,
  prepararIndice,
  extraerFragmento,
  buscarEnIndice,
} from '../src/content/busqueda';
import {getCatalogo} from '../src/content/load';

describe('normalización y consulta', () => {
  it('normaliza mayúsculas y diacríticos', () => {
    expect(normalizarTexto('Ingeniería de Computación y Árboles')).toBe(
      'ingenieria de computacion y arboles',
    );
  });

  it('divide consultas por espacios y puntuación', () => {
    expect(palabrasDeConsulta('  ¿Regresión, logística!  ')).toEqual(['regresion', 'logistica']);
    expect(palabrasDeConsulta('   ')).toEqual([]);
  });

  it('limpia marcas básicas de Markdown para fragmentos legibles', () => {
    const limpio = limpiarMarkdownSimple(
      '### Idea\nUsa **gradiente** con `X @ w`:\n```python\nprint(1)\n```',
    );
    expect(limpio).not.toContain('###');
    expect(limpio).not.toContain('**');
    expect(limpio).not.toContain('```');
    expect(limpio).toContain('gradiente');
    expect(limpio).toContain('X @ w');
  });
});

describe('extraerFragmento', () => {
  it('conserva las tildes originales alrededor de la palabra encontrada', () => {
    const texto = 'La regresión logística estima probabilidades calibradas para clasificación.';
    const frag = extraerFragmento(texto, ['logistica'], 20);
    expect(frag).toContain('logística');
  });

  it('funciona cuando coincide la segunda palabra de la consulta', () => {
    const texto = 'Aquí solo aparece optimización numérica en detalle.';
    const frag = extraerFragmento(texto, ['gradiente', 'optimizacion'], 15);
    expect(frag).toContain('optimización');
  });

  it('devuelve cadena vacía si ninguna palabra coincide', () => {
    expect(extraerFragmento('hola mundo', ['xyz'])).toBe('');
  });
});

describe('índice y búsqueda sobre el catálogo real', () => {
  const catalogo = getCatalogo();
  const indice = prepararIndice(construirIndiceBusqueda(catalogo));

  it('indexa todos los temas y deduplica recursos por URL', () => {
    const temasDocs = indice.docs.filter((d) => d.doc.tipo === 'tema');
    const recursosDocs = indice.docs.filter((d) => d.doc.tipo === 'recurso');
    expect(temasDocs.length).toBe(catalogo.temaPorId.size);
    const urlsUnicas = new Set(
      catalogo.todosLosTemas().flatMap((u) => u.tema.recursos.map((r) => r.url)),
    );
    expect(recursosDocs.length).toBe(urlsUnicas.size);
  });

  it('consulta vacía devuelve lista vacía', () => {
    expect(buscarEnIndice(indice, '')).toEqual([]);
    expect(buscarEnIndice(indice, '   ')).toEqual([]);
  });

  it('encuentra temas sin importar tildes y prioriza coincidencia en título', () => {
    const primerTema = catalogo.todosLosTemas()[0].tema;
    const primeraPalabra = palabrasDeConsulta(primerTema.titulo)[0];
    const resultados = buscarEnIndice(indice, primeraPalabra);
    expect(resultados.length).toBeGreaterThan(0);
    expect(resultados.some((r) => r.doc.id === `tema:${primerTema.id}`)).toBe(true);
    // Los resultados vienen ordenados por puntaje descendente
    for (let i = 1; i < resultados.length; i++) {
      expect(resultados[i - 1].puntaje).toBeGreaterThanOrEqual(resultados[i].puntaje);
    }
  });

  it('exige todas las palabras de la consulta (AND)', () => {
    const resultados = buscarEnIndice(indice, 'modelo zzzzzinexistente999');
    expect(resultados).toEqual([]);
  });
});
