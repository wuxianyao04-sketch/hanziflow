import { useMemo, useState } from 'react';
import {
  AudioLines,
  Award,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FastForward,
  Flame,
  Gamepad2,
  GitCompare,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  AssemblyPuzzle,
  EtymologyFamily,
  HanziEntry,
  LangCode,
  PictureQuizItem,
  UserLearningState,
} from '../types/hanzi';
import type { UiDictionary } from '../i18n/translations';
import { calculateStreak, formatLocalDateKey, getDueReviewChars, getTodayKey } from '../services/storage';
import { speakChinese } from '../services/speech';
import { shuffle } from '../utils/array';
import { InteractiveGames } from './InteractiveGames';

interface QuizAndVocabModuleProps {
  characters: HanziEntry[];
  assemblyPuzzles: AssemblyPuzzle[];
  pictureQuizItems: PictureQuizItem[];
  etymologyFamilies: EtymologyFamily[];
  language: LangCode;
  userState: UserLearningState;
  onRecordMistake: (char: string) => void;
  onRecordPassedChars: (chars: string[]) => void;
  onCompleteCheckIn: (questionsAnswered: number, correctCount: number) => void;
  onToggleVocabMastered: (char: string) => void;
  onRemoveVocab: (char: string) => void;
  onUnlockCard: (char: string) => void;
  onShiftSimulatedDays: (delta: number) => void;
  onJumpToStudy: (char: string) => void;
  t: UiDictionary;
}

type QuizSubTab = 'checkin' | 'games' | 'vocab';
type QuizMode = 'pinyin' | 'confusable' | 'phonetic' | 'mixed';
type QuizScope = 'vocabFirst10' | 'dueReview' | 'hsk1' | 'confusableOnly';
type VocabFilter = 'all' | 'review' | 'mastered';

interface QuizQuestion {
  id: string;
  kind: 'pinyin' | 'confusable' | 'phonetic';
  target: HanziEntry;
  options: { label: string; value: string }[];
  correctValue: string;
  clozeSentence?: string;
}

const TONE_MAP: Record<string, string[]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
};

function generateToneVariants(pinyin: string): string[] {
  const variants = new Set<string>();
  for (const tones of Object.values(TONE_MAP)) {
    for (const tonedChar of tones) {
      if (pinyin.includes(tonedChar)) {
        for (const alt of tones) {
          if (alt !== tonedChar) variants.add(pinyin.replace(tonedChar, alt));
        }
        return [...variants];
      }
    }
  }
  return [];
}

function getLast14Days(offsetDays = 0): string[] {
  const days: string[] = [];
  const today = new Date();
  today.setDate(today.getDate() + offsetDays);
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push(formatLocalDateKey(d));
  }
  return days;
}

