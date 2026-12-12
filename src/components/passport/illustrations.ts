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
