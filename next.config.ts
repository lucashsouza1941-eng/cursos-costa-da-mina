import type { NextConfig } from 'next';

// Exportação estática para o GitHub Pages.
// BASE_PATH vem do workflow de publicação (ex.: "/cursos-costa-da-mina").
const basePath = (process.env.BASE_PATH ?? '').replace(/\/$/, '');

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default config;
