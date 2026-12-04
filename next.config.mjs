// Configuración de Next.js para ML-ING.
// - Export estático (output: 'export'): el sitio es contenido + progreso local-first.
// - Soporte opcional de NEXT_PUBLIC_BASE_PATH para despliegues bajo subruta
//   (por ejemplo GitHub Pages: /ml-ing). En local queda vacío.
// - Plugin de StyleX (@stylexswc/nextjs-plugin) para compilar stylex.create() del
//   código propio; Astryx se consume precompilado y nunca apunta a node_modules.
//   Ruta webpack: scripts con --webpack y carrier CSS en el layout raíz.
import stylexPlugin from '@stylexswc/nextjs-plugin';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, '') || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  ...(basePath ? {basePath} : {}),
  images: {unoptimized: true},
  experimental: {
    optimizePackageImports: ['@astryxdesign/core'],
  },
};

export default stylexPlugin({
  dev: process.env.NODE_ENV === 'development',
})(nextConfig);
