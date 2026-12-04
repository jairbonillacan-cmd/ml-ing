// Layout raíz: HTML en español, estilos base de Astryx, carrier CSS de
// StyleX (ruta webpack), paleta de comandos global y marco de navegación.
import type {Metadata, Viewport} from 'next';
import './globals.css';
import '@stylexswc/webpack-plugin/stylex.css';
import {Providers} from './providers';
import {AppFrame, type SeccionNav} from '@/components/AppFrame';
import type {ComandoRutaResumen, ComandoTemaResumen} from '@/components/PaletaComandos';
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
      'Rutas estructuradas en español con síntesis propia, práctica interactiva y fuentes universitarias verificadas.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
};

const ETIQUETAS_CORTAS_NAV: Record<string, string> = {
  'ruta-ml-ia-programadores': 'ML e IA para programadores',
  'ruta-ia-clasica-refuerzo': 'IA clásica y refuerzo',
  'ruta-llms-avanzados': 'LLMs avanzados',
  'ruta-ingenieria-software': 'Ingeniería de Software',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  const catalogo = getCatalogo();
  const secciones: SeccionNav[] = [
    {
      titulo: 'Rutas',
      rutas: catalogo.rutas.map((ruta) => ({
        id: ruta.id,
        nombre: ETIQUETAS_CORTAS_NAV[ruta.id] ?? ruta.nombre,
        href: `/rutas/${ruta.id}`,
        temaIds: ruta.modulos.flatMap((m) => m.temas.map((t) => t.id)),
      })),
    },
  ];

  const temaARuta: Record<string, string> = {};
  for (const [temaId, ubicacion] of catalogo.temaPorId) {
    temaARuta[temaId] = ubicacion.ruta.id;
  }

  const comandosRutas: ComandoRutaResumen[] = catalogo.rutas.map((ruta) => ({
    id: ruta.id,
    nombre: ruta.nombre,
    areaNombre: catalogo.areaDeRuta.get(ruta.id)?.nombre ?? '',
    totalTemas: ruta.modulos.reduce((n, m) => n + m.temas.length, 0),
  }));

  const comandosTemas: ComandoTemaResumen[] = catalogo.todosLosTemas().map(({tema, modulo, ruta}) => ({
    id: tema.id,
    titulo: tema.titulo,
    rutaNombre: ruta.nombre,
    moduloNombre: modulo.nombre,
  }));

  return (
    <html lang="es">
      <body>
        <Providers>
          <AppFrame
            secciones={secciones}
            temaARuta={temaARuta}
            comandosRutas={comandosRutas}
            comandosTemas={comandosTemas}
          >
            {children}
          </AppFrame>
        </Providers>
      </body>
    </html>
  );
}
