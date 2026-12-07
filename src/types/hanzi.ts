export type LangCode = 'zh' | 'en' | 'ru' | 'ja' | 'ko' | 'th';

export type LocalizedText = Record<LangCode, string>;

export type UiMode = 'immersive-zh' | 'localized';

export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7; // 7 denotes HSK 3.0 Level 7-9

export type SceneCategory = 'campus' | 'dining' | 'transport' | 'shopping';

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

export interface DialogueLine {
  speaker: 'A' | 'B';
  zh: string;
  pinyin: string;
  translations: LocalizedText;
}

export interface SituationalDialogue {
  occasion: LocalizedText;
  lines: DialogueLine[];
}

export interface SceneTheme {
  id: SceneCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  chars: string[];
  dialogues: {
    id: string;
    occasion: LocalizedText;
    featuredChars: string[];
    lines: DialogueLine[];
  }[];
}

export interface PhoneticConfusableGroup {
  id: string;
  category: 'retroflex' | 'nasal';
  chars: string[];
  title: LocalizedText;
  contrastLabel: LocalizedText;
  tip: LocalizedText;
}

export interface CultureCard {
  id: string;
  char: string;
  pinyin: string;
  motif: 'fu' | 'spring' | 'tea' | 'home' | 'harmony' | 'moon' | 'mountain' | 'jade';
  theme: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  customNote: LocalizedText;
}

export interface AssemblyPuzzle {
  id: string;
  targetChar: string;
  pinyin: string;
  components: string[];
  distractors: string[];
  formula: string;
  hint: LocalizedText;
}

export interface PictureQuizItem {
  id: string;
  targetChar: string;
  options: string[];
  sceneKey: string;
  caption: LocalizedText;
}

export interface HanziEntry {
  char: string;
  pinyin: string;
  pinyinPlain: string;
  hskLevel: HskLevel;
  radical: string;
  strokes: number;
  scenes?: SceneCategory[];
  meanings: LocalizedText;
  words: WordEntry[];
  idioms?: WordEntry[];
  examples: ExampleSentence[];
  dialogue?: SituationalDialogue;
  confusables: string[];
  confusableTip?: LocalizedText;
  phoneticConfusables?: string[];
  phoneticTip?: LocalizedText;
  compositionHint?: LocalizedText;
  visualSceneKey?: string;
  etymologyFamilyId?: string;
  audioUrl?: string;
}

// Tuple: [char, pinyin, pinyinPlain, hskLevel, enShort, zhShort]
export type SearchIndexRow = [string, string, string, HskLevel, string, string];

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
  relationType?: 'evolution' | 'structural';
  difficulty?: 'simple' | 'advanced';
  sourceCitation?: LocalizedText;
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

export interface ReviewScheduleItem {
  char: string;
  passedAt: string;
  nextReviewAt: string; // ISO date string (+7 days)
  reviewCount: number;
}

export interface CheckInRecord {
  date: string; // YYYY-MM-DD
  questionsAnswered: number;
  correctCount: number;
  completed: boolean;
}

export type ReviewSectionKey = 'visualScene' | 'examples' | 'confusables' | 'phonetic';
export type ReviewStatus = 'verified' | 'issue';

export interface SectionReviewRecord {
  status: ReviewStatus;
  comment: string;
  updatedAt: string;
}

export type CharSectionReviews = Partial<Record<ReviewSectionKey, SectionReviewRecord>>;

export interface UserLearningState {
  language: LangCode;
  uiMode: UiMode;
  learnedChars: string[];
  vocabulary: Record<string, VocabularyItem>;
  reviewSchedule: Record<string, ReviewScheduleItem>;
  unlockedCards: string[];
  simulatedDaysOffset: number;
  onboardingCompleted: boolean;
  checkIns: Record<string, CheckInRecord>;
  sectionReviews: Record<string, CharSectionReviews>;
  dailyGoal: number;
  updatedAt: string;
}

export type AppTab = 'home' | 'study' | 'etymology' | 'quiz';
