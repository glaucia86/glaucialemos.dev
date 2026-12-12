import Image from 'next/image';
import { useState } from 'react';
import type { Locale } from '@/i18n/config';
import { passport } from '@/i18n/passport';
import { book } from '@/data/profile';
import { seasonAt, type Passport } from '@/lib/passport';
import type { Artigo } from '@/lib/types';
import { plate, prince } from './illustrations';
import { update } from './journal';


export function MakingOf({ lang }: { lang: Locale }) {
  const t = passport[lang];
  const [layer, setLayer] = useState(1);
  const [paw, setPaw] = useState(false);
  return <div className="pp-making">
    <div className="pp-stage" aria-hidden="true">
      <Image src={plate('earth-observatory')} alt="" fill unoptimized />
      {layer >= 1 && <Image src="/galaxia/actors/glaucia/earth-observatory/idle.webp" alt="" className="pp-crew" width={299} height={749} unoptimized />}
      {layer === 2 && <Image className="pp-zoom" src={prince('earth-observatory', paw)} alt="" width={180} height={235} unoptimized />}
    </div>
    <div>
      <h3>{t.making}</h3>
      <div className="pp-row">
        {t.layers.map((label, i) => <button type="button" key={label} aria-pressed={layer === i} onClick={() => setLayer(i)}>{label}</button>)}
      </div>
      <p aria-live="polite">{t.stage[layer]}</p>
      <div className="pp-row">
        {layer === 2 && <button type="button" aria-pressed={paw} onClick={() => setPaw(!paw)}>{t.pose}</button>}
        <a href="https://github.com/glaucia86/glaucialemos.dev/blob/main/src/components/home/ObservatoryScene.tsx" target="_blank" rel="noopener noreferrer">{t.source}<span className="pp-arrow" aria-hidden="true"> ↗</span></a>
        <a href={`/${lang}/sobre#trajetoria`}>{t.crew} →</a>
      </div>
    </div>
  </div>;
}

// Imaginary constellations in a 100 × 100 viewport. No time limit or drag gesture.
const patterns = [
  [[49, 14], [78, 45], [46, 87], [22, 38]],
  [[75, 15], [70, 60], [25, 85], [30, 42]],
  [[50, 14], [74, 50], [50, 86], [26, 50]],
  [[20, 20], [50, 47], [80, 20], [50, 84]],
];

export function News({ lang, latest, seasons }: { lang: Locale; latest: Artigo; seasons: number[] }) {
  const t = passport[lang];
  const [season] = useState(() => seasonAt(new Date()));
  const [lit, setLit] = useState<number[]>([]);
  const won = seasons.includes(season);
  const points = patterns[season];
  const active = (i: number) => won || lit.includes(i);
  function light(i: number) {
    if (active(i)) return;
    setLit([...lit, i]);
    if (lit.length === points.length - 1) {
      update(p => p.seasons.includes(season) ? p : { ...p, seasons: [...p.seasons, season] });
    }
  }
  return <div className="pp-news">
    <div>
      <h3>{t.season} · {t.seasons[season]}</h3>
      <div className="pp-stars" data-season={season} role="group" aria-label={t.skies[season]}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {points.map(([x, y], i) => {
            const j = (i + 1) % points.length;
            return <line key={i} x1={x} y1={y} x2={points[j][0]} y2={points[j][1]} data-on={active(i) && active(j)} />;
          })}
        </svg>
        {points.map(([x, y], i) => <button key={i} type="button" style={{ left: `${x}%`, top: `${y}%` }}
          aria-label={`${t.star} ${i + 1}`} aria-pressed={active(i)} aria-disabled={active(i)} onClick={() => light(i)}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0l2 8 2 2 8 2-8 2-2 2-2 8-2-8-2-2-8-2 8-2 2-2z" /></svg>
        </button>)}
      </div>
      <p role="status">{won ? `${t.earned} ${t.seasons[season]} · ${t.skies[season]}` : `${t.collect} (${lit.length}/4)`}</p>
    </div>
    <div className="pp-stories">
      <h3>{t.latest} · <time dateTime={latest.data}>{latest.data}</time></h3>
      <a href={latest.url} lang={latest.idioma} target="_blank" rel="noopener noreferrer">{latest.titulo}<span className="pp-arrow" aria-hidden="true"> ↗</span></a>
      <h3>{t.book} · {book.publisher}</h3>
      <a href={`/${lang}/conteudo#livro`} lang="en">{book.name} →</a>
      <a href={`/${lang}/eventos#agenda`}>{t.agenda} →</a>
    </div>
  </div>;
}

export function Favorites({ lang, saved }: { lang: Locale; saved: Passport['saved'] }) {
  const t = passport[lang];
  return <>
    {saved.length ? <ul className="pp-saved">{saved.map(item => <li key={item.url}>
      <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}<span className="pp-arrow" aria-hidden="true"> ↗</span></a>
      <button type="button" aria-label={`${t.remove} · ${item.title}`} onClick={() => update(p => ({
        ...p, saved: p.saved.filter(other => other.url !== item.url),
      }))}>{t.remove}</button>
    </li>)}</ul> : <p>{t.empty}</p>}
    <div className="pp-row">
      <a href={`/${lang}/projetos#projetos`}>{t.projects} →</a>
      <a href={`/${lang}/conteudo#artigos`}>{t.articles} →</a>
    </div>
  </>;
}
