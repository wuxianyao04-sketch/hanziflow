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
import { cleanWordPinyin, createDictionaryEngine } from './data-parts/dictionary_engine.mjs';
import { createSentenceEngine } from './data-parts/sentence_engine.mjs';
import {
  attachAutoPhoneticConfusables,
  attachAutoVisualConfusables,
  formatDisplayPinyin,
  resolveVisualSceneKey,
} from './data-parts/enrichment_engine.mjs';
import { EXAMPLE_FLAGGED_CHARS } from './data-parts/human_review_rules.mjs';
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

// 1. Load curated 306 entries as highest-priority 6-language gold data
const curatedList = [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6_FEATURED];
const curatedMap = new Map();
for (const entry of curatedList) {
  curatedMap.set(entry.char, structuredClone(entry));
}

// 2. Load HSK 3.0 3,000-char CSV + Complete-HSK 11,470 words + MakeMeAHanzi + Xinhua + 9,931 real sentences
const hskCsvPath = path.join(SCRATCH, 'hsk30-chars.csv');
const mmahPath = path.join(SCRATCH, 'mmah-dictionary.txt');
const completeHskPath = path.join(SCRATCH, 'complete-hsk.json');

if (!fs.existsSync(hskCsvPath) || !fs.existsSync(mmahPath) || !fs.existsSync(completeHskPath)) {
  throw new Error(`Missing source datasets in ${SCRATCH}.`);
}

const mmahMap = new Map();
for (const line of fs.readFileSync(mmahPath, 'utf8').trim().split('\n')) {
  const obj = JSON.parse(line);
  mmahMap.set(obj.character, obj);
}

const wordDict = new Map();
const completeHsk = JSON.parse(fs.readFileSync(completeHskPath, 'utf8'));
for (const item of completeHsk) {
  const form = item.f?.[0];
  if (!form) continue;
  const pinyin = cleanWordPinyin(form.i?.y ?? '', item.s);
  const meanings = (form.m ?? []).filter((m) => !/^variant of|^old variant|^CL:|^see /i.test(m));
  const bestMeaning = (meanings.slice(0, 2).join('; ') || form.m?.[0] || '').trim();
  const isIdiom = Array.isArray(item.p) && item.p.includes('i');
  if (!wordDict.has(item.s)) {
    wordDict.set(item.s, { pinyin, en: bestMeaning, traditional: form.t, isIdiom });
  }
}

const { enrichCharacterDictionary } = createDictionaryEngine(wordDict);
const sentenceEngine = createSentenceEngine(completeHsk);

// Reviewer-requested preferred collocation words on specific characters
const REVIEWER_PREFERRED_WORDS = {
  倍: [['倍数', 'bèi shù', 'multiple']],
  江: [['江河', 'jiāng hé', 'rivers']],
  棵: [['一棵树', 'yì kē shù', 'a tree']],
  俩: [['娘俩', 'niáng liǎ', 'mother and child']],
  躺: [
    ['躺下', 'tǎng xià', 'lie down'],
    ['躺椅', 'tǎng yǐ', 'deck chair; recliner'],
  ],
  咸: [['咸菜', 'xián cài', 'pickled vegetables']],
  县: [['县城', 'xiàn chéng', 'county seat']],
  盐: [['食用盐', 'shí yòng yán', 'edible table salt']],
  腰: [['弯腰', 'wān yāo', 'bend over at the waist']],
  臭: [['臭味', 'chòu wèi', 'foul smell; bad odor']],
  闯: [
    ['闯荡', 'chuǎng dàng', 'venture out in the world'],
    ['闯祸', 'chuǎng huò', 'get into trouble'],
  ],
  猴: [['猴子', 'hóu zi', 'monkey']],
  夹: [['夹菜', 'jiā cài', 'pick up food with chopsticks']],
};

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
    .slice(0, 96);
}

function parseHskLevelNum(rawLevel) {
  if (rawLevel === '7-9') return 7;
  const n = Number(rawLevel);
  return n >= 1 && n <= 6 ? n : 7;
}

