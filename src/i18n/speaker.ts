import { book, communityTitles, professionalTitle } from '@/data/profile';

export const speaker = {
  pt: {
    title: 'Para quem organiza eventos · Bio e fotos',
    bio: 'Biografia', lengths: ['Curta', 'Média', 'Completa'], copy: 'Copiar biografia', copied: 'Biografia copiada', manual: 'Selecione a biografia acima para copiar.',
    photos: 'Fotos para divulgação', download: 'Baixar foto', archive: 'Materiais de palestras', languages: 'Palestras em português, inglês e espanhol',
    paragraphs: [
      `Glaucia Lemos é ${professionalTitle} com foco em IA aplicada. É ${new Intl.ListFormat('pt-BR').format(communityTitles)}. Ensina equipes a usar agentes de IA para escrever, testar e revisar código.`,
      `É coautora de ${book.name}, publicado pela Packt. Durante mais de seis anos na Microsoft, atuou como Developer Advocate nas comunidades de JavaScript e TypeScript.`,
      'Em suas palestras e workshops, Glaucia mostra como uma equipe pode sair de uma especificação e chegar a uma entrega que consiga verificar. Usa exemplos em TypeScript, servidores MCP e testes automatizados para discutir onde a revisão humana faz diferença.',
    ],
  },
  en: {
    title: 'For event organizers · Bio and photos',
    bio: 'Biography', lengths: ['Short', 'Medium', 'Full'], copy: 'Copy bio', copied: 'Bio copied', manual: 'Select the bio above to copy it.',
    photos: 'Event photos', download: 'Download photo', archive: 'Talk materials', languages: 'Talks in Portuguese, English and Spanish',
    paragraphs: [
      `Glaucia Lemos is a ${professionalTitle} specializing in applied AI. She is a ${new Intl.ListFormat('en').format(communityTitles)}. She teaches teams to use AI agents to write, test and review code.`,
      `She co-authored ${book.name}, published by Packt. She spent more than six years at Microsoft as a Developer Advocate working with the JavaScript and TypeScript communities.`,
      'In her talks and workshops, Glaucia shows teams how to turn a specification into software they can verify. She uses TypeScript examples, MCP servers and automated tests to explore where human review makes a difference.',
    ],
  },
  es: {
    title: 'Para quienes organizan eventos · Biografía y fotos',
    bio: 'Biografía', lengths: ['Corta', 'Media', 'Completa'], copy: 'Copiar biografía', copied: 'Biografía copiada', manual: 'Selecciona la biografía de arriba para copiarla.',
    photos: 'Fotos para difusión', download: 'Descargar foto', archive: 'Materiales de charlas', languages: 'Charlas en portugués, inglés y español',
    paragraphs: [
      `Glaucia Lemos es ${professionalTitle} y se especializa en IA aplicada. Es ${new Intl.ListFormat('es').format(communityTitles)}. Enseña a equipos a usar agentes de IA para escribir, probar y revisar código.`,
      `Es coautora de ${book.name}, publicado por Packt. Durante más de seis años trabajó en Microsoft como Developer Advocate con las comunidades de JavaScript y TypeScript.`,
      'En sus charlas y talleres, Glaucia muestra cómo pasar de una especificación a una entrega que el equipo pueda verificar. Usa ejemplos en TypeScript, servidores MCP y pruebas automatizadas para explorar dónde la revisión humana marca la diferencia.',
    ],
  },
};
