import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../public/data');
const LANGS = ['zh', 'en', 'ru', 'ja', 'ko', 'th'];

function assertLocalized(obj, ctx) {
  for (const lang of LANGS) {
    if (!obj || typeof obj[lang] !== 'string' || obj[lang].trim().length === 0) {
      throw new Error(`Missing "${lang}" translation at ${ctx}`);
    }
  }
}

const index = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'index.json'), 'utf8'));
const hsk1 = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'hsk-1.json'), 'utf8'));
const confusables = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'confusables.json'), 'utf8'));
const families = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'etymology-families.json'), 'utf8'));

if (hsk1.length !== 300) {
  throw new Error(`Expected exactly 300 HSK 1 characters, got ${hsk1.length}`);
}

const charSet = new Set(hsk1.map((c) => c.char));
if (charSet.size !== 300) {
  throw new Error(`Duplicate characters found in hsk-1.json`);
}

for (const entry of hsk1) {
  assertLocalized(entry.meanings, `${entry.char}.meanings`);
  if (!entry.words || entry.words.length === 0) {
    throw new Error(`Missing words on ${entry.char}`);
  }
  entry.words.forEach((w, i) => assertLocalized(w.translations, `${entry.char}.words[${i}]`));
  if (!entry.examples || entry.examples.length === 0) {
    throw new Error(`Missing examples on ${entry.char}`);
  }
  entry.examples.forEach((ex, i) => assertLocalized(ex.translations, `${entry.char}.examples[${i}]`));
  if (entry.confusableTip) {
    assertLocalized(entry.confusableTip, `${entry.char}.confusableTip`);
  }
}

for (const group of confusables) {
  assertLocalized(group.title, `confusable.${group.id}.title`);
  assertLocalized(group.tip, `confusable.${group.id}.tip`);
  for (const ch of group.chars) {
    if (!charSet.has(ch)) {
      throw new Error(`Confusable char "${ch}" in group ${group.id} not found in hsk-1.json`);
    }
  }
}

for (const fam of families) {
  assertLocalized(fam.title, `family.${fam.id}.title`);
  assertLocalized(fam.subtitle, `family.${fam.id}.subtitle`);
  for (const node of fam.nodes) {
    if (!charSet.has(node.char)) {
      throw new Error(`Etymology char "${node.char}" in ${fam.id} not found in hsk-1.json`);
    }
    assertLocalized(node.meaning, `family.${fam.id}.${node.char}.meaning`);
    assertLocalized(node.story, `family.${fam.id}.${node.char}.story`);
    if (node.stages.length !== 5) {
      throw new Error(`Expected 5 evolution stages for ${node.char}`);
    }
    node.stages.forEach((s) => {
      assertLocalized(s.era, `${node.char}.${s.stage}.era`);
      assertLocalized(s.note, `${node.char}.${s.stage}.note`);
    });
  }
}

console.log(`Validation passed! Index target=${index.totalTargetChars}, loaded=${hsk1.length}, all 6 languages verified.`);
