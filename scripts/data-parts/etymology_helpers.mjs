// Shared paleographic stage builders for honest 5-stage (Oracle->Regular) & 4-stage (Bronze->Regular) evolutions.
import { loc } from './helpers.mjs';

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

export const ORACLE_CITATION = bi(
  '断代考据：《甲骨文合集》《殷周金文集成》《说文解字》均见确凿出土字形',
  'Attested across Shang Oracle Bone Corpus, Zhou Bronze Compendium & Shuowen Jiezi'
);

export const BRONZE_CITATION = bi(
  '严谨断代：确凿字形始见西周金文（《殷周金文集成》《说文解字》），未强行编造商代甲骨文',
  'Rigorous dating: earliest solid attestation in Western Zhou Bronze & Shuowen Jiezi (no fabricated Oracle Bone)'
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