function buildGeneratedEntry(ch, hskLevel, exampleWordsRaw) {
  const mmah = mmahMap.get(ch);
  const singleDict = wordDict.get(ch);
  const pinyin = cleanWordPinyin((mmah?.pinyin?.[0] || singleDict?.pinyin || '').trim()) || ch;
  const radical = mmah?.radical || ch;
  const enDef = cleanDefinition(mmah?.definition || singleDict?.en || 'Chinese character');

  const rawTokens = (exampleWordsRaw || '')
    .trim()
    .split(/\s+/)
    .filter((w) => w && w !== ch && w.length >= 2);

  const words = [];
  const idioms = [];

  if (REVIEWER_PREFERRED_WORDS[ch]) {
    for (const [w, py, en] of REVIEWER_PREFERRED_WORDS[ch]) {
      words.push({
        word: w,
        pinyin: py,
        translations: loc([w, en, en, en, en, en]),
      });
    }
  }

  for (const tok of rawTokens) {
    if (words.some((w) => w.word === tok) || idioms.some((id) => id.word === tok)) continue;
    const info = wordDict.get(tok);
    const wordPinyin = cleanWordPinyin(info?.pinyin || '', tok);
    const wordEn = cleanDefinition(info?.en || enDef);
    const entryObj = {
      word: tok,
      pinyin: wordPinyin,
      translations: loc([tok, wordEn, wordEn, wordEn, wordEn, wordEn]),
    };
    // Only classify 4-character tokens as idioms when Complete-HSK tags them POS 'i' (prevents "阿拉伯语" as idiom!)
    if (tok.length === 4 && info?.isIdiom && idioms.length < 2) {
      idioms.push(entryObj);
    } else if (tok.length <= 4 && words.length < 3) {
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

  const entry = {
    char: ch,
    pinyin,
    pinyinPlain: stripTone(pinyin),
    hskLevel,
    radical,
    strokes: 1,
    meanings: loc(['', enDef, enDef, enDef, enDef, enDef]),
    words,
    examples: [],
    confusables: [],
  };

  if (idioms.length > 0) {
    entry.idioms = idioms;
  }

  if (mmah?.etymology?.hint) {
    const idcLabelMap = {
      '⿰': '左右结构 ',
      '⿱': '上下结构 ',
      '⿲': '左中右结构 ',
      '⿳': '上中下结构 ',
      '⿴': '全包围结构 ',
      '⿵': '上三包围 ',
      '⿶': '下三包围 ',
      '⿷': '左三包围 ',
      '⿸': '左上包围 ',
      '⿹': '右上包围 ',
      '⿺': '左下包围 ',
      '⿻': '镶嵌结构 ',
    };
    const rawDec = (mmah.decomposition || '').replace(/？/g, '');
    const firstSym = [...rawDec][0] || '';
    const readableDec = idcLabelMap[firstSym]
      ? `${idcLabelMap[firstSym]}${[...rawDec].slice(1).filter((c) => !idcLabelMap[c]).join(' + ')}`
      : rawDec;
    entry.compositionHint = loc([
      `构字结构：${readableDec}（${mmah.etymology.hint}）`,
      `Structure: ${readableDec} — ${mmah.etymology.hint}`,
      `Структура: ${readableDec} — ${mmah.etymology.hint}`,
      `構造：${readableDec}（${mmah.etymology.hint}）`,
      `구조: ${readableDec} — ${mmah.etymology.hint}`,
      `โครงสร้าง: ${readableDec} — ${mmah.etymology.hint}`,
    ]);
  }

  return entry;
}

/**
 * Deduplicates English fallback keys on disk (hydrated in dataLoader.ts) so shard JSONs stay ~45% smaller.
 */
function compactLoc(obj, redundantZh = '') {
  if (!obj) return obj;
  const { zh, en, ru, ja, ko, th } = obj;
  const allSameAsEn = ru === en && ja === en && ko === en && th === en;
  if (allSameAsEn) {
    if (redundantZh && zh === redundantZh) {
      return { en };
    }
    return { zh, en };
  }
  return obj;
}

function compactEntryForDisk(entry) {
  const out = {
    ...entry,
    meanings: compactLoc(entry.meanings),
    words: entry.words.map((w) => ({
      ...w,
      translations: compactLoc(w.translations, w.word),
    })),
    examples: entry.examples.map((ex) => ({
      ...ex,
      translations: compactLoc(ex.translations, ex.zh),
    })),
  };
  if (entry.pronunciations) {
    out.pronunciations = entry.pronunciations.map((p) => ({
      ...p,
      meanings: compactLoc(p.meanings),
    }));
  }
  if (entry.idioms) {
    out.idioms = entry.idioms.map((id) => ({
      ...id,
      translations: compactLoc(id.translations, id.word),
    }));
  }
  if (entry.confusableTip) out.confusableTip = compactLoc(entry.confusableTip);
  if (entry.phoneticTip) out.phoneticTip = compactLoc(entry.phoneticTip);
  if (entry.compositionHint) out.compositionHint = compactLoc(entry.compositionHint);
  return out;
}

// 3. Parse & enrich all 3,000 official HSK 3.0 characters
const csvLines = fs.readFileSync(hskCsvPath, 'utf8').trim().split('\n').slice(1);
const levelBuckets = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };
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
    entry = { ...structuredClone(curatedMap.get(ch)), hskLevel: lvlNum };
    if (REVIEWER_PREFERRED_WORDS[ch]) {
      for (const [w, py, en] of REVIEWER_PREFERRED_WORDS[ch]) {
        if (!entry.words.some((x) => x.word === w)) {
          entry.words.unshift({ word: w, pinyin: py, translations: loc([w, en, en, en, en, en]) });
        }
      }
    }
  } else {
    entry = buildGeneratedEntry(ch, lvlNum, examplesRaw);
  }

  // Enrich complete dictionary definitions + polyphone multi-reading senses
  enrichCharacterDictionary(entry);

  // Enrich 2–4 sense-differentiated, everyday conversational sentences with calibrated Mandarin pinyin
  sentenceEngine.enrichCharacterExamples(entry, examplesRaw, EXAMPLE_FLAGGED_CHARS.has(ch));

  // Attach verified stroke count from local hanzi-writer-data
  const strokeFile = path.join(STROKE_SRC, `${ch}.json`);
  if (fs.existsSync(strokeFile)) {
    const parsed = JSON.parse(fs.readFileSync(strokeFile, 'utf8'));
    if (Array.isArray(parsed.strokes) && parsed.strokes.length > 0) {
      entry.strokes = parsed.strokes.length;
    }
  }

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

