import type { CheckInRecord, LangCode, UserLearningState, VocabularyItem } from '../types/hanzi';

const STORAGE_KEY = 'hanziflow_user_state_v1';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState(): UserLearningState {
  return {
    language: 'zh',
    learnedChars: ['一', '二', '三', '人', '日', '月', '木'],
    vocabulary: {
      目: {
        char: '目',
        addedAt: new Date().toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
      己: {
        char: '己',
        addedAt: new Date().toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
      九: {
        char: '九',
        addedAt: new Date().toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
      林: {
        char: '林',
        addedAt: new Date().toISOString(),
        reason: 'manual',
        mistakeCount: 0,
        mastered: false,
      },
    },
    checkIns: {},
    dailyGoal: 8,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Storage adapter interface.
 * Phase 1 uses LocalStorageAdapter (zero-login, GitHub Pages ready).
 * Phase 2 can swap in RemoteApiAdapter without modifying any React UI component.
 */
export interface StorageAdapter {
  readonly driverName: 'local' | 'remote';
  load(): Promise<UserLearningState>;
  save(state: UserLearningState): Promise<void>;
}

export class LocalStorageAdapter implements StorageAdapter {
  readonly driverName = 'local' as const;

  async load(): Promise<UserLearningState> {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const initial = createDefaultState();
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        return initial;
      }
      const parsed = JSON.parse(raw) as Partial<UserLearningState>;
      const fallback = createDefaultState();
      return {
        language: parsed.language ?? fallback.language,
        learnedChars: Array.isArray(parsed.learnedChars) ? parsed.learnedChars : fallback.learnedChars,
        vocabulary: parsed.vocabulary && typeof parsed.vocabulary === 'object' ? parsed.vocabulary : fallback.vocabulary,
        checkIns: parsed.checkIns && typeof parsed.checkIns === 'object' ? parsed.checkIns : {},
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
      // Ignore quota errors gracefully
    }
  }
}

/**
 * Future Phase 2 backend adapter skeleton (Node / FastAPI / Supabase / Cloudflare Workers).
 */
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

export function calculateStreak(checkIns: Record<string, CheckInRecord>): number {
  let streak = 0;
  const cursor = new Date();
  const todayKey = getTodayKey();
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
  if (!candidate.language || !validLangs.includes(candidate.language)) return null;
  if (!Array.isArray(candidate.learnedChars)) return null;
  if (!candidate.vocabulary || typeof candidate.vocabulary !== 'object') return null;
  return {
    language: candidate.language,
    learnedChars: candidate.learnedChars.filter((c): c is string => typeof c === 'string'),
    vocabulary: candidate.vocabulary as Record<string, VocabularyItem>,
    checkIns: (candidate.checkIns as Record<string, CheckInRecord>) ?? {},
    dailyGoal: typeof candidate.dailyGoal === 'number' ? candidate.dailyGoal : 8,
    updatedAt: new Date().toISOString(),
  };
}
