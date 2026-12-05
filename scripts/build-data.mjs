import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PART1 } from './data-parts/part1.mjs';
import { PART2 } from './data-parts/part2.mjs';
import { PART3 } from './data-parts/part3.mjs';
import { PART4 } from './data-parts/part4.mjs';
import { PART5 } from './data-parts/part5.mjs';
import { CONFUSABLE_GROUPS } from './data-parts/confusables.mjs';
import { ETYMOLOGY_FAMILIES } from './data-parts/etymology.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_OUT = path.join(ROOT, 'public', 'data');
const STROKE_SRC = path.join(ROOT, 'node_modules', 'hanzi-writer-data');
const STROKE_OUT = path.join(ROOT, 'public', 'hanzi-writer-data');

fs.mkdirSync(DATA_OUT, { recursive: true });
fs.mkdirSync(STROKE_OUT, { recursive: true });

const allChars = [...PART1, ...PART2, ...PART3, ...PART4, ...PART5];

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

// Map confusables bidirectionally & attach group tips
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

// Map etymology family membership
const etymologyMap = new Map();
for (const fam of ETYMOLOGY_FAMILIES) {
  for (const node of fam.nodes) {
    if (!etymologyMap.has(node.char)) {
      etymologyMap.set(node.char, fam.id);
    }
  }
}

// Copy local hanzi-writer stroke JSON & sync verified stroke counts
let bundledStrokes = 0;
let missingStrokes = [];

for (const entry of allChars) {
  const confs = confusableMap.get(entry.char);
  if (confs) {
    entry.confusables = [...confs];
  }
  const tip = tipMap.get(entry.char);
  if (tip) {
    entry.confusableTip = tip;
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
  version: '1.0.0',
  standard: 'HSK 3.0 (《国际中文教育中文水平等级标准》)',
  totalTargetChars: 3000,
  totalLoadedChars: allChars.length,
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
fs.writeFileSync(path.join(DATA_OUT, 'etymology-families.json'), JSON.stringify(ETYMOLOGY_FAMILIES, null, 2), 'utf8');

console.log(`Built ${allChars.length} HSK 3.0 Level 1 characters.`);
console.log(`Built ${CONFUSABLE_GROUPS.length} confusable groups.`);
console.log(`Built ${ETYMOLOGY_FAMILIES.length} etymology families (${ETYMOLOGY_FAMILIES.reduce((s, f) => s + f.nodes.length, 0)} nodes).`);
console.log(`Bundled ${bundledStrokes} local hanzi-writer stroke JSON files.`);
if (missingStrokes.length > 0) {
  console.warn(`Missing local stroke JSON for: ${missingStrokes.join(', ')}`);
}
