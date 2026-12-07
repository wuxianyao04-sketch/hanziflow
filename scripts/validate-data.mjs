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
const searchIndex = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'search-index.json'), 'utf8'));
const coreFeatured = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'core-featured.json'), 'utf8'));
const phonetic = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'phonetic-confusables.json'), 'utf8'));
const scenes = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'scenes.json'), 'utf8'));
const families = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'etymology-families.json'), 'utf8'));
const cultureCards = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'culture-cards.json'), 'utf8'));
const puzzles = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'assembly-puzzles.json'), 'utf8'));
const picQuiz = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'picture-quiz.json'), 'utf8'));

const charSet = new Set();
let totalCount = 0;

for (const lvl of index.levels) {
  if (lvl.status !== 'ready' || !lvl.dataFile) {
    throw new Error(`Level ${lvl.label} is not ready!`);
  }
  const entries = JSON.parse(fs.readFileSync(path.join(DATA_DIR, lvl.dataFile), 'utf8'));
  totalCount += entries.length;
  for (const entry of entries) {
    if (charSet.has(entry.char)) {
      throw new Error(`Duplicate char "${entry.char}" across HSK levels!`);
    }
    charSet.add(entry.char);
    assertLocalized(entry.meanings, `${entry.char}.meanings`);
    if (!entry.words || entry.words.length === 0) throw new Error(`Missing words on ${entry.char}`);
    if (!entry.examples || entry.examples.length === 0) throw new Error(`Missing examples on ${entry.char}`);
    for (const ex of entry.examples) {
      if (ex.zh.includes('请记住这个常用词') || ex.zh.includes('今天我们一起学习汉字')) {
        throw new Error(`Templated placeholder sentence found on ${entry.char}: ${ex.zh}`);
      }
    }
  }
}

if (totalCount < 3000) {
  throw new Error(`Expected >= 3000 total HSK 3.0 characters, got ${totalCount}`);
}
if (searchIndex.length !== totalCount) {
  throw new Error(`search-index.json length ${searchIndex.length} !== ${totalCount}`);
}

for (const group of phonetic) {
  for (const ch of group.chars) {
    if (!charSet.has(ch)) throw new Error(`Phonetic char "${ch}" missing`);
  }
}
for (const sc of scenes) {
  for (const ch of sc.chars) {
    if (!charSet.has(ch)) throw new Error(`Scene char "${ch}" missing`);
  }
}
for (const card of cultureCards) {
  if (!charSet.has(card.char)) throw new Error(`Culture card char "${card.char}" missing`);
}
for (const p of puzzles) {
  if (!charSet.has(p.targetChar)) throw new Error(`Assembly puzzle "${p.targetChar}" missing`);
}
for (const q of picQuiz) {
  if (!charSet.has(q.targetChar)) throw new Error(`Picture quiz "${q.targetChar}" missing`);
}
for (const fam of families) {
  for (const node of fam.nodes) {
    if (!charSet.has(node.char)) throw new Error(`Etymology char "${node.char}" missing`);
    for (const st of node.stages) {
      for (const p of st.svgPaths) {
        if (p.includes('NaN') || p.includes('undefined')) {
          throw new Error(`Invalid SVG path on etymology "${node.char}" (${st.stage}): ${p}`);
        }
      }
    }
  }
}

const totalEtyNodes = families.reduce((s, f) => s + f.nodes.length, 0);
console.log(`Validation v4 PASSED! Full HSK 3.0 1–9 loaded=${totalCount}, etymology=${families.length} families / ${totalEtyNodes} chars, searchIndex=${searchIndex.length}.`);
