import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public', 'data');
const CANVAS_FILE = path.join(ROOT, 'src', 'components', 'VisualSceneCanvas.tsx');
const LANGS = ['zh', 'en', 'ru', 'ja', 'ko', 'th'];

function hydrateLoc(raw, fallbackZh = '') {
  const zh = raw?.zh || fallbackZh;
  const en = raw?.en || zh;
  return {
    zh,
    en,
    ru: raw?.ru || en,
    ja: raw?.ja || en,
    ko: raw?.ko || en,
    th: raw?.th || en,
  };
}

function assertLocalized(rawObj, ctx, fallbackZh = '') {
  const obj = hydrateLoc(rawObj, fallbackZh);
  for (const lang of LANGS) {
    if (!obj || typeof obj[lang] !== 'string' || obj[lang].trim().length === 0) {
      throw new Error(`Missing "${lang}" translation at ${ctx}`);
    }
  }
}

// Verify VisualSceneCanvas supports every prefix/classic sceneKey used in the dataset
const canvasSource = fs.readFileSync(CANVAS_FILE, 'utf8');
const classicKeysInCanvas = new Set(
  [...canvasSource.matchAll(/sceneKey === '([a-z]+)'/g)].map((m) => m[1]),
);
const prefixHandlersInCanvas = new Set(
  [...canvasSource.matchAll(/prefix === '([a-z]+)'/g)].map((m) => m[1]),
);

function isSupportedSceneKey(key) {
  if (!key) return true;
  if (key.includes(':')) {
    const [prefix] = key.split(':');
    return prefixHandlersInCanvas.has(prefix);
  }
  return classicKeysInCanvas.has(key);
}

const index = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'index.json'), 'utf8'));
const searchIndex = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'search-index.json'), 'utf8'));
const families = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'etymology-families.json'), 'utf8'));
const cultureCards = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'culture-cards.json'), 'utf8'));
const puzzles = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'assembly-puzzles.json'), 'utf8'));
const picQuiz = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'picture-quiz.json'), 'utf8'));

const charSet = new Set();
let totalCount = 0;
let polyphoneCount = 0;
let totalExamples = 0;
let multiExampleChars = 0;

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
    assertLocalized(entry.meanings, `${entry.char}.meanings`, entry.char);

    const zhMeaning = entry.meanings?.zh || '';
    if (zhMeaning.startsWith('常见用法：') || zhMeaning.includes('级常用汉字')) {
      throw new Error(`Placeholder Chinese definition found on "${entry.char}": ${zhMeaning}`);
    }

    if (entry.visualSceneKey && !isSupportedSceneKey(entry.visualSceneKey)) {
      throw new Error(`Unsupported visualSceneKey "${entry.visualSceneKey}" on "${entry.char}"`);
    }

    if (Array.isArray(entry.pronunciations) && entry.pronunciations.length >= 2) {
      polyphoneCount += 1;
      for (const p of entry.pronunciations) {
        if (!p.pinyin) throw new Error(`Missing pronunciation pinyin on "${entry.char}"`);
        assertLocalized(p.meanings, `${entry.char}.pronunciations[${p.pinyin}]`, entry.char);
      }
    }

    if (!entry.words || entry.words.length === 0) {
      throw new Error(`Missing words on ${entry.char}`);
    }
    for (const w of entry.words) {
      if (w.pinyin && /\d/.test(w.pinyin)) {
        throw new Error(`Stray tone digit in word pinyin on "${entry.char}" -> "${w.word}": ${w.pinyin}`);
      }
    }

    if (!entry.examples || entry.examples.length === 0) {
      throw new Error(`Missing examples on ${entry.char}`);
    }
    totalExamples += entry.examples.length;
    if (entry.examples.length >= 2) multiExampleChars += 1;

    for (const ex of entry.examples) {
      if (ex.zh.includes('请记住这个常用词') || ex.zh.includes('今天我们一起学习汉字')) {
        throw new Error(`Templated placeholder sentence found on ${entry.char}: ${ex.zh}`);
      }
      if (/\blv[ēéěèe]/i.test(ex.pinyin)) {
        throw new Error(`ASCII 'lv' pinyin bug found on "${entry.char}": ${ex.pinyin}`);
      }
      assertLocalized(ex.translations, `${entry.char}.examples`, ex.zh);
    }
  }
}

if (totalCount < 3000) {
  throw new Error(`Expected >= 3000 total HSK 3.0 characters, got ${totalCount}`);
}
if (searchIndex.length !== totalCount) {
  throw new Error(`search-index.json length ${searchIndex.length} !== ${totalCount}`);
}

for (const card of cultureCards) {
  if (!charSet.has(card.char)) throw new Error(`Culture card char "${card.char}" missing`);
}
for (const p of puzzles) {
  if (!charSet.has(p.targetChar)) throw new Error(`Assembly puzzle "${p.targetChar}" missing`);
}
for (const q of picQuiz) {
  if (!charSet.has(q.targetChar)) throw new Error(`Picture quiz "${q.targetChar}" missing`);
  if (!isSupportedSceneKey(q.sceneKey)) throw new Error(`Unsupported picture quiz sceneKey "${q.sceneKey}"`);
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
console.log(
  `Validation v5.0 PASSED! chars=${totalCount}, polyphones=${polyphoneCount}, examples=${totalExamples} (avg ${(totalExamples / totalCount).toFixed(2)}/char, >=2 examples: ${multiExampleChars}/${totalCount}), etymology=${families.length} families / ${totalEtyNodes} chars.`,
);
