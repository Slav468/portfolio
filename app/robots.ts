import type { MetadataRoute } from 'next';
import { SITE } from '@/shared/config';

// Статический экспорт превращает этот файл в /robots.txt на GitHub Pages
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
