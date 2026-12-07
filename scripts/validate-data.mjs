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
const phonetic = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'phonetic-confusables.json'), 'utf8'));
const scenes = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'scenes.json'), 'utf8'));
const families = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'etymology-families.json'), 'utf8'));
const cultureCards = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'culture-cards.json'), 'utf8'));
const puzzles = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'assembly-puzzles.json'), 'utf8'));
const picQuiz = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'picture-quiz.json'), 'utf8'));

if (hsk1.length < 300) {
  throw new Error(`Expected >= 300 HSK 1 characters, got ${hsk1.length}`);
}

const charSet = new Set(hsk1.map((c) => c.char));
if (charSet.size !== hsk1.length) {
  throw new Error(`Duplicate characters found in hsk-1.json`);
}

for (const entry of hsk1) {
  assertLocalized(entry.meanings, `${entry.char}.meanings`);
  entry.words.forEach((w, i) => assertLocalized(w.translations, `${entry.char}.words[${i}]`));
  entry.examples.forEach((ex, i) => assertLocalized(ex.translations, `${entry.char}.examples[${i}]`));
  if (entry.confusableTip) assertLocalized(entry.confusableTip, `${entry.char}.confusableTip`);
  if (entry.phoneticTip) assertLocalized(entry.phoneticTip, `${entry.char}.phoneticTip`);
}

for (const group of confusables) {
  assertLocalized(group.title, `confusable.${group.id}.title`);
  assertLocalized(group.tip, `confusable.${group.id}.tip`);
  for (const ch of group.chars) {
    if (!charSet.has(ch)) throw new Error(`Confusable char "${ch}" missing in hsk-1.json`);
  }
}

for (const group of phonetic) {
  assertLocalized(group.title, `phonetic.${group.id}.title`);
  assertLocalized(group.tip, `phonetic.${group.id}.tip`);
  for (const ch of group.chars) {
    if (!charSet.has(ch)) throw new Error(`Phonetic char "${ch}" missing in hsk-1.json`);
  }
}

for (const sc of scenes) {
  assertLocalized(sc.title, `scene.${sc.id}.title`);
  for (const ch of sc.chars) {
    if (!charSet.has(ch)) throw new Error(`Scene char "${ch}" in ${sc.id} missing in hsk-1.json`);
  }
}

for (const card of cultureCards) {
  if (!charSet.has(card.char)) throw new Error(`Culture card char "${card.char}" missing`);
  assertLocalized(card.title, `culture.${card.id}.title`);
  assertLocalized(card.summary, `culture.${card.id}.summary`);
  assertLocalized(card.customNote, `culture.${card.id}.customNote`);
}

for (const p of puzzles) {
  if (!charSet.has(p.targetChar)) throw new Error(`Assembly puzzle target "${p.targetChar}" missing`);
  assertLocalized(p.hint, `puzzle.${p.id}.hint`);
}

for (const q of picQuiz) {
  if (!charSet.has(q.targetChar)) throw new Error(`Picture quiz target "${q.targetChar}" missing`);
  for (const opt of q.options) {
    if (!charSet.has(opt)) throw new Error(`Picture quiz option "${opt}" missing`);
  }
  assertLocalized(q.caption, `picQuiz.${q.id}.caption`);
}

for (const fam of families) {
  assertLocalized(fam.title, `family.${fam.id}.title`);
  for (const node of fam.nodes) {
    if (!charSet.has(node.char)) throw new Error(`Etymology char "${node.char}" missing`);
    assertLocalized(node.story, `family.${fam.id}.${node.char}.story`);
    assertLocalized(node.sourceCitation, `family.${fam.id}.${node.char}.sourceCitation`);
  }
}

console.log(`Validation v2 passed! Total=${hsk1.length}, Core50+=${index.core50Count}, scenes=${scenes.length}, phonetic=${phonetic.length}, culture=${cultureCards.length}, puzzles=${puzzles.length}, picQuiz=${picQuiz.length}.`);
