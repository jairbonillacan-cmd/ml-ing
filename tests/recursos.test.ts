// Pruebas de la biblioteca de recursos (/recursos): deduplicación por URL,
// consistencia con la regla de licencia de schema.ts, facetas y filtrado.
import {describe, it, expect} from 'vitest';
import {
  construirBiblioteca,
  filtrarBiblioteca,
  gruposDeFiltro,
  seleccionVacia,
} from '../src/content/recursos';
import {esLicenciaNoDeclarada} from '../src/content/schema';
import {getCatalogo} from '../src/content/load';

describe('biblioteca de recursos sobre el catálogo real', () => {
  const catalogo = getCatalogo();
  const biblioteca = construirBiblioteca(catalogo);
  const grupos = gruposDeFiltro(biblioteca);

  it('deduplica recursos por URL y conserva todas sus apariciones', () => {
    const urls = biblioteca.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(biblioteca.length).toBeGreaterThan(0);
    for (const entrada of biblioteca) {
      expect(entrada.apariciones.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('refleja exactamente la regla esLicenciaNoDeclarada de schema.ts', () => {
    const porUrl = new Map(biblioteca.map((e) => [e.url, e]));
    for (const {tema} of catalogo.todosLosTemas()) {
      for (const recurso of tema.recursos) {
        const entrada = porUrl.get(recurso.url);
        expect(entrada).toBeDefined();
        // Si alguna aparición tiene licencia declarada, soloEnlace pasa a false.
        if (!esLicenciaNoDeclarada(recurso.license)) {
          expect(entrada!.soloEnlace).toBe(false);
        }
      }
    }
  });

  it('construye los cinco grupos de facetas esperados', () => {
    expect(grupos.map((g) => g.id)).toEqual(['areas', 'kinds', 'roles', 'accesos', 'idiomas']);
    for (const grupo of grupos) {
      expect(grupo.opciones.length).toBeGreaterThan(0);
    }
  });

  it('sin filtros ni texto devuelve toda la biblioteca', () => {
    expect(filtrarBiblioteca(biblioteca, seleccionVacia(), '')).toHaveLength(biblioteca.length);
  });

  it('filtra por texto sin distinguir tildes ni mayúsculas', () => {
    const primera = biblioteca[0];
    const palabra = primera.titulo.split(/\s+/)[0];
    const resultado = filtrarBiblioteca(biblioteca, seleccionVacia(), palabra.toUpperCase());
    expect(resultado.some((e) => e.url === primera.url)).toBe(true);
  });

  it('aplica OR dentro de una faceta y AND entre facetas distintas', () => {
    const conTipo = biblioteca.find((e) => e.kind && e.access);
    expect(conTipo).toBeDefined();
    const seleccion = {
      ...seleccionVacia(),
      kinds: [conTipo!.kind!],
      accesos: [conTipo!.access!],
    };
    const resultado = filtrarBiblioteca(biblioteca, seleccion, '');
    expect(resultado.length).toBeGreaterThan(0);
    for (const entrada of resultado) {
      expect(entrada.kind).toBe(conTipo!.kind);
      expect(entrada.access).toBe(conTipo!.access);
    }

    // OR dentro de una faceta con dos valores
    const seleccionOr = {
      ...seleccionVacia(),
      roles: ['summary', 'depth'],
    };
    const resultadoOr = filtrarBiblioteca(biblioteca, seleccionOr, '');
    for (const entrada of resultadoOr) {
      expect(entrada.roles.includes('summary') || entrada.roles.includes('depth')).toBe(true);
    }
  });
});
