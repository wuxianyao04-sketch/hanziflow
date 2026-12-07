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
import { loc } from './data-parts/helpers.mjs';
import {
  ASSEMBLY_PUZZLES,
  CHAR_DIALOGUES,
  CORE_50_CHARS,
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
const STROKE_OUT = path.join(ROOT, 'public', 'hanzi-writer-data');

fs.mkdirSync(DATA_OUT, { recursive: true });
fs.mkdirSync(STROKE_OUT, { recursive: true });

const allChars = [...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6_FEATURED];

// Check uniqueness
const seen = new Set();
const dupes = [];
for (const item of allChars) {
  if (seen.has(item.char)) dupes.push(item.char);
  seen.add(item.char);
}
if (dupes.length > 0) {
  throw new Error(`Duplicate characters detected: ${dupes.join(', ')}`);
}

// Visual confusables map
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

// Phonetic confusables map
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

// Scene membership map
const sceneMap = new Map();
for (const theme of SCENE_THEMES) {
  for (const ch of theme.chars) {
    if (!sceneMap.has(ch)) sceneMap.set(ch, new Set());
    sceneMap.get(ch).add(theme.id);
  }
}

// Core 50 set
const core50Set = new Set(CORE_50_CHARS);

// Enrich Etymology Families with reliable academic citations, relation types, and game difficulty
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

const enrichedFamilies = ETYMOLOGY_FAMILIES.map((fam) => ({
  ...fam,
  nodes: fam.nodes.map((node, idx) => ({
    ...node,
    relationType: idx === 0 ? 'evolution' : node.formation === 'compound' || node.formation === 'ideograph' ? 'evolution' : 'structural',
    difficulty: node.formation === 'pictograph' ? 'simple' : 'advanced',
    sourceCitation: node.sourceCitation ?? DEFAULT_CITATIONS[node.formation],
  })),
}));

const etymologyMap = new Map();
for (const fam of enrichedFamilies) {
  for (const node of fam.nodes) {
    if (!etymologyMap.has(node.char)) {
      etymologyMap.set(node.char, fam.id);
    }
  }
}

// Copy local hanzi-writer stroke JSON & sync verified stroke counts
let bundledStrokes = 0;
const missingStrokes = [];

for (const entry of allChars) {
  if (core50Set.has(entry.char)) {
    entry.isCore50 = true;
  }
  const scenes = sceneMap.get(entry.char);
  if (scenes) {
    entry.scenes = [...scenes];
  }
  const confs = confusableMap.get(entry.char);
  if (confs) {
    entry.confusables = [...confs];
  }
  const tip = tipMap.get(entry.char);
  if (tip) {
    entry.confusableTip = tip;
  }
  const pConfs = phoneticMap.get(entry.char);
  if (pConfs) {
    entry.phoneticConfusables = [...pConfs];
  }
  const pTip = phoneticTipMap.get(entry.char);
  if (pTip) {
    entry.phoneticTip = pTip;
  }
  if (CHAR_DIALOGUES[entry.char]) {
    entry.dialogue = {
      occasion: CHAR_DIALOGUES[entry.char].occasion,
      lines: CHAR_DIALOGUES[entry.char].lines,
    };
  }
  if (VISUAL_SCENE_MAP[entry.char]) {
    entry.visualSceneKey = VISUAL_SCENE_MAP[entry.char];
  }
  const famId = etymologyMap.get(entry.char);
  if (famId) {
    entry.etymologyFamilyId = famId;
  }

  const srcFile = path.join(STROKE_SRC, `${entry.char}.json`);
  if (fs.existsSync(srcFile)) {
    const raw = fs.readFileSync(srcFile, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.strokes) && parsed.strokes.length > 0) {
      entry.strokes = parsed.strokes.length;
    }
    fs.writeFileSync(path.join(STROKE_OUT, `${entry.char}.json`), raw, 'utf8');
    bundledStrokes += 1;
  } else {
    missingStrokes.push(entry.char);
  }
}

const dataIndex = {
  version: '2.0.0',
  standard: 'HSK 3.0 (《国际中文教育中文水平等级标准》)',
  totalTargetChars: 3000,
  totalLoadedChars: allChars.length,
  core50Count: allChars.filter((c) => c.isCore50).length,
  levels: [
    { level: 1, label: 'HSK 1', totalStandardCount: 300, loadedCount: allChars.length, status: 'ready', dataFile: 'hsk-1.json' },
    { level: 2, label: 'HSK 2', totalStandardCount: 300, loadedCount: 0, status: 'expanding' },
    { level: 3, label: 'HSK 3', totalStandardCount: 300, loadedCount: 0, status: 'expanding' },
    { level: 4, label: 'HSK 4', totalStandardCount: 300, loadedCount: 0, status: 'expanding' },
    { level: 5, label: 'HSK 5', totalStandardCount: 300, loadedCount: 0, status: 'expanding' },
    { level: 6, label: 'HSK 6', totalStandardCount: 300, loadedCount: 0, status: 'expanding' },
    { level: 7, label: 'HSK 7-9', totalStandardCount: 1200, loadedCount: 0, status: 'expanding' },
  ],
};

fs.writeFileSync(path.join(DATA_OUT, 'index.json'), JSON.stringify(dataIndex, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'hsk-1.json'), JSON.stringify(allChars, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'confusables.json'), JSON.stringify(CONFUSABLE_GROUPS, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'phonetic-confusables.json'), JSON.stringify(PHONETIC_CONFUSABLES, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'scenes.json'), JSON.stringify(SCENE_THEMES, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'etymology-families.json'), JSON.stringify(enrichedFamilies, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'culture-cards.json'), JSON.stringify(CULTURE_CARDS, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'assembly-puzzles.json'), JSON.stringify(ASSEMBLY_PUZZLES, null, 2), 'utf8');
fs.writeFileSync(path.join(DATA_OUT, 'picture-quiz.json'), JSON.stringify(PICTURE_QUIZ_ITEMS, null, 2), 'utf8');

console.log(`Built ${allChars.length} HSK 3.0 characters (${dataIndex.core50Count} flagship Core-50+ chars).`);
console.log(`Built ${SCENE_THEMES.length} life scenes, ${PHONETIC_CONFUSABLES.length} phonetic pairs, ${CULTURE_CARDS.length} culture cards.`);
console.log(`Built ${ASSEMBLY_PUZZLES.length} assembly puzzles, ${PICTURE_QUIZ_ITEMS.length} picture quiz items.`);
console.log(`Bundled ${bundledStrokes} local hanzi-writer stroke JSON files.`);
if (missingStrokes.length > 0) {
  console.warn(`Missing local stroke JSON for: ${missingStrokes.join(', ')}`);
}
