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
  uiLang: LangCode;
  userState: UserLearningState;
  onToggleVocab: (char: string) => void;
  onToggleLearned: (char: string) => void;
  onSaveSectionReview: (
    char: string,
    section: ReviewSectionKey,
    next: SectionReviewRecord | null,
  ) => void;
  onClearAllSectionReviews: () => void;
  onOpenEtymology: (
    char: string,
    options?: { galleryId?: string; familyId?: string },
  ) => void;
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
  uiLang,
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

  // When jumped here directly for a specific character (from Home, Etymology, or Wordbook), open mobile detail immediately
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

  // Cross-level instant metadata map for all 3,000 chars
  const searchIndexMap = useMemo(() => {
    const map = new Map<string, SearchIndexRow>();
    for (const row of searchIndex) map.set(row[0], row);
    return map;
  }, [searchIndex]);

  // Global cross-level instant search across ALL 3,000 HSK 1-9 characters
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

  // Seamless Prev / Next stepping within current filtered list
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
    <div className="space-y-6 pb-14">
      {/* Archival Masthead + Controls (hidden on mobile when viewing single-char detail) */}
      <div className={`flex-col gap-4 ${mobileView === 'detail' ? 'hidden lg:flex' : 'flex'}`}>
        <div className="archival-masthead flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <h1 className="font-serif-cn text-2xl font-bold tracking-tight text-[#1A1D1B] sm:text-3xl">
              {t.study.title}
            </h1>
            <p className="mt-1 text-sm text-[#4F5752]">{t.study.subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setReviewModalOpen(true)}
              className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#1A1D1B] hover:border-[#1F4E43] hover:text-[#1F4E43]"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-[#1F4E43]" aria-hidden="true" />
              <span className="tabular-nums">
                核查评价（已验证 {reviewStats.verified} · 问题{' '}
                <strong className="text-[#A83324]">{reviewStats.issues}</strong>）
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
              className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] bg-[#1F4E43] px-3 py-1.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#163A32]"
              title="将所有已评价和反馈记录导出为 Excel 兼容 CSV 表格"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>导出评价表格</span>
            </button>
            <span className="tabular-nums text-xs font-semibold text-[#4F5752]">
              {filteredChars.length} / {dataIndex.totalLoadedChars} 字
            </span>
          </div>
        </div>

        {/* Full HSK 3.0 Levels 1–9 Tabs + Search */}
        <div className="space-y-3 border-b border-[#DDD6C8] pb-4">
          <div className="flex flex-wrap gap-1.5">
            {dataIndex.levels.map((lvl) => {
              const active = lvl.level === selectedLevel;
              return (
                <button
                  key={lvl.level}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectLevel(lvl.level)}
                  className={`hf-btn inline-flex items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-semibold ${
                    active
                      ? 'border-[#1F4E43] bg-[#1F4E43] text-[#FAF8F3]'
                      : 'border-[#DDD6C8] bg-[#FAF8F3] text-[#1A1D1B] hover:border-[#1F4E43]'
                  }`}
                >
                  <span>
                    {lvl.level === 7
                      ? t.common.hsk79
                      : t.common.hskLevel.replace('{n}', String(lvl.level))}
                  </span>
                  <span
                    className={`tabular-nums text-[11px] ${
                      active ? 'text-[#D6E6E1]' : 'text-[#4F5752]'
                    }`}
                  >
                    {lvl.loadedCount}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4F5752]"
                aria-hidden="true"
              />
              {/* text-base (16px) on mobile prevents iOS Safari / WeChat auto-zoom on focus */}
              <input
                type="search"
                name="hanzi-search"
                autoComplete="off"
                aria-label="跨 HSK 1–9 级检索 3000 字（汉字、拼音或释义）"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="跨 HSK 1–9 级检索 3000 字（汉字 / 拼音 / 释义）"
                className="w-full rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] py-2 pl-9 pr-9 text-base text-[#1A1D1B] placeholder:text-[#4F5752]/75 focus:border-[#1F4E43] sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="清空搜索关键词"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#4F5752] hover:bg-[#EAE4D9]"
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
                  className={`hf-btn rounded-[6px] px-3 py-1.5 text-xs font-medium ${
                    filter === key
                      ? 'bg-[#1A1D1B] text-[#FAF8F3]'
                      : 'border border-[#DDD6C8] bg-[#FAF8F3] text-[#4F5752] hover:border-[#1A1D1B] hover:text-[#1A1D1B]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Instant Global 3,000-Char Search Results Strip */}
          {query.trim().length > 0 && globalSearchMatches.length > 0 && (
            <div className="rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] p-3">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#4F5752]">
                <span className="tabular-nums">
                  跨全库 3,000 字即时匹配（共 {globalSearchMatches.length} 条，点击直达）
                </span>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[#A83324] underline underline-offset-4"
                >
                  清空搜索
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {globalSearchMatches.slice(0, 24).map(([ch, py, , lvl, enShort]) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => openCharDetail(ch, lvl)}
                    className={`hf-btn inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1.5 text-left ${
                      activeEntry?.char === ch
                        ? 'border-[#1F4E43] bg-[#1F4E43] text-[#FAF8F3]'
                        : 'border-[#DDD6C8] bg-[#F3EFE8] text-[#1A1D1B] hover:border-[#1F4E43]'
                    }`}
                  >
                    <span className="font-hanzi text-lg font-bold">{ch}</span>
                    <span
                      translate="no"
                      className={`text-[11px] font-semibold ${
                        activeEntry?.char === ch ? 'text-[#D6E6E1]' : 'text-[#A83324]'
                      }`}
                    >
                      {py}
                    </span>
                    <span className="tabular-nums text-[10px] opacity-75">
                      {lvl === 7 ? 'HSK7–9' : `HSK${lvl}`}
                    </span>
                    <span className="hidden max-w-[100px] truncate text-[10px] opacity-75 sm:inline">
                      {enShort}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Two-Column Archival Folio (Strict min-w-0 on both grid children prevents mobile blowout!) */}
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Character Index Grid */}
        <div
          className={`min-w-0 lg:col-span-4 ${mobileView === 'detail' ? 'hidden lg:block' : 'block'}`}
        >
          <div className="rounded-lg border border-[#DDD6C8] bg-[#FAF8F3] p-3.5">
            <div className="mb-2.5 flex items-center justify-between text-xs text-[#4F5752] lg:hidden">
              <span>点击任意汉字展开研习案页</span>
              {activeEntry && (
                <button
                  type="button"
                  onClick={() => setMobileView('detail')}
                  className="font-semibold text-[#1F4E43] underline underline-offset-4"
                >
                  继续查看「{activeEntry.char}」→
                </button>
              )}
            </div>

            {filteredChars.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#4F5752]">{t.study.noResults}</div>
            ) : (
              <>
                <div className="grid grid-cols-4 gap-1.5 pr-0.5 sm:grid-cols-5 lg:max-h-[780px] lg:grid-cols-4 lg:overflow-y-auto">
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
                        className={`char-tile-cv relative flex min-w-0 flex-col items-center rounded-[6px] border p-2 transition-[border-color,background-color,color] duration-150 ${
                          isSelected
                            ? 'border-[#1F4E43] bg-[#1F4E43] text-[#FAF8F3]'
                            : 'border-[#DDD6C8] bg-[#F3EFE8]/60 text-[#1A1D1B] hover:border-[#1F4E43] hover:bg-[#FAF8F3]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isLearned
                                ? isSelected
                                  ? 'bg-[#D6E6E1]'
                                  : 'bg-[#1F4E43]'
                                : 'bg-transparent'
                            }`}
                          />
                          <div className="flex items-center gap-0.5">
                            {hasConf && (
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isSelected ? 'bg-[#E5C99B]' : 'bg-[#8A5E14]'
                                }`}
                              />
                            )}
                            {inVocab && (
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isSelected ? 'bg-[#F5B7B1]' : 'bg-[#A83324]'
                                }`}
                              />
                            )}
                          </div>
                        </div>
                        <span className="font-hanzi mt-0.5 text-2xl font-bold leading-none">
                          {item.char}
                        </span>
                        <span
                          translate="no"
                          className={`mt-1 max-w-full truncate text-[11px] font-medium ${
                            isSelected ? 'text-[#D6E6E1]' : 'text-[#4F5752]'
                          }`}
                        >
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
                    className="hf-btn tabular-nums mt-3 w-full rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] py-2 text-xs font-semibold text-[#1A1D1B] hover:border-[#1F4E43] hover:text-[#1F4E43]"
                  >
                    加载更多（已显示 {visibleChars.length} / {filteredChars.length} 字）
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right: Archival Specimen Sheet (Strict min-w-0 + max-w-full eliminates mobile scaling blowout!) */}
        <div
          className={`min-w-0 max-w-full lg:col-span-8 ${mobileView === 'list' ? 'hidden lg:block' : 'block'}`}
        >
          {/* Mobile-Only Sticky Top Bar (top-[118px] matches exact measured header height) */}
          {activeEntry && (
            <div className="sticky top-[118px] z-30 mb-3 flex w-full min-w-0 items-center justify-between gap-1.5 rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3]/96 px-2.5 py-2 shadow-xs backdrop-blur-sm lg:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileView('list');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hf-btn inline-flex shrink-0 items-center gap-1 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] px-2.5 py-1.5 text-xs font-semibold text-[#1A1D1B]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>返回字表</span>
              </button>

              <span className="tabular-nums min-w-0 truncate text-[11px] font-semibold text-[#4F5752]">
                {selectedLevel === 7 ? 'HSK 7–9' : `HSK ${selectedLevel}`}
                {activeIdxInList >= 0 ? ` · ${activeIdxInList + 1}/${filteredChars.length}` : ''}
              </span>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={!prevChar}
                  onClick={() => prevChar && openCharDetail(prevChar.char, prevChar.hskLevel)}
                  className="hf-btn inline-flex items-center gap-0.5 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] px-2 py-1.5 text-xs font-semibold text-[#1A1D1B] disabled:opacity-35"
                  aria-label="上一个字"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{prevChar?.char ?? ''}</span>
                </button>
                <button
                  type="button"
                  disabled={!nextChar}
                  onClick={() => nextChar && openCharDetail(nextChar.char, nextChar.hskLevel)}
                  className="hf-btn inline-flex items-center gap-0.5 rounded-[6px] bg-[#1F4E43] px-2.5 py-1.5 text-xs font-semibold text-[#FAF8F3] disabled:opacity-35"
                  aria-label="下一个字"
                >
                  <span>{nextChar?.char ?? '下个'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {activeEntry && (
            <article className="folio-sheet min-w-0 max-w-full overflow-x-clip p-4 sm:p-7">
              {/* Top Specimen Header — Single Authored Brush-Reveal Transition */}
              <div className="flex flex-col gap-4 border-b border-[#DDD6C8] pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:gap-5">
                  <div className="mizige flex h-20 w-20 shrink-0 items-center justify-center rounded-md sm:h-24 sm:w-24">
                    <span
                      key={activeEntry.char}
                      className="brush-reveal font-hanzi text-5xl font-bold leading-none text-[#1A1D1B] sm:text-6xl"
                    >
                      {activeEntry.char}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span
                        translate="no"
                        className="break-words text-xl font-bold text-[#A83324] sm:text-2xl"
                      >
                        {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2
                          ? activeEntry.pronunciations.map((p) => p.pinyin).join(' / ')
                          : activeEntry.pinyin}
                      </span>
                      {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2 && (
                        <span className="whitespace-nowrap rounded bg-[#A83324]/10 px-1.5 py-0.5 text-[11px] font-semibold text-[#87261A]">
                          多音字 · {activeEntry.pronunciations.length}音
                        </span>
                      )}
                      <span className="tabular-nums whitespace-nowrap text-xs font-semibold text-[#4F5752]">
                        {activeEntry.hskLevel === 7
                          ? t.common.hsk79
                          : t.common.hskLevel.replace('{n}', String(activeEntry.hskLevel))}
                      </span>
                    </div>

                    <div className="tabular-nums mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4F5752]">
                      <span>
                        {t.study.radical}：
                        <strong className="text-[#1A1D1B]">{activeEntry.radical}</strong>
                      </span>
                      <span>
                        {t.study.strokes}：
                        <strong className="text-[#1A1D1B]">{activeEntry.strokes}</strong>
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          speakChinese(activeEntry.char, { audioUrl: activeEntry.audioUrl })
                        }
                        className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] bg-[#1F4E43] px-3 py-1.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#163A32]"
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
                        className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] px-3 py-1.5 text-xs font-semibold text-[#1A1D1B] hover:border-[#1F4E43]"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-[#A83324]" aria-hidden="true" />
                        <span>{t.study.listenSlow}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bookmark & Learned Actions */}
                <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col">
                  <button
                    type="button"
                    aria-pressed={Boolean(userState.vocabulary[activeEntry.char])}
                    onClick={() => onToggleVocab(activeEntry.char)}
                    className={`hf-btn inline-flex items-center justify-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-semibold ${
                      userState.vocabulary[activeEntry.char]
                        ? 'border-[#A83324] bg-[#A83324]/10 text-[#87261A]'
                        : 'border-[#DDD6C8] bg-[#FAF8F3] text-[#1A1D1B] hover:border-[#A83324]'
                    }`}
                  >
                    {userState.vocabulary[activeEntry.char] ? (
                      <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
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
                    className={`hf-btn inline-flex items-center justify-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-semibold ${
                      userState.learnedChars.includes(activeEntry.char)
                        ? 'border-[#1F4E43] bg-[#1F4E43]/10 text-[#163A32]'
                        : 'border-[#DDD6C8] bg-[#FAF8F3] text-[#1A1D1B] hover:border-[#1F4E43]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {userState.learnedChars.includes(activeEntry.char)
                        ? t.study.learned
                        : t.study.markLearned}
                    </span>
                  </button>
                </div>
              </div>

              {/* Section 1: Stroke Practice + Multilingual Meaning / Polyphone Breakdown + Visual Scene */}
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <StrokePracticeBox char={activeEntry.char} t={t} />

                <div className="flex min-w-0 flex-col justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-serif-cn text-base font-bold text-[#1A1D1B]">
                        {t.study.meaningTitle}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setShowAllLangs((v) => !v)}
                        className="hf-btn inline-flex items-center gap-1 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] px-2 py-1 text-[11px] font-medium text-[#4F5752] hover:border-[#1F4E43] hover:text-[#1F4E43]"
                      >
                        <Languages className="h-3 w-3" aria-hidden="true" />
                        <span>{t.study.allLanguagesPreview}</span>
                      </button>
                    </div>

                    {!(activeEntry.pronunciations && activeEntry.pronunciations.length >= 2) && (
                      <div className="mt-2 space-y-1">
                        <p className="break-words text-base font-bold leading-snug text-[#1A1D1B]">
                          {activeEntry.meanings[language]}
                        </p>
                        {language !== 'zh' && (
                          <p className="break-words text-xs leading-relaxed text-[#4F5752]">
                            中文：{activeEntry.meanings.zh}
                          </p>
                        )}
                        {language !== 'en' && (
                          <p className="break-words text-xs leading-relaxed text-[#4F5752]">
                            EN：{activeEntry.meanings.en}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Polyphone (多音字) Clean Ruled Breakdown */}
                    {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2 && (
                      <div className="mt-2.5 divide-y divide-[#DDD6C8] border-t border-b border-[#DDD6C8]">
                        {activeEntry.pronunciations.map((pron, pIdx) => (
                          <div
                            key={`${pron.pinyin}-${pIdx}`}
                            className="flex items-start justify-between gap-2 py-2.5"
                          >
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <span
                                  translate="no"
                                  className="text-sm font-bold text-[#A83324]"
                                >
                                  {pron.pinyin}
                                </span>
                                {pron.pos && (
                                  <span className="text-[11px] font-semibold text-[#4F5752]">
                                    [{pron.pos}]
                                  </span>
                                )}
                                {pron.words && pron.words.length > 0 && (
                                  <span className="break-words text-xs font-medium text-[#1F4E43]">
                                    {pron.words.slice(0, 3).join(' · ')}
                                  </span>
                                )}
                              </div>
                              <p className="break-words text-xs leading-snug text-[#1A1D1B]">
                                {pron.meanings[language]}
                              </p>
                              {language !== 'zh' && (
                                <p className="break-words text-[11px] text-[#4F5752]">
                                  {pron.meanings.zh}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                speakChinese(
                                  pron.words?.[0] ? `${pron.words[0]}` : activeEntry.char,
                                )
                              }
                              className="hf-btn shrink-0 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] p-1.5 text-[#4F5752] hover:border-[#1F4E43] hover:text-[#1F4E43]"
                              title={`听读 ${pron.pinyin}${pron.words?.[0] ? `（例词：${pron.words[0]}）` : ''}`}
                              aria-label={`听读多音字读音 ${pron.pinyin}`}
                            >
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {showAllLangs && (
                      <div className="mt-2.5 grid grid-cols-1 gap-1 border-t border-b border-[#DDD6C8] py-2.5 text-xs">
                        {LANGUAGES.map((l) => (
                          <div key={l.code} className="flex items-baseline gap-2">
                            <span aria-hidden="true" className="shrink-0">
                              {l.flag}
                            </span>
                            <span
                              translate="no"
                              className="w-7 shrink-0 font-semibold uppercase text-[#4F5752]"
                            >
                              {l.code}
                            </span>
                            <span className="min-w-0 break-words text-[#1A1D1B]">
                              {activeEntry.meanings[l.code]}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Area 1: Visual Meaning Scene + Inline Evaluation (only when configured) */}
                  {activeEntry.visualSceneKey && (
                    <div className="space-y-2 border-t border-[#DDD6C8] pt-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#4F5752]">
                          字义动态意象 / Visual Meaning
                        </span>
                      </div>
                      <VisualSceneCanvas sceneKey={activeEntry.visualSceneKey} compact />
                      <SectionReviewBar
                        char={activeEntry.char}
                        section="visualScene"
                        record={sectionReviews[activeEntry.char]?.visualScene}
                        onSave={onSaveSectionReview}
                      />
                    </div>
                  )}

                  {activeEntry.formationProfile && (
                    <div className="space-y-2.5 border-t border-[#DDD6C8] pt-3.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#4F5752]">
                          {uiLang === 'zh' ? '造字法与构字溯源' : 'Formation & Structure'}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-[4px] border border-[#1F4E43]/30 bg-[#1F4E43]/8 px-2 py-0.5 text-[11px] font-semibold text-[#163A32]">
                            {activeEntry.formationProfile.type === 'structural'
                              ? uiLang === 'zh'
                                ? '现代构字'
                                : 'Structural'
                              : t.etymology.formations[activeEntry.formationProfile.type]}
                          </span>
                          {activeEntry.formationProfile.structure && (
                            <span className="rounded-[4px] border border-[#DDD6C8] bg-[#F3EFE8] px-2 py-0.5 text-[11px] text-[#4F5752]">
                              {uiLang === 'zh'
                                ? activeEntry.formationProfile.structure
                                : activeEntry.formationProfile.structureEn ?? activeEntry.formationProfile.structure}
                            </span>
                          )}
                        </div>
                      </div>

                      {activeEntry.formationProfile.explanation && (
                        <p className="leading-relaxed text-[#1A1D1B]">
                          {activeEntry.formationProfile.explanation[language]}
                        </p>
                      )}

                      {(activeEntry.formationProfile.semantic || activeEntry.formationProfile.phonetic) && (
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {activeEntry.formationProfile.semantic && (
                            <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#DDD6C8] bg-[#F3EFE8] px-2 py-1 text-[11px] text-[#1A1D1B]">
                              <span className="font-semibold text-[#1F4E43]">
                                {uiLang === 'zh' ? '形旁' : 'Meaning'}
                              </span>
                              <span className="font-hanzi text-sm font-bold">
                                {activeEntry.formationProfile.semantic.component}
                              </span>
                              <span className="text-[#4F5752]">
                                {activeEntry.formationProfile.semantic.meaning[language]}
                              </span>
                              {activeEntry.formationProfile.semantic.rootChar && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenEtymology(activeEntry.formationProfile!.semantic!.rootChar!)
                                  }
                                  className="ml-0.5 font-semibold text-[#1F4E43] underline underline-offset-2 hover:text-[#163A32]"
                                >
                                  {uiLang === 'zh'
                                    ? `溯源「${activeEntry.formationProfile.semantic.rootChar}」`
                                    : `Trace ${activeEntry.formationProfile.semantic.rootChar}`}
                                </button>
                              )}
                            </span>
                          )}
                          {activeEntry.formationProfile.phonetic && (
                            <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#DDD6C8] bg-[#F3EFE8] px-2 py-1 text-[11px] text-[#1A1D1B]">
                              <span className="font-semibold text-[#264573]">
                                {uiLang === 'zh' ? '声旁' : 'Sound'}
                              </span>
                              <span className="font-hanzi text-sm font-bold">
                                {activeEntry.formationProfile.phonetic.component}
                              </span>
                              {activeEntry.formationProfile.phonetic.pinyin && (
                                <span translate="no" className="text-[#4F5752]">
                                  {activeEntry.formationProfile.phonetic.pinyin}
                                </span>
                              )}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {!activeEntry.formationProfile && activeEntry.compositionHint && !activeEntry.visualSceneKey && (
                    <div className="flex items-start gap-2 border-t border-[#DDD6C8] pt-2.5 text-xs text-[#4F5752]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F4E43]" aria-hidden="true" />
                      <span className="break-words">{activeEntry.compositionHint[language]}</span>
                    </div>
                  )}

                  {(activeEntry.cultureGalleryId || activeEntry.etymologyFamilyId) && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEtymology(activeEntry.char, {
                          galleryId: activeEntry.cultureGalleryId,
                          familyId: activeEntry.etymologyFamilyId,
                        })
                      }
                      className="hf-btn inline-flex w-full items-center justify-center gap-2 rounded-[6px] border border-[#1F4E43] bg-[#1F4E43]/8 px-3 py-2 text-xs font-semibold text-[#163A32] hover:bg-[#1F4E43] hover:text-[#FAF8F3]"
                    >
                      <Compass className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {activeEntry.cultureGalleryId && activeEntry.etymologyFamilyId
                          ? uiLang === 'zh'
                            ? '查看文化微展厅与五体演变'
                            : 'Open Culture Gallery & 5-Stage Evolution'
                          : activeEntry.cultureGalleryId
                            ? uiLang === 'zh'
                              ? '进入传统文化微展厅'
                              : 'Explore in Culture Gallery'
                            : t.study.viewEtymology}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Section 2: Common Words & Idioms — De-cardified Hairline Rows */}
              <section className="mt-7 border-t border-[#DDD6C8] pt-5">
                <h2 className="font-serif-cn text-base font-bold text-[#1A1D1B]">
                  {t.study.wordsTitle}
                </h2>
                <div className="mt-2.5 grid gap-x-6 sm:grid-cols-2">
                  {activeEntry.words.map((w, idx) => (
                    <div
                      key={idx}
                      className="flex min-w-0 items-center justify-between gap-2 border-b border-[#DDD6C8] py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="font-serif-cn text-base font-bold text-[#1A1D1B]">
                            {w.word}
                          </span>
                          <span translate="no" className="text-xs text-[#4F5752]">
                            {w.pinyin}
                          </span>
                        </div>
                        <p className="mt-0.5 break-words text-xs text-[#4F5752]">
                          {w.translations[language]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakChinese(w.word)}
                        className="hf-btn shrink-0 rounded-[6px] p-1.5 text-[#4F5752] hover:bg-[#EAE4D9] hover:text-[#1F4E43]"
                        aria-label={`朗读词语「${w.word}」`}
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>

                {activeEntry.idioms && activeEntry.idioms.length > 0 && (
                  <div className="mt-4">
                    <h3 className="text-xs font-bold text-[#8A5E14]">{t.study.idiomsTitle}</h3>
                    <div className="mt-1.5 divide-y divide-[#DDD6C8] border-t border-[#DDD6C8]">
                      {activeEntry.idioms.map((id, idx) => (
                        <div
                          key={idx}
                          className="flex min-w-0 items-center justify-between gap-2 py-2.5"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-x-2">
                              <span className="font-serif-cn text-base font-bold text-[#1A1D1B]">
                                {id.word}
                              </span>
                              <span translate="no" className="text-xs text-[#8A5E14]">
                                {id.pinyin}
                              </span>
                            </div>
                            <p className="mt-0.5 break-words text-xs text-[#4F5752]">
                              {id.translations[language]}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakChinese(id.word)}
                            aria-label={`朗读成语「${id.word}」`}
                            className="hf-btn shrink-0 rounded-[6px] p-1.5 text-[#8A5E14] hover:bg-[#F3EFE8]"
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* Optional Situational Dialogue */}
              {activeEntry.dialogue && (
                <section className="mt-7 border-t border-[#DDD6C8] pt-5">
                  <div className="flex items-center gap-2 font-serif-cn text-base font-bold text-[#1F4E43]">
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>日常情景对话 · {activeEntry.dialogue.occasion[language]}</span>
                  </div>
                  <div className="mt-2.5 divide-y divide-[#DDD6C8] border-t border-[#DDD6C8]">
                    {activeEntry.dialogue.lines.map((line, idx) => (
                      <div
                        key={idx}
                        className="flex min-w-0 items-start justify-between gap-3 py-3"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-1.5">
                            <span className="rounded bg-[#1F4E43]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#163A32]">
                              {line.speaker}
                            </span>
                            <span className="font-serif-cn break-words text-sm font-semibold text-[#1A1D1B]">
                              {line.zh}
                            </span>
                          </div>
                          <p translate="no" className="mt-0.5 break-words text-xs text-[#4F5752]">
                            {line.pinyin}
                          </p>
                          <p className="mt-0.5 break-words text-xs text-[#4F5752]">
                            {line.translations[language]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakChinese(line.zh)}
                          aria-label={`朗读对话：${line.zh}`}
                          className="hf-btn shrink-0 rounded-[6px] p-1.5 text-[#1F4E43] hover:bg-[#F3EFE8]"
                        >
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Section 3 / Area 2: Daily Example Sentences — Archival Quote Style */}
              <section className="mt-7 space-y-3 border-t border-[#DDD6C8] pt-5">
                <h2 className="font-serif-cn text-base font-bold text-[#1A1D1B]">
                  {t.study.examplesTitle}
                </h2>
                <SectionReviewBar
                  char={activeEntry.char}
                  section="examples"
                  record={sectionReviews[activeEntry.char]?.examples}
                  onSave={onSaveSectionReview}
                />
                <div className="divide-y divide-[#DDD6C8] border-t border-[#DDD6C8]">
                  {activeEntry.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="flex min-w-0 items-start justify-between gap-3 py-3.5"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="tabular-nums text-xs font-bold text-[#4F5752]">
                            {idx + 1}.
                          </span>
                          {ex.senseLabel && (
                            <span className="rounded bg-[#1F4E43]/10 px-2 py-0.5 text-[11px] font-semibold text-[#163A32]">
                              {ex.senseLabel}
                            </span>
                          )}
                        </div>
                        <p className="font-serif-cn break-words text-base font-semibold leading-relaxed text-[#1A1D1B] sm:text-lg">
                          {ex.zh}
                        </p>
                        <p translate="no" className="break-words text-xs text-[#4F5752]">
                          {ex.pinyin}
                        </p>
                        <p className="break-words text-sm text-[#4F5752]">
                          {ex.translations[language]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakChinese(ex.zh)}
                        className="hf-btn shrink-0 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] p-2 text-[#4F5752] hover:border-[#1F4E43] hover:text-[#1F4E43]"
                        aria-label={`朗读例句：${ex.zh}`}
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 4 / Area 3: Visual Confusables — Archival Comparison Table (Zero Mobile Blowout!) */}
              <section className="mt-7 space-y-3 border-t border-[#DDD6C8] pt-5">
                <div className="flex items-center gap-2 font-serif-cn text-base font-bold text-[#1A1D1B]">
                  <GitCompare className="h-4 w-4 text-[#8A5E14]" aria-hidden="true" />
                  <span>{t.study.confusablesTitle}</span>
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
                      <p className="break-words text-xs leading-relaxed text-[#4F5752] sm:text-sm">
                        {activeEntry.confusableTip[language]}
                      </p>
                    )}

                    <div className="overflow-x-auto">
                      <table className="compare-table">
                        <thead>
                          <tr>
                            <th className="w-16">对照字</th>
                            <th className="w-24 sm:w-32">拼音</th>
                            <th>释义与点击跳转</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-[#F3EFE8]/70">
                            <td className="font-hanzi text-2xl font-bold text-[#A83324]">
                              {activeEntry.char}
                            </td>
                            <td translate="no" className="break-words font-semibold text-[#A83324]">
                              {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2
                                ? activeEntry.pronunciations.map((p) => p.pinyin).join(' / ')
                                : activeEntry.pinyin}
                            </td>
                            <td className="break-words text-xs text-[#1A1D1B] sm:text-sm">
                              {activeEntry.meanings[language]}
                            </td>
                          </tr>

                          {activeEntry.confusables.map((simChar) => {
                            const sim = charMap.get(simChar);
                            const idxRow = searchIndexMap.get(simChar);
                            const extraMeta = EXTRA_NON_HSK_PEER_META[simChar];
                            const isInHsk = Boolean(sim || idxRow);
                            const peerPinyin =
                              (sim?.pronunciations && sim.pronunciations.length >= 2
                                ? sim.pronunciations.map((p) => p.pinyin).join(' / ')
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

                            return (
                              <tr
                                key={simChar}
                                className="transition-colors hover:bg-[#1F4E43]/5"
                              >
                                <td className="font-hanzi text-2xl font-bold text-[#1A1D1B]">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      isInHsk
                                        ? openCharDetail(simChar, peerLevel)
                                        : speakChinese(simChar)
                                    }
                                    className="font-hanzi text-2xl font-bold text-[#1A1D1B] underline decoration-[#DDD6C8] underline-offset-4 hover:text-[#1F4E43] hover:decoration-[#1F4E43]"
                                    aria-label={
                                      isInHsk
                                        ? `查看形近字「${simChar}」详情`
                                        : `听读拓展形近字「${simChar}」`
                                    }
                                  >
                                    {simChar}
                                  </button>
                                </td>
                                <td translate="no" className="break-words font-semibold text-[#4F5752]">
                                  {peerPinyin}
                                </td>
                                <td className="break-words text-xs text-[#4F5752] sm:text-sm">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      isInHsk
                                        ? openCharDetail(simChar, peerLevel)
                                        : speakChinese(simChar)
                                    }
                                    className="w-full text-left text-[#4F5752] hover:text-[#1F4E43]"
                                  >
                                    <span>{peerMeaning}</span>
                                    <span className="ml-1.5 text-[11px] font-semibold text-[#1F4E43]">
                                      {isInHsk ? '查看 →' : '听读'}
                                    </span>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-[#4F5752]">
                    当前字暂无自动匹配形近字，可直接点击上方按钮反馈补充。
                  </p>
                )}
              </section>

              {/* Section 5 / Area 4: Phonetic Confusables — Archival Comparison Table */}
              <section className="mt-7 space-y-3 border-t border-[#DDD6C8] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-serif-cn text-base font-bold text-[#1A1D1B]">
                    <AudioLines className="h-4 w-4 text-[#264573]" aria-hidden="true" />
                    <span>易混读音对比 · Sound Contrast</span>
                  </div>
                  {activeEntry.phoneticConfusables && activeEntry.phoneticConfusables.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        speakAlternatingPair(activeEntry.char, activeEntry.phoneticConfusables![0])
                      }
                      className="hf-btn inline-flex items-center gap-1 rounded-[6px] bg-[#1F4E43] px-2.5 py-1 text-[11px] font-semibold text-[#FAF8F3] hover:bg-[#163A32]"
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
                      <p className="break-words text-xs leading-relaxed text-[#4F5752] sm:text-sm">
                        {activeEntry.phoneticTip[language]}
                      </p>
                    )}

                    <div className="overflow-x-auto">
                      <table className="compare-table">
                        <thead>
                          <tr>
                            <th className="w-16">对照字</th>
                            <th className="w-24 sm:w-32">拼音</th>
                            <th>释义与听读对照</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-[#F3EFE8]/70">
                            <td className="font-hanzi text-2xl font-bold text-[#264573]">
                              {activeEntry.char}
                            </td>
                            <td translate="no" className="break-words font-semibold text-[#A83324]">
                              {activeEntry.pronunciations && activeEntry.pronunciations.length >= 2
                                ? activeEntry.pronunciations.map((p) => p.pinyin).join(' / ')
                                : activeEntry.pinyin}
                            </td>
                            <td className="break-words text-xs text-[#1A1D1B] sm:text-sm">
                              {activeEntry.meanings[language]}
                            </td>
                          </tr>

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
                              <tr
                                key={pChar}
                                className="transition-colors hover:bg-[#1F4E43]/5"
                              >
                                <td className="font-hanzi text-2xl font-bold text-[#1A1D1B]">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      openCharDetail(pChar, peerLevel);
                                      speakChinese(pChar);
                                    }}
                                    className="font-hanzi text-2xl font-bold text-[#1A1D1B] underline decoration-[#DDD6C8] underline-offset-4 hover:text-[#1F4E43] hover:decoration-[#1F4E43]"
                                    aria-label={`对比并听读「${pChar}」`}
                                  >
                                    {pChar}
                                  </button>
                                </td>
                                <td translate="no" className="break-words font-semibold text-[#A83324]">
                                  {peerPinyin}
                                </td>
                                <td className="break-words text-xs text-[#4F5752] sm:text-sm">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      openCharDetail(pChar, peerLevel);
                                      speakChinese(pChar);
                                    }}
                                    className="w-full text-left text-[#4F5752] hover:text-[#1F4E43]"
                                  >
                                    <span>{peerMeaning}</span>
                                    <span className="ml-1.5 text-[11px] font-semibold text-[#1F4E43]">
                                      对比 →
                                    </span>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-[#4F5752]">
                    当前字暂无自动匹配易混读音字，可直接点击上方按钮反馈补充。
                  </p>
                )}
              </section>

              {/* Bottom Seamless Flow Bar */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD6C8] pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!prevChar}
                    onClick={() => prevChar && openCharDetail(prevChar.char, prevChar.hskLevel)}
                    className="hf-btn inline-flex items-center gap-1 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] px-3 py-2 text-xs font-semibold text-[#1A1D1B] hover:border-[#1F4E43] disabled:opacity-40"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>上一个{prevChar ? `「${prevChar.char}」` : ''}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!nextChar}
                    onClick={() => nextChar && openCharDetail(nextChar.char, nextChar.hskLevel)}
                    className="hf-btn inline-flex items-center gap-1 rounded-[6px] bg-[#1F4E43] px-3.5 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-[#163A32] disabled:opacity-40"
                  >
                    <span>下一个{nextChar ? `「${nextChar.char}」` : ''}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {(activeEntry.cultureGalleryId || activeEntry.etymologyFamilyId || activeEntry.formationProfile) && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEtymology(activeEntry.char, {
                          galleryId: activeEntry.cultureGalleryId,
                          familyId: activeEntry.etymologyFamilyId,
                        })
                      }
                      className="hf-btn inline-flex items-center gap-1 rounded-[6px] border border-[#1F4E43]/30 bg-[#1F4E43]/8 px-3 py-2 text-xs font-semibold text-[#163A32] hover:bg-[#1F4E43] hover:text-[#FAF8F3]"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{activeEntry.cultureGalleryId ? '探文化字源' : '探字源'}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onGoToQuiz}
                    className="hf-btn inline-flex items-center gap-1 rounded-[6px] border border-[#A83324]/30 bg-[#A83324]/8 px-3 py-2 text-xs font-semibold text-[#87261A] hover:bg-[#A83324] hover:text-[#FAF8F3]"
                  >
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>去打卡巩固</span>
                  </button>
                </div>
              </div>
            </article>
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
