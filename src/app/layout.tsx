// Layout raíz: HTML en español, estilos base de Astryx, carrier CSS de
// StyleX (ruta webpack) y el marco de navegación con ruta activa en temas.
import type {Metadata, Viewport} from 'next';
import './globals.css';
import '@stylexswc/webpack-plugin/stylex.css';
import {Providers} from './providers';
import {AppFrame, type SeccionNav} from '@/components/AppFrame';
import {getCatalogo} from '@/content/load';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(baseUrl ? {metadataBase: new URL(baseUrl)} : {}),
  title: {
    default: 'ML-ING — Ingeniería de Software, ML e IA en español',
    template: '%s | ML-ING',
  },
  description:
    'Aprende Ingeniería de Software, Machine Learning e IA: cada tema como síntesis en español, con práctica autoevaluable y enlaces verificados para profundizar en fuentes universitarias.',
  openGraph: {
    type: 'website',
    locale: 'es_LA',
    siteName: 'ML-ING',
    title: 'ML-ING — Ingeniería de Software, ML e IA en español',
    description:
      'Rutas estructuradas en español con síntesis propia, práctica y fuentes universitarias verificadas.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  const catalogo = getCatalogo();
  const secciones: SeccionNav[] = catalogo.areas
    .map((area) => ({
      titulo: area.nombre,
      rutas: area.pathIds.flatMap((pathId) => {
        const ruta = catalogo.rutaPorId.get(pathId);
        return ruta
          ? [{id: ruta.id, nombre: ruta.nombre, href: `/rutas/${ruta.id}`}]
          : [];
      }),
    }))
    .filter((seccion) => seccion.rutas.length > 0);

  const temaARuta: Record<string, string> = {};
  for (const [temaId, ubicacion] of catalogo.temaPorId) {
    temaARuta[temaId] = ubicacion.ruta.id;
  }

  return (
    <html lang="es">
      <body>
        <Providers>
          <AppFrame secciones={secciones} temaARuta={temaARuta}>
            {children}
          </AppFrame>
        </Providers>
      </body>
    </html>
  );
}
