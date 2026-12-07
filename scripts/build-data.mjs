import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PART1 } from './data-parts/part1.mjs';
import { PART2 } from './data-parts/part2.mjs';
import { PART3 } from './data-parts/part3.mjs';
import { PART4 } from './data-parts/part4.mjs';
import { PART5 } from './data-parts/part5.mjs';
import { PART6_FEATURED } from './data-parts/part6_featured.mjs';
import { CONFUSABLE_GROUPS } from './data-parts/confusables.mjs';
import { ETYMOLOGY_FAMILIES } from './data-parts/etymology.mjs';
import { EXTRA_ETYMOLOGY_FAMILIES, EXTRA_FAMILY_NODES } from './data-parts/etymology_extra.mjs';
import {
  attachAutoPhoneticConfusables,
  attachAutoVisualConfusables,
  loadRealSentenceCorpus,
  resolveVisualSceneKey,
} from './data-parts/enrichment_engine.mjs';
import { loc, stripTone } from './data-parts/helpers.mjs';
import {
  ASSEMBLY_PUZZLES,
  CHAR_DIALOGUES,
  CULTURE_CARDS,
  PHONETIC_CONFUSABLES,
  PICTURE_QUIZ_ITEMS,
  SCENE_THEMES,
  VISUAL_SCENE_MAP,
} from './data-parts/v2_enrichments.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_OUT = path.join(ROOT, 'public', 'data');
const STROKE_SRC = path.join(ROOT, 'node_modules', 'hanzi-writer-data');
const SCRATCH = '/Users/macbook/.gemini/antigravity/brain/3c960b3d-65f0-448d-be85-e3af466e192d/scratch';

fs.mkdirSync(DATA_OUT, { recursive: true });

// 1. Load curated 306 entries as highest-priority gold data
const curatedList = [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6_FEATURED];
const curatedMap = new Map();
for (const entry of curatedList) {
  curatedMap.set(entry.char, entry);
}

// 2. Load open-source official HSK 3.0 3,000-char CSV + 11,470 HSK words + MakeMeAHanzi dictionary + 9,931 real HSK 1-9 sentences
const sentenceCorpus = loadRealSentenceCorpus();
const hskCsvPath = path.join(SCRATCH, 'hsk30-chars.csv');
const mmahPath = path.join(SCRATCH, 'mmah-dictionary.txt');
const completeHskPath = path.join(SCRATCH, 'complete-hsk.json');

if (!fs.existsSync(hskCsvPath) || !fs.existsSync(mmahPath) || !fs.existsSync(completeHskPath)) {
  throw new Error(`Missing source datasets in ${SCRATCH}.`);
}

// Build MakeMeAHanzi lookup
const mmahMap = new Map();
for (const line of fs.readFileSync(mmahPath, 'utf8').trim().split('\n')) {
  const obj = JSON.parse(line);
  mmahMap.set(obj.character, obj);
}

// Build Complete-HSK word lookup (simplified -> { pinyin, meanings[] })
const wordDict = new Map();
const completeHsk = JSON.parse(fs.readFileSync(completeHskPath, 'utf8'));
for (const item of completeHsk) {
  const form = item.f?.[0];
  if (!form) continue;
  const pinyin = form.i?.y ?? '';
  const meanings = (form.m ?? []).filter((m) => !/^variant of|^old variant|^CL:|^see /i.test(m));
  const bestMeaning = (meanings.slice(0, 2).join('; ') || form.m?.[0] || '').trim();
  if (!wordDict.has(item.s)) {
    wordDict.set(item.s, { pinyin, en: bestMeaning, traditional: form.t });
  }
}

// Lookup maps for enrichments
const confusableMap = new Map();
const tipMap = new Map();
for (const group of CONFUSABLE_GROUPS) {
  for (const ch of group.chars) {
    if (!confusableMap.has(ch)) confusableMap.set(ch, new Set());
    for (const other of group.chars) {
      if (other !== ch) confusableMap.get(ch).add(other);
    }
    if (!tipMap.has(ch)) tipMap.set(ch, group.tip);
  }
}

