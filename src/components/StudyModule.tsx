import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AudioLines,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Compass,
  Download,
  FileSpreadsheet,
  Flame,
  GitCompare,
  Info,
  Languages,
  MessageSquare,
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
  ReviewSectionKey,
  SearchIndexRow,
  SectionReviewRecord,
  UserLearningState,
} from '../types/hanzi';
import { LANGUAGES, type UiDictionary } from '../i18n/translations';
import { EXTRA_NON_HSK_PEER_META } from '../data/extraPeerMeta';
import { speakChinese } from '../services/speech';
import { exportReviewsSummaryCsv } from '../services/reviewExport';
import { StrokePracticeBox } from './StrokePracticeBox';
import { VisualSceneCanvas } from './VisualSceneCanvas';
import { ReviewExportModal, SectionReviewBar } from './SectionReviewBar';

interface StudyModuleProps {
  dataIndex: DataIndex;
  levelCharacters: HanziEntry[];
  activeEntry: HanziEntry | null;
  charMap: Map<string, HanziEntry>;
  searchIndex: SearchIndexRow[];
  selectedLevel: HskLevel;
  onSelectLevel: (level: HskLevel) => void;
  onSelectChar: (char: string, targetLevel?: HskLevel) => void;
  language: LangCode;
  userState: UserLearningState;
  onToggleVocab: (char: string) => void;
  onToggleLearned: (char: string) => void;
  onSaveSectionReview: (
    char: string,
    section: ReviewSectionKey,
    next: SectionReviewRecord | null,
  ) => void;
  onClearAllSectionReviews: () => void;
  onOpenEtymology: (familyId: string, char: string) => void;
  onGoToQuiz: () => void;
  mobileFocusToken?: number;
  t: UiDictionary;
}

type StatusFilter = 'all' | 'unlearned' | 'learned' | 'confusable' | 'vocab' | 'issues';

const PAGE_SIZE = 120;

