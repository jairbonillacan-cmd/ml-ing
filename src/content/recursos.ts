// Funciones puras de selección para la biblioteca de recursos (/recursos).
//
// Dos usos:
//  - En el build (Server Component de /recursos): `construirBiblioteca` y
//    `gruposDeFiltro` reducen el catálogo a estructuras compactas y
//    serializables que se pasan como props al componente de cliente.
//  - En el cliente: `filtrarBiblioteca` aplica los filtros facetados y el
//    texto de búsqueda (combinado con `useDeferredValue` en la página).
//
// Este módulo no importa el loader ni el esquema en runtime (solo tipos,
// que se borran al compilar): así el cliente reutiliza el filtrado sin
// arrastrar fs ni Zod. Del esquema refleja como helpers locales las reglas
// que necesita (solo-enlace) y las pruebas las cruzan contra las originales
// sobre el catálogo real; la normalización de texto se comparte con
// busqueda.ts, que tampoco arrastra dependencias.
import type {Catalogo} from './load';
import type {RecursoAccess, RecursoKind, RecursoRole, Idioma} from './schema';
import {normalizarTexto} from './busqueda';

// ── Etiquetas de UI propias de la biblioteca ─────────────────────────────────
// Las etiquetas de kind/access/rol ya existen en schema.ts (KIND_ETIQUETAS,
// ACCESS_ETIQUETAS, ROLE_ETIQUETAS): las resuelve la página de servidor y las
// pasa como props. Aquí solo viven las que el esquema no trae.

export const IDIOMA_ETIQUETAS: Record<Idioma, string> = {
  es: 'Español',
  en: 'Inglés',
  otro: 'Otro idioma',
};

export const VERIFICACION_ETIQUETAS: Record<
  'verified' | 'partial' | 'unverified',
  string
> = {
  verified: 'Enlace verificado',
  partial: 'Verificación parcial',
  unverified: 'Sin verificar',
};

export const VERIFICACION_VARIANTES: Record<
  'verified' | 'partial' | 'unverified',
  'success' | 'info' | 'warning'
> = {
  verified: 'success',
  partial: 'info',
  unverified: 'warning',
};

// ── Regla de licencia (reflejo local de esLicenciaNoDeclarada de schema.ts) ──
// D5: licencia no declarada / todos los derechos → el recurso SOLO se enlaza.
// Las pruebas verifican que este reflejo coincide con el original en todo el
// catálogo real; si schema.ts cambia la regla, tsc o las pruebas lo detectan.

function licenciaNoDeclarada(licencia?: {spdx: string}): boolean {
  if (!licencia) return true;
  const texto = licencia.spdx.trim().toLowerCase();
  return (
    texto === 'no declarada' ||
    texto.includes('todos los derechos') ||
    texto.includes('all rights')
  );
}

// ── Estructuras serializables (build → cliente) ─────────────────────────────

export interface AparicionEntrada {
  temaId: string;
  temaTitulo: string;
  moduloNombre: string;
  rutaId: string;
  rutaNombre: string;
  areaId: string;
  areaNombre: string;
}

/** Un recurso deduplicado por URL, con todas sus apariciones en el catálogo. */
export interface EntradaBiblioteca {
  url: string;
  titulo: string;
  provider?: string;
  kind?: RecursoKind;
  access?: RecursoAccess;
  idioma?: Idioma;
  roles: RecursoRole[];
  /** SPDX de la licencia, solo si hay licencia declarada (no "no declarada"). */
  licencia?: string;
  /** Regla D5: sin licencia declarada → solo enlace, nunca se copia. */
  soloEnlace: boolean;
  verificacion: 'verified' | 'partial' | 'unverified';
  entryPoints?: string;
  descripcion?: string;
  notas?: string;
  apariciones: AparicionEntrada[];
}

export type FacetId = 'areas' | 'kinds' | 'accesos' | 'roles' | 'idiomas';

export interface OpcionFiltro {
  valor: string;
  /** Etiqueta resuelta en el build cuando viene de los datos (áreas). */
  etiqueta?: string;
  /** Cuántas entradas de la biblioteca tienen este valor (0 = sin datos). */
  conteo: number;
}

export interface GrupoFiltro {
  id: FacetId;
  etiqueta: string;
  opciones: OpcionFiltro[];
}

export type SeleccionFiltros = Record<FacetId, string[]>;

// Valores canónicos de las facetas con enums cerrados. Se tipan contra los
// tipos de schema.ts: si un enum cambia allí, tsc rompe aquí (sin duplicar
// etiquetas: esas las resuelve la página desde KIND/ACCESS/ROLE_ETIQUETAS).
const KIND_VALORES: RecursoKind[] = [
  'course-video',
  'course-notes',
  'open-book',
  'interactive',
  'bootcamp',
  'docs',
];
const ROLE_VALORES: RecursoRole[] = ['summary', 'practice', 'depth'];
const ACCESS_VALORES: RecursoAccess[] = ['free', 'free-account', 'paid-cert', 'paid'];
const IDIOMA_VALORES: Idioma[] = ['es', 'en', 'otro'];

