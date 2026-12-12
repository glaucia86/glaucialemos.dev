import { communityTitles, professionalRole } from "@/data/profile";
import { commercial } from "./commercial";
const recognitions = communityTitles.map(title => title.toUpperCase());
const affiliations = [...communityTitles, "ex-Microsoft"].join(" · ");

export type HolonetCopy = {
  boot: { lines: [string, string, string, string]; granted: string; skip: string; label: string };
  sound: { on: string; off: string; settings: string; music: string; effects: string; invite: string; inviteOn: string; inviteOff: string };
  hud: { channel: string; location: string; signal: string; ticker: string[]; scroll: string; push: string; force: string; touch: string; glaucia: string; prince: string; console: string; hangar: string; lantern: string; wish: string; lights: string; coordinates: string; countdown: [string, string, string, string] };
  telescope: { title: string; intro: string; close: string; hint: string; source: string };
  guide: { text: string; cta: string };
  episodes: [string, string, string, string, string];
  crew: { title: string; sheetLabel: string; sheet: [[string, string], [string, string], [string, string], [string, string]]; route: string; card: string; linkedin: string; more: string; mapTitle: string; mapIntro: string; close: string };
  holocron: { featured: string; run: string; grounded: string; refused: string; archive: string };
  galaxy: { title: string; intro: string; routes: string; year: string; signal: string };
  missions: { title: string; intro: string; labels: [string, string, string]; accept: string };
  credits: { title: string; body: string; cta: string; secondary: string; top: string; end: string };
};