const phoneticMap = new Map();
const phoneticTipMap = new Map();
for (const group of PHONETIC_CONFUSABLES) {
  for (const ch of group.chars) {
    if (!phoneticMap.has(ch)) phoneticMap.set(ch, new Set());
    for (const other of group.chars) {
      if (other !== ch) phoneticMap.get(ch).add(other);
    }
    if (!phoneticTipMap.has(ch)) phoneticTipMap.set(ch, group.tip);
  }
}

const sceneMap = new Map();
for (const theme of SCENE_THEMES) {
  for (const ch of theme.chars) {
    if (!sceneMap.has(ch)) sceneMap.set(ch, new Set());
    sceneMap.get(ch).add(theme.id);
  }
}

const DEFAULT_CITATIONS = {
  pictograph: loc([
    '出处参考：《说文解字》象形部、《甲骨文合集》与《汉字源流字典》',
    'Ref: Shuowen Jiezi (《说文解字》), Oracle Bone Corpus & Standard Etymology Dictionary',
    'Источники: «Шовэнь цзецзы», корпус цзягувэнь и этимологический словарь',
    '典拠：『説文解字』象形部・甲骨文合集・漢字源流辞典',
    '출처: 《설문해자》 상형부 · 갑골문 합집 · 한자원류사전',
    'อ้างอิง: คัมภีร์ซัวเหวินเจี่ยจื้อ (《说文解字》) และคลังอักษรกระดูกเสี่ยงทาย',
  ]),
  ideograph: loc([
    '出处参考：《说文解字》指事部、《古文字类编》',
    'Ref: Shuowen Jiezi (《说文解字》) Ideograph Section & Compendium of Ancient Scripts',
    'Источники: «Шовэнь цзецзы» (идеограммы) и свод древних знаков',
    '典拠：『説文解字』指事部・古文字類編',
    '출처: 《설문해자》 지사부 · 고문자류편',
    'อ้างอิง: คัมภีร์ซัวเหวินเจี่ยจื้อ หมวดอักษรชี้ความหมาย',
  ]),
  compound: loc([
    '出处参考：《说文解字》会意部、殷周金文集成与现代古文字学释义',
    'Ref: Shuowen Jiezi (《说文解字》) Compound Section & Bronze Script Compendium',
    'Источники: «Шовэнь цзецзы» (сложные идеограммы) и свод цзиньвэнь',
    '典拠：『説文解字』会意部・殷周金文集成',
    '출처: 《설문해자》 회의부 · 은주금문집성',
    'อ้างอิง: คัมภีร์ซัวเหวินเจี่ยจื้อ หมวดอักษรประสมความหมาย',
  ]),
  'phono-semantic': loc([
    '出处参考：《说文解字》形声部与《通用规范汉字字典》',
    'Ref: Shuowen Jiezi (《说文解字》) Phono-Semantic Section & Standard Hanzi Dictionary',
    'Источники: «Шовэнь цзецзы» (фоноидеограммы) и нормативный словарь',
    '典拠：『説文解字』形声部・通用規範漢字字典',
    '출처: 《설문해자》 형성부 · 통용규범한자사전',
    'อ้างอิง: คัมภีร์ซัวเหวินเจี่ยจื้อ หมวดอักษรประสมรูป-เสียง',
  ]),
};

const combinedFamilies = [
  ...ETYMOLOGY_FAMILIES.map((fam) => ({
    ...fam,
    nodes: [...fam.nodes, ...(EXTRA_FAMILY_NODES[fam.id] ?? [])],
  })),
  ...EXTRA_ETYMOLOGY_FAMILIES,
];

const enrichedFamilies = combinedFamilies.map((fam) => ({
  ...fam,
  nodes: fam.nodes.map((node, idx) => ({
    ...node,
    relationType:
      idx === 0
        ? 'evolution'
        : node.formation === 'compound' || node.formation === 'ideograph'
          ? 'evolution'
          : 'structural',
    difficulty: node.formation === 'pictograph' ? 'simple' : 'advanced',
    sourceCitation: node.sourceCitation ?? DEFAULT_CITATIONS[node.formation],
  })),
}));