const FACETS: {id: FacetId; etiqueta: string}[] = [
  {id: 'areas', etiqueta: 'Área'},
  {id: 'kinds', etiqueta: 'Tipo'},
  {id: 'roles', etiqueta: 'Rol'},
  {id: 'accesos', etiqueta: 'Acceso'},
  {id: 'idiomas', etiqueta: 'Idioma'},
];

export function seleccionVacia(): SeleccionFiltros {
  return {areas: [], kinds: [], roles: [], accesos: [], idiomas: []};
}

// ── Construcción de la biblioteca (solo servidor / build) ────────────────────

function verificacionMasFuerte(
  a: 'verified' | 'partial' | 'unverified',
  b: 'verified' | 'partial' | 'unverified',
): 'verified' | 'partial' | 'unverified' {
  const peso = {verified: 2, partial: 1, unverified: 0} as const;
  return peso[a] >= peso[b] ? a : b;
}

/**
 * Todos los recursos de profundización del catálogo, deduplicados por URL.
 * Cada entrada acumula dónde aparece (área → ruta → módulo → tema) y toma
 * el primer valor definido de los campos opcionales; la verificación agrega
 * el estado más fuerte (una URL verificada en un tema cuenta como verificada).
 * No asume cuántas rutas, módulos o temas hay.
 */
export function construirBiblioteca(catalogo: Catalogo): EntradaBiblioteca[] {
  const areaDeRuta = (rutaId: string) => catalogo.areaDeRuta.get(rutaId);

  const porUrl = new Map<string, EntradaBiblioteca>();
  const orden: string[] = [];

  for (const {tema, modulo, ruta} of catalogo.todosLosTemas()) {
    const area = areaDeRuta(ruta.id);
    for (const recurso of tema.recursos) {
      let entrada = porUrl.get(recurso.url);
      if (!entrada) {
        entrada = {
          url: recurso.url,
          titulo: recurso.titulo,
          provider: recurso.provider,
          kind: recurso.kind,
          access: recurso.access,
          idioma: recurso.idioma,
          roles: [...(recurso.roles ?? [])],
          licencia: !licenciaNoDeclarada(recurso.license)
            ? recurso.license!.spdx
            : undefined,
          soloEnlace: licenciaNoDeclarada(recurso.license),
          verificacion: recurso.verification?.status ?? 'unverified',
          entryPoints: recurso.entryPoints,
          descripcion: recurso.descripcion,
          notas: recurso.notes,
          apariciones: [],
        };
        porUrl.set(recurso.url, entrada);
        orden.push(recurso.url);
      } else {
        // Mismo URL en otro tema: el primer valor definido gana en los
        // campos descriptivos; roles se unen; verificación, la más fuerte.
        entrada.provider = entrada.provider ?? recurso.provider;
        entrada.kind = entrada.kind ?? recurso.kind;
        entrada.access = entrada.access ?? recurso.access;
        entrada.idioma = entrada.idioma ?? recurso.idioma;
        for (const rol of recurso.roles ?? []) {
          if (!entrada.roles.includes(rol)) entrada.roles.push(rol);
        }
        if (!entrada.licencia && !licenciaNoDeclarada(recurso.license)) {
          entrada.licencia = recurso.license!.spdx;
          entrada.soloEnlace = false;
        }
        entrada.verificacion = verificacionMasFuerte(
          entrada.verificacion,
          recurso.verification?.status ?? 'unverified',
        );
        entrada.entryPoints = entrada.entryPoints ?? recurso.entryPoints;
        entrada.descripcion = entrada.descripcion ?? recurso.descripcion;
        entrada.notas = entrada.notas ?? recurso.notes;
      }
      const yaAparece = entrada.apariciones.some((a) => a.temaId === tema.id);
      if (!yaAparece) {
        entrada.apariciones.push({
          temaId: tema.id,
          temaTitulo: tema.titulo,
          moduloNombre: modulo.nombre,
          rutaId: ruta.id,
          rutaNombre: ruta.nombre,
          areaId: area?.id ?? '',
          areaNombre: area?.nombre ?? '',
        });
      }
    }
  }

  return orden.map((url) => porUrl.get(url)!);
}

// ── Facetas disponibles (build; conteos sobre la biblioteca completa) ────────