export const holonet: Record<"pt" | "en" | "es", HolonetCopy> = {
  pt: {
    boot: { lines: ["OBSERVATÓRIO DAS PRIMEIRAS LUZES // calibrando lentes", "tripulação a bordo: GLAUCIA_LEMOS + PRINCE", `classe: ${professionalRole} · Microsoft MVP`, "mapeando {events} encontros em {countries} países"], granted: "CÉU LIMPO", skip: "Pular abertura", label: "Abertura do observatório" },
    sound: { on: "Ligar sons", off: "Desligar sons", settings: "Controles de áudio", music: "Música", effects: "Efeitos e ambiente", invite: "Esta experiência tem música e sons. Quer ligar?", inviteOn: "Ligar o som", inviteOff: "Agora não" },
    hud: { channel: "TRANSMISSÃO // GALÁXIA ENCANTADA", location: "OBSERVATÓRIO DAS PRIMEIRAS LUZES · TERRA", signal: "SINAL", ticker: [...recognitions, "AGENTES DE IA", "RAG", "SPEC-DRIVEN DEVELOPMENT", "TYPESCRIPT", "LIDERANÇA TÉCNICA"], scroll: "Role para decolar", push: "Clique na Glaucia, no Prince e nas luzes · pegue estrelas cadentes · segure o céu para decolar", force: "Ignição", touch: "Toque nos personagens e nas luzes · segure o céu para decolar", glaucia: "Glaucia: abrir o telescópio de carreira", prince: "Prince: seguir o faro", console: "Console do hangar", hangar: "Hangar da montanha", lantern: "Lanterna {n}: apagar ou acender", wish: "Estrelas", lights: "Luzes apagadas",  coordinates: "Coordenadas recebidas", countdown: ["3", "2", "1", "Decolar!"] },
    guide: { text: "Este site esconde {n} segredos pelas páginas. Se encontrá-los, liberará 2 páginas secretas.", cta: "Abrir o rádio estelar" },
    telescope: { title: "Telescópio de carreira", intro: "Cada estrela desta constelação é um capítulo real da minha trajetória.", close: "Voltar ao terraço", hint: "Passe o mouse, toque ou use Tab nas estrelas. Esc fecha.", source: "Fonte" },
    episodes: ["Capítulo 1 — Início", "Capítulo 2 — Quem sou", "Capítulo 3 — Projetos", "Capítulo 4 — Eventos", "Capítulo 5 — Workshops e mentorias"],
    crew: { title: "Uma engenheira forjada em comunidade.", sheetLabel: "Ficha da tripulante", sheet: [["Classe", professionalRole], ["Afiliação", affiliations], ["Especialidade", "IA aplicada · Agentes · RAG · SDD · Context Engineering · Harness Engineering"], ["Idiomas", "Português · English · Español"]], route: "Rota estelar da carreira", card: "Exploradora da Comunidade", linkedin: "Ver meu LinkedIn", more: "Ver a trajetória completa", mapTitle: "Trajetória completa", mapIntro: "Todos os cargos, empresa por empresa, com a fonte de cada um. Filtre por fase da carreira.", close: "Fechar" },
    holocron: { featured: "Arquivo em destaque", run: "executar", grounded: "resposta com fonte", refused: "sem fonte: resposta recusada", archive: "Projetos relevantes · os mais estrelados do meu GitHub" },
    galaxy: { title: "Onde já palestrei.", intro: "Palestras, workshops e eventos que organizei, presenciais e online. Explore por país e por ano.", routes: "Rotas registradas", year: "Ano", signal: "transmissões" },
    missions: { title: "Escolha sua missão.", intro: commercial.pt.formatsIntro, labels: ["Missão 01 · Times", "Missão 02 · Lideranças", "Missão 03 · Palcos"], accept: "Aceitar missão" },
    credits: { title: "Seu time é a próxima parada.", body: "Conte o desafio. A gente escolhe juntos a rota: estratégia, engenharia e IA no ritmo do seu time.", cta: "Abrir transmissão", secondary: "Mandar DM no LinkedIn", top: "Voltar ao topo", end: "Fim da transmissão // Até a próxima órbita" },
  },
  en: {
    boot: { lines: ["FIRST LIGHT OBSERVATORY // calibrating lenses", "crew on board: GLAUCIA_LEMOS + PRINCE", `class: ${professionalRole} · Microsoft MVP`, "mapping {events} encounters in {countries} countries"], granted: "CLEAR SKIES", skip: "Skip intro", label: "Observatory start-up" },
    sound: { on: "Turn sound on", off: "Turn sound off", settings: "Audio controls", music: "Music", effects: "Effects and ambience", invite: "This experience has music and sound. Turn it on?", inviteOn: "Turn sound on", inviteOff: "Not now" },
    hud: { channel: "TRANSMISSION // ENCHANTED GALAXY", location: "FIRST LIGHT OBSERVATORY · EARTH", signal: "SIGNAL", ticker: [...recognitions, "AI AGENTS", "RAG", "SPEC-DRIVEN DEVELOPMENT", "TYPESCRIPT", "TECH LEADERSHIP"], scroll: "Scroll to lift off", push: "Click Glaucia, Prince and the lights · catch shooting stars · hold the sky to lift off", force: "Ignition", touch: "Tap the characters and the lights · hold the sky to lift off", glaucia: "Glaucia: open the career telescope", prince: "Prince: follow his nose", console: "Hangar console", hangar: "Mountain hangar", lantern: "Lantern {n}: switch off or on", wish: "Stars", lights: "Lights off",  coordinates: "Coordinates received", countdown: ["3", "2", "1", "Lift-off!"] },
    guide: { text: "This site hides {n} secrets across its pages. Find them and you will unlock 2 secret pages.", cta: "Open the star radio" },
    telescope: { title: "Career telescope", intro: "Every star in this constellation is a real chapter of my journey.", close: "Back to the terrace", hint: "Hover, tap or Tab through the stars. Esc closes.", source: "Source" },
    episodes: ["Chapter 1 — Home", "Chapter 2 — Who I am", "Chapter 3 — Projects", "Chapter 4 — Events", "Chapter 5 — Workshops & mentoring"],
    crew: { title: "An engineer forged in community.", sheetLabel: "Crew sheet", sheet: [["Class", professionalRole], ["Affiliation", affiliations], ["Specialty", "Applied AI · Agents · RAG · SDD · Context Engineering · Harness Engineering"], ["Languages", "Português · English · Español"]], route: "Career star route", card: "Community Explorer", linkedin: "See my LinkedIn", more: "See the full career path", mapTitle: "Full career path", mapIntro: "Every role, company by company, each with its source. Filter by career phase.", close: "Close" },
    holocron: { featured: "Featured archive", run: "run", grounded: "grounded answer", refused: "no source: answer refused", archive: "Relevant projects · my most-starred GitHub repositories" },
    galaxy: { title: "Where I have spoken.", intro: "Talks, workshops and events I organized, in person and online. Explore by country and year.", routes: "Recorded routes", year: "Year", signal: "transmissions" },
    missions: { title: "Choose your mission.", intro: commercial.en.formatsIntro, labels: ["Mission 01 · Teams", "Mission 02 · Leaders", "Mission 03 · Stages"], accept: "Accept mission" },
    credits: { title: "Your team is the next stop.", body: "Share the challenge. We will chart the route together: strategy, engineering and AI at your team’s pace.", cta: "Open transmission", secondary: "Send a LinkedIn DM", top: "Back to top", end: "End of transmission // See you next orbit" },
  },
  es: {
    boot: { lines: ["OBSERVATORIO DE LAS PRIMERAS LUCES // calibrando lentes", "tripulación a bordo: GLAUCIA_LEMOS + PRINCE", `clase: ${professionalRole} · Microsoft MVP`, "mapeando {events} encuentros en {countries} países"], granted: "CIELO DESPEJADO", skip: "Saltar apertura", label: "Apertura del observatorio" },
    sound: { on: "Activar sonidos", off: "Desactivar sonidos", settings: "Controles de audio", music: "Música", effects: "Efectos y ambiente", invite: "Esta experiencia tiene música y sonidos. ¿Los activamos?", inviteOn: "Activar el sonido", inviteOff: "Ahora no" },
    hud: { channel: "TRANSMISIÓN // GALAXIA ENCANTADA", location: "OBSERVATORIO DE LAS PRIMERAS LUCES · TIERRA", signal: "SEÑAL", ticker: [...recognitions, "AGENTES DE IA", "RAG", "SPEC-DRIVEN DEVELOPMENT", "TYPESCRIPT", "LIDERAZGO TÉCNICO"], scroll: "Desplázate para despegar", push: "Clic en Glaucia, en Prince y en las luces · atrapa estrellas fugaces · mantén el cielo para despegar", force: "Ignición", touch: "Toca a los personajes y las luces · mantén el cielo para despegar", glaucia: "Glaucia: abrir el telescopio de carrera", prince: "Prince: seguir su olfato", console: "Consola del hangar", hangar: "Hangar de la montaña", lantern: "Farol {n}: apagar o encender", wish: "Estrellas", lights: "Luces apagadas",  coordinates: "Coordenadas recibidas", countdown: ["3", "2", "1", "¡Despegue!"] },
    guide: { text: "Este sitio esconde {n} secretos en sus páginas. Si los encuentras, liberarás 2 páginas secretas.", cta: "Abrir la radio estelar" },
    telescope: { title: "Telescopio de carrera", intro: "Cada estrella de esta constelación es un capítulo real de mi trayectoria.", close: "Volver a la terraza", hint: "Pasa el ratón, toca o usa Tab en las estrellas. Esc cierra.", source: "Fuente" },
    episodes: ["Capítulo 1 — Inicio", "Capítulo 2 — Quién soy", "Capítulo 3 — Proyectos", "Capítulo 4 — Eventos", "Capítulo 5 — Talleres y mentorías"],
    crew: { title: "Una ingeniera forjada en comunidad.", sheetLabel: "Ficha de la tripulante", sheet: [["Clase", professionalRole], ["Afiliación", affiliations], ["Especialidad", "IA aplicada · Agentes · RAG · SDD · Context Engineering · Harness Engineering"], ["Idiomas", "Português · English · Español"]], route: "Ruta estelar de la carrera", card: "Exploradora de la Comunidad", linkedin: "Ver mi LinkedIn", more: "Ver la trayectoria completa", mapTitle: "Trayectoria completa", mapIntro: "Todos los cargos, empresa por empresa, cada uno con su fuente. Filtra por etapa de la carrera.", close: "Cerrar" },
    holocron: { featured: "Archivo destacado", run: "ejecutar", grounded: "respuesta con fuente", refused: "sin fuente: respuesta rechazada", archive: "Proyectos relevantes · los más destacados de mi GitHub" },
    galaxy: { title: "Dónde he dado charlas.", intro: "Charlas, talleres y eventos que organicé, presenciales y online. Explora por país y por año.", routes: "Rutas registradas", year: "Año", signal: "transmisiones" },
    missions: { title: "Elige tu misión.", intro: commercial.es.formatsIntro, labels: ["Misión 01 · Equipos", "Misión 02 · Líderes", "Misión 03 · Escenarios"], accept: "Aceptar misión" },
    credits: { title: "Tu equipo es la próxima parada.", body: "Cuéntame el desafío. Elegimos juntos la ruta: estrategia, ingeniería e IA al ritmo de tu equipo.", cta: "Abrir transmisión", secondary: "Enviar DM en LinkedIn", top: "Volver arriba", end: "Fin de la transmisión // Hasta la próxima órbita" },
  },
};
