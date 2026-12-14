import type {
  AssemblyPuzzle,
  CultureGallery,
  DataIndex,
  EtymologyFamily,
  FormationProfile,
  HanziEntry,
  HskLevel,
  LocalizedText,
  PictureQuizItem,
  SearchIndexRow,
} from '../types/hanzi';

const levelCache = new Map<HskLevel, HanziEntry[]>();
const levelInFlight = new Map<HskLevel, Promise<HanziEntry[]>>();
let coreFeaturedResolved: HanziEntry[] | null = null;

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

function hydrateFormationProfile(raw: FormationProfile | undefined): FormationProfile | undefined {
  if (!raw) return undefined;
  return {
    ...raw,
    semantic: raw.semantic
      ? {
          ...raw.semantic,
          meaning: hydrateLoc(raw.semantic.meaning, raw.semantic.component),
        }
      : undefined,
    explanation: raw.explanation ? hydrateLoc(raw.explanation) : undefined,
  };
}

function hydrateGallery(raw: CultureGallery): CultureGallery {
  return {
    ...raw,
    title: hydrateLoc(raw.title),
    subtitle: hydrateLoc(raw.subtitle),
    curatorialNote: hydrateLoc(raw.curatorialNote),
    entries: raw.entries.map((item) => ({
      ...item,
      meaning: hydrateLoc(item.meaning, item.char),
      etymologyBrief: hydrateLoc(item.etymologyBrief),
      cultureInsight: hydrateLoc(item.cultureInsight),
      idiom: item.idiom
        ? {
            ...item.idiom,
            meaning: hydrateLoc(item.idiom.meaning, item.idiom.phrase),
          }
        : undefined,
    })),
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
    formationProfile: hydrateFormationProfile(raw.formationProfile),
  };
}

const DATA_VERSION = typeof __DATA_VERSION__ === 'string' ? __DATA_VERSION__ : 'dev';

async function fetchJson<T>(relativePath: string): Promise<T> {
  const res = await fetch(`./data/${relativePath}?v=${DATA_VERSION}`);
  if (!res.ok) {
    throw new Error(`Failed to load data/${relativePath} (${res.status})`);
  }
  return (await res.json()) as T;
}

/** Deduplicates concurrent calls via in-flight promise caching and clears on failure so retries work. */
function createCachedLoader<T>(loader: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | null = null;
  return () => {
    if (!pending) {
      pending = loader().catch((err) => {
        pending = null;
        throw err;
      });
    }
    return pending;
  };
}

export const loadDataIndex = createCachedLoader(() => fetchJson<DataIndex>('index.json'));

export const loadCoreFeaturedChars = createCachedLoader(async () => {
  const rawList = await fetchJson<HanziEntry[]>('core-featured.json');
  coreFeaturedResolved = rawList.map(hydrateEntry);
  return coreFeaturedResolved;
});

export const loadSearchIndex = createCachedLoader(() =>
  fetchJson<SearchIndexRow[]>('search-index.json'),
);

function hydrateEtymologyFamily(raw: EtymologyFamily): EtymologyFamily {
  return {
    ...raw,
    title: hydrateLoc(raw.title),
    subtitle: hydrateLoc(raw.subtitle),
    nodes: raw.nodes.map((node) => ({
      ...node,
      meaning: hydrateLoc(node.meaning, node.char),
      story: hydrateLoc(node.story),
      sourceCitation: node.sourceCitation ? hydrateLoc(node.sourceCitation) : undefined,
      stages: node.stages.map((st) => ({
        ...st,
        era: hydrateLoc(st.era),
        note: hydrateLoc(st.note),
      })),
    })),
  };
}

export const loadEtymologyFamilies = createCachedLoader(async () => {
  const rawList = await fetchJson<EtymologyFamily[]>('etymology-families.json');
  return rawList.map(hydrateEtymologyFamily);
});

export const loadCultureGalleries = createCachedLoader(async () => {
  const rawList = await fetchJson<CultureGallery[]>('culture-galleries.json');
  return rawList.map(hydrateGallery);
});

export const loadAssemblyPuzzles = createCachedLoader(() =>
  fetchJson<AssemblyPuzzle[]>('assembly-puzzles.json'),
);

export const loadPictureQuizItems = createCachedLoader(() =>
  fetchJson<PictureQuizItem[]>('picture-quiz.json'),
);

export async function loadHskLevelChars(level: HskLevel): Promise<HanziEntry[]> {
  const cached = levelCache.get(level);
  if (cached) return cached;

  const existing = levelInFlight.get(level);
  if (existing) return existing;

  const promise = (async () => {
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
  })().finally(() => {
    levelInFlight.delete(level);
  });

  levelInFlight.set(level, promise);
  return promise;
}

export async function findCharacterEntry(char: string): Promise<HanziEntry | null> {
  for (const cachedList of levelCache.values()) {
    const found = cachedList.find((c) => c.char === char);
    if (found) return found;
  }
  if (coreFeaturedResolved) {
    const inCore = coreFeaturedResolved.find((c) => c.char === char);
    if (inCore) return inCore;
  }

  const idx = await loadSearchIndex();
  const row = idx.find((r) => r[0] === char);
  if (!row) return null;
  const levelChars = await loadHskLevelChars(row[3]);
  return levelChars.find((c) => c.char === char) ?? null;
}
