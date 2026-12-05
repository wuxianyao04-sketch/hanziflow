export type LangCode = 'zh' | 'en' | 'ru' | 'ja' | 'ko' | 'th';

export type LocalizedText = Record<LangCode, string>;

export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7; // 7 denotes HSK 3.0 Level 7-9

export interface WordEntry {
  word: string;
  pinyin: string;
  translations: LocalizedText;
}

export interface ExampleSentence {
  zh: string;
  pinyin: string;
  translations: LocalizedText;
}

export interface HanziEntry {
  char: string;
  pinyin: string;
  pinyinPlain: string;
  hskLevel: HskLevel;
  radical: string;
  strokes: number;
  meanings: LocalizedText;
  words: WordEntry[];
  idioms?: WordEntry[];
  examples: ExampleSentence[];
  confusables: string[];
  confusableTip?: LocalizedText;
  etymologyFamilyId?: string;
  audioUrl?: string;
}

export type EvolutionStageKey = 'oracle' | 'bronze' | 'seal' | 'clerical' | 'regular';

export interface EvolutionStage {
  stage: EvolutionStageKey;
  era: LocalizedText;
  svgPaths: string[];
  strokeWidth?: number;
  note: LocalizedText;
}

export interface EtymologyNode {
  char: string;
  pinyin: string;
  meaning: LocalizedText;
  formation: 'pictograph' | 'ideograph' | 'compound' | 'phono-semantic';
  components: string[];
  parentChar?: string;
  story: LocalizedText;
  stages: EvolutionStage[];
}

export type EtymologyCategory = 'nature' | 'plant' | 'human' | 'object' | 'life';

export interface EtymologyFamily {
  id: string;
  rootComponent: string;
  category: EtymologyCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  accentColor: string;
  nodes: EtymologyNode[];
}

export interface ConfusableGroup {
  id: string;
  chars: string[];
  title: LocalizedText;
  tip: LocalizedText;
}

export interface HskLevelMeta {
  level: HskLevel;
  label: string;
  totalStandardCount: number;
  loadedCount: number;
  status: 'ready' | 'expanding';
  dataFile?: string;
}

export interface DataIndex {
  version: string;
  standard: string;
  totalTargetChars: number;
  totalLoadedChars: number;
  levels: HskLevelMeta[];
}

export interface VocabularyItem {
  char: string;
  addedAt: string;
  reason: 'manual' | 'mistake';
  mistakeCount: number;
  mastered: boolean;
}

export interface CheckInRecord {
  date: string; // YYYY-MM-DD
  questionsAnswered: number;
  correctCount: number;
  completed: boolean;
}

export interface UserLearningState {
  language: LangCode;
  learnedChars: string[];
  vocabulary: Record<string, VocabularyItem>;
  checkIns: Record<string, CheckInRecord>;
  dailyGoal: number;
  updatedAt: string;
}

export type AppTab = 'home' | 'study' | 'etymology' | 'quiz';
