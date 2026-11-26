import type { MapaBits } from './SpritePixel';

/**
 * Sprites desenhados à mão, para os casos que o pixelarticons não cobre ou em
 * que 24dp é grande demais. Mantenha cada mapa retangular (todas as linhas com
 * o mesmo comprimento).
 */

/** Gota d'água 7x8 — o pacote de ícones não tem equivalente. */
export const GOTA: MapaBits = [
  '...#...',
  '...#...',
  '..###..',
  '.#####.',
  '#######',
  '#######',
  '.#####.',
  '..###..',
];

/** Marca de confirmação compacta 7x6, para espaços apertados. */
export const MARCA: MapaBits = [
  '......#',
  '.....##',
  '#...##.',
  '##.##..',
  '.####..',
  '..##...',
];

/** Coração 7x6, para favoritos em linha com texto pequeno. */
export const CORACAO: MapaBits = [
  '.##.##.',
  '#######',
  '#######',
  '.#####.',
  '..###..',
  '...#...',
];