const etymologyMap = new Map();
for (const fam of enrichedFamilies) {
  for (const node of fam.nodes) {
    if (!etymologyMap.has(node.char)) etymologyMap.set(node.char, fam.id);
  }
}

function cleanDefinition(def) {
  if (!def) return 'common Chinese character';
  return def
    .replace(/\([^)]*Kangxi[^)]*\)/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 90);
}

function parseHskLevelNum(rawLevel) {
  if (rawLevel === '7-9') return 7;
  const n = Number(rawLevel);
  return n >= 1 && n <= 6 ? n : 7;
}

function buildGeneratedEntry(ch, hskLevel, exampleWordsRaw) {
  const mmah = mmahMap.get(ch);
  const singleDict = wordDict.get(ch);
  const pinyin = (mmah?.pinyin?.[0] || singleDict?.pinyin || '').trim() || ch;
  const radical = mmah?.radical || ch;
  const enDef = cleanDefinition(mmah?.definition || singleDict?.en || 'Chinese character');

  // Parse official HSK 3.0 example words & idioms for this character
  const rawTokens = (exampleWordsRaw || '')
    .trim()
    .split(/\s+/)
    .filter((w) => w && w !== ch && w.length >= 2);

  const words = [];
  const idioms = [];

  for (const tok of rawTokens) {
    const info = wordDict.get(tok);
    const wordPinyin = info?.pinyin || '';
    const wordEn = cleanDefinition(info?.en || enDef);
    const entryObj = {
      word: tok,
      pinyin: wordPinyin,
      translations: loc([tok, wordEn, wordEn, wordEn, wordEn, wordEn]),
    };
    if (tok.length === 4 && idioms.length < 2) {
      idioms.push(entryObj);
    } else if (tok.length <= 3 && words.length < 3) {
      words.push(entryObj);
    }
  }

  if (words.length === 0) {
    words.push({
      word: ch,
      pinyin,
      translations: loc([ch, enDef, enDef, enDef, enDef, enDef]),
    });
  }

  const zhSummary =
    words.length >= 2 && words[0].word !== ch
      ? `常见用法：${words
          .slice(0, 2)
          .map((w) => w.word)
          .join('、')}`
      : `HSK ${hskLevel === 7 ? '7-9' : hskLevel} 级常用汉字`;

  // Pick 1-2 authentic, natural daily-life Chinese sentences from HSK 1-9 corpus (zero cookie-cutter templates!)
  const realExamples = sentenceCorpus.pickDailySentences(
    ch,
    hskLevel,
    words.map((w) => w.word),
    2,
  );

  const entry = {
    char: ch,
    pinyin,
    pinyinPlain: stripTone(pinyin),
    hskLevel,
    radical,
    strokes: 1,
    meanings: loc([zhSummary, enDef, enDef, enDef, enDef, enDef]),
    words,
    examples: realExamples,
    confusables: [],
  };

  if (idioms.length > 0) {
    entry.idioms = idioms;
  }

  if (mmah?.etymology?.hint) {
    entry.compositionHint = loc([
      `构字结构：${mmah.decomposition || ''}（${mmah.etymology.hint}）`,
      `Structure: ${mmah.decomposition || ''} — ${mmah.etymology.hint}`,
      `Структура: ${mmah.decomposition || ''} — ${mmah.etymology.hint}`,
      `構造：${mmah.decomposition || ''}（${mmah.etymology.hint}）`,
      `구조: ${mmah.decomposition || ''} — ${mmah.etymology.hint}`,
      `โครงสร้าง: ${mmah.decomposition || ''} — ${mmah.etymology.hint}`,
    ]);
  }

  return entry;
}

// 3. Parse all 3,000 official HSK 3.0 characters
const csvLines = fs.readFileSync(hskCsvPath, 'utf8').trim().split('\n').slice(1);
const levelBuckets = {
  1: [],
  2: [],
  3: [],
  4: [],
  5: [],
  6: [],
  7: [],
};

