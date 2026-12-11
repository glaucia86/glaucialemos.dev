// Produce a review queue. Remote text is never committed, published, or passed to the shell.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const sources = {
  Hashnode: 'https://glaucialemos.hashnode.dev/rss.xml',
  DEV: 'https://dev.to/api/articles?username=glaucia86&per_page=30',
  Luma: 'https://api2.luma.com/user/profile/events-hosting?user_api_id=usr-vzS4gy5xft616VR&period=past&pagination_limit=50',
};
const allowedHosts = new Set([
  'dev.to', 'glaucialemos.hashnode.dev', 'glaucia86.medium.com', 'medium.com', 'techcommunity.microsoft.com',
  'www.linkedin.com', 'pt.linkedin.com', 'luma.com', 'github.com', 'www.youtube.com', 'www.braziljs.org',
  'www.sympla.com.br', 'globalai.community', 'developer.microsoft.com', 'www.cs80rio.com.br', 'nodejsone.com',
]);

export function publicLink(raw, host) {
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.port || url.username || url.password || !allowedHosts.has(url.hostname)) return;
    if (host && host !== url.hostname) return;
    url.hash = '';
    return url.href.replace(/\/$/, '');
  } catch { return; }
}

export function candidates(feed, body, known) {
  let links;
  if (feed === 'Hashnode') {
    links = [...body.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, entry]) =>
      publicLink(entry.match(/<link>([^<]+)<\/link>/)?.[1]?.trim(), 'glaucialemos.hashnode.dev'));
  } else if (feed === 'DEV') {
    links = JSON.parse(body).map(post => publicLink(post.url, 'dev.to'));
  } else {
    links = JSON.parse(body).entries.map(({ event }) => publicLink(new URL(event.url, 'https://luma.com'), 'luma.com'));
  }
  if (!links.length || links.some(link => !link)) throw new Error('Unrecognized response');
  return [...new Set(links)].filter(link => !known.has(link));
}

// No redirects or credentials. Only 404/410 confirmed by GET warrant a broken-link warning.
export async function checkLink(link, request = fetch) {
  const url = publicLink(link);
  if (!url) return 'skip';
  const options = { redirect: 'manual', signal: AbortSignal.timeout(7000) };
  try {
    let response = await request(url, { ...options, method: 'HEAD' });
    if ([404, 405, 410].includes(response.status)) {
      response = await request(url, options);
      await response.body?.cancel();
      if ([404, 410].includes(response.status)) return 'missing';
    }
    return response.ok ? 'ok' : 'inconclusive';
  } catch { return 'inconclusive'; }
}

async function main() {
  const records = async file => JSON.parse(await readFile(`src/data/${file}.json`, 'utf8'));
  const known = new Set([
    ...(await records('artigos')).map(item => item.url),
    ...(await records('eventos')).map(item => item.fonte),
    'https://luma.com/56vdjyl6', // Same session as luma.com/ayg5q20m.
  ].map(link => publicLink(link)).filter(Boolean));
  const lines = ['## Revisão de conteúdo', '', 'Confirme autoria, idioma e data. Só inclua eventos realizados ou confirmados.', ''];
  for (const [source, url] of Object.entries(sources)) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error('Feed unavailable');
      const pending = candidates(source, await response.text(), known);
      lines.push(`### ${source}`, '', ...pending.map(link => `- <${link}>`), ...(pending.length ? [] : ['Sem novos links.']), '');
    } catch {
      lines.push(`- Não foi possível conferir ${source} nesta execução.`, '');
    }
  }
  if (!process.argv.includes('--feeds-only')) {
    const links = [...known];
    const results = [];
    for (let i = 0; i < links.length; i += 4) {
      results.push(...await Promise.all(links.slice(i, i + 4).map(link => checkLink(link))));
    }
    const missing = links.filter((_, i) => results[i] === 'missing');
    lines.push('### Links para conferir', '', ...missing.map(link => `- HTTP 404 ou 410 em <${link}>`),
      `${links.length} links consultados. ${results.filter(result => result === 'inconclusive').length} respostas inconclusivas, incluindo redirecionamentos e bloqueios.`);
  }
  lines.push('', 'Confira também o perfil, o livro, os destaques do laboratório e as permissões de uso dos depoimentos.');
  await writeFile('editorial-review.md', lines.join('\n') + '\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
