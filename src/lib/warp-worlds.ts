// The passport uses the same order, names and routes as the jump on the home page.
export const WARP_WORLDS = [
  { scene: "earth-observatory", path: "" },
  { scene: "niveora", path: "/sobre" },
  { scene: "mars-lab", path: "/projetos" },
  { scene: "earth-orbit", path: "/eventos" },
  { scene: "aurelia", path: "/servicos" },
  { scene: "lumina", path: "/conteudo" },
  { scene: "beyond-orbit", path: null },
] as const;

export const WORLD_NAMES = {
  pt: ["Observatório", "Nivéora", "Marte", "Atlas", "Aurélia", "Lúmina", "???"],
  en: ["Observatory", "Nivéora", "Mars", "Atlas", "Aurélia", "Lúmina", "???"],
  es: ["Observatorio", "Nivéora", "Marte", "Atlas", "Aurélia", "Lúmina", "???"],
} as const;