const all3000Map = new Map();

for (const line of csvLines) {
  const parts = line.split(',');
  const ch = parts[0]?.trim();
  const rawLvl = parts[1]?.trim();
  const examplesRaw = parts.slice(5).join(',').replace(/^"|"$/g, '').trim();
  if (!ch) continue;
  const lvlNum = parseHskLevelNum(rawLvl);

  let entry;
  if (curatedMap.has(ch)) {
    // Use our rich 6-language hand-crafted entry, updated to its authentic official HSK 3.0 level!
    entry = { ...curatedMap.get(ch), hskLevel: lvlNum };
  } else {
    entry = buildGeneratedEntry(ch, lvlNum, examplesRaw);
  }

  // Attach verified stroke count from local hanzi-writer-data
  const strokeFile = path.join(STROKE_SRC, `${ch}.json`);
  if (fs.existsSync(strokeFile)) {
    const parsed = JSON.parse(fs.readFileSync(strokeFile, 'utf8'));
    if (Array.isArray(parsed.strokes) && parsed.strokes.length > 0) {
      entry.strokes = parsed.strokes.length;
    }
  }

  // Attach v2/v3 enrichments
  if (sceneMap.has(ch)) entry.scenes = [...sceneMap.get(ch)];
  if (CHAR_DIALOGUES[ch]) {
    entry.dialogue = {
      occasion: CHAR_DIALOGUES[ch].occasion,
      lines: CHAR_DIALOGUES[ch].lines,
    };
  }
  if (etymologyMap.has(ch)) entry.etymologyFamilyId = etymologyMap.get(ch);

  levelBuckets[lvlNum].push(entry);
  all3000Map.set(ch, entry);
}

// Verify all curated chars are present (append any non-HSK3.0 curated char if ever missing)
const missingCurated = [];
for (const [ch, entry] of curatedMap.entries()) {
  if (!all3000Map.has(ch)) {
    missingCurated.push(ch);
    levelBuckets[1].push(entry);
    all3000Map.set(ch, entry);
  }
}

// Run full-3000 enrichment passes (visual confusables, phonetic confusables, animated visual meaning scenes)
const allEntriesList = [...all3000Map.values()];
const visualConfCount = attachAutoVisualConfusables(allEntriesList, mmahMap, confusableMap, tipMap);
const phoneticConfCount = attachAutoPhoneticConfusables(allEntriesList, phoneticMap, phoneticTipMap);
let visualSceneCount = 0;
for (const entry of allEntriesList) {
  const sceneKey = resolveVisualSceneKey(entry, VISUAL_SCENE_MAP);
  if (sceneKey) {
    entry.visualSceneKey = sceneKey;
    visualSceneCount += 1;
  }
}

// 4. Write 7 chunked level files + compact global search index + flagship Core-50 shard
const levelFiles = {
  1: 'hsk-1.json',
  2: 'hsk-2.json',
  3: 'hsk-3.json',
  4: 'hsk-4.json',
  5: 'hsk-5.json',
  6: 'hsk-6.json',
  7: 'hsk-7-9.json',
};

for (const lvl of [1, 2, 3, 4, 5, 6, 7]) {
  fs.writeFileSync(
    path.join(DATA_OUT, levelFiles[lvl]),
    JSON.stringify(levelBuckets[lvl]),
    'utf8',
  );
}

// Compact featured/scene/phonetic/etymology/culture chars in one fast-load bundle
const coreBundleSet = new Set([
  ...curatedMap.keys(),
  ...CONFUSABLE_GROUPS.flatMap((g) => g.chars),
  ...PHONETIC_CONFUSABLES.flatMap((g) => g.chars),
  ...SCENE_THEMES.flatMap((s) => s.chars),
  ...CULTURE_CARDS.map((c) => c.char),
  ...ASSEMBLY_PUZZLES.map((p) => p.targetChar),
  ...PICTURE_QUIZ_ITEMS.flatMap((p) => [p.targetChar, ...p.options]),
  ...enrichedFamilies.flatMap((f) => f.nodes.map((n) => n.char)),
]);
const coreBundle = [...coreBundleSet]
  .map((ch) => all3000Map.get(ch))
  .filter(Boolean);

