import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public', 'data');
const SCENES_DIR = path.join(ROOT, 'src', 'components', 'visualScenes');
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

// Verify VisualSceneCanvas modular registries explicitly define EVERY exact sceneKey used in the dataset
const exactSceneKeysInCanvas = new Set();
for (const file of fs.readdirSync(SCENES_DIR)) {
  if (!file.endsWith('.tsx') || file === 'primitives.tsx') continue;
  const src = fs.readFileSync(path.join(SCENES_DIR, file), 'utf8');
  const registryMatch = src.match(/export const [A-Z0-9_]+: Record<string, SceneRenderer> = \{([\s\S]*?)\n\};/);
  if (!registryMatch) {
    throw new Error(`Could not locate SceneRenderer registry in ${file}`);
  }
  for (const m of registryMatch[1].matchAll(/^\s+(?:'([a-z0-9:]+)'|([a-z0-9]+)):\s*(?:\(|make[A-Za-z]+\()/gm)) {
    exactSceneKeysInCanvas.add(m[1] || m[2]);
  }
}
if (exactSceneKeysInCanvas.size === 0) {
  throw new Error('No scene renderers discovered in src/components/visualScenes/');
}

function isSupportedSceneKey(key) {
  if (!key) return true;
  return exactSceneKeysInCanvas.has(key);
}

const index = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'index.json'), 'utf8'));
const searchIndex = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'search-index.json'), 'utf8'));
const families = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'etymology-families.json'), 'utf8'));
const cultureGalleries = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'culture-galleries.json'), 'utf8'));
const puzzles = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'assembly-puzzles.json'), 'utf8'));
const picQuiz = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'picture-quiz.json'), 'utf8'));

const charSet = new Set();
const sceneUsageCount = new Map();
let totalCount = 0;
let polyphoneCount = 0;
let totalExamples = 0;
let multiExampleChars = 0;
let visualSceneChars = 0;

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

    if (entry.visualSceneKey) {
      if (!isSupportedSceneKey(entry.visualSceneKey)) {
        throw new Error(`Unsupported visualSceneKey "${entry.visualSceneKey}" on "${entry.char}"`);
      }
      visualSceneChars += 1;
      sceneUsageCount.set(entry.visualSceneKey, (sceneUsageCount.get(entry.visualSceneKey) || 0) + 1);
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

    // Validate truthful formationProfile across all 3,000 characters
    const fp = entry.formationProfile;
    if (!fp || !fp.type || !Array.isArray(fp.components) || fp.components.length === 0) {
      throw new Error(`Missing formationProfile on "${entry.char}"`);
    }
    if (fp.explanation) {
      assertLocalized(fp.explanation, `${entry.char}.formationProfile.explanation`);
      if (fp.explanation.zh && fp.explanation.zh.includes('\u00a0')) {
        throw new Error(`Non-breaking space leaked in formationProfile.zh on "${entry.char}"`);
      }
    }
    if (fp.semantic?.meaning) {
      assertLocalized(fp.semantic.meaning, `${entry.char}.formationProfile.semantic`);
    }
  }
}

if (totalCount < 3000) {
  throw new Error(`Expected >= 3000 total HSK 3.0 characters, got ${totalCount}`);
}
if (searchIndex.length !== totalCount) {
  throw new Error(`search-index.json length ${searchIndex.length} !== ${totalCount}`);
}

const galleryCharSet = new Set();
let totalGalleryChars = 0;
let gallery5StageLinks = 0;
for (const gal of cultureGalleries) {
  assertLocalized(gal.title, `gallery.${gal.id}.title`);
  assertLocalized(gal.subtitle, `gallery.${gal.id}.subtitle`);
  assertLocalized(gal.curatorialNote, `gallery.${gal.id}.curatorialNote`);
  if (!charSet.has(gal.coverChar)) {
    throw new Error(`Gallery "${gal.id}" coverChar "${gal.coverChar}" not in HSK 3.0`);
  }
  for (const item of gal.entries) {
    totalGalleryChars += 1;
    if (!charSet.has(item.char)) {
      throw new Error(`Gallery "${gal.id}" entry "${item.char}" not in HSK 3.0`);
    }
    if (galleryCharSet.has(item.char)) {
      throw new Error(`Duplicate gallery character "${item.char}" across culture galleries`);
    }
    galleryCharSet.add(item.char);
    assertLocalized(item.meaning, `gallery.${gal.id}.${item.char}.meaning`);
    assertLocalized(item.etymologyBrief, `gallery.${gal.id}.${item.char}.etymologyBrief`);
    assertLocalized(item.cultureInsight, `gallery.${gal.id}.${item.char}.cultureInsight`);
    if (item.idiom) {
      assertLocalized(item.idiom.meaning, `gallery.${gal.id}.${item.char}.idiom`);
    }
    for (const rel of item.relatedChars) {
      if (!charSet.has(rel)) {
        throw new Error(`Gallery "${gal.id}.${item.char}" relatedChar "${rel}" not in HSK 3.0`);
      }
    }
    if (item.etymologyFamilyId) gallery5StageLinks += 1;
  }
}
for (const p of puzzles) {
  if (!charSet.has(p.targetChar)) throw new Error(`Assembly puzzle "${p.targetChar}" missing`);
}
for (const q of picQuiz) {
  if (!charSet.has(q.targetChar)) throw new Error(`Picture quiz "${q.targetChar}" missing`);
  if (!isSupportedSceneKey(q.sceneKey)) throw new Error(`Unsupported picture quiz sceneKey "${q.sceneKey}"`);
}
const FORBIDDEN_DEFENSIVE_RE = /不伪造|不造假|未强行|不强凑|拒绝牵强|仅作教学辅助|严谨断代|no fabricated|visual learning aid/i;

