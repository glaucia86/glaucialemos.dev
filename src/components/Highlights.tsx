import Link from 'next/link';
import { book, recommendations } from '@/data/profile';
import type { Locale } from '@/i18n/config';
import { MarsLab } from './projects/MarsLab';
import { marsLabs } from '@/i18n/mars-labs';
import { highlights } from '@/i18n/highlights';
import { series } from '@/lib/lumina-records';
import { sortRepos } from '@/lib/repos';
import type { Projeto } from '@/lib/types';

type Props = { lang: Locale };
const github = 'https://github.com/glaucia86';

export function Highlights({ lang }: Props) {
  const t = highlights[lang];
  const gateway = series.find(s => s.id === 'mcp-gateway')!;
  return <section className="signal-log" id="mcp" aria-label={t.lab}>
    <div className="signal-log__pair">
      <article>
        <p className="signal-label">{t.lab} · TypeScript</p>
        <h2>{t.series}</h2>
        <p>{t.intro}</p>
        <ol>{gateway.parts.map(part => <li key={part.url}><a href={part.url} hrefLang="pt-BR">{part.titulo}</a></li>)}</ol>
        <a href={`${github}/mcp-gateway-typescript`}>{t.code} ↗</a>
        <Link href={`/${lang}/projetos#laboratorio`}>{marsLabs[lang].practice} →</Link>
      </article>
      <article id="livro">
        <p className="signal-label">{t.book} · Packt</p>
        <h2 lang="en">{book.name}</h2>
        <p>{t.by} · <time dateTime={book.published}>{new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(book.published))}</time></p>
        <p>{t.bookBody}</p>
        <a href={book.url} hrefLang="en">{t.read} ↗</a>
      </article>
    </div>
  </section>;
}

export function LabNotes({ lang, repos }: Props & { repos: Projeto[] }) {
  const t = highlights[lang];
  // Recent hands-on projects are selected independently of the conference calendar.
  const labs = new Set(['mcp-gateway-typescript', 'procurement-hub-lab', 'sabor-da-maria-hermes-agent', 'knowhub', 'mba-ai-fullcycle']);
  const guide = `https://glaucia86.github.io/procurement-hub-lab/${lang === 'pt' ? 'pt-br' : lang}/`;
  return <section className="signal-log" id="laboratorio" aria-label={t.lab}>
    <div className="signal-log__pair">
      <div>
        <h2>{t.cases}</h2>
        <details>
          <summary>{t.price}</summary>
          <p>{t.priceBody}</p>
          <MarsLab lang={lang} kind="cost" />
          <a href={`${github}/sabor-da-maria-hermes-agent`}>{t.code} ↗</a>
        </details>
        <details>
          <summary>{t.approval}</summary>
          <p>{t.approvalBody}</p>
          <MarsLab lang={lang} kind="race" />
          <a href={guide}>{t.guide} ↗</a>
          <a href={`${github}/procurement-hub-lab`}>{t.code} ↗</a>
        </details>
        <details>
          <summary>{marsLabs[lang].review}</summary>
          <MarsLab lang={lang} kind="review" />
          <Link href={`/${lang}/eventos?q=Spec+ao+Harness#diario`}>{marsLabs[lang].talks} →</Link>
        </details>
        <Link href={`/${lang}/conteudo#mcp`}>{t.series} →</Link>
      </div>
      <div>
        <h2>{t.latest}</h2>
        <ul>{sortRepos(repos.filter(repo => labs.has(repo.nome)), 'recent').slice(0, 3).map(repo => <li key={repo.nome}>
          <time dateTime={repo.atualizado}>{new Date(repo.atualizado).toLocaleDateString(lang, { timeZone: 'UTC' })}</time>
          <a href={repo.url}>{repo.nome} ↗</a>
        </li>)}</ul>
      </div>
    </div>
  </section>;
}

export function SpeakerLinks({ lang, showTalks = true }: Props & { showTalks?: boolean }) {
  return <div className="speaker-links">
    {showTalks && <Link href={`/${lang}/eventos?tipo=palestra#diario`}>{highlights[lang].talks} →</Link>}
    <a href={recommendations}>{highlights[lang].recommendations} ↗</a>
  </div>;
}
