// Aggregates the 12 curated Traditional Culture Micro-Galleries (4 realms × 3 galleries × 16 chars = 192 HSK 3.0 chars).
import { NATURE_GALLERIES } from './galleries/nature_galleries.mjs';
import { LIVING_GALLERIES } from './galleries/living_galleries.mjs';
import { SOCIETY_GALLERIES } from './galleries/society_galleries.mjs';
import { SPIRIT_GALLERIES } from './galleries/spirit_galleries.mjs';

export const CULTURE_GALLERIES = [
  ...NATURE_GALLERIES,
  ...LIVING_GALLERIES,
  ...SOCIETY_GALLERIES,
  ...SPIRIT_GALLERIES,
];
