import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Compass,
  GitCompare,
  Languages,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type {
  DataIndex,
  HanziEntry,
  HskLevel,
  LangCode,
  UserLearningState,
} from '../types/hanzi';
import { LANGUAGES, type UiDictionary } from '../i18n/translations';
import { speakChinese } from '../services/speech';
import { StrokePracticeBox } from './StrokePracticeBox';

interface StudyModuleProps {
  dataIndex: DataIndex;
  characters: HanziEntry[];
  selectedLevel: HskLevel;
  onSelectLevel: (level: HskLevel) => void;
  selectedChar: string | null;
  onSelectChar: (char: string) => void;
  language: LangCode;
  userState: UserLearningState;
  onToggleVocab: (char: string) => void;
  onToggleLearned: (char: string) => void;
  onOpenEtymology: (familyId: string, char: string) => void;
  t: UiDictionary;
}

type StatusFilter = 'all' | 'unlearned' | 'learned' | 'confusable' | 'vocab';

export function StudyModule({
  dataIndex,
  characters,
  selectedLevel,
  onSelectLevel,
  selectedChar,
  onSelectChar,
  language,
  userState,
  onToggleVocab,
  onToggleLearned,
  onOpenEtymology,
  t,
}: StudyModuleProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [showAllLangs, setShowAllLangs] = useState(false);

  const charMap = useMemo(() => {
    const map = new Map<string, HanziEntry>();
    characters.forEach((c) => map.set(c.char, c));
    return map;
  }, [characters]);

  const filteredChars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return characters.filter((item) => {
      if (filter === 'learned' && !userState.learnedChars.includes(item.char)) return false;
      if (filter === 'unlearned' && userState.learnedChars.includes(item.char)) return false;
      if (filter === 'confusable' && item.confusables.length === 0) return false;
      if (filter === 'vocab' && !userState.vocabulary[item.char]) return false;

      if (!q) return true;
      if (item.char.includes(q)) return true;
      if (item.pinyin.toLowerCase().includes(q) || item.pinyinPlain.includes(q)) return true;
      return Object.values(item.meanings).some((m) => m.toLowerCase().includes(q));
    });
  }, [characters, filter, query, userState.learnedChars, userState.vocabulary]);

  const activeEntry = useMemo(() => {
    if (selectedChar && charMap.has(selectedChar)) {
      return charMap.get(selectedChar)!;
    }
    return filteredChars[0] ?? characters[0] ?? null;
  }, [selectedChar, charMap, filteredChars, characters]);

  useEffect(() => {
    if (!selectedChar && characters.length > 0) {
      onSelectChar(characters[0].char);
    }
  }, [selectedChar, characters, onSelectChar]);

  const levelMeta = dataIndex.levels.find((l) => l.level === selectedLevel);
  const isLevelReady = levelMeta?.status === 'ready';

  return (
    <div className="animate-fade-up space-y-6 pb-12">
      {/* Header + HSK 3.0 Level Selector */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif-cn text-2xl font-bold text-[#1F1D1A]">{t.study.title}</h1>
            <p className="mt-0.5 text-sm text-[#665E54]">{t.study.subtitle}</p>
          </div>
          <span className="self-start rounded-full bg-[#F2ECE1] px-3 py-1 text-xs font-semibold text-[#6E6356] sm:self-auto">
            {t.study.showingCount}: {filteredChars.length} / {characters.length}
          </span>
        </div>

        {/* HSK 3.0 Levels 1-9 */}
        <div className="flex flex-wrap gap-2">
          {dataIndex.levels.map((lvl) => {
            const active = lvl.level === selectedLevel;
            const ready = lvl.status === 'ready';
            return (
              <button
                key={lvl.level}
                onClick={() => onSelectLevel(lvl.level)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#B83B2A] bg-[#B83B2A] text-white shadow-xs'
                    : ready
                      ? 'border-[#D8CBB8] bg-[#FAF6EE] text-[#2F2A24] hover:border-[#B83B2A]/45'
                      : 'border-[#EAE2D6] bg-[#F8F5EF] text-[#8B8276] hover:text-[#4D463E]'
                }`}
              >
                <span>
                  {lvl.level === 7 ? t.common.hsk79 : t.common.hskLevel.replace('{n}', String(lvl.level))}
                </span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? 'bg-white/25 text-white'
                      : ready
                        ? 'bg-[#2F6F5E]/14 text-[#235648]'
                        : 'bg-[#E7DFD2] text-[#7D756A]'
                  }`}
                >
                  {ready ? `${lvl.loadedCount}` : `${lvl.totalStandardCount}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Row */}
        {isLevelReady && (
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8377]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.study.searchPlaceholder}
                className="w-full rounded-xl border border-[#DDD2C0] bg-[#FAF7F1] py-2 pl-10 pr-9 text-sm text-[#1F1D1A] placeholder:text-[#9A9083] focus:border-[#B83B2A] focus:bg-[#FFFDF9] focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#8C8377] hover:bg-[#EFE7DA]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', t.study.filterAll],
                  ['unlearned', t.study.filterUnlearned],
                  ['learned', t.study.filterLearned],
                  ['confusable', t.study.filterConfusable],
                  ['vocab', t.study.filterVocab],
                ] as [StatusFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    filter === key
                      ? 'bg-[#1F1D1A] text-[#FFFDF9]'
                      : 'bg-[#F3ECE0] text-[#5B5349] hover:bg-[#E8DEC9]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Coming Soon State for HSK 2-9 */}
      {!isLevelReady ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D8CBB8] bg-[#FFFDF9] px-6 py-16 text-center">
          <Sparkles className="h-10 w-10 text-[#C28C2C]" />
          <h2 className="mt-4 font-serif-cn text-xl font-bold text-[#1F1D1A]">
            {t.study.levelComingSoonTitle}
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#645C52]">
            {t.study.levelComingSoonDesc}
          </p>
          <button
            onClick={() => onSelectLevel(1)}
            className="mt-6 rounded-xl bg-[#B83B2A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9C2E1F]"
          >
            {t.study.switchToLevel1}
          </button>
        </div>
      ) : (
        /* Main Two-Column Workbench */
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Character Grid */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-4 shadow-xs">
              {filteredChars.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#7B7266]">{t.study.noResults}</div>
              ) : (
                <div className="grid max-h-[680px] grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-5 lg:grid-cols-4 xl:grid-cols-5">
                  {filteredChars.map((item) => {
                    const isSelected = activeEntry?.char === item.char;
                    const isLearned = userState.learnedChars.includes(item.char);
                    const inVocab = Boolean(userState.vocabulary[item.char]);
                    const hasConf = item.confusables.length > 0;
                    return (
                      <button
                        key={item.char}
                        onClick={() => onSelectChar(item.char)}
                        className={`relative flex flex-col items-center rounded-xl border p-2 transition-all ${
                          isSelected
                            ? 'border-[#B83B2A] bg-[#B83B2A]/8 shadow-xs ring-1 ring-[#B83B2A]'
                            : 'border-[#ECE3D5] bg-[#FAF7F1] hover:border-[#CBBBA4] hover:bg-[#FFFDF9]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          {isLearned ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#2F6F5E]" />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-transparent" />
                          )}
                          <div className="flex items-center gap-0.5">
                            {hasConf && (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[#C28C2C]"
                                title={t.study.filterConfusable}
                              />
                            )}
                            {inVocab && (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[#B83B2A]"
                                title={t.study.inVocab}
                              />
                            )}
                          </div>
                        </div>
                        <span className="font-hanzi mt-0.5 text-2xl font-bold text-[#1F1D1A]">
                          {item.char}
                        </span>
                        <span className="mt-0.5 text-[11px] font-medium text-[#70675C]">
                          {item.pinyin}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right: Character Detail Workbench */}
          <div className="lg:col-span-7">
            {activeEntry && (
              <div className="space-y-5 rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs sm:p-6">
                {/* Top Header + Actions */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="mizige flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl">
                      <span className="font-hanzi text-6xl font-bold text-[#1F1D1A]">
                        {activeEntry.char}
                      </span>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-2xl font-bold text-[#B83B2A]">{activeEntry.pinyin}</span>
                        <span className="rounded-full bg-[#F3ECE0] px-2.5 py-0.5 text-xs font-semibold text-[#6F6558]">
                          {t.common.hskLevel.replace('{n}', String(activeEntry.hskLevel))}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#6B6358]">
                        <span>
                          {t.study.radical}: <strong className="text-[#1F1D1A]">{activeEntry.radical}</strong>
                        </span>
                        <span>
                          {t.study.strokes}: <strong className="text-[#1F1D1A]">{activeEntry.strokes}</strong>
                        </span>
                      </div>

                      {/* Speech Controls */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          onClick={() => speakChinese(activeEntry.char, { audioUrl: activeEntry.audioUrl })}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F1D1A] px-3 py-1.5 text-xs font-semibold text-[#FFFDF9] transition hover:bg-[#3A352E]"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>{t.study.listenNormal}</span>
                        </button>
                        <button
                          onClick={() =>
                            speakChinese(activeEntry.char, { slow: true, audioUrl: activeEntry.audioUrl })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8CBB8] bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#3C362F] transition hover:bg-[#F1E9DC]"
                        >
                          <Volume2 className="h-3.5 w-3.5 text-[#B83B2A]" />
                          <span>{t.study.listenSlow}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bookmark & Learned Buttons */}
                  <div className="flex flex-wrap gap-2 sm:flex-col">
                    <button
                      onClick={() => onToggleVocab(activeEntry.char)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        userState.vocabulary[activeEntry.char]
                          ? 'border-[#B83B2A] bg-[#B83B2A]/10 text-[#9E2A1B]'
                          : 'border-[#DDD2C0] bg-[#FFFDF9] text-[#453E36] hover:border-[#B83B2A]/50'
                      }`}
                    >
                      {userState.vocabulary[activeEntry.char] ? (
                        <BookmarkCheck className="h-4 w-4" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                      <span>
                        {userState.vocabulary[activeEntry.char] ? t.study.inVocab : t.study.addToVocab}
                      </span>
                    </button>

                    <button
                      onClick={() => onToggleLearned(activeEntry.char)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        userState.learnedChars.includes(activeEntry.char)
                          ? 'border-[#2F6F5E] bg-[#2F6F5E]/10 text-[#235648]'
                          : 'border-[#DDD2C0] bg-[#FFFDF9] text-[#453E36] hover:border-[#2F6F5E]/50'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {userState.learnedChars.includes(activeEntry.char)
                          ? t.study.learned
                          : t.study.markLearned}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Stroke Box + Multilingual Meaning Side-by-Side */}
                <div className="grid gap-4 md:grid-cols-2">
                  <StrokePracticeBox char={activeEntry.char} t={t} />

                  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#5E564C]">
                          {t.study.meaningTitle}
                        </span>
                        <button
                          onClick={() => setShowAllLangs((v) => !v)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#EDE5D8] px-2 py-1 text-[11px] font-medium text-[#4F473D] hover:bg-[#E2D6C3]"
                        >
                          <Languages className="h-3 w-3" />
                          <span>{t.study.allLanguagesPreview}</span>
                        </button>
                      </div>

                      <p className="mt-2.5 text-lg font-bold text-[#1F1D1A]">
                        {activeEntry.meanings[language]}
                      </p>
                      {language !== 'zh' && (
                        <p className="mt-1 text-xs text-[#6F665B]">🇨🇳 {activeEntry.meanings.zh}</p>
                      )}
                      {language !== 'en' && (
                        <p className="mt-0.5 text-xs text-[#6F665B]">🇬🇧 {activeEntry.meanings.en}</p>
                      )}

                      {showAllLangs && (
                        <div className="mt-3 grid grid-cols-1 gap-1.5 rounded-xl border border-[#E4DACB] bg-[#FFFDF9] p-2.5 text-xs">
                          {LANGUAGES.map((l) => (
                            <div key={l.code} className="flex items-baseline gap-2">
                              <span className="shrink-0">{l.flag}</span>
                              <span className="w-8 shrink-0 font-semibold uppercase text-[#8A8073]">
                                {l.code}
                              </span>
                              <span className="text-[#2D2822]">{activeEntry.meanings[l.code]}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Etymology Jump Link if available */}
                    {activeEntry.etymologyFamilyId && (
                      <button
                        onClick={() =>
                          onOpenEtymology(activeEntry.etymologyFamilyId!, activeEntry.char)
                        }
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#2F6F5E]/35 bg-[#2F6F5E]/10 px-3 py-2 text-xs font-semibold text-[#235648] transition hover:bg-[#2F6F5E]/18"
                      >
                        <Compass className="h-4 w-4" />
                        <span>{t.study.viewEtymology}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Common Words & Idioms */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                    {t.study.wordsTitle}
                  </h3>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {activeEntry.words.map((w, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#EAE1D4] bg-[#FAF7F1] px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-2">
                            <span className="font-serif-cn text-base font-bold text-[#1F1D1A]">
                              {w.word}
                            </span>
                            <span className="text-xs text-[#8C7E6E]">{w.pinyin}</span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#544D44]">{w.translations[language]}</p>
                        </div>
                        <button
                          onClick={() => speakChinese(w.word)}
                          className="rounded-lg p-1.5 text-[#7A7064] transition hover:bg-[#EDE4D6] hover:text-[#B83B2A]"
                          aria-label="Listen word"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {activeEntry.idioms && activeEntry.idioms.length > 0 && (
                    <div className="pt-1">
                      <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#9B6D1B]">
                        {t.study.idiomsTitle}
                      </h4>
                      <div className="space-y-2">
                        {activeEntry.idioms.map((id, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 rounded-xl border border-[#E8D8B5] bg-[#FDF8EC] px-3.5 py-2.5"
                          >
                            <div>
                              <div className="flex items-baseline gap-2">
                                <span className="font-serif-cn text-base font-bold text-[#7A5412]">
                                  {id.word}
                                </span>
                                <span className="text-xs text-[#9C8153]">{id.pinyin}</span>
                              </div>
                              <p className="mt-0.5 text-xs text-[#5B4D36]">
                                {id.translations[language]}
                              </p>
                            </div>
                            <button
                              onClick={() => speakChinese(id.word)}
                              className="rounded-lg p-1.5 text-[#9B6D1B] hover:bg-[#F4E6C4]"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Daily Example Sentences */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                    {t.study.examplesTitle}
                  </h3>
                  {activeEntry.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="font-serif-cn text-base font-semibold text-[#1F1D1A]">
                            {ex.zh}
                          </p>
                          <p className="text-xs text-[#8C7E6E]">{ex.pinyin}</p>
                          <p className="pt-1 text-sm text-[#3F3932]">{ex.translations[language]}</p>
                        </div>
                        <button
                          onClick={() => speakChinese(ex.zh)}
                          className="shrink-0 rounded-xl border border-[#DDD2C0] bg-[#FFFDF9] p-2 text-[#5B5248] transition hover:border-[#B83B2A] hover:text-[#B83B2A]"
                          aria-label="Listen sentence"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Confusable Character Comparison */}
                {activeEntry.confusables.length > 0 && (
                  <div className="rounded-2xl border border-[#E5C99B] bg-[#FFF9ED] p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#8A5A10]">
                      <GitCompare className="h-4 w-4" />
                      <span>{t.study.confusablesTitle}</span>
                    </div>

                    {activeEntry.confusableTip && (
                      <p className="mt-2 text-xs leading-relaxed text-[#5E4A29]">
                        {activeEntry.confusableTip[language]}
                      </p>
                    )}

                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                      {/* Current char card */}
                      <div className="rounded-xl border-2 border-[#B83B2A] bg-[#FFFDF9] p-3">
                        <div className="flex items-center justify-between">
                          <span className="font-hanzi text-3xl font-bold text-[#B83B2A]">
                            {activeEntry.char}
                          </span>
                          <span className="text-xs font-semibold text-[#8C7E6E]">
                            {activeEntry.pinyin}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-[#443D35]">
                          {activeEntry.meanings[language]}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#8A7F71]">
                          {activeEntry.words[0]?.word}
                        </p>
                      </div>

                      {/* Similar char cards */}
                      {activeEntry.confusables.map((simChar) => {
                        const sim = charMap.get(simChar);
                        if (!sim) return null;
                        return (
                          <button
                            key={simChar}
                            onClick={() => onSelectChar(sim.char)}
                            className="rounded-xl border border-[#E4CFA8] bg-[#FFFDF9] p-3 text-left transition hover:border-[#B83B2A] hover:shadow-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-hanzi text-3xl font-bold text-[#1F1D1A]">
                                {sim.char}
                              </span>
                              <span className="text-xs font-semibold text-[#8C7E6E]">
                                {sim.pinyin}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs text-[#443D35]">
                              {sim.meanings[language]}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#8A7F71]">
                              {sim.words[0]?.word}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-2.5 text-[11px] text-[#8D744C]">
                      {t.study.confusableCompareHint}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
