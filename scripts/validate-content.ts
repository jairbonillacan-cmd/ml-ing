// Valida content/ contra el esquema con la misma ruta de código que usa el
// build (src/content/load.ts). Sale con código 1 si algo no cumple.
// Corre con Node >= 22.13 (type stripping nativo): npm run validate-content
import {getCatalogo, ContenidoInvalidoError} from '../src/content/load.ts';

try {
  const catalogo = getCatalogo();
  const rutasDetalle = catalogo.rutas
    .map((ruta) => {
      const temas = ruta.modulos.reduce((n, m) => n + m.temas.length, 0);
      const provisional = ruta.isProvisional ? ' [provisional]' : '';
      return `  - ${ruta.id}${provisional}: ${ruta.modulos.length} módulos, ${temas} temas`;
    })
    .join('\n');
  console.log(`Catálogo válido: ${catalogo.areas.length} áreas, ${catalogo.rutas.length} rutas, ${catalogo.temaPorId.size} temas.`);
  console.log(rutasDetalle);
} catch (error) {
  if (error instanceof ContenidoInvalidoError) {
    console.error(`Contenido inválido: ${error.message}`);
  } else {
    console.error('Error inesperado validando el contenido:', error);
  }
  process.exit(1);
}
