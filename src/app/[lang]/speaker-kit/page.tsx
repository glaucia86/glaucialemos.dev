import '../../home.css';
import '../../credibility.css';
import './speaker.css';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Biography } from '@/components/credibility/Biography';
import { ActivityGallery } from '@/components/credibility/ActivityGallery';
import { publishedPhotos } from '@/data/prova-social';
import { book, recommendations } from '@/data/profile';
import { commercial, speakingTopics } from '@/i18n/commercial';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { highlights } from '@/i18n/highlights';
import { speaker } from '@/i18n/speaker';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata(lang, 'speaker-kit', { ...speaker[lang], title: `${speaker[lang].title} — Glaucia Lemos` }) : {};
}

export default async function SpeakerKit({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = speaker[lang];
  const invite = `/${lang}/servicos?assunto=palestra#contato`;
  return <main id="main" className="home-page commercial-page speaker-kit" tabIndex={-1}>
    <div className="speaker-kit__body">
      <header>
        <p className="signal-label">{t.title}</p>
        <h1>Glaucia Lemos</h1>
        <p>{t.languages}</p>
        <Link className="button primary" href={invite}>{getDictionary(lang).events.primaryCta}</Link>
      </header>
      <div className="signal-log__pair">
        <Biography lang={lang} />
        <section aria-labelledby="photos">
          <h2 id="photos">{t.photos}</h2>
          <div className="speaker-photos">
            {publishedPhotos().map(({ id, image, alt }) => <figure key={id}>
              <Image {...image} alt={alt[lang]} sizes="(max-width: 760px) 45vw, 260px" />
              <figcaption><a href={image.src} download aria-label={`${t.download} · ${alt[lang]}`}>{t.download} ↓</a>
                <small>WebP · {image.width} × {image.height}</small></figcaption>
            </figure>)}
          </div>
          <a href={book.url} lang="en">{book.name} ↗</a><br/>
          <a href={recommendations}>{highlights[lang].recommendations} ↗</a>
        </section>
      </div>
      <section className="speaker-topics">
        <h2>{commercial[lang].topicsTitle}</h2>
        {speakingTopics.map(({ id, copy }) => <article key={id}>
          <h3>{copy[lang].title}</h3><p>{copy[lang].detail}</p>
        </article>)}
        <a href="https://github.com/glaucia86/presenter-glaucia-lemos">{t.archive} ↗</a>
      </section>
    </div>
    <ActivityGallery lang={lang} />
  </main>;
}
