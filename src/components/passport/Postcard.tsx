import { useState } from 'react';
import type { Locale } from '@/i18n/config';
import { passport } from '@/i18n/passport';
import { EGGS } from '@/lib/eggs';
import type { World } from '@/lib/passport';
import { patterns, plate, prince } from './illustrations';

type Card = {
  scene: World; lang: Locale; title: string; paw: boolean; secrets: number; seasons: number[];
  stamps: { name: string; color: string; stamped: boolean; art: string | null }[];
};

async function picture(src: string) {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}

// Draw from the approved artwork on demand. Private bookmarks never enter this component.
async function renderCard({ scene, lang, title, stamps, secrets, seasons, paw }: Card) {
  const [sky, dog, ...images] = await Promise.all([
    picture(plate(scene)), picture(prince(scene, paw)),
    ...stamps.map(s => s.stamped && s.art ? picture(s.art) : null),
  ]);
  const t = passport[lang];
  const canvas = document.createElement('canvas');
  canvas.width = 1400; canvas.height = 850;
  const ctx = canvas.getContext('2d');
  if (!ctx || !sky || !dog) throw new Error('Canvas unavailable');
  const mint = '#9cf5c3', gold = '#ffda8a', navy = '#080f23';
  const font = getComputedStyle(document.documentElement).getPropertyValue('--font-departure');
  const label = (text: string, x: number, y: number, size: number, color: string, maxWidth: number) => {
    ctx.fillStyle = color;
    ctx.font = `${size}px ${font || 'monospace'}`;
    ctx.fillText(text, x, y, maxWidth);
  };
  ctx.fillStyle = navy;
  ctx.fillRect(0, 0, 1400, 850);
  ctx.drawImage(sky, 0, -116, 1400, 788);
  const shade = ctx.createLinearGradient(0, 180, 0, 556);
  shade.addColorStop(0, 'rgba(8,15,35,0)'); shade.addColorStop(1, navy);
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1400, 680);
  const scrim = ctx.createLinearGradient(0, 0, 1030, 0);
  scrim.addColorStop(0, 'rgba(8,15,35,.94)');
  scrim.addColorStop(.82, 'rgba(8,15,35,.54)');
  scrim.addColorStop(1, 'rgba(8,15,35,0)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, 1400, 680);
  const height = Math.min(365, 348 * dog.height / dog.width);
  const width = height * dog.width / dog.height;
  ctx.drawImage(dog, 1154 - width / 2, 444 - height, width, height);
  label('GL–OS   /   GALÁXIA ENCANTADA', 74, 108, 27, gold, 750);
  label(title, 70, 237, 72, '#ffffff', 880);
  label(`${images.filter(Boolean).length}/7 ${t.worlds}   ✦   ${secrets}/${EGGS.length} ${t.secrets}`, 75, 318, 35, mint, 850);
  // A miniature of each completed sky, in the same order in which the stars appear.
  seasons.forEach((season, i) => {
    const x = 74 + 220 * i;
    const color = [gold, '#ffaf8a', '#92f1ff', '#ffbddd'][season];
    ctx.fillStyle = navy; ctx.fillRect(x, 356, 207, 66);
    ctx.lineWidth = 2; ctx.strokeStyle = color; ctx.strokeRect(x, 356, 207, 66);
    ctx.fillStyle = color; ctx.beginPath();
    for (const [u, v] of patterns[season]) {
      const sx = x + 6 + u * .55, sy = 362 + v * .54;
      ctx.lineTo(sx, sy); ctx.fillRect(sx - 3, sy - 3, 6, 6);
    }
    ctx.closePath(); ctx.stroke();
    label(t.seasons[season], x + 67, 384, 22, color, 127);
    label(t.skies[season], x + 67, 407, 17, '#d6deeb', 127);
  });

  ctx.textAlign = 'center';
  stamps.forEach(({ color, name }, i) => {
    const x = 148 + i * 184, y = 557, img = images[i];
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, 68, 0, 2 * Math.PI); ctx.clip();
    if (img) ctx.drawImage(img, x - 125, y - 70, 250, 140);
    else label(`0${i+1}`, x, y + 12, 34, '#a3afc4', 90);
    ctx.restore();
    ctx.strokeStyle = img ? color : '#63728b'; ctx.lineWidth = 4;
    ctx.setLineDash(img ? [] : [6, 8]);
    ctx.beginPath(); ctx.arc(x, y, 74, 0, 2 * Math.PI); ctx.stroke();
    label(name, x, y + 123, 22, img ? color : '#abb8cd', 172);
  });
  ctx.setLineDash([6, 8]); ctx.lineWidth = 2; ctx.strokeStyle = '#516379';
  ctx.beginPath(); ctx.moveTo(62, 731); ctx.lineTo(1338, 731); ctx.stroke();
  label('GLAUCIA LEMOS     /     glaucialemos.dev', 700, 789, 25, mint, 1200);
  ctx.setLineDash([]); ctx.strokeStyle = '#c5e8e2'; ctx.strokeRect(22, 22, 1356, 806);
  const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('PNG unavailable');
  return new File([blob], 'galaxia-encantada.png', { type: 'image/png' });
}

export function Postcard(props: Card) {
  const [status, setStatus] = useState<'idle' | 'busy' | 'error'>('idle');
  const t = passport[props.lang];
  const sharing = navigator.canShare?.({ files: [new File([''], 'card.png', { type: 'image/png' })] });
  async function save(share: boolean) {
    setStatus('busy');
    try {
      const file = await renderCard(props);
      if (share && navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file] });
      else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(file); a.download = file.name; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      }
      setStatus('idle');
    } catch (error) {
      setStatus(error instanceof DOMException && error.name === 'AbortError' ? 'idle' : 'error');
    }
  }
  return <div className="pp-row">
    <button type="button" className="pp-download" disabled={status === 'busy'} onClick={() => save(false)}>↓ {t.download}</button>
    {sharing && <button type="button" disabled={status === 'busy'} onClick={() => save(true)}>{t.share}</button>}
    {status === 'error' && <p role="alert">{t.failed}</p>}
  </div>;
}
