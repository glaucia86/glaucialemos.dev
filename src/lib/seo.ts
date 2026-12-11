import type { Metadata } from 'next';
import { locales, type Locale } from '@/i18n/config';
import { socialLinks } from '@/data/social';
import { book, professionalRole } from '@/data/profile';

export const origin = 'https://glaucialemos.dev';
export const worlds = {
  home: 'earth-observatory', sobre: 'niveora', projetos: 'mars-lab', conteudo: 'lumina',
  eventos: 'earth-orbit', servicos: 'aurelia', 'speaker-kit': 'earth-orbit',
} as const;
export type World = keyof typeof worlds;
export const publicWorlds = Object.keys(worlds) as World[];
export const pageUrl = (lang: Locale, world: World) => `${origin}/${lang}${world === 'home' ? '' : '/' + world}`;
export function languages(world: World) {
  return { 'pt-BR': pageUrl('pt', world), en: pageUrl('en', world), es: pageUrl('es', world), 'x-default': pageUrl('pt', world) };
}

export function pageMetadata(lang: Locale, world: World, { title, description }: { title: string; description: string }): Metadata {
  const url = pageUrl(lang, world);
  const image = { url: `${origin}/og/${lang}/${world}`, width: 1200, height: 630, alt: title };
  const ogLocale = { pt: 'pt_BR', en: 'en_US', es: 'es_ES' };
  return {
    title, description,
    alternates: { canonical: url, languages: languages(world) },
    openGraph: {
      url, title, description, siteName: 'Glaucia Lemos', type: 'website', images: [image],
      locale: ogLocale[lang], alternateLocale: locales.filter(l => l !== lang).map(l => ogLocale[l]),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export function homeGraph(lang: Locale) {
  const person = `${origin}/#glaucia`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': person, name: 'Glaucia Lemos', url: pageUrl(lang, 'home'), jobTitle: professionalRole,
        image: `${origin}/prova-social/glaucia-sdd.webp`, sameAs: ['https://github.com/glaucia86', ...Object.values(socialLinks)] },
      { '@type': 'WebSite', url: origin, name: 'Glaucia Lemos', inLanguage: ['pt-BR', 'en', 'es'], author: { '@id': person } },
      { '@type': 'Book', name: book.name, isbn: book.isbn, url: book.url, datePublished: book.published, inLanguage: 'en',
        publisher: { '@type': 'Organization', name: book.publisher },
        author: book.authors.map(name => name === 'Glaucia Lemos' ? { '@id': person } : { '@type': 'Person', name }) },
    ],
  };
}
