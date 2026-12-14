// Shared paleographic stage builders for honest 5-stage (Oracle->Regular), 4-stage (Bronze->Regular) & 3-stage (Seal->Regular) evolutions.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loc } from './helpers.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STROKE_DIR = path.resolve(__dirname, '../../node_modules/hanzi-writer-data');
const medianCache = new Map();

function loadMedians(ch) {
  if (medianCache.has(ch)) return medianCache.get(ch);
  const filePath = path.join(STROKE_DIR, `${ch}.json`);
  if (!fs.existsSync(filePath)) return null;
  const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const medians = Array.isArray(parsed.medians) ? parsed.medians : null;
  medianCache.set(ch, medians);
  return medians;
}

function simplifyPts(pts, maxPts = 5) {
  if (pts.length <= maxPts) return pts;
  const out = [pts[0]];
  const step = (pts.length - 1) / (maxPts - 1);
  for (let i = 1; i < maxPts - 1; i += 1) {
    out.push(pts[Math.round(i * step)]);
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function regularPaths(ch) {
  const medians = loadMedians(ch);
  if (!medians) throw new Error(`Missing hanzi-writer-data for "${ch}"`);
  return medians.map((pts) => {
    const simp = simplifyPts(pts, 5);
    const mapped = simp.map(([x, y]) => {
      const nx = ((x / 1024) - 0.5) * 80 + 50;
      const ny = (1 - (y + 124) / 1024) * 80 + 10;
      return `${nx.toFixed(1)} ${ny.toFixed(1)}`;
    });
    return `M${mapped.join(' L')}`;
  });
}

export function clericalPaths(ch, tradChar) {
  const srcChar = tradChar && loadMedians(tradChar) ? tradChar : ch;
  const medians = loadMedians(srcChar);
  if (!medians) throw new Error(`Missing hanzi-writer-data for "${srcChar}"`);
  // Han Clerical proportions: slightly wider & flatter (八分扁方) with gentle horizontal wave
  return medians.map((pts) => {
    const simp = simplifyPts(pts, 5);
    const mapped = simp.map(([x, y], idx) => {
      const nx = ((x / 1024) - 0.5) * 86 + 50;
      let ny = (1 - (y + 124) / 1024) * 70 + 16;
      // Subtle upward tail flick on long horizontal end-strokes (蚕头燕尾 hint)
      if (idx === simp.length - 1 && simp.length >= 2) {
        const dx = x - simp[0][0];
        const dy = Math.abs(y - simp[0][1]);
        if (dx > 280 && dy < 140) {
          ny -= 2.2;
        }
      }
      return `${nx.toFixed(1)} ${ny.toFixed(1)}`;
    });
    return `M${mapped.join(' L')}`;
  });
}

function autoStrokeWidth(paths, base = 4.8) {
  const n = paths.length;
  if (n >= 14) return Number((base * 0.68).toFixed(1));
  if (n >= 10) return Number((base * 0.78).toFixed(1));
  if (n >= 7) return Number((base * 0.88).toFixed(1));
  return base;
}

export function bi(zh, en) {
  return loc([zh, en, en, en, en, en]);
}

export const ERAS = {
  oracle: loc(['商代 · 约前1300年', 'Shang · c. 1300 BCE', 'Шан · ~1300 до н.э.', '商代・紀元前1300年頃', '상나라 · 약 BC 1300', 'ราชวงศ์ซาง · ~1300 ปีก่อน ค.ศ.']),
  bronze: loc(['西周 · 约前1000年', 'Zhou · c. 1000 BCE', 'Чжоу · ~1000 до н.э.', '西周・紀元前1000年頃', '서주 · 약 BC 1000', 'ราชวงศ์โจว · ~1000 ปีก่อน ค.ศ.']),
  seal: loc(['秦代 · 约前221年', 'Qin · c. 221 BCE', 'Цинь · ~221 до н.э.', '秦代・紀元前221年頃', '진나라 · 약 BC 221', 'ราชวงศ์ฉิน · ~221 ปีก่อน ค.ศ.']),
  clerical: loc(['汉代 · 约公元100年', 'Han · c. 100 CE', 'Хань · ~100 н.э.', '漢代・紀元100年頃', '한나라 · 약 AD 100', 'ราชวงศ์ฮั่น · ~ค.ศ. 100']),
  regular: loc(['魏晋至今 · 标准楷书', 'Modern Standard', 'Современный кайшу', '現代標準楷書', '현대 표준 해서', 'ตัวบรรจงมาตรฐานปัจจุบัน']),
};

const DEFAULT_5_NOTES = [
  ['商代甲骨文，据《甲骨文合集》古形勾勒', 'Shang Oracle Bone form (attested in Shang corpus)'],
  ['西周金文，线条趋于浑厚工整', 'Western Zhou Bronze form with fuller strokes'],
  ['秦代小篆，据《说文解字》规范对称曲线', 'Qin Small Seal form (Shuowen Jiezi)'],
  ['汉代隶书，隶变拉直便于书写', 'Han Clerical straightening curves for brush speed'],
  ['现代标准楷书，结构端正清晰', 'Modern standard Regular script'],
];

const DEFAULT_4_NOTES = [
  ['始见西周金文（据《殷周金文集成》，不伪造甲骨文）', 'Earliest solid attestation in Western Zhou Bronze (no fabricated Oracle Bone)'],
  ['秦代小篆，据《说文解字》规整线条', 'Qin Small Seal form (Shuowen Jiezi)'],
  ['汉代隶书，化圆为方渐趋平直', 'Han Clerical script straightening curves'],
  ['现代标准楷书，定型流传至今', 'Modern standard Regular script'],
];

const DEFAULT_3_NOTES = [
  ['始见秦汉小篆（据《说文解字》古形，不伪造甲骨文与金文）', 'Earliest solid attestation in Qin-Han Small Seal (Shuowen Jiezi — no fabricated Oracle/Bronze)'],
  ['汉代隶书，隶变拉直便于日常书写', 'Han Clerical script straightening curves for brush speed'],
  ['现代标准楷书，结构匀称清晰', 'Modern standard Regular script'],
];

export const ORACLE_CITATION = bi(
  '断代考据：《甲骨文合集》《殷周金文集成》《说文解字》均见确凿出土字形',
  'Attested across Shang Oracle Bone Corpus, Zhou Bronze Compendium & Shuowen Jiezi'
);

export const BRONZE_CITATION = bi(
  '严谨断代：确凿字形始见西周/东周金文（《殷周金文集成》《说文解字》），未强行编造商代甲骨文',
  'Rigorous dating: earliest solid attestation in Zhou Bronze & Shuowen Jiezi (no fabricated Oracle Bone)'
);

export const SEAL_CITATION = bi(
  '严谨断代：确凿字形始见战国秦汉小篆（《说文解字》），未强行编造商代甲骨文与西周金文',
  'Rigorous dating: earliest solid attestation in Qin-Han Small Seal (Shuowen Jiezi — no fabricated Oracle/Bronze)'
);

export function make5Stages(oraclePaths, bronzePaths, sealPaths, clericalPaths, regularPaths, notes) {
  const n = notes ?? DEFAULT_5_NOTES;
  return [
    { stage: 'oracle', era: ERAS.oracle, svgPaths: oraclePaths, strokeWidth: 4.5, note: bi(n[0][0], n[0][1]) },
    { stage: 'bronze', era: ERAS.bronze, svgPaths: bronzePaths, strokeWidth: 5.2, note: bi(n[1][0], n[1][1]) },
    { stage: 'seal', era: ERAS.seal, svgPaths: sealPaths, strokeWidth: 4.5, note: bi(n[2][0], n[2][1]) },
    { stage: 'clerical', era: ERAS.clerical, svgPaths: clericalPaths, strokeWidth: 5.0, note: bi(n[3][0], n[3][1]) },
    { stage: 'regular', era: ERAS.regular, svgPaths: regularPaths, strokeWidth: 5.0, note: bi(n[4][0], n[4][1]) },
  ];
}

export function make4Stages(bronzePaths, sealPaths, clericalPaths, regularPaths, notes) {
  const n = notes ?? DEFAULT_4_NOTES;
  return [
    { stage: 'bronze', era: ERAS.bronze, svgPaths: bronzePaths, strokeWidth: 5.2, note: bi(n[0][0], n[0][1]) },
    { stage: 'seal', era: ERAS.seal, svgPaths: sealPaths, strokeWidth: 4.5, note: bi(n[1][0], n[1][1]) },
    { stage: 'clerical', era: ERAS.clerical, svgPaths: clericalPaths, strokeWidth: 5.0, note: bi(n[2][0], n[2][1]) },
    { stage: 'regular', era: ERAS.regular, svgPaths: regularPaths, strokeWidth: 5.0, note: bi(n[3][0], n[3][1]) },
  ];
}

export function make3Stages(sealPaths, clericalPathsArr, regularPathsArr, notes) {
  const n = notes ?? DEFAULT_3_NOTES;
  return [
    { stage: 'seal', era: ERAS.seal, svgPaths: sealPaths, strokeWidth: autoStrokeWidth(sealPaths, 4.4), note: bi(n[0][0], n[0][1]) },
    { stage: 'clerical', era: ERAS.clerical, svgPaths: clericalPathsArr, strokeWidth: autoStrokeWidth(clericalPathsArr, 4.8), note: bi(n[1][0], n[1][1]) },
    { stage: 'regular', era: ERAS.regular, svgPaths: regularPathsArr, strokeWidth: autoStrokeWidth(regularPathsArr, 4.8), note: bi(n[2][0], n[2][1]) },
  ];
}

export function make5Ancient(ch, oraclePaths, bronzePaths, sealPaths, opts = {}) {
  const cler = clericalPaths(ch, opts.trad);
  const reg = regularPaths(ch);
  const n = opts.notes ?? [
    DEFAULT_5_NOTES[0],
    DEFAULT_5_NOTES[1],
    DEFAULT_5_NOTES[2],
    opts.trad
      ? [`汉代隶书作「${opts.trad}」，隶变平直规整`, `Han Clerical form (${opts.trad}), straightened for brush speed`]
      : DEFAULT_5_NOTES[3],
    opts.trad
      ? [`现代标准楷书简化作「${ch}」，清晰易写`, `Modern standard Regular form simplified to ${ch}`]
      : DEFAULT_5_NOTES[4],
  ];
  return [
    { stage: 'oracle', era: ERAS.oracle, svgPaths: oraclePaths, strokeWidth: autoStrokeWidth(oraclePaths, 4.4), note: bi(n[0][0], n[0][1]) },
    { stage: 'bronze', era: ERAS.bronze, svgPaths: bronzePaths, strokeWidth: autoStrokeWidth(bronzePaths, 5.0), note: bi(n[1][0], n[1][1]) },
    { stage: 'seal', era: ERAS.seal, svgPaths: sealPaths, strokeWidth: autoStrokeWidth(sealPaths, 4.3), note: bi(n[2][0], n[2][1]) },
    { stage: 'clerical', era: ERAS.clerical, svgPaths: cler, strokeWidth: autoStrokeWidth(cler, 4.8), note: bi(n[3][0], n[3][1]) },
    { stage: 'regular', era: ERAS.regular, svgPaths: reg, strokeWidth: autoStrokeWidth(reg, 4.8), note: bi(n[4][0], n[4][1]) },
  ];
}

export function make4Ancient(ch, bronzePaths, sealPaths, opts = {}) {
  const cler = clericalPaths(ch, opts.trad);
  const reg = regularPaths(ch);
  const n = opts.notes ?? [
    DEFAULT_4_NOTES[0],
    DEFAULT_4_NOTES[1],
    opts.trad
      ? [`汉代隶书作「${opts.trad}」，化圆为方`, `Han Clerical form (${opts.trad}), squaring ancient curves`]
      : DEFAULT_4_NOTES[2],
    opts.trad
      ? [`现代标准楷书简化作「${ch}」，定型流传`, `Modern standard Regular form simplified to ${ch}`]
      : DEFAULT_4_NOTES[3],
  ];
  return [
    { stage: 'bronze', era: ERAS.bronze, svgPaths: bronzePaths, strokeWidth: autoStrokeWidth(bronzePaths, 5.0), note: bi(n[0][0], n[0][1]) },
    { stage: 'seal', era: ERAS.seal, svgPaths: sealPaths, strokeWidth: autoStrokeWidth(sealPaths, 4.3), note: bi(n[1][0], n[1][1]) },
    { stage: 'clerical', era: ERAS.clerical, svgPaths: cler, strokeWidth: autoStrokeWidth(cler, 4.8), note: bi(n[2][0], n[2][1]) },
    { stage: 'regular', era: ERAS.regular, svgPaths: reg, strokeWidth: autoStrokeWidth(reg, 4.8), note: bi(n[3][0], n[3][1]) },
  ];
}

export function make3Ancient(ch, sealPaths, opts = {}) {
  const cler = clericalPaths(ch, opts.trad);
  const reg = regularPaths(ch);
  const n = opts.notes ?? [
    DEFAULT_3_NOTES[0],
    opts.trad
      ? [`汉代隶书作「${opts.trad}」，拉直小篆曲线`, `Han Clerical form (${opts.trad}), straightening Seal curves`]
      : DEFAULT_3_NOTES[1],
    opts.trad
      ? [`现代标准楷书简化作「${ch}」，匀称清晰`, `Modern standard Regular form simplified to ${ch}`]
      : DEFAULT_3_NOTES[2],
  ];
  return [
    { stage: 'seal', era: ERAS.seal, svgPaths: sealPaths, strokeWidth: autoStrokeWidth(sealPaths, 4.3), note: bi(n[0][0], n[0][1]) },
    { stage: 'clerical', era: ERAS.clerical, svgPaths: cler, strokeWidth: autoStrokeWidth(cler, 4.8), note: bi(n[1][0], n[1][1]) },
    { stage: 'regular', era: ERAS.regular, svgPaths: reg, strokeWidth: autoStrokeWidth(reg, 4.8), note: bi(n[2][0], n[2][1]) },
  ];
}