/**
 * Grupos de filtros con conteo de entradas por opción, tomados sobre la
 * biblioteca completa (estables: no se recalculan al filtrar).
 *
 * - Áreas: solo las que aparecen en los datos, en su orden del catálogo, con
 *   etiqueta resuelta en el build.
 * - Facetas de enums cerrados (tipo, rol, acceso, idioma): siempre las
 *   opciones canónicas en orden; conteo 0 si ningún recurso lo usa (la UI
 *   las muestra deshabilitadas). Así el panel de filtros no cambia de forma
 *   cuando llegue el catálogo grande.
 */
export function gruposDeFiltro(biblioteca: EntradaBiblioteca[]): GrupoFiltro[] {
  const conteos: Record<FacetId, Map<string, {conteo: number; etiqueta?: string}>> = {
    areas: new Map(),
    kinds: new Map(),
    roles: new Map(),
    accesos: new Map(),
    idiomas: new Map(),
  };

  const contar = (facet: FacetId, valor: string, etiqueta?: string) => {
    const actual = conteos[facet].get(valor);
    if (actual) {
      actual.conteo += 1;
    } else {
      conteos[facet].set(valor, {conteo: 1, etiqueta});
    }
  };

  for (const entrada of biblioteca) {
    // Un área cuenta una sola vez por entrada aunque el recurso aparezca
    // dos veces en ella.
    const areasVistas = new Set<string>();
    for (const aparicion of entrada.apariciones) {
      if (aparicion.areaId && !areasVistas.has(aparicion.areaId)) {
        areasVistas.add(aparicion.areaId);
        contar('areas', aparicion.areaId, aparicion.areaNombre);
      }
    }
    if (entrada.kind) contar('kinds', entrada.kind);
    for (const rol of entrada.roles) contar('roles', rol);
    if (entrada.access) contar('accesos', entrada.access);
    if (entrada.idioma) contar('idiomas', entrada.idioma);
  }

  const valoresOrdenados: Record<FacetId, string[]> = {
    areas: Array.from(conteos.areas.keys()),
    kinds: KIND_VALORES,
    roles: ROLE_VALORES,
    accesos: ACCESS_VALORES,
    idiomas: IDIOMA_VALORES,
  };

  return FACETS.map(({id, etiqueta}) => ({
    id,
    etiqueta,
    opciones: valoresOrdenados[id].map((valor) => {
      const info = conteos[id].get(valor);
      return {valor, etiqueta: info?.etiqueta, conteo: info?.conteo ?? 0};
    }),
  }));
}

// ── Filtrado (cliente; puro y sin estado) ────────────────────────────────────

/** Texto donde busca el cuadro de la biblioteca (incluye dónde aparece). */
function textoDeBusqueda(entrada: EntradaBiblioteca): string {
  return [
    entrada.titulo,
    entrada.provider,
    entrada.descripcion,
    entrada.entryPoints,
    entrada.notas,
    entrada.licencia,
    ...entrada.apariciones.map(
      (a) => `${a.temaTitulo} ${a.moduloNombre} ${a.rutaNombre} ${a.areaNombre}`,
    ),
  ]
    .filter(Boolean)
    .join('\n');
}

/**
 * Aplica la selección facetada y el texto. Dentro de una faceta los valores
 * se suman (OR); entre facetas se exigen todos (AND); una faceta sin
 * selección no restringe. El texto es insensible a tildes y mayúsculas y
 * todas sus palabras deben aparecer (AND entre palabras).
 */
export function filtrarBiblioteca(
  biblioteca: EntradaBiblioteca[],
  seleccion: SeleccionFiltros,
  texto: string,
): EntradaBiblioteca[] {
  const palabras = texto
    .split(/[\s,;:.!?¡¿()"']+/)
    .filter((p) => p.trim().length > 0)
    .map((p) => normalizarTexto(p));

  const coincideTexto = (entrada: EntradaBiblioteca): boolean => {
    if (palabras.length === 0) return true;
    const pajar = normalizarTexto(textoDeBusqueda(entrada));
    return palabras.every((p) => pajar.includes(p));
  };

  const coincideFaceta = (
    valoresEntrada: string[],
    seleccionados: string[],
  ): boolean => {
    if (seleccionados.length === 0) return true;
    return seleccionados.some((s) => valoresEntrada.includes(s));
  };

  return biblioteca.filter((entrada) => {
    if (!coincideTexto(entrada)) return false;
    if (
      !coincideFaceta(
        entrada.apariciones.map((a) => a.areaId),
        seleccion.areas,
      )
    )
      return false;
    if (!coincideFaceta(entrada.kind ? [entrada.kind] : [], seleccion.kinds))
      return false;
    if (!coincideFaceta(entrada.roles, seleccion.roles)) return false;
    if (!coincideFaceta(entrada.access ? [entrada.access] : [], seleccion.accesos))
      return false;
    if (!coincideFaceta(entrada.idioma ? [entrada.idioma] : [], seleccion.idiomas))
      return false;
    return true;
  });
}
