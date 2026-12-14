// Aggregates all 20 curated Traditional Culture Micro-Galleries (4 realms × 5 galleries × 16 chars = 320 HSK 3.0 chars).
import { NATURE_GALLERIES } from './galleries/nature_galleries.mjs';
import { NATURE_GALLERIES_EXTRA } from './galleries/nature_galleries_extra.mjs';
import { LIVING_GALLERIES } from './galleries/living_galleries.mjs';
import { LIVING_GALLERIES_EXTRA } from './galleries/living_galleries_extra.mjs';
import { SOCIETY_GALLERIES } from './galleries/society_galleries.mjs';
import { SOCIETY_GALLERIES_EXTRA } from './galleries/society_galleries_extra.mjs';
import { SPIRIT_GALLERIES } from './galleries/spirit_galleries.mjs';
import { SPIRIT_GALLERIES_EXTRA } from './galleries/spirit_galleries_extra.mjs';

export const CULTURE_GALLERIES = [
  ...NATURE_GALLERIES,
  ...NATURE_GALLERIES_EXTRA,
  ...LIVING_GALLERIES,
  ...LIVING_GALLERIES_EXTRA,
  ...SOCIETY_GALLERIES,
  ...SOCIETY_GALLERIES_EXTRA,
  ...SPIRIT_GALLERIES,
  ...SPIRIT_GALLERIES_EXTRA,
];
