import { book } from '@/data/profile';

export const speaker = {
  pt: {
    title: 'Kit para eventos', description: 'Biografias, fotos, temas e gravações de Glaucia Lemos para quem organiza conferências e encontros de tecnologia.',
    bio: 'Biografia', lengths: ['Curta', 'Média', 'Completa'], copy: 'Copiar biografia', copied: 'Biografia copiada', manual: 'Selecione a biografia acima para copiar.',
    photos: 'Fotos para divulgação', download: 'Baixar foto', archive: 'Materiais de palestras', languages: 'Palestras em português, inglês e espanhol',
    paragraphs: [
      'Glaucia Lemos é engenheira de software e de IA. Ensina equipes a usar agentes para escrever, testar e revisar código.',
      `É Microsoft MVP e coautora do livro ${book.name}, publicado pela Packt. Trabalhou na Microsoft como Developer Advocate, criando conteúdo técnico e apoiando comunidades de desenvolvimento.`,
      'Em suas palestras e workshops, Glaucia mostra como uma equipe pode sair de uma especificação e chegar a uma entrega que consiga verificar. Usa exemplos em TypeScript, servidores MCP e testes automatizados para discutir onde a revisão humana faz diferença.',
    ],
  },
  en: {
    title: 'Speaker kit', description: 'Bios, photos, topics and recordings of Glaucia Lemos for conference and meetup organizers.',
    bio: 'Biography', lengths: ['Short', 'Medium', 'Full'], copy: 'Copy bio', copied: 'Bio copied', manual: 'Select the bio above to copy it.',
    photos: 'Event photos', download: 'Download photo', archive: 'Talk materials', languages: 'Talks in Portuguese, English and Spanish',
    paragraphs: [
      'Glaucia Lemos is a software and AI engineer. She teaches teams how to use agents to write, test and review code.',
      `A Microsoft MVP, she co-authored ${book.name}, published by Packt. At Microsoft, she worked as a Developer Advocate, creating technical content and supporting developer communities.`,
      'In her talks and workshops, Glaucia shows teams how to turn a specification into software they can verify. She uses TypeScript examples, MCP servers and automated tests to explore where human review makes a difference.',
    ],
  },
  es: {
    title: 'Kit para eventos', description: 'Biografías, fotos, temas y grabaciones de Glaucia Lemos para quienes organizan conferencias y encuentros de tecnología.',
    bio: 'Biografía', lengths: ['Corta', 'Media', 'Completa'], copy: 'Copiar biografía', copied: 'Biografía copiada', manual: 'Selecciona la biografía de arriba para copiarla.',
    photos: 'Fotos para difusión', download: 'Descargar foto', archive: 'Materiales de charlas', languages: 'Charlas en portugués, inglés y español',
    paragraphs: [
      'Glaucia Lemos es ingeniera de software e IA. Enseña a equipos a usar agentes para escribir, probar y revisar código.',
      `Es Microsoft MVP y coautora de ${book.name}, publicado por Packt. Trabajó en Microsoft como Developer Advocate, creando contenido técnico y apoyando a comunidades de desarrollo.`,
      'En sus charlas y talleres, Glaucia muestra cómo pasar de una especificación a una entrega que el equipo pueda verificar. Usa ejemplos en TypeScript, servidores MCP y pruebas automatizadas para explorar dónde la revisión humana marca la diferencia.',
    ],
  },
};
