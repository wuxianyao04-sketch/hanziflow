import type {
  AssemblyPuzzle,
  CultureCard,
  DataIndex,
  EtymologyFamily,
  HanziEntry,
  HskLevel,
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
  coreFeaturedCache = await fetchJson<HanziEntry[]>('core-featured.json');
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
  const list = await fetchJson<HanziEntry[]>(meta.dataFile);
  levelCache.set(level, list);
  return list;
}

export async function findCharacterEntry(char: string): Promise<HanziEntry | null> {
  // 1. Check already-cached shards in memory first (zero network!)
  for (const cachedList of levelCache.values()) {
    const found = cachedList.find((c) => c.char === char);
    if (found) return found;
  }
  if (coreFeaturedCache) {
    const inCore = coreFeaturedCache.find((c) => c.char === char);
    if (inCore) return inCore;
  }

  // 2. Lookup level via global 3,000-char search index and lazy-load only that exact HSK shard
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