// Verify all curated chars are present
const missingCurated = [];
for (const [ch, rawCurated] of curatedMap.entries()) {
  if (!all3000Map.has(ch)) {
    const entry = structuredClone(rawCurated);
    enrichCharacterDictionary(entry);
    sentenceEngine.enrichCharacterExamples(entry, '', EXAMPLE_FLAGGED_CHARS.has(ch));
    missingCurated.push(ch);
    levelBuckets[1].push(entry);
    all3000Map.set(ch, entry);
  }
}

// Run full-3000 cross-character enrichment passes
const allEntriesList = [...all3000Map.values()];
const visualConfCount = attachAutoVisualConfusables(allEntriesList, mmahMap, confusableMap, tipMap);
const phoneticConfCount = attachAutoPhoneticConfusables(allEntriesList, phoneticMap, phoneticTipMap);
let visualSceneCount = 0;
let polyphoneCount = 0;
let totalExampleCount = 0;

for (const entry of allEntriesList) {
  const sceneKey = resolveVisualSceneKey(entry, VISUAL_SCENE_MAP);
  if (sceneKey) {
    entry.visualSceneKey = sceneKey;
    visualSceneCount += 1;
  } else {
    delete entry.visualSceneKey;
  }
  if ((entry.pronunciations?.length ?? 0) >= 2) polyphoneCount += 1;
  totalExampleCount += entry.examples?.length ?? 0;
}

// 4. Write 7 chunked compact level files + compact global search index + core featured shard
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
    JSON.stringify(levelBuckets[lvl].map(compactEntryForDisk)),
    'utf8',
  );
}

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
  .filter(Boolean)
  .map(compactEntryForDisk);

fs.writeFileSync(path.join(DATA_OUT, 'core-featured.json'), JSON.stringify(coreBundle), 'utf8');

// Global search index includes all polyphone readings in both toned display and plain search column!
const searchIndex = [...all3000Map.values()].map((e) => {
  const dispPy = formatDisplayPinyin(e, e.char);
  const plainAll = e.pronunciations?.length
    ? [...new Set(e.pronunciations.map((p) => stripTone(p.pinyin)))].join('/')
    : e.pinyinPlain;
  return [
    e.char,
    dispPy,
    plainAll,
    e.hskLevel,
    e.meanings.en.slice(0, 56),
    e.meanings.zh.slice(0, 36),
  ];
});
fs.writeFileSync(path.join(DATA_OUT, 'search-index.json'), JSON.stringify(searchIndex), 'utf8');

const totalLoaded = Object.values(levelBuckets).reduce((s, arr) => s + arr.length, 0);
const totalEtyNodes = enrichedFamilies.reduce((s, f) => s + f.nodes.length, 0);

const dataIndex = {
  version: '5.0.0',
  standard: 'HSK 3.0 (《国际中文教育中文水平等级标准》GF0025-2021)',
  totalTargetChars: 3000,
  totalLoadedChars: totalLoaded,
  etymologyFamilyCount: enrichedFamilies.length,
  etymologyNodeCount: totalEtyNodes,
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

fs.writeFileSync(path.join(DATA_OUT, 'index.json'), JSON.stringify(dataIndex), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'etymology-families.json'), JSON.stringify(enrichedFamilies), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'culture-cards.json'), JSON.stringify(CULTURE_CARDS), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'assembly-puzzles.json'), JSON.stringify(ASSEMBLY_PUZZLES), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'picture-quiz.json'), JSON.stringify(PICTURE_QUIZ_ITEMS), 'utf8');

console.log(`Built v5.0 HSK 3.0 dataset: ${totalLoaded} chars across Levels 1–9!`);
console.log('Breakdown:', Object.fromEntries(Object.entries(levelBuckets).map(([k, v]) => [`L${k}`, v.length])));
console.log(
  `Quality stats: polyphones=${polyphoneCount}, totalExamples=${totalExampleCount} (avg ${(totalExampleCount / totalLoaded).toFixed(2)}/char), visualConfusables=${visualConfCount}/${totalLoaded}, phoneticConfusables=${phoneticConfCount}/${totalLoaded}, visualScenes=${visualSceneCount}/${totalLoaded}`,
);
if (missingCurated.length > 0) {
  console.log(`Non-HSK3.0 curated bonus chars appended to L1: ${missingCurated.join(', ')}`);
}
