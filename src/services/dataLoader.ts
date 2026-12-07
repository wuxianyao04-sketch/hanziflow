import type {
  AssemblyPuzzle,
  ConfusableGroup,
  CultureCard,
  DataIndex,
  EtymologyFamily,
  HanziEntry,
  HskLevel,
  PhoneticConfusableGroup,
  PictureQuizItem,
  SceneTheme,
} from '../types/hanzi';

const levelCache = new Map<HskLevel, HanziEntry[]>();
let indexCache: DataIndex | null = null;
let etymologyCache: EtymologyFamily[] | null = null;
let confusableCache: ConfusableGroup[] | null = null;
let phoneticCache: PhoneticConfusableGroup[] | null = null;
let scenesCache: SceneTheme[] | null = null;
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

export async function loadEtymologyFamilies(): Promise<EtymologyFamily[]> {
  if (etymologyCache) return etymologyCache;
  etymologyCache = await fetchJson<EtymologyFamily[]>('etymology-families.json');
  return etymologyCache;
}

export async function loadConfusableGroups(): Promise<ConfusableGroup[]> {
  if (confusableCache) return confusableCache;
  confusableCache = await fetchJson<ConfusableGroup[]>('confusables.json');
  return confusableCache;
}

export async function loadPhoneticConfusables(): Promise<PhoneticConfusableGroup[]> {
  if (phoneticCache) return phoneticCache;
  phoneticCache = await fetchJson<PhoneticConfusableGroup[]>('phonetic-confusables.json');
  return phoneticCache;
}

export async function loadSceneThemes(): Promise<SceneTheme[]> {
  if (scenesCache) return scenesCache;
  scenesCache = await fetchJson<SceneTheme[]>('scenes.json');
  return scenesCache;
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
