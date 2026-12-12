'use client';

import { useState } from 'react';
import type { Locale } from '@/i18n/config';
import { speaker } from '@/i18n/speaker';

export function Biography({ lang }: { lang: Locale }) {
  const t = speaker[lang];
  const [length, setLength] = useState(1);
  const [status, setStatus] = useState('');
  const paragraphs = t.paragraphs.slice(0, length + 1);

  async function copy() {
    try {
      await navigator.clipboard.writeText(paragraphs.join('\n\n'));
      setStatus(t.copied);
    } catch {
      setStatus(t.manual);
    }
  }

  return <section aria-labelledby="biography">
    <h3 id="biography">{t.bio}</h3>
    <div role="group" aria-labelledby="biography" className="bio-options">
      {t.lengths.map((label, i) => <button type="button" key={label} aria-pressed={length === i}
        onClick={() => { setLength(i); setStatus(''); }}>{label}</button>)}
    </div>
    {paragraphs.map(text => <p key={text}>{text}</p>)}
    <button className="bio-copy" type="button" onClick={copy}>{t.copy}</button>
    <p role="status">{status}</p>
  </section>;
}
