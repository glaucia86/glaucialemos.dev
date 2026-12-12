import Image from 'next/image';
import Link from 'next/link';
import { Biography } from '@/components/credibility/Biography';
import { publishedPhotos } from '@/data/prova-social';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { speaker } from '@/i18n/speaker';

export function OrganizerMaterials({ lang }: { lang: Locale }) {
  const t = speaker[lang];
  return <details className="organizer" id="organizacao">
    <summary>
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M2 17V4h6l2 3h10v10H2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span>{t.title}</span>
      <span className="log__expand" aria-hidden="true">+</span>
    </summary>
    <div className="organizer__body">
      <Biography lang={lang} />
      <section aria-labelledby="photos">
        <h3 id="photos">{t.photos}</h3>
        {publishedPhotos().map(({ id, image, alt }) => <a className="organizer__photo" key={id} href={image.src} download>
          <Image {...image} alt={alt[lang]} sizes="80px" />
          <span>{t.download} ↓<small>WebP · {image.width} × {image.height}</small></span>
        </a>)}
        <a href="https://github.com/glaucia86/presenter-glaucia-lemos">{t.archive}
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 13l9-9M6 4h8v8" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg></a>
      </section>
    </div>
    <div className="organizer__invitation">
      <span>{t.languages}</span>
      <Link className="button primary" href={`/${lang}/servicos?assunto=palestra#contato`}>{getDictionary(lang).events.primaryCta}</Link>
    </div>
  </details>;
}