fs.writeFileSync(path.join(DATA_OUT, 'core-featured.json'), JSON.stringify(coreBundle), 'utf8');

// Compact global search index across ALL 3,000 characters:
// Tuple: [char, pinyin, pinyinPlain, hskLevel, enShort, zhShort]
const searchIndex = [...all3000Map.values()].map((e) => [
  e.char,
  e.pinyin,
  e.pinyinPlain,
  e.hskLevel,
  e.meanings.en.slice(0, 48),
  e.meanings.zh.slice(0, 24),
]);
fs.writeFileSync(path.join(DATA_OUT, 'search-index.json'), JSON.stringify(searchIndex), 'utf8');

const totalLoaded = Object.values(levelBuckets).reduce((s, arr) => s + arr.length, 0);

const dataIndex = {
  version: '4.0.0',
  standard: 'HSK 3.0 (《国际中文教育中文水平等级标准》GF0025-2021)',
  totalTargetChars: 3000,
  totalLoadedChars: totalLoaded,
  levels: [
    { level: 1, label: 'HSK 1', totalStandardCount: 300, loadedCount: levelBuckets[1].length, status: 'ready', dataFile: 'hsk-1.json' },
    { level: 2, label: 'HSK 2', totalStandardCount: 300, loadedCount: levelBuckets[2].length, status: 'ready', dataFile: 'hsk-2.json' },
    { level: 3, label: 'HSK 3', totalStandardCount: 300, loadedCount: levelBuckets[3].length, status: 'ready', dataFile: 'hsk-3.json' },
    { level: 4, label: 'HSK 4', totalStandardCount: 300, loadedCount: levelBuckets[4].length, status: 'ready', dataFile: 'hsk-4.json' },
    { level: 5, label: 'HSK 5', totalStandardCount: 300, loadedCount: levelBuckets[5].length, status: 'ready', dataFile: 'hsk-5.json' },
    { level: 6, label: 'HSK 6', totalStandardCount: 300, loadedCount: levelBuckets[6].length, status: 'ready', dataFile: 'hsk-6.json' },
    { level: 7, label: 'HSK 7-9', totalStandardCount: 1200, loadedCount: levelBuckets[7].length, status: 'ready', dataFile: 'hsk-7-9.json' },
  ],
};

fs.writeFileSync(path.join(DATA_OUT, 'index.json'), JSON.stringify(dataIndex, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'phonetic-confusables.json'), JSON.stringify(PHONETIC_CONFUSABLES, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'scenes.json'), JSON.stringify(SCENE_THEMES, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'etymology-families.json'), JSON.stringify(enrichedFamilies, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'culture-cards.json'), JSON.stringify(CULTURE_CARDS, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'assembly-puzzles.json'), JSON.stringify(ASSEMBLY_PUZZLES, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'picture-quiz.json'), JSON.stringify(PICTURE_QUIZ_ITEMS, null, 2), 'utf8');

console.log(`Built FULL HSK 3.0 dataset: ${totalLoaded} characters across Levels 1–9!`);
console.log('Breakdown:', Object.fromEntries(Object.entries(levelBuckets).map(([k, v]) => [`L${k}`, v.length])));
console.log(
  `Enrichment coverage: realSentences=${sentenceCorpus.totalLoaded} corpus, visualConfusables=${visualConfCount}/${totalLoaded}, phoneticConfusables=${phoneticConfCount}/${totalLoaded}, visualScenes=${visualSceneCount}/${totalLoaded}`,
);
console.log(`Core featured bundle: ${coreBundle.length} chars (curated 6-lang preserved: ${curatedMap.size}).`);
if (missingCurated.length > 0) {
  console.log(`Non-HSK3.0 curated bonus chars appended to L1: ${missingCurated.join(', ')}`);
}
