'use client';

import { isBookmark, type Bookmark as Item } from '@/lib/passport';
import { update, usePassport } from './journal';

const copy = {
  pt: ['Guardar no passaporte', 'Remover do passaporte'],
  en: ['Save to passport', 'Remove from passport'],
  es: ['Guardar en el pasaporte', 'Quitar del pasaporte'],
};

export function Bookmark({ locale, title, url }: Item & { locale: string }) {
  const p = usePassport();
  if (!p || !isBookmark({ title, url })) return null;
  const saved = p.saved.some(item => item.url === url);
  const label = copy[locale === 'en' || locale === 'es' ? locale : 'pt'][Number(saved)];
  return <button type="button" className="passport-star" title={label}
    aria-label={`${label} · ${title}`} aria-pressed={saved}
    onClick={() => update(prev => ({
      ...prev, saved: saved ? prev.saved.filter(item => item.url !== url) : [{ title, url }, ...prev.saved],
    }))}>
    <svg width="20" height="20" aria-hidden="true" viewBox="0 0 20 20" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
      <path d="M10 2l2.5 5 5.5.8-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4-3.9L7.5 7z"/>
    </svg>
  </button>;
}
