import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import SpeakerKit from '@/app/[lang]/speaker-kit/page';
import { Highlights, LabNotes } from '@/components/Highlights';
import { book, recommendations } from '@/data/profile';
import { locales } from '@/i18n/config';
import { getProjetos } from '@/lib/data';
import { homeGraph, origin, pageMetadata, publicWorlds } from '@/lib/seo';

it('indexes all three languages and leaves the hidden worlds out', () => {
  const entries = sitemap();
  expect(robots().sitemap).toBe(`${origin}/sitemap.xml`);
  expect(new Set(entries.map(item => item.url)).size).toBe(21);
  for (const entry of entries) {
    expect(entry.url).not.toMatch(/ultima-orbita|404|api/);
    expect(Object.values(entry.alternates!.languages!)).toContain(entry.url);
  }
  expect(JSON.stringify(homeGraph('pt'))).toContain('9781806700936');
});

it.each(locales)('links the kit, approved photos, book, series and studies in %s', async lang => {
  for (const world of publicWorlds) {
    const metadata = pageMetadata(lang, world, { title: 'Glaucia', description: 'Glaucia Lemos' });
    expect(metadata.openGraph?.url).toBe(metadata.alternates?.canonical);
    expect(JSON.stringify(metadata.twitter)).toContain(`/og/${lang}/${world}`);
  }
  const kit = renderToStaticMarkup(await SpeakerKit({ params: Promise.resolve({ lang }) }));
  expect(kit).toContain(`/${lang}/servicos?assunto=palestra#contato`);
  expect(kit).toContain(recommendations);
  expect(kit).toContain(book.url);
  expect(kit).not.toContain('glaucia-2019.webp');
  expect(kit.match(/ download=/g)).toHaveLength(2);
  const content = renderToStaticMarkup(<Highlights lang={lang} expanded />);
  expect(content).toContain(book.name);
  expect(content.match(/href="https:\/\/glaucialemos.hashnode.dev\//g)).toHaveLength(2);
  const lab = renderToStaticMarkup(<LabNotes lang={lang} repos={getProjetos()} />);
  for (const name of ['sabor-da-maria-hermes-agent', 'procurement-hub-lab']) expect(lab).toContain(name);
});