export function QuizAndVocabModule({
  characters,
  assemblyPuzzles,
  pictureQuizItems,
  etymologyFamilies,
  language,
  userState,
  onRecordMistake,
  onRecordPassedChars,
  onCompleteCheckIn,
  onToggleVocabMastered,
  onRemoveVocab,
  onUnlockCard,
  onShiftSimulatedDays,
  onJumpToStudy,
  t,
}: QuizAndVocabModuleProps) {
  const [subTab, setSubTab] = useState<QuizSubTab>('checkin');
  const [mode, setMode] = useState<QuizMode>('mixed');
  const [scope, setScope] = useState<QuizScope>('vocabFirst10');
  const [questionCount, setQuestionCount] = useState<number>(8);
  const [vocabFilter, setVocabFilter] = useState<VocabFilter>('all');

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [passedInSession, setPassedInSession] = useState<string[]>([]);
  const [finished, setFinished] = useState<boolean>(false);
  const [scopeWarning, setScopeWarning] = useState<string | null>(null);

  const charMap = useMemo(() => {
    const map = new Map<string, HanziEntry>();
    characters.forEach((c) => map.set(c.char, c));
    return map;
  }, [characters]);

  const offset = userState.simulatedDaysOffset ?? 0;
  const todayKey = getTodayKey(offset);
  const checkedInToday = Boolean(userState.checkIns[todayKey]?.completed);
  const streak = calculateStreak(userState.checkIns, offset);
  const last14Days = useMemo(() => getLast14Days(offset), [offset]);

  const dueReviews = useMemo(
    () => getDueReviewChars(userState.reviewSchedule ?? {}, offset),
    [userState.reviewSchedule, offset],
  );

  // Recent unmastered vocab (up to 10 — Baicizhan style priority pass!)
  const recentUnmasteredVocab = useMemo(
    () =>
      Object.values(userState.vocabulary)
        .filter((v) => !v.mastered)
        .sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime())
        .slice(0, 10),
    [userState.vocabulary],
  );

  const historyStats = useMemo(() => {
    const records = Object.values(userState.checkIns);
    const totalDays = records.filter((r) => r.completed).length;
    const totalQ = records.reduce((s, r) => s + r.questionsAnswered, 0);
    const totalCorrect = records.reduce((s, r) => s + r.correctCount, 0);
    const accuracy = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;
    return { totalDays, accuracy };
  }, [userState.checkIns]);

  const vocabEntries = useMemo(() => {
    return Object.values(userState.vocabulary)
      .sort((a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime())
      .filter((item) => {
        if (vocabFilter === 'review') return !item.mastered;
        if (vocabFilter === 'mastered') return item.mastered;
        return true;
      });
  }, [userState.vocabulary, vocabFilter]);

  const buildQuestions = (chosenMode: QuizMode, chosenScope: QuizScope, count: number) => {
    let pool: HanziEntry[] = [];

    if (chosenScope === 'vocabFirst10') {
      // Priority pass: take up to 10 recent unmastered vocab chars first, fallback to loaded chars
      const vocabEntriesList = recentUnmasteredVocab
        .map((v) => charMap.get(v.char))
        .filter((x): x is HanziEntry => Boolean(x));
      pool = vocabEntriesList.length > 0 ? vocabEntriesList : characters;
    } else if (chosenScope === 'dueReview') {
      pool = dueReviews
        .map((r) => charMap.get(r.char))
        .filter((x): x is HanziEntry => Boolean(x));
      if (pool.length === 0) {
        setScopeWarning('目前还没有满 7 天到期的复习生字，你可以点击上方「+7天模拟」体验周复现机制，或切换其他出题范围。');
        return;
      }
    } else if (chosenScope === 'confusableOnly') {
      pool = characters.filter((c) => c.confusables.length > 0 || (c.phoneticConfusables?.length ?? 0) > 0);
    } else {
      pool = characters;
    }

    if (chosenMode === 'confusable') {
      const confPool = pool.filter((c) => c.confusables.length > 0);
      if (confPool.length >= 2) pool = confPool;
    } else if (chosenMode === 'phonetic') {
      // Respect user-selected scope first; only fall back to full loaded pool if scope has < 2 phonetic items
      const scopedPhonetic = pool.filter((c) => (c.phoneticConfusables?.length ?? 0) > 0);
      if (scopedPhonetic.length >= 2) {
        pool = scopedPhonetic;
      } else {
        const globalPhonetic = characters.filter((c) => (c.phoneticConfusables?.length ?? 0) > 0);
        if (globalPhonetic.length >= 2) pool = globalPhonetic;
      }
    }

    setScopeWarning(null);
    const selectedTargets =
      chosenScope === 'vocabFirst10' || chosenScope === 'dueReview'
        ? pool.slice(0, Math.min(count, pool.length))
        : shuffle(pool).slice(0, Math.min(count, pool.length));

    const generated: QuizQuestion[] = selectedTargets.map((target, idx) => {
      const hasPhonetic = (target.phoneticConfusables?.length ?? 0) > 0;
      const hasVisual = target.confusables.length > 0;

      let kind: 'pinyin' | 'confusable' | 'phonetic' = 'pinyin';
      if (chosenMode === 'phonetic' && hasPhonetic) {
        kind = 'phonetic';
      } else if (chosenMode === 'confusable' && hasVisual) {
        kind = 'confusable';
      } else if (chosenMode === 'mixed') {
        if (hasPhonetic && idx % 3 === 2) kind = 'phonetic';
        else if (hasVisual && idx % 2 === 1) kind = 'confusable';
      }

      if (kind === 'confusable' || kind === 'phonetic') {
        const optionChars = new Set<string>([target.char]);
        const primaryPeers =
          kind === 'phonetic' ? target.phoneticConfusables ?? [] : target.confusables;
        for (const sim of primaryPeers) {
          if (charMap.has(sim) && optionChars.size < 4) optionChars.add(sim);
        }
        for (const f of shuffle(characters)) {
          if (optionChars.size >= 4) break;
          if (f.char !== target.char) optionChars.add(f.char);
        }

        const rawSentence = target.examples[0]?.zh ?? '';
        const clozeSentence = rawSentence.includes(target.char)
          ? rawSentence.replaceAll(target.char, '（  ）')
          : undefined;

        return {
          id: `${target.char}-${idx}`,
          kind,
          target,
          options: shuffle([...optionChars]).map((ch) => ({ label: ch, value: ch })),
          correctValue: target.char,
          clozeSentence,
        };
      }

      // Pinyin recognition (hide pinyin, choose correct tone & syllable)
      const pinyinSet = new Set<string>([target.pinyin]);
      for (const tv of shuffle(generateToneVariants(target.pinyin))) {
        if (pinyinSet.size < 3) pinyinSet.add(tv);
      }
      for (const other of shuffle(characters)) {
        if (pinyinSet.size >= 4) break;
        if (other.pinyin !== target.pinyin) pinyinSet.add(other.pinyin);
      }

      return {
        id: `${target.char}-${idx}`,
        kind: 'pinyin',
        target,
        options: shuffle([...pinyinSet]).map((p) => ({ label: p, value: p })),
        correctValue: target.pinyin,
      };
    });

    setQuestions(generated);
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setScore(0);
    setPassedInSession([]);
    setFinished(false);
  };

  const activeQuestion = questions[currentIdx] ?? null;

  const handleAnswer = (val: string) => {
    if (selectedAnswer !== null || !activeQuestion) return;
    setSelectedAnswer(val);
    if (val === activeQuestion.correctValue) {
      setScore((s) => s + 1);
      setPassedInSession((prev) => [...prev, activeQuestion.target.char]);
    } else {
      onRecordMistake(activeQuestion.target.char);
    }
    speakChinese(activeQuestion.target.char);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setFinished(true);
      onCompleteCheckIn(questions.length, score);
      if (passedInSession.length > 0) {
        onRecordPassedChars(passedInSession);
      }
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedAnswer(null);
    }
  };

  const handleQuitQuiz = () => {
    setQuestions([]);
    setFinished(false);
    setSelectedAnswer(null);
  };

  return (
    <div className="animate-fade-up space-y-6 pb-12">
      {/* Archival Masthead & 3 Sub-tabs */}
      <div className="archival-masthead flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif-cn text-2xl font-bold tracking-tight text-[#1A1D1B] sm:text-3xl">
            {t.quiz.title}
          </h1>
          <p className="mt-1 text-sm text-[#4F5752]">{t.quiz.subtitle}</p>
        </div>

        <div className="inline-flex flex-wrap self-start rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] p-1 sm:self-auto">
          <button
            type="button"
            onClick={() => setSubTab('checkin')}
            className={`hf-btn inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-2 text-xs font-semibold ${
              subTab === 'checkin'
                ? 'bg-[#1F4E43] text-[#FAF8F3]'
                : 'text-[#4F5752] hover:text-[#1A1D1B]'
            }`}
          >
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.quiz.tabCheckIn}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubTab('games');
              handleQuitQuiz();
            }}
            className={`hf-btn inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-2 text-xs font-semibold ${
              subTab === 'games'
                ? 'bg-[#1F4E43] text-[#FAF8F3]'
                : 'text-[#4F5752] hover:text-[#1A1D1B]'
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>趣味互动游戏</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubTab('vocab');
              handleQuitQuiz();
            }}
            className={`hf-btn inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-2 text-xs font-semibold ${
              subTab === 'vocab'
                ? 'bg-[#1A1D1B] text-[#FAF8F3]'
                : 'text-[#4F5752] hover:text-[#1A1D1B]'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">
              {t.quiz.tabVocab} ({Object.keys(userState.vocabulary).length})
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: DAILY CHECK-IN, BAICIZHAN VOCAB PASS & 7-DAY REVIEW */}
      {subTab === 'checkin' && (
        <>
          {questions.length > 0 && !finished && activeQuestion ? (
            <div className="mx-auto max-w-2xl rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between text-xs font-semibold text-[#6F665B]">
                <span>
                  {t.quiz.questionProgress
                    .replace('{current}', String(currentIdx + 1))
                    .replace('{total}', String(questions.length))}
                </span>
                <button onClick={handleQuitQuiz} className="text-[#9E2A1B] hover:underline">
                  {t.common.close}
                </button>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#ECE3D5]">
                <div
                  className="h-full rounded-full bg-[#B43424] transition-[width] duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>

              <div className="mt-6 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE4] px-3 py-1 text-xs font-semibold text-[#7A5438]">
                  {activeQuestion.kind === 'pinyin' && <Sparkles className="h-3.5 w-3.5 text-[#B83B2A]" />}
                  {activeQuestion.kind === 'confusable' && <GitCompare className="h-3.5 w-3.5 text-[#2F6F5E]" />}
                  {activeQuestion.kind === 'phonetic' && <AudioLines className="h-3.5 w-3.5 text-[#2B4C7E]" />}
                  <span>
                    {activeQuestion.kind === 'pinyin'
                      ? t.quiz.modePinyin
                      : activeQuestion.kind === 'phonetic'
                        ? '易混读音辨析（平翘舌/前后鼻音）'
                        : t.quiz.modeConfusable}
                  </span>
                </span>

                <p className="mt-3 text-sm font-medium text-[#5A5248]">
                  {activeQuestion.kind === 'pinyin'
                    ? t.quiz.promptChoosePinyin
                    : activeQuestion.kind === 'phonetic'
                      ? '请听读音并结合释义，选出正确的汉字：'
                      : t.quiz.promptChooseConfusable}
                </p>

                {activeQuestion.kind === 'pinyin' ? (
                  <div className="mx-auto mt-5 flex flex-col items-center">
                    <div className="mizige flex h-36 w-36 items-center justify-center rounded-2xl shadow-xs">
                      <span className="font-hanzi text-7xl font-bold text-[#1F1D1A]">
                        {activeQuestion.target.char}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-[#4D463E]">
                      {activeQuestion.target.meanings[language]}
                    </p>
                  </div>
                ) : (
                  <div className="mx-auto mt-5 max-w-lg rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-5">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xl font-bold text-[#B83B2A]">
                        {activeQuestion.target.pinyin}
                      </span>
                      <button
                        onClick={() => speakChinese(activeQuestion.target.char)}
                        className="rounded-lg bg-[#1F1D1A] p-1.5 text-white hover:bg-[#3A352E]"
                        aria-label="Play audio"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-2 text-base font-bold text-[#1F1D1A]">
                      {activeQuestion.target.meanings[language]}
                    </p>
                    {activeQuestion.clozeSentence && (
                      <p className="mt-2.5 font-serif-cn text-base text-[#4A433B]">
                        {activeQuestion.clozeSentence}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-[#7D7367]">
                      {activeQuestion.target.examples[0]?.translations[language]}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {activeQuestion.options.map((opt) => {
                  const isChosen = selectedAnswer === opt.value;
                  const isCorrect = opt.value === activeQuestion.correctValue;
                  const revealed = selectedAnswer !== null;

                  let style =
                    'border-[#DDD2C0] bg-[#FAF7F1] text-[#1F1D1A] hover:border-[#B83B2A] hover:bg-[#FFFDF9]';
                  if (revealed) {
                    if (isCorrect) {
                      style = 'border-[#2F6F5E] bg-[#2F6F5E]/12 text-[#1E4F41] ring-1 ring-[#2F6F5E]';
                    } else if (isChosen) {
                      style = 'border-[#B83B2A] bg-[#B83B2A]/12 text-[#8E261A] ring-1 ring-[#B83B2A]';
                    } else {
                      style = 'border-[#EAE2D6] bg-[#FAF7F2] text-[#9A9083] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleAnswer(opt.value)}
                      className={`flex items-center justify-center rounded-2xl border px-4 py-4 transition-[border-color,background-color,color,opacity] duration-150 ${style} ${
                        activeQuestion.kind !== 'pinyin'
                          ? 'font-hanzi text-4xl font-bold'
                          : 'text-xl font-bold'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="mt-5 space-y-3" aria-live="polite">
                  <div
                    className={`rounded-2xl border p-4 text-sm ${
                      selectedAnswer === activeQuestion.correctValue
                        ? 'border-[#245F50]/35 bg-[#245F50]/10 text-[#1D4E41]'
                        : 'border-[#B43424]/35 bg-[#B43424]/10 text-[#98291B]'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      {selectedAnswer === activeQuestion.correctValue ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span>{t.quiz.correctFeedback}（已加入 7 天后自动复现复习）</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 shrink-0" />
                          <span>
                            {t.quiz.wrongFeedback} {activeQuestion.target.char} (
                            {activeQuestion.target.pinyin})
                          </span>
                        </>
                      )}
                    </div>

                    {selectedAnswer !== activeQuestion.correctValue && (
                      <p className="mt-1 text-xs opacity-90">{t.quiz.addedMistakeToVocab}</p>
                    )}

                    {activeQuestion.kind === 'confusable' && activeQuestion.target.confusableTip && (
                      <p className="mt-1.5 text-xs text-[#4C4338]">
                        💡 {activeQuestion.target.confusableTip[language]}
                      </p>
                    )}

                    {activeQuestion.kind === 'phonetic' && activeQuestion.target.phoneticTip && (
                      <p className="mt-1.5 text-xs text-[#394C66]">
                        🔊 {activeQuestion.target.phoneticTip[language]}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={handleNext}
                    className="w-full rounded-xl bg-[#1F1D1A] py-3 text-sm font-semibold text-white transition hover:bg-[#3A352E]"
                  >
                    {currentIdx + 1 >= questions.length ? t.quiz.finishQuiz : t.quiz.nextQuestion}
                  </button>
                </div>
              )}
            </div>
          ) : finished ? (
            <div className="mx-auto max-w-xl rounded-3xl border border-[#E5DAC8] bg-[#FFFDF9] p-8 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C28C2C]/15 text-[#A17018]">
                <Award className="h-9 w-9" />
              </div>
              <h2 className="mt-4 font-serif-cn text-2xl font-bold text-[#1F1D1A]">
                {t.quiz.resultTitle}
              </h2>
              <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#2F6F5E]/12 px-3.5 py-1 text-xs font-semibold text-[#235648]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{t.quiz.resultCheckInDone} · 通过生字已安排 7 天后复现</span>
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="text-xs text-[#72685D]">{t.quiz.resultScore}</div>
                  <div className="mt-1 text-3xl font-bold text-[#1F1D1A]">
                    {score} / {questions.length}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="text-xs text-[#72685D]">{t.quiz.resultAccuracy}</div>
                  <div className="mt-1 text-3xl font-bold text-[#2F6F5E]">
                    {Math.round((score / Math.max(questions.length, 1)) * 100)}%
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => buildQuestions(mode, scope, questionCount)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#B83B2A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9C2E1F]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{t.quiz.retryQuiz}</span>
                </button>
                <button
                  onClick={() => {
                    handleQuitQuiz();
                    setSubTab('vocab');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D8CBB8] bg-[#FAF6EE] px-5 py-2.5 text-sm font-semibold text-[#3A342D] hover:bg-[#F0E8DA]"
                >
                  <BookMarked className="h-4 w-4 text-[#B83B2A]" />
                  <span>{t.quiz.reviewVocab}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Baicizhan Priority Vocab Pass + 7-Day Spaced Review Banner */}
              <div className="grid gap-5 md:grid-cols-2">
                <div className="folio-sheet flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[#A83324]/12 px-2 py-0.5 text-[11px] font-bold text-[#87261A]">
                        优先过关生词本
                      </span>
                      <span className="tabular-nums text-xs font-semibold text-[#4F5752]">
                        待过关 {recentUnmasteredVocab.length} / 10 字
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif-cn text-base font-bold text-[#1A1D1B]">
                      优先检测生词本最近收藏的 10 个生字
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {recentUnmasteredVocab.map((v) => (
                        <span
                          key={v.char}
                          className="rounded border border-[#DDD6C8] bg-[#F3EFE8] px-2 py-0.5 font-hanzi text-base font-bold text-[#1A1D1B]"
                        >
                          {v.char}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      buildQuestions('mixed', 'vocabFirst10', Math.max(recentUnmasteredVocab.length, 6))
                    }
                    className="hf-btn mt-4 inline-flex items-center justify-center gap-1.5 rounded-[6px] bg-[#1F4E43] px-4 py-2.5 text-xs font-bold text-[#FAF8F3] hover:bg-[#163A32]"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>立即过关生词本</span>
                  </button>
                </div>

                <div className="folio-sheet flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#2F6F5E] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        <Clock className="h-3 w-3" />7 天周期复现复习
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onShiftSimulatedDays(7)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#2F6F5E]/30 bg-white px-2 py-0.5 text-[10px] font-semibold text-[#235648] hover:bg-[#E2F0E8]"
                          title="比赛演示快捷按钮：快进 7 天观察生字自动到期复现"
                        >
                          <FastForward className="h-3 w-3" />
                          <span>模拟 +7 天</span>
                        </button>
                        {offset > 0 && (
                          <button
                            onClick={() => onShiftSimulatedDays(-offset)}
                            className="rounded-lg bg-white/80 px-1.5 py-0.5 text-[10px] text-[#6E665B]"
                          >
                            还原(+{offset}天)
                          </button>
                        )}
                      </div>
                    </div>
                    <h3 className="mt-2 font-serif-cn text-base font-bold text-[#1F1D1A]">
                      到期需复测汉字：{dueReviews.length} 字
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {dueReviews.length === 0 ? (
                        <span className="text-xs text-[#546E63]">
                          暂无到期复习字；打卡答对的字将在 7 天后自动浮现于此。
                        </span>
                      ) : (
                        dueReviews.slice(0, 10).map((r) => (
                          <span
                            key={r.char}
                            className="rounded-lg border border-[#BBD8C9] bg-white px-2 py-0.5 font-hanzi text-base font-bold text-[#235648]"
                          >
                            {r.char}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  <button
                    disabled={dueReviews.length === 0}
                    onClick={() => buildQuestions('mixed', 'dueReview', dueReviews.length)}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2F6F5E] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#235648] disabled:opacity-45"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>开始 7 天到期复测 ({dueReviews.length})</span>
                  </button>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                {/* Left: Streak & 14-day Calendar */}
                <div className="space-y-4 lg:col-span-5">
                  <div className="folio-sheet p-5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          checkedInToday
                            ? 'bg-[#2F6F5E]/15 text-[#235648]'
                            : 'bg-[#C28C2C]/15 text-[#8D6114]'
                        }`}
                      >
                        <Flame className="h-3.5 w-3.5" />
                        <span>
                          {checkedInToday ? t.quiz.todayStatusDone : t.quiz.todayStatusPending}
                        </span>
                      </span>
                      <Calendar className="h-4 w-4 text-[#8C8275]" />
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3 text-center tabular-nums">
                      <div className="rounded-2xl bg-[#F8F5EE] p-3">
                        <div className="text-2xl font-bold text-[#B43424]">{streak}</div>
                        <div className="mt-0.5 text-[11px] text-[#575047]">{t.quiz.streakLabel}</div>
                      </div>
                      <div className="rounded-2xl bg-[#F8F5EE] p-3">
                        <div className="text-2xl font-bold text-[#245F50]">
                          {historyStats.accuracy}%
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#575047]">
                          {t.quiz.accuracyLabel}
                        </div>
                      </div>
                      <div className="rounded-2xl bg-[#F8F5EE] p-3">
                        <div className="text-2xl font-bold text-[#181614]">
                          {historyStats.totalDays}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#575047]">
                          {t.quiz.totalCheckedDays}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5">
                      <h3 className="text-xs font-bold text-[#6B6358]">{t.quiz.calendarTitle}</h3>
                      <div className="mt-2.5 grid grid-cols-7 gap-2">
                        {last14Days.map((dayStr) => {
                          const rec = userState.checkIns[dayStr];
                          const done = Boolean(rec?.completed);
                          const isToday = dayStr === todayKey;
                          return (
                            <div
                              key={dayStr}
                              title={`${dayStr}${rec ? ` (${rec.correctCount}/${rec.questionsAnswered})` : ''}`}
                              className={`flex flex-col items-center justify-center rounded-xl border py-2 text-[11px] font-semibold ${
                                done
                                  ? 'border-[#2F6F5E] bg-[#2F6F5E] text-white'
                                  : isToday
                                    ? 'border-dashed border-[#B83B2A] bg-[#B83B2A]/8 text-[#B83B2A]'
                                    : 'border-[#EAE1D4] bg-[#FAF7F2] text-[#8E8477]'
                              }`}
                            >
                              <span>{dayStr.slice(8)}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Custom Check-in Configurator */}
                <div className="lg:col-span-7">
                  <div className="folio-sheet space-y-5 p-6">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                        {t.quiz.modeTitle}
                      </h3>
                      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                        {(
                          [
                            ['mixed', t.quiz.modeMixed, t.quiz.modeMixedDesc],
                            ['pinyin', t.quiz.modePinyin, t.quiz.modePinyinDesc],
                            ['confusable', t.quiz.modeConfusable, t.quiz.modeConfusableDesc],
                            ['phonetic', '易混读音挑战', '平翘舌 (四/是·词/吃) 与前后鼻音 (神/升) 专项辨音'],
                          ] as [QuizMode, string, string][]
                        ).map(([id, title, desc]) => (
                          <button
                            key={id}
                            onClick={() => setMode(id)}
                            className={`rounded-2xl border p-3.5 text-left transition ${
                              mode === id
                                ? 'border-[#B83B2A] bg-[#B83B2A]/[0.07] ring-1 ring-[#B83B2A]/50'
                                : 'border-[#EAE1D4] bg-[#FAF7F1] hover:border-[#CBBBA4]'
                            }`}
                          >
                            <div className="text-sm font-bold text-[#1F1D1A]">{title}</div>
                            <p className="mt-1 text-xs leading-relaxed text-[#6B6358]">{desc}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                          {t.quiz.scopeTitle}
                        </h3>
                        <div className="mt-2 flex flex-col gap-1.5">
                          {(
                            [
                              ['vocabFirst10', `生词本优先过关 (${recentUnmasteredVocab.length})`],
                              ['confusableOnly', t.quiz.scopeConfusableOnly],
                              ['hsk1', t.quiz.scopeHsk1],
                            ] as [QuizScope, string][]
                          ).map(([id, label]) => (
                            <button
                              key={id}
                              onClick={() => {
                                setScope(id);
                                setScopeWarning(null);
                              }}
                              className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                                scope === id
                                  ? 'border-[#2F6F5E] bg-[#2F6F5E]/10 text-[#1F5143]'
                                  : 'border-[#E6DDD0] bg-[#FAF7F1] text-[#554E45] hover:bg-[#F2EBE0]'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                          {t.quiz.questionCountLabel}
                        </h3>
                        <div className="mt-2 flex gap-2">
                          {[5, 8, 10].map((num) => (
                            <button
                              key={num}
                              onClick={() => setQuestionCount(num)}
                              className={`flex-1 rounded-xl border py-2.5 text-sm font-bold transition ${
                                questionCount === num
                                  ? 'border-[#1F1D1A] bg-[#1F1D1A] text-white'
                                  : 'border-[#E6DDD0] bg-[#FAF7F1] text-[#554E45] hover:bg-[#F0E8DA]'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {scopeWarning && (
                      <div className="rounded-xl border border-[#B83B2A]/30 bg-[#B83B2A]/8 px-4 py-2.5 text-xs font-medium text-[#9E2A1B]">
                        {scopeWarning}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => buildQuestions(mode, scope, questionCount)}
                      className="hf-btn inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-[#1F4E43] py-3 text-sm font-bold text-[#FAF8F3] hover:bg-[#163A32]"
                    >
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>{t.quiz.startQuiz}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* TAB 2: THREE INTERACTIVE GAMES */}
      {subTab === 'games' && (
        <InteractiveGames
          characters={characters}
          puzzles={assemblyPuzzles}
          pictureItems={pictureQuizItems}
          etymologyFamilies={etymologyFamilies}
          unlockedCards={userState.unlockedCards ?? []}
          onUnlockCard={onUnlockCard}
          language={language}
        />
      )}

      {/* TAB 3: PERSONAL WORDBOOK */}
      {subTab === 'vocab' && (
        <div className="space-y-4">
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', t.quiz.vocabAll],
                  ['review', t.quiz.vocabNeedReview],
                  ['mastered', t.quiz.vocabMastered],
                ] as [VocabFilter, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setVocabFilter(id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    vocabFilter === id
                      ? 'bg-[#1F1D1A] text-white'
                      : 'bg-[#F3ECE0] text-[#5A5248] hover:bg-[#E7DEC9]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {recentUnmasteredVocab.length > 0 && (
              <button
                onClick={() => {
                  setSubTab('checkin');
                  setScope('vocabFirst10');
                  setMode('mixed');
                  buildQuestions('mixed', 'vocabFirst10', recentUnmasteredVocab.length);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2F6F5E] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#235648]"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{t.quiz.vocabPracticeNow}</span>
              </button>
            )}
          </div>

          {vocabEntries.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#D8CBB8] bg-[#FFFDF9] px-6 py-16 text-center">
              <BookMarked className="mx-auto h-10 w-10 text-[#C5B7A3]" />
              <h3 className="mt-4 font-serif-cn text-lg font-bold text-[#1F1D1A]">
                {t.quiz.vocabEmptyTitle}
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-[#6B6358]">
                {t.quiz.vocabEmptyDesc}
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vocabEntries.map((item) => {
                const entry = charMap.get(item.char);
                if (!entry) return null;
                return (
                  <div
                    key={item.char}
                    className={`flex flex-col justify-between rounded-2xl border p-4 shadow-xs transition ${
                      item.mastered
                        ? 'border-[#2F6F5E]/35 bg-[#F4FAF7]'
                        : 'border-[#E6DDD0] bg-[#FFFDF9]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="mizige flex h-14 w-14 shrink-0 items-center justify-center rounded-xl">
                            <span className="font-hanzi text-3xl font-bold text-[#1F1D1A]">
                              {entry.char}
                            </span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-[#B83B2A]">
                                {entry.pinyin}
                              </span>
                              <button
                                type="button"
                                onClick={() => speakChinese(entry.char)}
                                className="hf-btn rounded-lg p-1 text-[#575047] hover:bg-[#ECE3D5] hover:text-[#B43424]"
                                aria-label={`朗读生字「${entry.char}」`}
                              >
                                <Volume2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                            <p className="text-xs font-medium text-[#3C362F]">
                              {entry.meanings[language]}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            item.reason === 'mistake'
                              ? 'bg-[#B83B2A]/12 text-[#9E2A1B]'
                              : 'bg-[#2B4C7E]/12 text-[#2B4C7E]'
                          }`}
                        >
                          {item.reason === 'mistake'
                            ? t.quiz.vocabReasonMistake
                            : t.quiz.vocabReasonManual}
                        </span>
                      </div>

                      {item.mistakeCount > 0 && (
                        <p className="mt-2 text-[11px] font-medium text-[#9E2A1B]">
                          {t.quiz.mistakeCountLabel}: {item.mistakeCount}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#ECE3D6] pt-3">
                      <button
                        onClick={() => onJumpToStudy(entry.char)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#F3ECE0] px-2.5 py-1.5 text-xs font-semibold text-[#3C362F] hover:bg-[#E7DCC9]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{t.nav.study}</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onToggleVocabMastered(item.char)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                            item.mastered
                              ? 'bg-[#2F6F5E] text-white'
                              : 'border border-[#2F6F5E]/40 text-[#235648] hover:bg-[#2F6F5E]/10'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{t.quiz.vocabToggleMastered}</span>
                        </button>

                        <button
                          onClick={() => onRemoveVocab(item.char)}
                          className="rounded-lg p-1.5 text-[#8E8477] transition hover:bg-[#B83B2A]/10 hover:text-[#B83B2A]"
                          title={t.quiz.vocabRemove}
                          aria-label={t.quiz.vocabRemove}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