export function StudyModule({
  dataIndex,
  levelCharacters,
  activeEntry,
  charMap,
  searchIndex,
  selectedLevel,
  onSelectLevel,
  onSelectChar,
  language,
  userState,
  onToggleVocab,
  onToggleLearned,
  onSaveSectionReview,
  onClearAllSectionReviews,
  onOpenEtymology,
  onGoToQuiz,
  mobileFocusToken = 0,
  t,
}: StudyModuleProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [showAllLangs, setShowAllLangs] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [mobileView, setMobileView] = useState<'list' | 'detail'>(() =>
    mobileFocusToken > 0 ? 'detail' : 'list',
  );

  // When jumped here directly for a specific character (from Etymology or Wordbook), open mobile detail immediately
  useEffect(() => {
    if (mobileFocusToken > 0) {
      setMobileView('detail');
    }
  }, [mobileFocusToken]);

  const openCharDetail = (char: string, targetLevel?: HskLevel) => {
    onSelectChar(char, targetLevel);
    setMobileView('detail');
    if (window.innerWidth < 1024) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const sectionReviews = userState.sectionReviews ?? {};
  const reviewStats = useMemo(() => {
    let verified = 0;
    let issues = 0;
    for (const rec of Object.values(sectionReviews)) {
      if (!rec) continue;
      for (const item of Object.values(rec)) {
        if (!item) continue;
        if (item.status === 'verified') verified += 1;
        else if (item.status === 'issue') issues += 1;
      }
    }
    return { verified, issues, total: verified + issues };
  }, [sectionReviews]);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [selectedLevel, filter, query]);

  // Cross-level instant metadata map for all 3,000 chars (used by visual & phonetic confusable cards)
  const searchIndexMap = useMemo(() => {
    const map = new Map<string, SearchIndexRow>();
    for (const row of searchIndex) map.set(row[0], row);
    return map;
  }, [searchIndex]);

  // Global cross-level instant search across ALL 3,000 HSK 1-9 characters when query is non-empty!
  const globalSearchMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter(([ch, py, pyPlain, , enShort, zhShort]) => {
        if (ch.includes(q)) return true;
        if (py.toLowerCase().includes(q) || pyPlain.includes(q)) return true;
        if (enShort.toLowerCase().includes(q) || zhShort.toLowerCase().includes(q)) return true;
        return false;
      })
      .slice(0, 60);
  }, [query, searchIndex]);

  const filteredChars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return levelCharacters.filter((item) => {
      if (filter === 'learned' && !userState.learnedChars.includes(item.char)) return false;
      if (filter === 'unlearned' && userState.learnedChars.includes(item.char)) return false;
      if (
        filter === 'confusable' &&
        item.confusables.length === 0 &&
        !(item.phoneticConfusables?.length)
      ) {
        return false;
      }
      if (filter === 'vocab' && !userState.vocabulary[item.char]) return false;
      if (filter === 'issues') {
        const rec = sectionReviews[item.char];
        const hasIssue = rec ? Object.values(rec).some((r) => r?.status === 'issue') : false;
        if (!hasIssue) return false;
      }

      if (!q) return true;
      if (item.char.includes(q)) return true;
      if (item.pinyin.toLowerCase().includes(q) || item.pinyinPlain.includes(q)) return true;
      if (item.pronunciations?.some((p) => p.pinyin.toLowerCase().includes(q))) return true;
      return Object.values(item.meanings).some((m) => m.toLowerCase().includes(q));
    });
  }, [levelCharacters, filter, query, userState.learnedChars, userState.vocabulary, sectionReviews]);

  const visibleChars = useMemo(
    () => filteredChars.slice(0, visibleLimit),
    [filteredChars, visibleLimit],
  );

  // Seamless Prev / Next stepping within the current filtered list
  const activeIdxInList = activeEntry
    ? filteredChars.findIndex((c) => c.char === activeEntry.char)
    : -1;
  const prevChar = activeIdxInList > 0 ? filteredChars[activeIdxInList - 1] : null;
  const nextChar =
    activeIdxInList >= 0 && activeIdxInList < filteredChars.length - 1
      ? filteredChars[activeIdxInList + 1]
      : filteredChars[0] && filteredChars[0].char !== activeEntry?.char
        ? filteredChars[0]
        : null;

  const speakAlternatingPair = (charA: string, charB: string) => {
    speakChinese(`${charA}，${charB}`);
  };

  return (
    <div className="animate-fade-up space-y-6 pb-12">
      {/* Header + HSK Level Selector (hidden on mobile when viewing single-char detail) */}
      <div
        className={`flex-col gap-4 rounded-2xl border border-[#E4DACA] bg-[#FFFDF9] p-5 shadow-xs ${
          mobileView === 'detail' ? 'hidden lg:flex' : 'flex'
        }`}
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif-cn text-2xl font-bold text-[#181614]">{t.study.title}</h1>
            <p className="mt-0.5 text-sm text-[#575047]">{t.study.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setReviewModalOpen(true)}
              className="hf-btn inline-flex items-center gap-1.5 rounded-xl border border-[#DDD1BE] bg-[#F8F5EE] px-3 py-1.5 text-xs font-semibold text-[#2F2A24] hover:border-[#245F50] hover:text-[#1D4E41]"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-[#245F50]" aria-hidden="true" />
              <span className="tabular-nums">
                核查评价（已验证 {reviewStats.verified} · 问题{' '}
                <strong className="text-[#B43424]">{reviewStats.issues}</strong>）
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (reviewStats.total === 0) {
                  setReviewModalOpen(true);
                } else {
                  exportReviewsSummaryCsv(sectionReviews, searchIndex, false);
                }
              }}
              className="hf-btn inline-flex items-center gap-1 rounded-xl bg-[#245F50] px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#1D4E41]"
              title="将所有已评价和反馈记录导出为 Excel 兼容 CSV 表格"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>导出评价表格</span>
            </button>
            <span className="tabular-nums rounded-full bg-[#F2ECE0] px-3 py-1 text-xs font-semibold text-[#575047]">
              {t.study.showingCount}: {filteredChars.length} / {dataIndex.totalLoadedChars} 字
            </span>
          </div>
        </div>

        {/* Full HSK 3.0 Levels 1–9 Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#ECE3D5] pb-3">
          {dataIndex.levels.map((lvl) => {
            const active = lvl.level === selectedLevel;
            return (
              <button
                key={lvl.level}
                type="button"
                aria-pressed={active}
                onClick={() => onSelectLevel(lvl.level)}
                className={`hf-btn inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                  active
                    ? 'border-[#B43424] bg-[#B43424] text-white shadow-xs'
                    : 'border-[#DDD1BE] bg-[#F8F5EE] text-[#2F2A24] hover:border-[#B43424]/50'
                }`}
              >
                <span>
                  {lvl.level === 7
                    ? t.common.hsk79
                    : t.common.hskLevel.replace('{n}', String(lvl.level))}
                </span>
                <span
                  className={`tabular-nums rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? 'bg-white/25 text-white' : 'bg-[#245F50]/14 text-[#1D4E41]'
                  }`}
                >
                  {lvl.loadedCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Global Cross-Level Search & Status Filters */}
        <div className="space-y-2.5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#665E54]" aria-hidden="true" />
              <input
                type="search"
                name="hanzi-search"
                autoComplete="off"
                aria-label="跨 HSK 1–9 级检索 3000 字（汉字、拼音或释义）"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="跨 HSK 1–9 级检索 3000 字（汉字 / 拼音 / 释义）"
                className="w-full rounded-xl border border-[#DDD1BE] bg-[#F8F5EE] py-2 pl-10 pr-9 text-sm text-[#181614] placeholder:text-[#7A7165] focus:border-[#B43424] focus:bg-[#FFFDF9]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="清空搜索关键词"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#665E54] hover:bg-[#ECE3D5]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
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
                  ['issues', `有问题反馈 (${reviewStats.issues})`],
                ] as [StatusFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={filter === key}
                  onClick={() => setFilter(key)}
                  className={`hf-btn rounded-xl px-3 py-1.5 text-xs font-medium ${
                    filter === key
                      ? 'bg-[#181614] text-[#FFFDF9]'
                      : 'bg-[#F2ECE0] text-[#575047] hover:bg-[#E7DEC9]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Instant Global 3,000-Char Search Results Strip */}
          {query.trim().length > 0 && globalSearchMatches.length > 0 && (
            <div className="rounded-2xl border border-[#DFD4C2] bg-[#F8F5EE] p-3">
              <div className="mb-2 flex items-center justify-between text-[11px] font-bold text-[#575047]">
                <span className="tabular-nums">跨全库 3,000 字即时匹配（共 {globalSearchMatches.length} 条，点击直达）</span>
                <button type="button" onClick={() => setQuery('')} className="text-[#B43424] hover:underline">
                  清空搜索
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {globalSearchMatches.slice(0, 24).map(([ch, py, , lvl, enShort]) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => openCharDetail(ch, lvl)}
                    className={`hf-btn inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-left ${
                      activeEntry?.char === ch
                        ? 'border-[#B43424] bg-[#B43424]/10'
                        : 'border-[#E4DACA] bg-white hover:border-[#B43424]'
                    }`}
                  >
                    <span className="font-hanzi text-lg font-bold text-[#181614]">{ch}</span>
                    <span className="text-[11px] font-semibold text-[#B43424]" translate="no">{py}</span>
                    <span className="rounded bg-[#F2ECE0] px-1 py-0.5 text-[9px] font-bold text-[#575047]">
                      {lvl === 7 ? 'HSK7–9' : `HSK${lvl}`}
                    </span>
                    <span className="hidden max-w-[100px] truncate text-[10px] text-[#665E54] sm:inline">
                      {enShort}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Two-Column Workbench (Mobile: clean List <-> Detail switch; Desktop: side-by-side) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Character Grid (Mobile shows only in 'list' mode with native page scroll) */}
        <div className={`lg:col-span-5 ${mobileView === 'detail' ? 'hidden lg:block' : 'block'}`}>
          <div className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-4 shadow-xs">
            <div className="mb-2.5 flex items-center justify-between text-[11px] text-[#7A7064] lg:hidden">
              <span>点击任意汉字进入详情卡片</span>
              {activeEntry && (
                <button
                  type="button"
                  onClick={() => setMobileView('detail')}
                  className="font-semibold text-[#B83B2A] hover:underline"
                >
                  继续查看「{activeEntry.char}」→
                </button>
              )}
            </div>
            {filteredChars.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#7B7266]">{t.study.noResults}</div>
            ) : (
              <>
                <div className="grid grid-cols-4 gap-2 pr-1 sm:grid-cols-5 lg:max-h-[760px] lg:grid-cols-4 lg:overflow-y-auto xl:grid-cols-5">
                  {visibleChars.map((item) => {
                    const isSelected = activeEntry?.char === item.char;
                    const isLearned = userState.learnedChars.includes(item.char);
                    const inVocab = Boolean(userState.vocabulary[item.char]);
                    const hasConf =
                      item.confusables.length > 0 || Boolean(item.phoneticConfusables?.length);
                    return (
                      <button
                        key={item.char}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => openCharDetail(item.char)}
                        className={`char-tile-cv relative flex flex-col items-center rounded-xl border p-2 transition-[border-color,background-color,box-shadow] duration-150 ${
                          isSelected
                            ? 'border-[#B43424] bg-[#B43424]/8 shadow-xs ring-1 ring-[#B43424]'
                            : 'border-[#EAE1D3] bg-[#F8F5EE] hover:border-[#CBBBA4] hover:bg-[#FFFDF9]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          {isLearned ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#245F50]" />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-transparent" />
                          )}
                          <div className="flex items-center gap-0.5">
                            {hasConf && <span className="h-1.5 w-1.5 rounded-full bg-[#9A6B19]" />}
                            {inVocab && <span className="h-1.5 w-1.5 rounded-full bg-[#B43424]" />}
                          </div>
                        </div>
                        <span className="font-hanzi mt-0.5 text-2xl font-bold text-[#181614]">
                          {item.char}
                        </span>
                        <span className="mt-0.5 truncate max-w-full text-[11px] font-medium text-[#575047]" translate="no">
                          {item.pinyin}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {visibleLimit < filteredChars.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((v) => v + PAGE_SIZE)}
                    className="hf-btn tabular-nums mt-3 w-full rounded-xl border border-[#DDD1BE] bg-[#F8F5EE] py-2 text-xs font-semibold text-[#2F2A24] hover:border-[#B43424] hover:text-[#B43424]"
                  >
                    加载更多（已显示 {visibleChars.length} / {filteredChars.length} 字）
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right: Character Detail Workbench (Mobile shows only in 'detail' mode with sticky quick-nav bar) */}
        <div className={`lg:col-span-7 ${mobileView === 'list' ? 'hidden lg:block' : 'block'}`}>
          {/* Mobile-Only Sticky Top Bar: Back to List + Prev/Next Character */}
          {activeEntry && (
            <div className="sticky top-[116px] z-30 mb-3 flex items-center justify-between gap-2 rounded-2xl border border-[#E2D6C3] bg-[#FFFDF9]/95 px-3 py-2 shadow-sm backdrop-blur-md lg:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileView('list');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-[#DDD2C0] bg-[#FAF6EE] px-2.5 py-1.5 text-xs font-semibold text-[#3C362F] active:bg-[#EFE7DA]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>返回字表</span>
              </button>

              <span className="text-[11px] font-bold text-[#7A7064]">
                {selectedLevel === 7 ? 'HSK 7–9' : `HSK ${selectedLevel}`}
                {activeIdxInList >= 0 ? ` · ${activeIdxInList + 1}/${filteredChars.length}` : ''}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={!prevChar}
                  onClick={() => prevChar && openCharDetail(prevChar.char, prevChar.hskLevel)}
                  className="inline-flex items-center gap-0.5 rounded-xl border border-[#DDD2C0] bg-[#FAF6EE] px-2 py-1.5 text-xs font-semibold text-[#3C362F] disabled:opacity-35"
                  aria-label="上一个字"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{prevChar?.char ?? ''}</span>
                </button>
                <button
                  type="button"
                  disabled={!nextChar}
                  onClick={() => nextChar && openCharDetail(nextChar.char, nextChar.hskLevel)}
                  className="inline-flex items-center gap-0.5 rounded-xl bg-[#1F1D1A] px-2.5 py-1.5 text-xs font-semibold text-white disabled:opacity-35"
                  aria-label="下一个字"
                >
                  <span>{nextChar?.char ?? '下个'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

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
                      <span className="text-2xl font-bold text-[#B83B2A]">
                        {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2
                          ? activeEntry.pronunciations.map((p) => p.pinyin).join(' / ')
                          : activeEntry.pinyin}
                      </span>
                      {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2 && (
                        <span className="rounded-full border border-[#B83B2A]/30 bg-[#B83B2A]/10 px-2 py-0.5 text-[11px] font-bold text-[#9E2A1B]">
                          多音字 · {activeEntry.pronunciations.length}音
                        </span>
                      )}
                      <span className="rounded-full bg-[#F3ECE0] px-2.5 py-0.5 text-xs font-semibold text-[#6F6558]">
                        {activeEntry.hskLevel === 7
                          ? t.common.hsk79
                          : t.common.hskLevel.replace('{n}', String(activeEntry.hskLevel))}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#6B6358]">
                      <span>
                        {t.study.radical}:{' '}
                        <strong className="text-[#1F1D1A]">{activeEntry.radical}</strong>
                      </span>
                      <span>
                        {t.study.strokes}:{' '}
                        <strong className="text-[#1F1D1A]">{activeEntry.strokes}</strong>
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          speakChinese(activeEntry.char, { audioUrl: activeEntry.audioUrl })
                        }
                        className="hf-btn inline-flex items-center gap-1.5 rounded-xl bg-[#181614] px-3 py-1.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#2F2A24]"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.study.listenNormal}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          speakChinese(activeEntry.char, {
                            slow: true,
                            audioUrl: activeEntry.audioUrl,
                          })
                        }
                        className="hf-btn inline-flex items-center gap-1.5 rounded-xl border border-[#DDD1BE] bg-[#F8F5EE] px-3 py-1.5 text-xs font-semibold text-[#2F2A24] hover:bg-[#EFE7DA]"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-[#B43424]" aria-hidden="true" />
                        <span>{t.study.listenSlow}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bookmark & Learned Buttons */}
                <div className="flex flex-wrap gap-2 sm:flex-col">
                  <button
                    type="button"
                    aria-pressed={Boolean(userState.vocabulary[activeEntry.char])}
                    onClick={() => onToggleVocab(activeEntry.char)}
                    className={`hf-btn inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                      userState.vocabulary[activeEntry.char]
                        ? 'border-[#B43424] bg-[#B43424]/10 text-[#98291B]'
                        : 'border-[#DDD1BE] bg-[#FFFDF9] text-[#2F2A24] hover:border-[#B43424]/50'
                    }`}
                  >
                    {userState.vocabulary[activeEntry.char] ? (
                      <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Bookmark className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>
                      {userState.vocabulary[activeEntry.char]
                        ? t.study.inVocab
                        : t.study.addToVocab}
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={userState.learnedChars.includes(activeEntry.char)}
                    onClick={() => onToggleLearned(activeEntry.char)}
                    className={`hf-btn inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                      userState.learnedChars.includes(activeEntry.char)
                        ? 'border-[#245F50] bg-[#245F50]/10 text-[#1D4E41]'
                        : 'border-[#DDD1BE] bg-[#FFFDF9] text-[#2F2A24] hover:border-[#245F50]/50'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {userState.learnedChars.includes(activeEntry.char)
                        ? t.study.learned
                        : t.study.markLearned}
                    </span>
                  </button>
                </div>
              </div>

              {/* Stroke Box + Multilingual Meaning + Visual Scene */}
              <div className="grid gap-4 md:grid-cols-2">
                <StrokePracticeBox char={activeEntry.char} t={t} />

                <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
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

                    {!(activeEntry.pronunciations && activeEntry.pronunciations.length >= 2) && (
                      <>
                        <p className="mt-2 text-base font-bold leading-snug text-[#1F1D1A]">
                          {activeEntry.meanings[language]}
                        </p>
                        {language !== 'zh' && (
                          <p className="mt-0.5 text-xs leading-relaxed text-[#6F665B]">
                            🇨🇳 {activeEntry.meanings.zh}
                          </p>
                        )}
                        {language !== 'en' && (
                          <p className="mt-0.5 text-xs leading-relaxed text-[#6F665B]">
                            🇬🇧 {activeEntry.meanings.en}
                          </p>
                        )}
                      </>
                    )}

                    {/* Polyphone (多音字) Per-Reading Breakdown */}
                    {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2 && (
                      <div className="mt-2.5 space-y-1.5 rounded-xl border border-[#E2D3BC] bg-[#FFFDF9] p-2.5">
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#9E2A1B]">
                          <span>多音字分音释义 · Polyphone Readings</span>
                        </div>
                        <div className="space-y-1.5">
                          {activeEntry.pronunciations.map((pron, pIdx) => (
                            <div
                              key={`${pron.pinyin}-${pIdx}`}
                              className="flex items-start justify-between gap-2 rounded-lg border border-[#EFE6D8] bg-[#FAF6EE] px-2.5 py-1.5"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="rounded-md bg-[#B83B2A]/12 px-1.5 py-0.5 text-xs font-bold text-[#9E2A1B]">
                                    {pron.pinyin}
                                  </span>
                                  {pron.pos && (
                                    <span className="rounded bg-[#EDE4D5] px-1.5 py-0.5 text-[10px] font-semibold text-[#5E5448]">
                                      {pron.pos}
                                    </span>
                                  )}
                                  {pron.words && pron.words.length > 0 && (
                                    <span className="text-[11px] font-medium text-[#2F6F5E]">
                                      {pron.words.slice(0, 3).join(' · ')}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs leading-snug text-[#2D2822]">
                                  {pron.meanings[language]}
                                </p>
                                {language !== 'zh' && (
                                  <p className="text-[11px] text-[#7A7064]">{pron.meanings.zh}</p>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  speakChinese(
                                    pron.words?.[0]
                                      ? `${pron.words[0]}`
                                      : activeEntry.char,
                                  )
                                }
                                className="shrink-0 rounded-lg border border-[#E0D4C1] bg-white p-1.5 text-[#5E5448] transition hover:border-[#B83B2A] hover:text-[#B83B2A]"
                                title={`听读 ${pron.pinyin}${pron.words?.[0] ? `（例词：${pron.words[0]}）` : ''}`}
                                aria-label={`Listen reading ${pron.pinyin}`}
                              >
                                <Volume2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {showAllLangs && (
                      <div className="mt-2.5 grid grid-cols-1 gap-1 rounded-xl border border-[#E4DACB] bg-[#FFFDF9] p-2.5 text-xs">
                        {LANGUAGES.map((l) => (
                          <div key={l.code} className="flex items-baseline gap-2">
                            <span className="shrink-0">{l.flag}</span>
                            <span className="w-7 shrink-0 font-semibold uppercase text-[#8A8073]">
                              {l.code}
                            </span>
                            <span className="text-[#2D2822]">{activeEntry.meanings[l.code]}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Area 1: Visual Meaning Scene + Inline Evaluation */}
                  <div className="space-y-2 rounded-xl border border-[#E5DAC8] bg-[#FFFDF9] p-3">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[11px] font-bold text-[#6D6459]">
                        字义动态意象 / Visual Meaning
                      </span>
                    </div>
                    {activeEntry.visualSceneKey ? (
                      <VisualSceneCanvas sceneKey={activeEntry.visualSceneKey} compact />
                    ) : (
                      <div className="rounded-xl border border-dashed border-[#DDD2C0] bg-[#FAF6EE] px-3 py-3 text-center text-[11px] text-[#8A7E70]">
                        当前汉字暂未配置动态意象画面
                      </div>
                    )}
                    <SectionReviewBar
                      char={activeEntry.char}
                      section="visualScene"
                      record={sectionReviews[activeEntry.char]?.visualScene}
                      onSave={onSaveSectionReview}
                    />
                  </div>

                  {activeEntry.compositionHint && !activeEntry.visualSceneKey && (
                    <div className="flex items-start gap-2 rounded-xl border border-[#E4DACB] bg-[#FFFDF9] p-2.5 text-xs text-[#595046]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F6F5E]" />
                      <span>{activeEntry.compositionHint[language]}</span>
                    </div>
                  )}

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
                        type="button"
                        onClick={() => speakChinese(w.word)}
                        className="hf-btn rounded-lg p-1.5 text-[#575047] hover:bg-[#ECE3D5] hover:text-[#B43424]"
                        aria-label={`朗读词语「${w.word}」`}
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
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
                            type="button"
                            onClick={() => speakChinese(id.word)}
                            aria-label={`朗读成语「${id.word}」`}
                            className="hf-btn rounded-lg p-1.5 text-[#9A6B19] hover:bg-[#F4E6C4]"
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Situational Dialogue */}
              {activeEntry.dialogue && (
                <div className="rounded-2xl border border-[#D4E3DA] bg-[#F3FAF6] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#235648]">
                    <MessageSquare className="h-4 w-4" />
                    <span>日常情景对话 · {activeEntry.dialogue.occasion[language]}</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {activeEntry.dialogue.lines.map((line, idx) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-2 rounded-xl border border-[#DCE8E0] bg-white p-3"
                      >
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-[#2F6F5E]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#235648]">
                              {line.speaker}
                            </span>
                            <span className="font-serif-cn text-sm font-semibold text-[#1F1D1A]">
                              {line.zh}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#8A7E70]">{line.pinyin}</p>
                          <p className="mt-0.5 text-xs text-[#434D47]">
                            {line.translations[language]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakChinese(line.zh)}
                          aria-label={`朗读对话：${line.zh}`}
                          className="hf-btn shrink-0 rounded-lg p-1.5 text-[#245F50] hover:bg-[#EAF4EE]"
                        >
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Area 2: Daily Example Sentences + Inline Evaluation */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                    {t.study.examplesTitle}
                  </h3>
                </div>
                <SectionReviewBar
                  char={activeEntry.char}
                  section="examples"
                  record={sectionReviews[activeEntry.char]?.examples}
                  onSave={onSaveSectionReview}
                />
                {activeEntry.examples.map((ex, idx) => (
                  <div key={idx} className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#EAE0D0] px-1.5 text-[10px] font-bold text-[#5E5448]">
                            {idx + 1}
                          </span>
                          {ex.senseLabel && (
                            <span className="rounded-md bg-[#2F6F5E]/12 px-2 py-0.5 text-[11px] font-semibold text-[#235648]">
                              {ex.senseLabel}
                            </span>
                          )}
                        </div>
                        <p className="font-serif-cn text-base font-semibold text-[#1F1D1A]">
                          {ex.zh}
                        </p>
                        <p className="text-xs text-[#8C7E6E]">{ex.pinyin}</p>
                        <p className="pt-0.5 text-sm text-[#3F3932]">
                          {ex.translations[language]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakChinese(ex.zh)}
                        className="hf-btn shrink-0 rounded-xl border border-[#DDD1BE] bg-[#FFFDF9] p-2 text-[#575047] hover:border-[#B43424] hover:text-[#B43424]"
                        aria-label={`朗读例句：${ex.zh}`}
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Area 3: Visual Confusables + Inline Evaluation */}
              <div className="space-y-3 rounded-2xl border border-[#E5C99B] bg-[#FFF9ED] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#8A5A10]">
                    <GitCompare className="h-4 w-4" />
                    <span>{t.study.confusablesTitle}</span>
                  </div>
                </div>

                <SectionReviewBar
                  char={activeEntry.char}
                  section="confusables"
                  record={sectionReviews[activeEntry.char]?.confusables}
                  onSave={onSaveSectionReview}
                />

                {activeEntry.confusables.length > 0 ? (
                  <>
                    {activeEntry.confusableTip && (
                      <p className="text-xs leading-relaxed text-[#5E4A29]">
                        {activeEntry.confusableTip[language]}
                      </p>
                    )}

                    <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                      <div className="rounded-xl border-2 border-[#B83B2A] bg-[#FFFDF9] p-3">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-hanzi text-3xl font-bold text-[#B83B2A]">
                            {activeEntry.char}
                          </span>
                          <span className="truncate text-xs font-semibold text-[#8C7E6E]">
                            {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2
                              ? activeEntry.pronunciations.map((p) => p.pinyin).join('/')
                              : activeEntry.pinyin}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-[#443D35]">
                          {activeEntry.meanings[language]}
                        </p>
                      </div>

                      {activeEntry.confusables.map((simChar) => {
                        const sim = charMap.get(simChar);
                        const idxRow = searchIndexMap.get(simChar);
                        const extraMeta = EXTRA_NON_HSK_PEER_META[simChar];
                        const isInHsk = Boolean(sim || idxRow);
                        const peerPinyin =
                          (sim?.pronunciations && sim.pronunciations.length >= 2
                            ? sim.pronunciations.map((p) => p.pinyin).join('/')
                            : sim?.pinyin) ??
                          idxRow?.[1] ??
                          extraMeta?.[0] ??
                          '';
                        const peerLevel = sim?.hskLevel ?? idxRow?.[3];
                        const peerMeaning =
                          sim?.meanings[language] ??
                          (language === 'zh' ? idxRow?.[5] : idxRow?.[4]) ??
                          extraMeta?.[1] ??
                          '点击查看详情';
                        if (!isInHsk) {
                          return (
                            <button
                              key={simChar}
                              type="button"
                              onClick={() => speakChinese(simChar)}
                              className="hf-btn w-full rounded-xl border border-dashed border-[#DFC79C] bg-[#FFFDF9] p-3 text-left hover:border-[#B43424]/60"
                              title="HSK 3.0 拓展对比形近字（点击听读）"
                              aria-label={`听读拓展对比形近字「${simChar}」${peerPinyin ? ` (${peerPinyin})` : ''}`}
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-hanzi text-3xl font-bold text-[#181614]">
                                  {simChar}
                                </span>
                                <span className="truncate text-xs font-semibold text-[#665E54]" translate="no">
                                  {peerPinyin}
                                </span>
                              </div>
                              <p className="mt-1 truncate text-xs text-[#443D35]">{peerMeaning}</p>
                            </button>
                          );
                        }
                        return (
                          <button
                            key={simChar}
                            type="button"
                            onClick={() => openCharDetail(simChar, peerLevel)}
                            className="hf-btn w-full rounded-xl border border-[#E4CFA8] bg-[#FFFDF9] p-3 text-left hover:border-[#B43424] hover:shadow-xs"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-hanzi text-3xl font-bold text-[#181614]">
                                {simChar}
                              </span>
                              <span className="truncate text-xs font-semibold text-[#665E54]" translate="no">
                                {peerPinyin}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-xs text-[#443D35]">{peerMeaning}</p>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-[#7D6846]">当前字暂无自动匹配形近字，可直接点击上方按钮反馈补充。</p>
                )}
              </div>

              {/* Area 4: Phonetic Confusables + Inline Evaluation */}
              <div className="space-y-3 rounded-2xl border border-[#C9D8EC] bg-[#F4F8FD] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#234574]">
                    <AudioLines className="h-4 w-4" />
                    <span>易混读音对比 · Sound Contrast</span>
                  </div>
                  {activeEntry.phoneticConfusables && activeEntry.phoneticConfusables.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        speakAlternatingPair(activeEntry.char, activeEntry.phoneticConfusables![0])
                      }
                      className="hf-btn inline-flex items-center gap-1 rounded-lg bg-[#264573] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#1E3A63]"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>交替听读对比</span>
                    </button>
                  )}
                </div>

                <SectionReviewBar
                  char={activeEntry.char}
                  section="phonetic"
                  record={sectionReviews[activeEntry.char]?.phonetic}
                  onSave={onSaveSectionReview}
                />

                {activeEntry.phoneticConfusables && activeEntry.phoneticConfusables.length > 0 ? (
                  <>
                    {activeEntry.phoneticTip && (
                      <p className="text-xs leading-relaxed text-[#394C66]">
                        {activeEntry.phoneticTip[language]}
                      </p>
                    )}

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div className="flex items-center gap-3 rounded-xl border-2 border-[#2B4C7E] bg-white p-3">
                        <span className="font-hanzi text-3xl font-bold text-[#2B4C7E]">
                          {activeEntry.char}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#B83B2A]">
                            {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2
                              ? activeEntry.pronunciations.map((p) => p.pinyin).join(' / ')
                              : activeEntry.pinyin}
                          </div>
                          <div className="truncate text-xs text-[#4C5563]">
                            {activeEntry.meanings[language]}
                          </div>
                        </div>
                      </div>

                      {activeEntry.phoneticConfusables.map((pChar) => {
                        const peer = charMap.get(pChar);
                        const idxRow = searchIndexMap.get(pChar);
                        const peerPinyin =
                          (peer?.pronunciations && peer.pronunciations.length >= 2
                            ? peer.pronunciations.map((p) => p.pinyin).join(' / ')
                            : peer?.pinyin) ??
                          idxRow?.[1] ??
                          '';
                        const peerLevel = peer?.hskLevel ?? idxRow?.[3];
                        const peerMeaning =
                          peer?.meanings[language] ??
                          (language === 'zh' ? idxRow?.[5] : idxRow?.[4]) ??
                          '点击对比';
                        return (
                          <button
                            key={pChar}
                            type="button"
                            onClick={() => {
                              openCharDetail(pChar, peerLevel);
                              speakChinese(pChar);
                            }}
                            className="hf-btn flex items-center gap-3 rounded-xl border border-[#CBD8EB] bg-white p-3 text-left hover:border-[#264573]"
                          >
                            <span className="font-hanzi text-3xl font-bold text-[#181614]">
                              {pChar}
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-[#B43424]" translate="no">{peerPinyin}</div>
                              <div className="truncate text-xs text-[#4C5563]">{peerMeaning}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-[#4E6482]">当前字暂无自动匹配易混读音字，可直接点击上方按钮反馈补充。</p>
                )}
              </div>

              {/* Bottom Seamless Flow Bar (Closed-loop next step + Prev/Next char) */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE7DB] pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!prevChar}
                    onClick={() => prevChar && openCharDetail(prevChar.char, prevChar.hskLevel)}
                    className="hf-btn inline-flex items-center gap-1 rounded-xl border border-[#DDD1BE] bg-[#F8F5EE] px-3 py-2 text-xs font-semibold text-[#2F2A24] hover:border-[#B43424] disabled:opacity-40"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>上一个{prevChar ? `「${prevChar.char}」` : ''}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!nextChar}
                    onClick={() => nextChar && openCharDetail(nextChar.char, nextChar.hskLevel)}
                    className="hf-btn inline-flex items-center gap-1 rounded-xl bg-[#181614] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2F2A24] disabled:opacity-40"
                  >
                    <span>下一个{nextChar ? `「${nextChar.char}」` : ''}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {activeEntry.etymologyFamilyId && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEtymology(activeEntry.etymologyFamilyId!, activeEntry.char)
                      }
                      className="hf-btn inline-flex items-center gap-1 rounded-xl bg-[#245F50]/12 px-3 py-2 text-xs font-semibold text-[#1D4E41] hover:bg-[#245F50]/20"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>探字源</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onGoToQuiz}
                    className="hf-btn inline-flex items-center gap-1 rounded-xl bg-[#B43424]/12 px-3 py-2 text-xs font-semibold text-[#98291B] hover:bg-[#B43424]/20"
                  >
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>去打卡巩固</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ReviewExportModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        sectionReviews={sectionReviews}
        searchIndex={searchIndex}
        onJumpToChar={(ch, lvl) => openCharDetail(ch, lvl)}
        onDeleteReview={(ch, sec) => onSaveSectionReview(ch, sec, null)}
        onClearAllReviews={onClearAllSectionReviews}
      />
    </div>
  );
}
