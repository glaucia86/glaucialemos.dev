import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { speaker } from '@/i18n/speaker';
import { worlds, publicWorlds, type World } from '@/lib/seo';

export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return publicWorlds.flatMap(world => locales.map(lang => ({ world, lang })));
}

export async function GET(_: Request, { params }: { params: Promise<{ lang: string; world: string }> }) {
  const { lang, world } = await params;
  if (!isLocale(lang) || !Object.hasOwn(worlds, world)) return new Response(null, { status: 404 });
  const key = world as World;
  const { nav } = getDictionary(lang);
  const titles = {
    home: 'Galáxia Encantada', sobre: nav.about, projetos: nav.projects, eventos: nav.events,
    conteudo: nav.content, servicos: nav.services, 'speaker-kit': speaker[lang].title,
  };
  const plate = await sharp(`public/galaxia/scenes/${worlds[key]}/background.webp`).resize(1200, 630).jpeg().toBuffer();
  const image = new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', color: 'white', backgroundImage: `url(data:image/jpeg;base64,${plate.toString('base64')})` }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', padding: 78,
        backgroundImage: 'linear-gradient(90deg, #080718 0%, #080718da 43%, #08071833 100%)' }}>
        <div style={{ fontSize: 30, letterSpacing: 4, color: '#7cf29a' }}>GLAUCIALEMOS.DEV</div>
        <div style={{ fontSize: 93, marginTop: 40, fontWeight: 700 }}>Glaucia Lemos</div>
        <div style={{ fontSize: 48, marginTop: 15, color: '#ffd3a1' }}>{titles[key]}</div>
      </div>
    </div>, { width: 1200, height: 630 },
  );
  const jpg = await sharp(await image.arrayBuffer()).jpeg({ quality: 87 }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
}
