// Funciones puras de búsqueda por texto sobre el catálogo.
//
// Dos usos:
//  - En el build (Server Component de /buscar): `construirIndiceBusqueda`
//    reduce el catálogo a una estructura compacta y serializable que se pasa
//    como props al componente de cliente.
//  - En el cliente: `prepararIndice` + `buscarEnIndice` responden a cada
//    pulsación de tecla (se combinan con `useDeferredValue` en la página).
//
// Este módulo NO importa nada en runtime (solo tipos, que se borran al
// compilar): así el cliente reutiliza la búsqueda sin arrastrar el loader
// del catálogo ni el esquema Zod.
import type {Catalogo} from './load';

// ── Normalización de texto ───────────────────────────────────────────────────
// Minúsculas y sin tildes: "ingenería" no existe, pero "ingenieria" debe
// encontrar "Ingeniería". LatAm suele escribir sin acentos.

export function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/** Palabras de la consulta: separadas por espacios y puntuación básica. */
export function palabrasDeConsulta(consulta: string): string[] {
  return normalizarTexto(consulta)
    .split(/[\s,;:.!?¡¿()"']+/)
    .filter((p) => p.length > 0);
}

// ── Estructuras serializables (build → cliente) ─────────────────────────────

export interface CampoIndice {
  /** Etiqueta corta en español para contexto (no se muestra hoy, deja trazable el índice). */
  etiqueta: string;
  texto: string;
}

export interface DocBusqueda {
  /** 'tema:<id>' o 'recurso:<url>' (la url puede ser larga; sirve de clave estable). */
  id: string;
  tipo: 'tema' | 'recurso';
  titulo: string;
  /** Ubicación corta para mostrar: "Ruta · Módulo" (tema) o proveedor (recurso). */
  ubicacion: string;
  /** Enlace interno directo al tema donde vive (o aparece por primera vez). */
  href: string;
  /**
   * Campos donde se busca, en orden; el primero es siempre el título.
   * El fragmento del resultado se extrae de los campos 1..n para no repetir
   * el título que ya se muestra.
   */
  campos: CampoIndice[];
}

export interface IndiceBusqueda {
  docs: DocBusqueda[];
}

export interface DocPreparado {
  doc: DocBusqueda;
  tituloNormalizado: string;
  camposNormalizados: string[];
}

export interface IndicePreparado {
  docs: DocPreparado[];
}

export interface ResultadoBusqueda {
  doc: DocBusqueda;
  /** Fragmento del campo que coincidió, con elipses si fue recortado. */
  fragmento: string;
  puntaje: number;
}

// ── Construcción del índice (solo servidor / build) ──────────────────────────

/**
 * Reduce el catálogo a documentos de búsqueda:
 *  - un doc por tema (título, resumen, ideas clave, ruta, módulo);
 *  - un doc por recurso DEDUPLICADO por URL (título, proveedor, descripción,
 *    nota, por dónde entrar y nombres de ruta/módulo donde aparece).
 * No asume cuántas rutas, módulos o temas hay.
 */
/** Quita marcas básicas de Markdown para que los fragmentos se lean limpios. */
export function limpiarMarkdownSimple(texto: string): string {
  return texto
    .replace(/```[a-zA-Z0-9_+-]*\n?/g, ' ')
    .replace(/```/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function construirIndiceBusqueda(catalogo: Catalogo): IndiceBusqueda {
  const docs: DocBusqueda[] = [];

  for (const {tema, modulo, ruta} of catalogo.todosLosTemas()) {
    docs.push({
      id: `tema:${tema.id}`,
      tipo: 'tema',
      titulo: tema.titulo,
      ubicacion: `${ruta.nombre} · ${modulo.nombre}`,
      href: `/temas/${tema.id}`,
      campos: [
        {etiqueta: 'título', texto: tema.titulo},
        {etiqueta: 'resumen', texto: limpiarMarkdownSimple(tema.resumen)},
        ...tema.ideasClave.map((idea) => ({etiqueta: 'idea clave', texto: idea})),
        {etiqueta: 'ruta', texto: ruta.nombre},
        {etiqueta: 'módulo', texto: modulo.nombre},
      ],
    });
  }

  // Recursos deduplicados por URL: se indexan una vez, con las ubicaciones
  // (rutas y módulos) de todas sus apariciones.
  const porUrl = new Map<string, DocBusqueda>();
  for (const {tema, modulo, ruta} of catalogo.todosLosTemas()) {
    for (const recurso of tema.recursos) {
      let doc = porUrl.get(recurso.url);
      if (!doc) {
        doc = {
          id: `recurso:${recurso.url}`,
          tipo: 'recurso',
          titulo: recurso.titulo,
          ubicacion: recurso.provider ?? '',
          href: `/temas/${tema.id}`,
          campos: [
            {etiqueta: 'título', texto: recurso.titulo},
          ],
        };
        if (recurso.provider) {
          doc.campos.push({etiqueta: 'proveedor', texto: recurso.provider});
        }
        if (recurso.descripcion) {
          doc.campos.push({etiqueta: 'descripción', texto: recurso.descripcion});
        }
        if (recurso.notes) {
          doc.campos.push({etiqueta: 'nota', texto: recurso.notes});
        }
        if (recurso.entryPoints) {
          doc.campos.push({etiqueta: 'por dónde entrar', texto: recurso.entryPoints});
        }
        porUrl.set(recurso.url, doc);
        docs.push(doc);
      }
      // Nombres de ruta y módulo donde aparece (sin duplicar textos iguales:
      // un mismo módulo puede aparecer dos veces si dos temas lo referencian).
      for (const texto of [ruta.nombre, modulo.nombre]) {
        const yaEsta = doc.campos.some(
          (c) => c.etiqueta === 'aparece en' && c.texto === texto,
        );
        if (!yaEsta) {
          doc.campos.push({etiqueta: 'aparece en', texto});
        }
      }
    }
  }

  return {docs};
}

// ── Preparación del índice en cliente (memoizada por la página) ─────────────

/** Normaliza una sola vez los campos de cada doc (costo O(corpus), no O(tecla)). */
export function prepararIndice(indice: IndiceBusqueda): IndicePreparado {
  return {
    docs: indice.docs.map((doc) => ({
      doc,
      tituloNormalizado: normalizarTexto(doc.campos[0]?.texto ?? doc.titulo),
      camposNormalizados: doc.campos.map((c) => normalizarTexto(c.texto)),
    })),
  };
}

// ── Búsqueda ─────────────────────────────────────────────────────────────────

/** Todas las palabras deben aparecer en algún campo (AND entre palabras). */
function docCoincide(preparado: DocPreparado, palabras: string[]): boolean {
  return palabras.every((palabra) =>
    preparado.camposNormalizados.some((campo) => campo.includes(palabra)),
  );
}

function puntajeDe(preparado: DocPreparado, palabras: string[]): number {
  let puntaje = 0;
  for (const palabra of palabras) {
    puntaje += preparado.tituloNormalizado.includes(palabra) ? 3 : 1;
  }
  return puntaje;
}

/**
 * Extrae de `texto` un fragmento de ≈`radio`*2 caracteres alrededor de la
 * primera palabra de la consulta que aparezca, conservando el texto ORIGINAL
 * (con sus tildes). '' si ninguna palabra coincide.
 */
export function extraerFragmento(texto: string, palabras: string[], radio = 70): string {
  if (palabras.length === 0 || texto.length === 0) return '';

  // Plegado conservando el mapa índice-plegado → índice original (por code point).
  const original: string[] = Array.from(texto);
  const plegado: string[] = [];
  const mapa: number[] = [];
  original.forEach((caracter, i) => {
    for (const c of normalizarTexto(caracter)) {
      plegado.push(c);
      mapa.push(i);
    }
  });
  const textoPlegado = plegado.join('');

  let inicioPlegado = -1;
  let longitudCoincidencia = 0;
  for (const palabra of palabras) {
    const pos = textoPlegado.indexOf(palabra);
    if (pos >= 0) {
      inicioPlegado = pos;
      longitudCoincidencia = palabra.length;
      break;
    }
  }
  if (inicioPlegado < 0) return '';

  const finPlegado = Math.min(inicioPlegado + longitudCoincidencia, plegado.length);
  const centro = mapa[Math.max(0, Math.min(inicioPlegado, mapa.length - 1))];
  const desde = Math.max(0, centro - radio);
  const indiceFin = mapa[Math.max(0, Math.min(finPlegado - 1, mapa.length - 1))];
  const hasta = Math.min(original.length, indiceFin + 1 + radio);

  const fragmento = original.slice(desde, hasta).join('');
  const prefijo = desde > 0 ? '…' : '';
  const sufijo = hasta < original.length ? '…' : '';
  return `${prefijo}${fragmento}${sufijo}`;
}

/**
 * Busca en el índice preparado. Determinista: puntaje descendente (coincidir
 * en el título pesa más) y, a igual puntaje, el orden del catálogo.
 * Devuelve TODOS los coincidentes; la paginación ("mostrar más") es de la UI.
 */
export function buscarEnIndice(indice: IndicePreparado, consulta: string): ResultadoBusqueda[] {
  const palabras = palabrasDeConsulta(consulta);
  if (palabras.length === 0) return [];

  const resultados: {resultado: ResultadoBusqueda; orden: number}[] = [];
  indice.docs.forEach((preparado, orden) => {
    if (!docCoincide(preparado, palabras)) return;
    // Fragmento: primer campo que NO es el título (índice 0) y coincidió;
    // si solo coincidió el título, se muestra este.
    let fragmento = '';
    for (let i = 1; i < preparado.camposNormalizados.length; i++) {
      fragmento = extraerFragmento(preparado.doc.campos[i].texto, palabras);
      if (fragmento !== '') break;
    }
    if (fragmento === '') {
      fragmento = extraerFragmento(preparado.doc.campos[0]?.texto ?? '', palabras);
    }
    resultados.push({
      resultado: {doc: preparado.doc, fragmento, puntaje: puntajeDe(preparado, palabras)},
      orden,
    });
  });

  return resultados
    .sort((a, b) => b.resultado.puntaje - a.resultado.puntaje || a.orden - b.orden)
    .map((r) => r.resultado);
}
