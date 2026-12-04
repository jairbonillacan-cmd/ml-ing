// Sitemap generado en el build estático con todas las vistas y temas.
import type {MetadataRoute} from 'next';
import {getCatalogo} from '@/content/load';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ml-ing.local').replace(/\/$/, '');
  const catalogo = getCatalogo();
  const ahora = new Date();

  const paginas: MetadataRoute.Sitemap = [
    {url: `${baseUrl}/`, lastModified: ahora, priority: 1},
    {url: `${baseUrl}/estudiar`, lastModified: ahora, priority: 0.9},
    {url: `${baseUrl}/buscar`, lastModified: ahora, priority: 0.7},
    {url: `${baseUrl}/recursos`, lastModified: ahora, priority: 0.8},
  ];

  for (const ruta of catalogo.rutas) {
    paginas.push({
      url: `${baseUrl}/rutas/${ruta.id}`,
      lastModified: ahora,
      priority: 0.9,
    });
  }

  for (const {tema} of catalogo.todosLosTemas()) {
    paginas.push({
      url: `${baseUrl}/temas/${tema.id}`,
      lastModified: ahora,
      priority: 0.8,
    });
  }

  return paginas;
}
