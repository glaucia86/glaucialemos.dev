import type { World } from '@/lib/passport';

const poses: Record<World, [string, string]> = {
  'earth-observatory': ['stand', 'paw'],
  niveora: ['stand', 'sit-up'],
  'mars-lab': ['stand', 'front'],
  'earth-orbit': ['stand', 'paw'],
  aurelia: ['stand', 'paw'],
  lumina: ['stand', 'sit-up'],
  'beyond-orbit': ['float-idle', 'float-c'],
};

export const plate = (scene: World) => `/galaxia/scenes/${scene}/background.webp`;
export const prince = (scene: World, happy: boolean) =>
  `/galaxia/actors/prince/${scene}/${poses[scene][Number(happy)]}.webp`;

// Imaginary constellations in a 100 × 100 viewport. No time limit or drag gesture.
export const patterns = [
  [[49, 14], [78, 45], [46, 87], [22, 38]],
  [[75, 15], [70, 60], [25, 85], [30, 42]],
  [[50, 14], [74, 50], [50, 86], [26, 50]],
  [[20, 20], [50, 47], [80, 20], [50, 84]],
];
