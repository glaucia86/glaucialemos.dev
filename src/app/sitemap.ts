import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { languages, pageUrl, publicWorlds } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return publicWorlds.flatMap(world => locales.map(lang => ({
    url: pageUrl(lang, world), alternates: { languages: languages(world) },
  })));
}
