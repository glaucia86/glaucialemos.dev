'use client';

import Image from 'next/image';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Locale } from '@/i18n/config';
import { passport } from '@/i18n/passport';
import { EGGS, type EggId } from '@/lib/eggs';
import { blank, lastPath, remember, type Passport, type World } from '@/lib/passport';
import type { Artigo } from '@/lib/types';
import { WARP_WORLDS, WORLD_NAMES } from '@/lib/warp-worlds';
import { Favorites, MakingOf, News } from './Extras';
import { plate, prince } from './illustrations';
import { update, useTemporaryStorage } from './journal';
import { Postcard } from './Postcard';

type Props = {
  lang: Locale; title: string; journal: Passport; current?: World; found: EggId[]; latest: Artigo; dismiss: () => void;
};

const colors = ['#8de7f7', '#b2c5ff', '#ffab84', '#96f1c1', '#ffbdca', '#c9acff', '#ffda83'];
const pawSignals = new Set<EggId>(['dog-signal', 'paw-tracks', 'prince-antenna', 'paw-stamp', 'dog-navigation', 'paw-rescue']);

export default function PassportDialog({ lang, title, journal, current, found, latest, dismiss }: Props) {
  const [tab, setTab] = useState(0);
  const [pet, setPet] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const temporary = useTemporaryStorage();
  const dialog = useRef<HTMLDialogElement>(null);
  const t = passport[lang];
  const revealed = found.includes('epilogue-signal');
  const stamps = WARP_WORLDS.map(({ scene, path }, index) => {
    const locked = path === null && !revealed;
    const stamped = !locked && journal.visits.includes(scene);
    return {
      scene, stamped, color: colors[index], article: path === '' || path === null,
      name: path === null && revealed ? t.last : WORLD_NAMES[lang][index],
      href: locked ? null : `/${lang}${path ?? lastPath}`,
      art: locked ? null : plate(scene),
    };
  });
  const previous = journal.visits.map(id => stamps.find(s => s.scene === id)).find(s => s?.href && s.scene !== current);
  const count = stamps.filter(s => s.stamped).length;
  const page = Math.max(0, stamps.findIndex(s => s.scene === current));
  const backdrop = current ?? 'earth-observatory';
  const memory = stamps.find(s => s.scene === journal.paw && s.href);
  const familiar = found.some(id => pawSignals.has(id));
  const message = pet ? t.happy : memory ? `${t.friend} ${memory.article ? t.placeArticle : t.place} ${memory.name}.` : familiar ? t.signal : t.notes[page];

  useEffect(() => {
    const node = dialog.current!;
    const opener = document.activeElement;
    node.showModal();
    return () => {
      node.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(<dialog ref={dialog} className="passport" aria-labelledby="passport-title" data-lenis-prevent=""
    onCancel={dismiss} onClick={e => { if (e.target === e.currentTarget) dismiss(); }}
    onKeyDown={e => { if (e.key === '`') e.stopPropagation(); }}>
    <div className="pp-shell">
      <button type="button" className="pp-close" aria-label={t.close} onClick={dismiss}>×</button>
      <div className="pp-horizon" style={{ '--plate': `url("${plate(backdrop)}")` } as CSSProperties}>
        <span className="pp-id">GL–OS &nbsp; / &nbsp; GALÁXIA ENCANTADA</span>
        <h2 id="passport-title">{title}</h2>
        <div className="pp-count">{count}/7 {t.worlds} <span>✦</span> {found.length}/{EGGS.length} {t.secrets}</div>
        <Image className="pp-dog" data-greeting={pet} alt="" src={prince(backdrop, pet)} unoptimized width={144} height={182} />
      </div>
      <div className="pp-tabs" role="group" aria-label={title}>
        {t.tabs.map((label, index) => <button type="button" key={label} aria-pressed={tab === index}
          onClick={() => { setTab(index); setConfirm(false); }}>
          {label}{index === 1 && journal.saved.length > 0 ? ` (${journal.saved.length})` : ''}
        </button>)}
      </div>
      <div className="pp-panel" role="region" aria-label={t.tabs[tab]}>
        {tab === 0 && <>
          <p className="pp-route">{journal.paused ? t.paused : t.route}
            {previous?.href && <Link prefetch={false} href={previous.href}>↶ {previous.article ? t.resumeArticle : t.resume} {previous.name}</Link>}
          </p>
          <ol className="pp-marks">
            {stamps.map(({ scene, name, href, art, color, stamped }, index) => {
              const label = scene === current ? t.here : stamped ? t.stamped : t.next;
              const tile = <>
                <span className="pp-medal">
                  {art ? <Image alt="" src={art} fill sizes="76px" /> : <span aria-hidden="true">✦</span>}
                  <b aria-hidden="true">{stamped ? '✓' : `0${index + 1}`}</b>
                </span>
                <span>{name}</span>
              </>;
              return <li key={scene} data-stamped={stamped} style={{ '--ink': color } as CSSProperties}>
                {href ? <Link prefetch={false} href={href} onClick={e => {
                  if (scene === current && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    dismiss();
                  }
                }} aria-label={`${name} · ${label}`} aria-current={scene === current ? 'page' : undefined}>{tile}</Link>
                  : <span aria-label={t.hidden} role="img">{tile}</span>}
              </li>;
            })}
          </ol>
          <div className="pp-memory">
            <div>
              <strong>Prince</strong>
              <p role="status">{message} {memory && !pet && current !== memory.scene && t.notes[page]}</p>
            </div>
            {current && <button type="button" aria-pressed={pet} onClick={() => {
              setPet(!pet);
              if (!pet) update(p => ({ ...p, paw: current }));
            }}>{pet ? '♥' : '♡'} {t.pet}</button>}
          </div>
          <div className="pp-actions">
            <Postcard scene={backdrop} lang={lang} title={title} stamps={stamps} secrets={found.length} paw={Boolean(memory || familiar)} seasons={journal.seasons} />
            <details onToggle={event => { if (!event.currentTarget.open) setConfirm(false); }}>
              <summary>{t.privacy}</summary>
              <p>{t.local}</p>
              <div className="pp-row">
                <button type="button" onClick={() => update(p => {
                  const next = { ...p, paused: !p.paused };
                  return current ? remember(next, current) : next;
                })}>{journal.paused ? t.unpause : t.pause}</button>
                {confirm ? <>
                  <button type="button" onClick={() => {
                    update(p => ({ ...blank, paused: p.paused }));
                    setPet(false);
                    setConfirm(false);
                  }}>{t.confirm}</button>
                  <button type="button" onClick={() => setConfirm(false)}>{t.cancel}</button>
                </> : <button type="button" onClick={() => setConfirm(true)}>{t.clear}</button>}
              </div>
            </details>
          </div>
        </>}
        {tab === 1 && <Favorites lang={lang} saved={journal.saved} />}
        {tab === 2 && <News lang={lang} latest={latest} seasons={journal.seasons} />}
        {tab === 3 && <MakingOf lang={lang} />}
        {temporary && <p role="status">{t.volatile}</p>}
      </div>
    </div>
  </dialog>, document.body);
}
