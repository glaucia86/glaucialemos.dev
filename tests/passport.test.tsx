import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { RelatedMaterials } from '@/components/events/RelatedMaterials';
import { getArtigos, getEventos, getProjetos } from '@/lib/data';
import { locales } from '@/i18n/config';
import { WARP_WORLDS, WORLD_NAMES } from '@/lib/warp-worlds';
import { blank, destination, isBookmark, lastPath, lastWorld, parsePassport, remember, seasonAt } from '@/lib/passport';
import { approvals, budget, dish, review } from '@/lib/mars-labs';
import { filterEvents, NO_FILTERS } from '@/lib/atlas-filters';
import { shelve, NO_FILTERS as shelves } from '@/lib/lumina-shelves';
import { atlasEvents } from '@/lib/atlas-records';

describe('seven-world passport', () => {
  it.each(locales)('uses only public stops until the original signal is found (%s)', lang => {
    expect(WORLD_NAMES[lang]).toHaveLength(7);
    for (const w of WARP_WORLDS) {
      const url = `/${lang}${w.path ?? lastPath}`;
      expect(destination(lang, url, false)).toBe(w.path === null ? undefined : w.scene);
      expect(destination(lang, url, true)).toBe(w.scene);
    }
    expect(destination(lang, `/${lang}/404`, true)).toBeUndefined();
    expect(destination(lang, `/${lang}/api/test`, false)).toBeUndefined();
    expect(destination(lang, `/${lang}${lastPath}`, true)).toBe(lastWorld);
  });

  it('tracks the two most recent distinct stops across languages without duplicating stamps', () => {
    const first = remember(blank, 'earth-observatory');
    expect(remember(first, 'earth-observatory')).toBe(first);
    const next = remember(remember(first, 'lumina'), 'earth-observatory');
    expect(next.visits).toEqual(['earth-observatory', 'lumina']);
    expect(remember({ ...next, paused: true }, 'niveora').visits).toEqual(next.visits);
  });

  it('accepts published links, deduplicates stamps and rejects unknown records and unsafe URLs', () => {
    for (const item of [...getArtigos(), ...getProjetos()]) {
      expect(isBookmark({ title: 'titulo' in item ? item.titulo : item.nome, url: item.url }), item.url).toBe(true);
    }
    for (const value of [null, '{', '[]', 'null']) expect(parsePassport(value)).toEqual(blank);
    const real = { title: 'Lúmina', url: getArtigos()[0].url };
    const saved = ['javascript:alert(1)', '//dev.to', 'https://github.com.example.org', 'https://x@github.com/', 'data:,x', 'file:///tmp'].map(url => ({ ...real, url }));
    expect(parsePassport(JSON.stringify({
      saved: [...saved, real, real, null], paw: 'external', visits: ['mars-lab', 'mars-lab', 'unknown'],
      seasons: [0, 0, -1, 5, '2'], paused: 'false',
    }))).toEqual({ visits: ['mars-lab'], seasons: [0], saved: [real], paused: false });
  });

  it.each([
    ['2026-12-01T02:59:59Z', 3], ['2026-12-01T03:00:00Z', 0], ['2027-02-27T12:00:00Z', 0],
    ['2027-03-01T03:00:00Z', 1], ['2027-06-01T03:00:00Z', 2], ['2027-09-01T03:00:00Z', 3],
  ])('turns the sky with the São Paulo calendar at %s', (iso, season) => {
    expect(seasonAt(new Date(iso))).toBe(season);
  });
});

describe('Mars experiments', () => {
  it('keeps cents and negative margins', () => {
    expect(dish(2400, 3200)).toEqual({ cost: 1400, contribution: 1800, margin: 0.5625 });
    expect(dish(8000, 1000).margin).toBe(-1.8);
  });
  it('isolates stale versus serialized reads including the exact limit', () => {
    expect(approvals(700000, false)).toMatchObject({ secondRead: budget, second: true, balance: -400000 });
    expect(approvals(700000, true)).toMatchObject({ secondRead: 300000, second: false, balance: 300000 });
    expect(approvals(budget / 2, true).balance).toBe(0);
    expect(approvals(0, true).first).toBe(false);
  });
  it('requires both changes to pass all four agent checks', () => {
    for (const a of [true, false]) for (const b of [true, false]) {
      expect(review(a, b).every(c => c.pass)).toBe(a && b);
    }
  });
  it.each(locales)('connects only curated talks to real material (%s)', locale => {
    const markup = getEventos().map(event => renderToStaticMarkup(<RelatedMaterials source={event.fonte} locale={locale} />)).filter(Boolean);
    expect(markup).toHaveLength(3);
    expect(markup.join('')).toContain('E8fKJ1LE40E');
    expect(markup.join('')).toContain(`/${locale}/conteudo?q=RAG#artigos`);
    expect(filterEvents(atlasEvents(), { ...NO_FILTERS, query: 'Spec ao Harness' }).length).toBeGreaterThanOrEqual(2);
    expect(shelve(getArtigos(), { ...shelves, query: 'RAG' }).length).toBeGreaterThan(0);
    expect(getProjetos().some(p => p.nome === 'rag-search-ingestion-langchainjs-gemini')).toBe(true);
  });
});
