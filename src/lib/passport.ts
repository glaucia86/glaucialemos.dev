import type { Locale } from '@/i18n/config';
import { WARP_WORLDS } from './warp-worlds';

export type World = typeof WARP_WORLDS[number]['scene'];
export type Bookmark = { title: string; url: string };
export type Passport = {
  visits: World[];
  paw?: World;
  saved: Bookmark[];
  seasons: number[];
  paused: boolean;
};
export const blank: Passport = { visits: [], saved: [], seasons: [], paused: false };
export const lastWorld = 'beyond-orbit';
export const lastPath = '/alem-da-ultima-orbita';
export const worlds = WARP_WORLDS.map(w => w.scene);

export function destination(lang: Locale, pathname: string, revealed: boolean) {
  return WARP_WORLDS.find(w => w.path === null
    ? revealed && pathname === `/${lang}${lastPath}`
    : pathname === `/${lang}${w.path}`)?.scene;
}

export function remember(p: Passport, scene: World): Passport {
  if (p.paused || p.visits[0] === scene) return p;
  return { ...p, visits: [scene, ...p.visits.filter(id => id !== scene)] };
}

// No URLs from the address bar, query strings, form data or arbitrary deep links.
const publishers = new Set(['glaucialemos.hashnode.dev', 'pt.linkedin.com', 'www.linkedin.com',
  'dev.to', 'techcommunity.microsoft.com', 'glaucia86.medium.com', 'medium.com', 'github.com']);

export function isBookmark(value: unknown): value is Bookmark {
  if (!value || typeof value !== 'object' || !('title' in value) || !('url' in value)
    || typeof value.title !== 'string' || !value.title.trim() || value.title.length > 500
    || typeof value.url !== 'string' || value.url.length > 2048) return false;
  try {
    const url = new URL(value.url);
    return url.protocol === 'https:' && !url.username && !url.password && publishers.has(url.host);
  } catch { return false; }
}

export function parsePassport(raw: string | null): Passport {
  try {
    const data = JSON.parse(raw ?? 'null');
    if (!data) return blank;
    const visits = new Set<World>(Array.isArray(data.visits) ? data.visits : []);
    const saved: Bookmark[] = Array.isArray(data.saved) ? data.saved.filter(isBookmark) : [];
    return {
      visits: [...visits].filter(id => worlds.includes(id)),
      paw: worlds.includes(data.paw) ? data.paw : undefined,
      saved: [...new Map(saved.map(item => [item.url, { title: item.title, url: item.url }])).values()],
      seasons: [0, 1, 2, 3].filter(i => Array.isArray(data.seasons) && data.seasons.includes(i)),
      paused: data.paused === true,
    };
  } catch { return blank; }
}

// Meteorological seasons in Brazil. Summer starts on December 1 in São Paulo.
export function seasonAt(date: Date) {
  const month = Number(new Intl.DateTimeFormat('en', { timeZone: 'America/Sao_Paulo', month: 'numeric' }).format(date));
  return Math.floor((month % 12) / 3);
}
