import type {
  AssemblyPuzzle,
  CultureCard,
  DataIndex,
  EtymologyFamily,
  HanziEntry,
  HskLevel,
  LocalizedText,
  PictureQuizItem,
  SearchIndexRow,
} from '../types/hanzi';

const levelCache = new Map<HskLevel, HanziEntry[]>();
let indexCache: DataIndex | null = null;
let coreFeaturedCache: HanziEntry[] | null = null;
let searchIndexCache: SearchIndexRow[] | null = null;
let etymologyCache: EtymologyFamily[] | null = null;
let cultureCardsCache: CultureCard[] | null = null;
let assemblyPuzzlesCache: AssemblyPuzzle[] | null = null;
let pictureQuizCache: PictureQuizItem[] | null = null;

/**
 * Hydrates compact `{ zh, en }` LocalizedText objects (where ru/ja/ko/th fell back to en on disk)
 * into full 6-language records in memory so shards stay ~45% smaller over mobile networks.
 */
function hydrateLoc(raw: Partial<LocalizedText> | undefined, fallbackZh = ''): LocalizedText {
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

function hydrateEntry(raw: HanziEntry): HanziEntry {
  return {
    ...raw,
    meanings: hydrateLoc(raw.meanings, raw.char),
    pronunciations: raw.pronunciations?.map((p) => ({
      ...p,
      meanings: hydrateLoc(p.meanings, raw.char),
    })),
    words: (raw.words ?? []).map((w) => ({
      ...w,
      translations: hydrateLoc(w.translations, w.word),
    })),
    idioms: raw.idioms?.map((id) => ({
      ...id,
      translations: hydrateLoc(id.translations, id.word),
    })),
    examples: (raw.examples ?? []).map((ex) => ({
      ...ex,
      translations: hydrateLoc(ex.translations, ex.zh),
    })),
    dialogue: raw.dialogue
      ? {
          occasion: hydrateLoc(raw.dialogue.occasion),
          lines: raw.dialogue.lines.map((ln) => ({
            ...ln,
            translations: hydrateLoc(ln.translations, ln.zh),
          })),
        }
      : undefined,
    confusableTip: raw.confusableTip ? hydrateLoc(raw.confusableTip) : undefined,
    phoneticTip: raw.phoneticTip ? hydrateLoc(raw.phoneticTip) : undefined,
    compositionHint: raw.compositionHint ? hydrateLoc(raw.compositionHint) : undefined,
  };
}

async function fetchJson<T>(relativePath: string): Promise<T> {
  const res = await fetch(`./data/${relativePath}`);
  if (!res.ok) {
    throw new Error(`Failed to load data/${relativePath} (${res.status})`);
  }
  return (await res.json()) as T;
}

export async function loadDataIndex(): Promise<DataIndex> {
  if (indexCache) return indexCache;
  indexCache = await fetchJson<DataIndex>('index.json');
  return indexCache;
}

export async function loadCoreFeaturedChars(): Promise<HanziEntry[]> {
  if (coreFeaturedCache) return coreFeaturedCache;
  const rawList = await fetchJson<HanziEntry[]>('core-featured.json');
  coreFeaturedCache = rawList.map(hydrateEntry);
  return coreFeaturedCache;
}

export async function loadSearchIndex(): Promise<SearchIndexRow[]> {
  if (searchIndexCache) return searchIndexCache;
  searchIndexCache = await fetchJson<SearchIndexRow[]>('search-index.json');
  return searchIndexCache;
}

export async function loadHskLevelChars(level: HskLevel): Promise<HanziEntry[]> {
  if (levelCache.has(level)) {
    return levelCache.get(level)!;
  }
  const index = await loadDataIndex();
  const meta = index.levels.find((l) => l.level === level);
  if (!meta || meta.status !== 'ready' || !meta.dataFile) {
    levelCache.set(level, []);
    return [];
  }
  const rawList = await fetchJson<HanziEntry[]>(meta.dataFile);
  const list = rawList.map(hydrateEntry);
  levelCache.set(level, list);
  return list;
}

export async function findCharacterEntry(char: string): Promise<HanziEntry | null> {
  for (const cachedList of levelCache.values()) {
    const found = cachedList.find((c) => c.char === char);
    if (found) return found;
  }
  if (coreFeaturedCache) {
    const inCore = coreFeaturedCache.find((c) => c.char === char);
    if (inCore) return inCore;
  }

  const idx = await loadSearchIndex();
  const row = idx.find((r) => r[0] === char);
  if (!row) return null;
  const levelChars = await loadHskLevelChars(row[3]);
  return levelChars.find((c) => c.char === char) ?? null;
}

export async function loadEtymologyFamilies(): Promise<EtymologyFamily[]> {
  if (etymologyCache) return etymologyCache;
  etymologyCache = await fetchJson<EtymologyFamily[]>('etymology-families.json');
  return etymologyCache;
}

export async function loadCultureCards(): Promise<CultureCard[]> {
  if (cultureCardsCache) return cultureCardsCache;
  cultureCardsCache = await fetchJson<CultureCard[]>('culture-cards.json');
  return cultureCardsCache;
}

export async function loadAssemblyPuzzles(): Promise<AssemblyPuzzle[]> {
  if (assemblyPuzzlesCache) return assemblyPuzzlesCache;
  assemblyPuzzlesCache = await fetchJson<AssemblyPuzzle[]>('assembly-puzzles.json');
  return assemblyPuzzlesCache;
}

export async function loadPictureQuizItems(): Promise<PictureQuizItem[]> {
  if (pictureQuizCache) return pictureQuizCache;
  pictureQuizCache = await fetchJson<PictureQuizItem[]>('picture-quiz.json');
  return pictureQuizCache;
}
