export const SITE = {
  name: 'Сергей Скоромник',
  title: 'Сергей Скоромник — frontend-разработчик',
  titleTemplate: '%s | Сергей Скоромник',
  description:
    'Портфолио frontend-разработчика: React, Next.js, TypeScript, AI-first подход. Коммерческие проекты и пет-проекты на актуальном стеке.',
  locale: 'ru_RU',
  lang: 'ru',
  // Публикуется как static export в project-сайт GitHub Pages; тот же basePath — в next.config.ts
  basePath: '/portfolio',
  // Задайте NEXT_PUBLIC_SITE_URL в .env.production — используется для OpenGraph/canonical
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://slav468.github.io/portfolio',
} as const;

/**
 * Адрес файла из /public. next/link подставляет basePath сам только для
 * маршрутов; для `<a>`, `src` и CSS `url()` — только так.
 */
export function withBasePath(path: string): string {
  return `${SITE.basePath}${path}`;
}
