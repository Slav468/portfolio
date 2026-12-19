import type { NextConfig } from 'next';
import { SITE } from './src/shared/config/site';

const nextConfig: NextConfig = {
  // Статический экспорт в out/ для GitHub Pages (project-сайт → basePath)
  output: 'export',
  basePath: SITE.basePath,
  reactStrictMode: true,
  turbopack: {
    // SVG импортируются как React-компоненты (см. src/shared/types/svg.d.ts)
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
};

export default nextConfig;
