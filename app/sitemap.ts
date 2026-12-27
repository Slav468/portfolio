import type { MetadataRoute } from 'next';
import { projects } from '@/entities/project';
import { ROUTES, SITE } from '@/shared/config';

// Статический экспорт превращает этот файл в /sitemap.xml на GitHub Pages
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: Array<{ route: string; priority: number }> = [
    { route: ROUTES.home, priority: 1 },
    { route: ROUTES.about, priority: 0.8 },
    { route: ROUTES.projects, priority: 0.8 },
    { route: ROUTES.contact, priority: 0.6 },
  ];

  return [
    ...staticRoutes.map(({ route, priority }) => ({
      url: `${SITE.url}${route}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority,
    })),
    ...projects.map((project) => ({
      url: `${SITE.url}${ROUTES.project(project.slug)}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
