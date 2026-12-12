'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import type { Locale } from '@/i18n/config';
import type { Artigo } from '@/lib/types';
import { subscribeReset } from '@/lib/eggs';
import { destination, lastWorld, remember } from '@/lib/passport';
import { useDiscoveries } from '@/lib/use-discoveries';
import { update, usePassport } from './journal';

const PassportDialog = dynamic(() => import('./PassportDialog'), { ssr: false });
const openEvent = 'galaxia:passport';
const titles = { pt: 'Passaporte da Galáxia', en: 'Galaxy passport', es: 'Pasaporte de la Galaxia' };

export function PassportButton({ lang, dismiss }: { lang: Locale; dismiss?: () => void }) {
  return <button type="button" className="passport-open" aria-haspopup="dialog" onClick={() => {
    dismiss?.();
    window.dispatchEvent(new Event(openEvent));
  }}>
    <svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20" fill="currentColor">
      <path fillRule="evenodd" d="M1 0h14v2h2v16h-2v2H1zM3 2v16h12V2zM8 4h2v3h3v2h-3v3H8V9H5V7h3zM5 14h8v2H5z" />
    </svg>
    {titles[lang]}
  </button>;
}

// Mounted outside the scenes. Visits never emit or consume an egg, redirect, or interrupt the tour.
export function PassportGate({ lang, pathname, latest }: { lang: Locale; pathname: string; latest: Artigo }) {
  const [open, setOpen] = useState(false);
  const journal = usePassport();
  const found = useDiscoveries();
  const revealed = found.includes('epilogue-signal');
  const current = destination(lang, pathname, revealed);
  useEffect(() => {
    if (current) update(p => remember(p, current));
    const show = () => setOpen(true);
    window.addEventListener(openEvent, show);
    const reset = subscribeReset(() => update(p => ({
      ...p, visits: p.visits.filter(id => id !== lastWorld), paw: undefined,
    })));
    return () => { reset(); window.removeEventListener(openEvent, show); };
  }, [current]);

  if (!journal) return null;
  return <>
    <PassportButton lang={lang} />
    {open && <PassportDialog latest={latest} title={titles[lang]} lang={lang} current={current} journal={journal}
      found={found} dismiss={() => setOpen(false)} />}
  </>;
}
