import type {
  CharSectionReviews,
  HskLevel,
  ReviewSectionKey,
  SearchIndexRow,
} from '../types/hanzi';

export const REVIEW_SECTION_LABELS: Record<ReviewSectionKey, string> = {
  visualScene: '字义动态意象',
  examples: '日常情景例句',
  confusables: '形近字对比辨析',
  phonetic: '易混读音对比',
};

export const REVIEW_SECTION_ORDER: ReviewSectionKey[] = [
  'visualScene',
  'examples',
  'confusables',
  'phonetic',
];

function csvCell(value: unknown): string {
  let s = String(value ?? '');
  // Neutralize spreadsheet formula injection (CWE-1236) for Excel / WPS / Calc
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function downloadCsv(filename: string, headers: string[], rows: unknown[][]) {
  const lines = [headers.map(csvCell).join(','), ...rows.map((r) => r.map(csvCell).join(','))];
  // Prepend UTF-8 BOM so Microsoft Excel / WPS / Apple Numbers display Chinese cleanly
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function formatHskLabel(level: HskLevel | undefined): string {
  if (!level) return '';
  return level === 7 ? 'HSK 7-9' : `HSK ${level}`;
}

function formatStatusLabel(status?: 'verified' | 'issue'): string {
  if (status === 'verified') return '已验证无问题';
  if (status === 'issue') return '有问题反馈';
  return '';
}

function formatTime(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

interface CharOrderMeta {
  globalIndex: number;
  levelIndex: number;
  hskLevel: HskLevel;
  pinyin: string;
}

export function buildCharOrderMap(searchIndex: SearchIndexRow[]): Map<string, CharOrderMeta> {
  const map = new Map<string, CharOrderMeta>();
  const levelCounters: Record<number, number> = {};
  searchIndex.forEach((row, idx) => {
    const [ch, py, , lvl] = row;
    levelCounters[lvl] = (levelCounters[lvl] ?? 0) + 1;
    map.set(ch, {
      globalIndex: idx + 1,
      levelIndex: levelCounters[lvl],
      hskLevel: lvl,
      pinyin: py,
    });
  });
  return map;
}

/**
 * Exports 1 row per evaluated character (sorted strictly in HSK 1–9 display order)
 * with paired Status + Feedback columns for all 4 sections.
 */
export function exportReviewsSummaryCsv(
  sectionReviews: Record<string, CharSectionReviews>,
  searchIndex: SearchIndexRow[],
  onlyIssues = false,
): number {
  const orderMap = buildCharOrderMap(searchIndex);
  const chars = Object.keys(sectionReviews).filter((ch) => {
    const rec = sectionReviews[ch];
    if (!rec) return false;
    const entries = Object.values(rec).filter(Boolean);
    if (entries.length === 0) return false;
    return onlyIssues ? entries.some((e) => e?.status === 'issue') : true;
  });

  chars.sort((a, b) => {
    const ma = orderMap.get(a)?.globalIndex ?? 99999;
    const mb = orderMap.get(b)?.globalIndex ?? 99999;
    return ma - mb;
  });

  const headers = [
    '总序号',
    'HSK等级',
    '级内序号',
    '汉字',
    '拼音',
    '字义动态意象-评价',
    '字义动态意象-反馈意见',
    '日常情景例句-评价',
    '日常情景例句-反馈意见',
    '形近字对比辨析-评价',
    '形近字对比辨析-反馈意见',
    '易混读音对比-评价',
    '易混读音对比-反馈意见',
    '最近评价时间',
  ];

  const rows = chars.map((ch) => {
    const meta = orderMap.get(ch);
    const rec = sectionReviews[ch] ?? {};
    const latestTime = REVIEW_SECTION_ORDER.map((k) => rec[k]?.updatedAt ?? '')
      .filter(Boolean)
      .sort()
      .pop();

    return [
      meta?.globalIndex ?? '',
      formatHskLabel(meta?.hskLevel),
      meta?.levelIndex ?? '',
      ch,
      meta?.pinyin ?? '',
      formatStatusLabel(rec.visualScene?.status),
      rec.visualScene?.comment ?? '',
      formatStatusLabel(rec.examples?.status),
      rec.examples?.comment ?? '',
      formatStatusLabel(rec.confusables?.status),
      rec.confusables?.comment ?? '',
      formatStatusLabel(rec.phonetic?.status),
      rec.phonetic?.comment ?? '',
      formatTime(latestTime),
    ];
  });

  const stamp = new Date().toISOString().slice(0, 10);
  const tag = onlyIssues ? '问题反馈汇总' : '汉字核查评价汇总';
  downloadCsv(`HanziFlow_${tag}_${stamp}.csv`, headers, rows);
  return rows.length;
}

/**
 * Exports 1 row per evaluated section item (flat detail table sorted in HSK 1–9 order).
 */
export function exportReviewsDetailCsv(
  sectionReviews: Record<string, CharSectionReviews>,
  searchIndex: SearchIndexRow[],
  onlyIssues = false,
): number {
  const orderMap = buildCharOrderMap(searchIndex);
  const items: {
    globalIndex: number;
    levelIndex: number;
    hskLevel?: HskLevel;
    char: string;
    pinyin: string;
    section: ReviewSectionKey;
    status: 'verified' | 'issue';
    comment: string;
    updatedAt: string;
  }[] = [];

  for (const [ch, rec] of Object.entries(sectionReviews)) {
    if (!rec) continue;
    const meta = orderMap.get(ch);
    for (const sec of REVIEW_SECTION_ORDER) {
      const item = rec[sec];
      if (!item) continue;
      if (onlyIssues && item.status !== 'issue') continue;
      items.push({
        globalIndex: meta?.globalIndex ?? 99999,
        levelIndex: meta?.levelIndex ?? 0,
        hskLevel: meta?.hskLevel,
        char: ch,
        pinyin: meta?.pinyin ?? '',
        section: sec,
        status: item.status,
        comment: item.comment,
        updatedAt: item.updatedAt,
      });
    }
  }

  items.sort((a, b) => {
    if (a.globalIndex !== b.globalIndex) return a.globalIndex - b.globalIndex;
    return REVIEW_SECTION_ORDER.indexOf(a.section) - REVIEW_SECTION_ORDER.indexOf(b.section);
  });

  const headers = [
    '明细序号',
    '总序号',
    'HSK等级',
    '级内序号',
    '汉字',
    '拼音',
    '评价板块',
    '评价结果',
    '问题反馈意见',
    '评价时间',
  ];

  const rows = items.map((it, i) => [
    i + 1,
    it.globalIndex === 99999 ? '' : it.globalIndex,
    formatHskLabel(it.hskLevel),
    it.levelIndex || '',
    it.char,
    it.pinyin,
    REVIEW_SECTION_LABELS[it.section],
    formatStatusLabel(it.status),
    it.comment,
    formatTime(it.updatedAt),
  ]);

  const stamp = new Date().toISOString().slice(0, 10);
  const tag = onlyIssues ? '问题明细表' : '核查评价明细表';
  downloadCsv(`HanziFlow_${tag}_${stamp}.csv`, headers, rows);
  return rows.length;
}
