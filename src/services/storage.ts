import type {
  CharSectionReviews,
  CheckInRecord,
  LangCode,
  ReviewScheduleItem,
  UiMode,
  UserLearningState,
  VocabularyItem,
} from '../types/hanzi';

const STORAGE_KEY = 'hanziflow_user_state_v2';

export function getTodayKey(offsetDays = 0): string {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getEffectiveNow(offsetDays = 0): Date {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d;
}

export function createDefaultState(): UserLearningState {
  const now = new Date();
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 7);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  return {
    language: 'en', // Gloss language defaults to English; UI stays Chinese in immersive-zh mode!
    uiMode: 'immersive-zh',
    learnedChars: ['一', '二', '三', '人', '日', '月', '木', '山'],
    vocabulary: {
      目: {
        char: '目',
        addedAt: now.toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
      己: {
        char: '己',
        addedAt: now.toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
      九: {
        char: '九',
        addedAt: now.toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
      升: {
        char: '升',
        addedAt: now.toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
      只: {
        char: '只',
        addedAt: now.toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
      林: {
        char: '林',
        addedAt: now.toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
    },
    reviewSchedule: {
      日: {
        char: '日',
        passedAt: sevenDaysAgo.toISOString(),
        nextReviewAt: yesterday.toISOString(),
        reviewCount: 1,
      },
      木: {
        char: '木',
        passedAt: sevenDaysAgo.toISOString(),
        nextReviewAt: yesterday.toISOString(),
        reviewCount: 1,
      },
    },
    unlockedCards: ['木'],
    simulatedDaysOffset: 0,
    onboardingCompleted: false,
    checkIns: {},
    sectionReviews: {},
    dailyGoal: 8,
    updatedAt: now.toISOString(),
  };
}

export interface StorageAdapter {
  readonly driverName: 'local' | 'remote';
  load(): Promise<UserLearningState>;
  save(state: UserLearningState): Promise<void>;
}

export class LocalStorageAdapter implements StorageAdapter {
  readonly driverName = 'local' as const;

  async load(): Promise<UserLearningState> {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem('hanziflow_user_state_v1');
      if (!raw) {
        const initial = createDefaultState();
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        return initial;
      }
      const parsed = JSON.parse(raw) as Partial<UserLearningState>;
      const fallback = createDefaultState();
      return {
        language: parsed.language ?? fallback.language,
        uiMode: parsed.uiMode ?? fallback.uiMode,
        learnedChars: Array.isArray(parsed.learnedChars) ? parsed.learnedChars : fallback.learnedChars,
        vocabulary: parsed.vocabulary && typeof parsed.vocabulary === 'object' ? parsed.vocabulary : fallback.vocabulary,
        reviewSchedule:
          parsed.reviewSchedule && typeof parsed.reviewSchedule === 'object'
            ? parsed.reviewSchedule
            : fallback.reviewSchedule,
        unlockedCards: Array.isArray(parsed.unlockedCards) ? parsed.unlockedCards : fallback.unlockedCards,
        simulatedDaysOffset:
          typeof parsed.simulatedDaysOffset === 'number' ? parsed.simulatedDaysOffset : 0,
        onboardingCompleted: Boolean(parsed.onboardingCompleted),
        checkIns: parsed.checkIns && typeof parsed.checkIns === 'object' ? parsed.checkIns : {},
        sectionReviews:
          parsed.sectionReviews && typeof parsed.sectionReviews === 'object'
            ? (parsed.sectionReviews as Record<string, CharSectionReviews>)
            : {},
        dailyGoal: typeof parsed.dailyGoal === 'number' ? parsed.dailyGoal : fallback.dailyGoal,
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    } catch {
      return createDefaultState();
    }
  }

  async save(state: UserLearningState): Promise<void> {
    try {
      const next: UserLearningState = {
        ...state,
        updatedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Graceful no-op
    }
  }
}

export class RemoteApiAdapter implements StorageAdapter {
  readonly driverName = 'remote' as const;
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  async load(): Promise<UserLearningState> {
    const res = await fetch(`${this.baseUrl}/learning-state`, { credentials: 'include' });
    if (!res.ok) throw new Error(`Failed to fetch remote state: ${res.status}`);
    return (await res.json()) as UserLearningState;
  }

  async save(state: UserLearningState): Promise<void> {
    await fetch(`${this.baseUrl}/learning-state`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(state),
    });
  }
}

export function createStorageAdapter(): StorageAdapter {
  const driver = import.meta.env.VITE_STORAGE_DRIVER;
  const apiBase = import.meta.env.VITE_API_BASE_URL;
  if (driver === 'remote' && apiBase) {
    return new RemoteApiAdapter(apiBase);
  }
  return new LocalStorageAdapter();
}

export function getDueReviewChars(
  schedule: Record<string, ReviewScheduleItem>,
  offsetDays = 0,
): ReviewScheduleItem[] {
  const effectiveNow = getEffectiveNow(offsetDays).getTime();
  return Object.values(schedule)
    .filter((item) => new Date(item.nextReviewAt).getTime() <= effectiveNow)
    .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime());
}

export function createNextWeekReview(char: string, prev?: ReviewScheduleItem, offsetDays = 0): ReviewScheduleItem {
  const now = getEffectiveNow(offsetDays);
  const next = new Date(now);
  next.setDate(now.getDate() + 7);
  return {
    char,
    passedAt: now.toISOString(),
    nextReviewAt: next.toISOString(),
    reviewCount: (prev?.reviewCount ?? 0) + 1,
  };
}

export function calculateStreak(checkIns: Record<string, CheckInRecord>, offsetDays = 0): number {
  let streak = 0;
  const cursor = getEffectiveNow(offsetDays);
  const todayKey = getTodayKey(offsetDays);
  if (!checkIns[todayKey]?.completed) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (true) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    if (checkIns[key]?.completed) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function validateImportedState(data: unknown): UserLearningState | null {
  if (!data || typeof data !== 'object') return null;
  const candidate = data as Partial<UserLearningState>;
  const validLangs: LangCode[] = ['zh', 'en', 'ru', 'ja', 'ko', 'th'];
  const validModes: UiMode[] = ['immersive-zh', 'localized'];
  if (!candidate.language || !validLangs.includes(candidate.language)) return null;
  if (!Array.isArray(candidate.learnedChars)) return null;
  if (!candidate.vocabulary || typeof candidate.vocabulary !== 'object') return null;
  return {
    language: candidate.language,
    uiMode: candidate.uiMode && validModes.includes(candidate.uiMode) ? candidate.uiMode : 'immersive-zh',
    learnedChars: candidate.learnedChars.filter((c): c is string => typeof c === 'string'),
    vocabulary: candidate.vocabulary as Record<string, VocabularyItem>,
    reviewSchedule: (candidate.reviewSchedule as Record<string, ReviewScheduleItem>) ?? {},
    unlockedCards: Array.isArray(candidate.unlockedCards) ? candidate.unlockedCards : [],
    simulatedDaysOffset: typeof candidate.simulatedDaysOffset === 'number' ? candidate.simulatedDaysOffset : 0,
    onboardingCompleted: Boolean(candidate.onboardingCompleted),
    checkIns: (candidate.checkIns as Record<string, CheckInRecord>) ?? {},
    sectionReviews:
      candidate.sectionReviews && typeof candidate.sectionReviews === 'object'
        ? (candidate.sectionReviews as Record<string, CharSectionReviews>)
        : {},
    dailyGoal: typeof candidate.dailyGoal === 'number' ? candidate.dailyGoal : 8,
    updatedAt: new Date().toISOString(),
  };
}