const etyCharSeen = new Set();
for (const fam of families) {
  if (FORBIDDEN_DEFENSIVE_RE.test(fam.title?.zh || '') || FORBIDDEN_DEFENSIVE_RE.test(fam.subtitle?.zh || '')) {
    throw new Error(`Defensive wording found in family "${fam.id}" metadata`);
  }
  for (const node of fam.nodes) {
    if (!charSet.has(node.char)) throw new Error(`Etymology char "${node.char}" missing`);
    if (etyCharSeen.has(node.char)) throw new Error(`Duplicate etymology node "${node.char}" across families`);
    etyCharSeen.add(node.char);
    for (const st of node.stages) {
      if (st.renderMode !== 'fill' || !st.viewBox || !Array.isArray(st.svgPaths) || st.svgPaths.length === 0) {
        throw new Error(`Unverified/non-outline glyph on etymology "${node.char}" (${st.stage})`);
      }
      if (FORBIDDEN_DEFENSIVE_RE.test(st.note?.zh || '') || FORBIDDEN_DEFENSIVE_RE.test(st.note?.en || '')) {
        throw new Error(`Defensive wording found in stage note "${node.char}" (${st.stage})`);
      }
      for (const p of st.svgPaths) {
        if (p.includes('NaN') || p.includes('undefined')) {
          throw new Error(`Invalid SVG path on etymology "${node.char}" (${st.stage}): ${p}`);
        }
      }
    }
  }
}

for (const [sceneKey, count] of sceneUsageCount.entries()) {
  if (count > 3) {
    throw new Error(`Visual scene "${sceneKey}" is over-reused by ${count} characters (max 3 allowed)`);
  }
}

const totalEtyNodes = families.reduce((s, f) => s + f.nodes.length, 0);
const oracle5Count = families.reduce(
  (s, f) => s + f.nodes.filter((n) => n.stages.length === 5 && n.stages[0]?.stage === 'oracle').length,
  0,
);
const bronze4Count = families.reduce(
  (s, f) => s + f.nodes.filter((n) => n.stages.length === 4 && n.stages[0]?.stage === 'bronze').length,
  0,
);
const seal3Count = families.reduce(
  (s, f) => s + f.nodes.filter((n) => n.stages.length === 3 && n.stages[0]?.stage === 'seal').length,
  0,
);
if (oracle5Count + bronze4Count + seal3Count !== totalEtyNodes) {
  throw new Error(
    `Unexpected stage tier counts: oracle5(${oracle5Count}) + bronze4(${bronze4Count}) + seal3(${seal3Count}) !== total(${totalEtyNodes})`,
  );
}
console.log(
  `Validation v6.2 PASSED! chars=${totalCount}, visualScenes=${visualSceneChars} (${sceneUsageCount.size}/${exactSceneKeysInCanvas.size} distinct scenes), polyphones=${polyphoneCount}, examples=${totalExamples} (avg ${(totalExamples / totalCount).toFixed(2)}/char, >=2 examples: ${multiExampleChars}/${totalCount}), etymology=${families.length} families / ${totalEtyNodes} chars (5-stage Oracle=${oracle5Count}, 4-stage Bronze=${bronze4Count}, 3-stage Seal=${seal3Count}), cultureGalleries=${cultureGalleries.length} galleries / ${totalGalleryChars} curated chars (${gallery5StageLinks}/${totalGalleryChars} with ancient script evolution).`,
);
