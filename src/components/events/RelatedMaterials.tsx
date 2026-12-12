import { talkVideos } from '@/data/prova-social';
import { marsLabs } from '@/i18n/mars-labs';

const recording = talkVideos.find(video => video.event === 'BrazilJS Conf' && video.year === 2024);

// The source is stable across locales and annual re-ordering of the log.
export function RelatedMaterials({ source, locale }: { source: string; locale: string }) {
  const lang = locale === 'en' || locale === 'es' ? locale : 'pt';
  const t = marsLabs[lang];
  const rag = source === 'https://www.braziljs.org/p/weekly-474-julian-assange-esta-livre';
  if (!rag && source !== 'https://www.cs80rio.com.br/' && source !== 'https://globalai.community/e/oyoh5sq2') return null;
  return <div className="log-related" role="group" aria-label={t.route}>
    {rag ? <>
      {recording && <a href={recording.url} target="_blank" rel="noopener noreferrer">{t.videos} ↗</a>}
      <a href={`/${lang}/conteudo?q=RAG#artigos`}>{t.articles} →</a>
      <a href="https://github.com/glaucia86/rag-search-ingestion-langchainjs-gemini" target="_blank" rel="noopener noreferrer">{t.code} ↗</a>
    </> : <>
      <a href={`/${lang}/projetos#laboratorio`}>{t.practice} →</a>
      <a href={`/${lang}/servicos#orbitas`}>{t.workshop} →</a>
    </>}
  </div>;
}
