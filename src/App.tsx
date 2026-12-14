import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AppTab,
  AssemblyPuzzle,
  CultureGallery,
  DataIndex,
  EtymologyFamily,
  HanziEntry,
  HskLevel,
  LangCode,
  PictureQuizItem,
  ReviewSectionKey,
  SearchIndexRow,
  SectionReviewRecord,
  UiMode,
  UserLearningState,
} from './types/hanzi';
import { UI_TRANSLATIONS } from './i18n/translations';
import {
  createDefaultState,
  createNextWeekReview,
  createStorageAdapter,
  getDueReviewChars,
  getTodayKey,
} from './services/storage';
import {
  findCharacterEntry,
  loadAssemblyPuzzles,
  loadCoreFeaturedChars,
  loadCultureGalleries,
  loadDataIndex,
  loadEtymologyFamilies,
  loadHskLevelChars,
  loadPictureQuizItems,
  loadSearchIndex,
} from './services/dataLoader';
import { Navbar } from './components/Navbar';
import { HomeOverview } from './components/HomeOverview';
import { OpeningSplash } from './components/OpeningSplash';
import { OnboardingTour } from './components/OnboardingTour';

// Code-split heavy workspaces so mobile first-paint only loads the lightweight Home shell
const StudyModule = lazy(() =>
  import('./components/StudyModule').then((m) => ({ default: m.StudyModule })),
);
const EtymologyModule = lazy(() =>
  import('./components/EtymologyModule').then((m) => ({ default: m.EtymologyModule })),
);
const QuizAndVocabModule = lazy(() =>
  import('./components/QuizAndVocabModule').then((m) => ({ default: m.QuizAndVocabModule })),
);

function SectionSpinner({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="seal-stamp flex h-12 w-12 animate-pulse items-center justify-center rounded-md text-[#FAF8F3]">
        <span className="font-hanzi text-2xl font-bold" aria-hidden="true">墨</span>
      </div>
      <p className="mt-3 text-xs font-medium text-[#4F5752]">{label}</p>
    </div>
  );
}

const SPLASH_SESSION_KEY = 'hanziflow_splash_seen_v3';

function readTabFromHash(): AppTab {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'study' || hash === 'etymology' || hash === 'quiz' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const storage = useMemo(() => createStorageAdapter(), []);
  const [userState, setUserState] = useState<UserLearningState>(() => createDefaultState());
  const [hydrated, setHydrated] = useState(false);

  // Opening Ink-Wash Splash & First-Time Onboarding Tour state
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(SPLASH_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<AppTab>(() => readTabFromHash());
  const [dataIndex, setDataIndex] = useState<DataIndex | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<HskLevel>(1);

  const [coreFeaturedChars, setCoreFeaturedChars] = useState<HanziEntry[]>([]);
  const [levelChars, setLevelChars] = useState<HanziEntry[]>([]);
  const [extraResolvedMap, setExtraResolvedMap] = useState<Record<string, HanziEntry>>({});
  const [searchIndex, setSearchIndex] = useState<SearchIndexRow[]>([]);

  const [etymologyFamilies, setEtymologyFamilies] = useState<EtymologyFamily[]>([]);
  const [cultureGalleries, setCultureGalleries] = useState<CultureGallery[]>([]);
  const [assemblyPuzzles, setAssemblyPuzzles] = useState<AssemblyPuzzle[]>([]);
  const [pictureQuizItems, setPictureQuizItems] = useState<PictureQuizItem[]>([]);

  const [selectedStudyChar, setSelectedStudyChar] = useState<string>('爱');
  const selectedStudyCharRef = useRef<string>(selectedStudyChar);
  selectedStudyCharRef.current = selectedStudyChar;
  const [mobileFocusToken, setMobileFocusToken] = useState<number>(0);
  const [etymologyTarget, setEtymologyTarget] = useState<{
    galleryId: string | null;
    familyId: string | null;
    char: string | null;
    token: number;
  }>({ galleryId: null, familyId: null, char: null, token: 0 });

  const [loadError, setLoadError] = useState<string | null>(null);
  const [studyLoading, setStudyLoading] = useState(false);
  const [etymologyLoading, setEtymologyLoading] = useState(false);
  const [quizLoading, setQuizLoading] = useState(false);

  useEffect(() => {
    const onHashChange = () => setActiveTab(readTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTab = useCallback((tab: AppTab) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.location.hash = tab;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    storage.load().then((loaded) => {
      setUserState(loaded);
      setHydrated(true);
    });
  }, [storage]);

  useEffect(() => {
    if (!hydrated) return;
    storage.save(userState);
  }, [userState, hydrated, storage]);

  // Trigger First-Time Onboarding right after Splash finishes on very first open
  useEffect(() => {
    if (hydrated && !showSplash && !userState.onboardingCompleted) {
      setShowOnboarding(true);
    }
  }, [hydrated, showSplash, userState.onboardingCompleted]);

  const handleFinishSplash = useCallback(() => {
    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setShowSplash(false);
  }, []);

  const effectiveUiLang: LangCode = userState.uiMode === 'immersive-zh' ? 'zh' : userState.language;
  const t = UI_TRANSLATIONS[effectiveUiLang];

  useEffect(() => {
    document.documentElement.lang = effectiveUiLang;
  }, [effectiveUiLang]);

  // 1. Ultra-lightweight boot: ONLY fetch index.json (1.0 KB) so Home opens instantly on mobile!
  useEffect(() => {
    loadDataIndex()
      .then((idx) => {
        setDataIndex(idx);
      })
      .catch((err) => {
        setLoadError(err instanceof Error ? err.message : 'Failed to load data');
      });
  }, []);

  // 2. Silent background warm-up of HSK 1 + search index after Home renders (non-blocking)
  useEffect(() => {
    if (!dataIndex || activeTab !== 'home') return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (levelChars.length === 0) {
        loadHskLevelChars(selectedLevel)
          .then((chars) => {
            if (!cancelled) setLevelChars(chars);
          })
          .catch(() => {});
      }
      if (searchIndex.length === 0) {
        loadSearchIndex()
          .then((sIdx) => {
            if (!cancelled) setSearchIndex(sIdx);
          })
          .catch(() => {});
      }
    }, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [dataIndex, activeTab, selectedLevel, levelChars.length, searchIndex.length]);

  // 3. On-demand load for Study tab (only current HSK level shard + compact search index)
  useEffect(() => {
    if (!dataIndex || activeTab !== 'study') return;
    let cancelled = false;
    setStudyLoading(true);
    Promise.all([
      loadHskLevelChars(selectedLevel),
      searchIndex.length > 0 ? Promise.resolve(searchIndex) : loadSearchIndex(),
    ])
      .then(([chars, sIdx]) => {
        if (cancelled) return;
        setLevelChars(chars);
        if (searchIndex.length === 0) setSearchIndex(sIdx);
        const currentTarget = selectedStudyCharRef.current;
        if (chars.length > 0 && !chars.some((c) => c.char === currentTarget)) {
          setSelectedStudyChar(chars[0].char);
        }
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err instanceof Error ? err.message : 'Failed to load study data');
      })
      .finally(() => {
        if (!cancelled) setStudyLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [dataIndex, activeTab, selectedLevel]);

  // 4. On-demand load for Etymology tab (galleries + 5-stage families + compact 3,000-char search index)
  useEffect(() => {
    if (!dataIndex || activeTab !== 'etymology') return;
    if (etymologyFamilies.length > 0 && cultureGalleries.length > 0 && searchIndex.length > 0) return;
    let cancelled = false;
    setEtymologyLoading(true);
    Promise.all([
      etymologyFamilies.length > 0 ? Promise.resolve(etymologyFamilies) : loadEtymologyFamilies(),
      cultureGalleries.length > 0 ? Promise.resolve(cultureGalleries) : loadCultureGalleries(),
      searchIndex.length > 0 ? Promise.resolve(searchIndex) : loadSearchIndex(),
    ])
      .then(([fams, galleries, sIdx]) => {
        if (cancelled) return;
        setEtymologyFamilies(fams);
        setCultureGalleries(galleries);
        if (searchIndex.length === 0) setSearchIndex(sIdx);
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err instanceof Error ? err.message : 'Failed to load etymology');
      })
      .finally(() => {
        if (!cancelled) setEtymologyLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [dataIndex, activeTab, etymologyFamilies.length, cultureGalleries.length, searchIndex.length]);

  // 5. On-demand load for Quiz & Vocab tab
  useEffect(() => {
    if (!dataIndex || activeTab !== 'quiz') return;
    if (
      coreFeaturedChars.length > 0 &&
      assemblyPuzzles.length > 0 &&
      pictureQuizItems.length > 0 &&
      etymologyFamilies.length > 0
    ) {
      return;
    }
    let cancelled = false;
    setQuizLoading(true);
    Promise.all([
      coreFeaturedChars.length > 0 ? Promise.resolve(coreFeaturedChars) : loadCoreFeaturedChars(),
      levelChars.length > 0 ? Promise.resolve(levelChars) : loadHskLevelChars(1),
      assemblyPuzzles.length > 0 ? Promise.resolve(assemblyPuzzles) : loadAssemblyPuzzles(),
      pictureQuizItems.length > 0 ? Promise.resolve(pictureQuizItems) : loadPictureQuizItems(),
      etymologyFamilies.length > 0 ? Promise.resolve(etymologyFamilies) : loadEtymologyFamilies(),
    ])
      .then(([core, hsk1, puzzles, picQuiz, fams]) => {
        if (cancelled) return;
        setCoreFeaturedChars(core);
        if (levelChars.length === 0) setLevelChars(hsk1);
        setAssemblyPuzzles(puzzles);
        setPictureQuizItems(picQuiz);
        setEtymologyFamilies(fams);
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err instanceof Error ? err.message : 'Failed to load quiz data');
      })
      .finally(() => {
        if (!cancelled) setQuizLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    dataIndex,
    activeTab,
    coreFeaturedChars.length,
    levelChars.length,
    assemblyPuzzles.length,
    pictureQuizItems.length,
    etymologyFamilies.length,
  ]);

  // Unified lookup map across core 306 + current HSK level shard + any on-demand resolved chars
  const charMap = useMemo(() => {
    const map = new Map<string, HanziEntry>();
    coreFeaturedChars.forEach((c) => map.set(c.char, c));
    levelChars.forEach((c) => map.set(c.char, c));
    Object.values(extraResolvedMap).forEach((c) => map.set(c.char, c));
    return map;
  }, [coreFeaturedChars, levelChars, extraResolvedMap]);

  // Resolve active character even if selected from another HSK level
  const activeStudyEntry = charMap.get(selectedStudyChar) ?? coreFeaturedChars[0] ?? levelChars[0] ?? null;

  const handleSelectChar = useCallback(
    (char: string, targetLevel?: HskLevel) => {
      setSelectedStudyChar(char);
      const resolvedLevel =
        targetLevel ??
        charMap.get(char)?.hskLevel ??
        searchIndex.find((r) => r[0] === char)?.[3];
      if (resolvedLevel && resolvedLevel !== selectedLevel) {
        setSelectedLevel(resolvedLevel);
      }
      if (!charMap.has(char)) {
        findCharacterEntry(char)
          .then((found) => {
            if (found) {
              setExtraResolvedMap((prev) => ({ ...prev, [found.char]: found }));
              if (!resolvedLevel && found.hskLevel !== selectedLevel) {
                setSelectedLevel(found.hskLevel);
              }
            }
          })
          .catch(() => {
            // Character shard fallback handled gracefully by activeStudyEntry
          });
      }
    },
    [charMap, searchIndex, selectedLevel],
  );

  // Unified quiz pool combining core featured + currently loaded level chars
  const quizCharacters = useMemo(() => [...charMap.values()], [charMap]);

  const dueReviewCount = useMemo(
    () => getDueReviewChars(userState.reviewSchedule ?? {}, userState.simulatedDaysOffset ?? 0).length,
    [userState.reviewSchedule, userState.simulatedDaysOffset],
  );

  const handleLanguageChange = (lang: LangCode) => {
    setUserState((prev) => ({ ...prev, language: lang }));
  };

  const handleUiModeChange = (uiMode: UiMode) => {
    setUserState((prev) => ({ ...prev, uiMode }));
  };

  const handleCompleteOnboarding = (target?: { tab: AppTab }) => {
    setUserState((prev) => ({ ...prev, onboardingCompleted: true }));
    setShowOnboarding(false);
    if (target) {
      navigateTab(target.tab);
    }
  };

  const handleSelectHskLevelFromHome = (level: HskLevel) => {
    setSelectedLevel(level);
    navigateTab('study');
  };

  const handleToggleVocab = (char: string) => {
    setUserState((prev) => {
      const nextVocab = { ...prev.vocabulary };
      if (nextVocab[char]) {
        delete nextVocab[char];
      } else {
        nextVocab[char] = {
          char,
          addedAt: new Date().toISOString(),
          reason: 'manual',
          mistakeCount: 0,
          mastered: false,
        };
      }
      return { ...prev, vocabulary: nextVocab };
    });
  };

  const handleToggleLearned = (char: string) => {
    setUserState((prev) => {
      const exists = prev.learnedChars.includes(char);
      const learnedChars = exists
        ? prev.learnedChars.filter((c) => c !== char)
        : [...prev.learnedChars, char];
      return { ...prev, learnedChars };
    });
  };

  const handleRecordMistake = (char: string) => {
    setUserState((prev) => {
      const existing = prev.vocabulary[char];
      return {
        ...prev,
        vocabulary: {
          ...prev.vocabulary,
          [char]: {
            char,
            addedAt: existing?.addedAt ?? new Date().toISOString(),
            reason: 'mistake',
            mistakeCount: (existing?.mistakeCount ?? 0) + 1,
            mastered: false,
          },
        },
      };
    });
  };

  const handleRecordPassedChars = (chars: string[]) => {
    setUserState((prev) => {
      const nextSchedule = { ...(prev.reviewSchedule ?? {}) };
      const offset = prev.simulatedDaysOffset ?? 0;
      for (const ch of chars) {
        nextSchedule[ch] = createNextWeekReview(ch, nextSchedule[ch], offset);
      }
      return { ...prev, reviewSchedule: nextSchedule };
    });
  };

  const handleCompleteCheckIn = (questionsAnswered: number, correctCount: number) => {
    setUserState((prev) => {
      const today = getTodayKey(prev.simulatedDaysOffset ?? 0);
      const existing = prev.checkIns[today];
      return {
        ...prev,
        checkIns: {
          ...prev.checkIns,
          [today]: {
            date: today,
            questionsAnswered: (existing?.questionsAnswered ?? 0) + questionsAnswered,
            correctCount: (existing?.correctCount ?? 0) + correctCount,
            completed: true,
          },
        },
      };
    });
  };

  const handleToggleVocabMastered = (char: string) => {
    setUserState((prev) => {
      const target = prev.vocabulary[char];
      if (!target) return prev;
      return {
        ...prev,
        vocabulary: {
          ...prev.vocabulary,
          [char]: { ...target, mastered: !target.mastered },
        },
      };
    });
  };

  const handleRemoveVocab = (char: string) => {
    setUserState((prev) => {
      const next = { ...prev.vocabulary };
      delete next[char];
      return { ...prev, vocabulary: next };
    });
  };

  const handleUnlockCard = (char: string) => {
    setUserState((prev) => {
      const current = prev.unlockedCards ?? [];
      if (current.includes(char)) return prev;
      return { ...prev, unlockedCards: [...current, char] };
    });
  };

  const handleShiftSimulatedDays = (delta: number) => {
    setUserState((prev) => ({
      ...prev,
      simulatedDaysOffset: Math.max(0, (prev.simulatedDaysOffset ?? 0) + delta),
    }));
  };

  const handleOpenEtymology = (
    char: string,
    options?: { galleryId?: string; familyId?: string },
  ) => {
    setEtymologyTarget((prev) => ({
      galleryId: options?.galleryId ?? null,
      familyId: options?.familyId ?? null,
      char,
      token: prev.token + 1,
    }));
    navigateTab('etymology');
  };

  const handleJumpToStudy = (char: string, targetLevel?: HskLevel) => {
    handleSelectChar(char, targetLevel);
    setMobileFocusToken((n) => n + 1);
    navigateTab('study');
  };

  const handleSaveSectionReview = (
    char: string,
    section: ReviewSectionKey,
    nextRecord: SectionReviewRecord | null,
  ) => {
    setUserState((prev) => {
      const nextAll = { ...(prev.sectionReviews ?? {}) };
      const currentChar = { ...(nextAll[char] ?? {}) };
      if (nextRecord === null) {
        delete currentChar[section];
      } else {
        currentChar[section] = nextRecord;
      }
      if (Object.keys(currentChar).length === 0) {
        delete nextAll[char];
      } else {
        nextAll[char] = currentChar;
      }
      return { ...prev, sectionReviews: nextAll };
    });
  };

  const handleClearAllSectionReviews = () => {
    setUserState((prev) => ({ ...prev, sectionReviews: {} }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {showSplash && <OpeningSplash onFinish={handleFinishSplash} />}

      {showOnboarding && !showSplash && (
        <OnboardingTour
          language={userState.language}
          uiMode={userState.uiMode}
          onLanguageChange={handleLanguageChange}
          onUiModeChange={handleUiModeChange}
          onComplete={handleCompleteOnboarding}
        />
      )}

      <Navbar
        activeTab={activeTab}
        onTabChange={navigateTab}
        language={userState.language}
        onLanguageChange={handleLanguageChange}
        uiMode={userState.uiMode}
        onUiModeChange={handleUiModeChange}
        userState={userState}
        onImportState={(next) => setUserState(next)}
        onOpenGuide={() => setShowOnboarding(true)}
        onReplaySplash={() => setShowSplash(true)}
        vocabCount={Object.keys(userState.vocabulary).length}
        dueReviewCount={dueReviewCount}
        t={t}
      />

      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1160px] flex-1 px-4 pt-6 outline-none sm:px-6 lg:px-8">
        {loadError ? (
          <div
            role="alert"
            className="rounded-lg border border-[#A83324]/30 bg-[#FAF8F3] p-8 text-center text-sm text-[#87261A]"
          >
            {loadError}
          </div>
        ) : !dataIndex ? (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="seal-stamp flex h-14 w-14 animate-pulse items-center justify-center rounded-md text-[#FAF8F3]">
              <span className="font-hanzi text-3xl font-bold" aria-hidden="true">墨</span>
            </div>
            <p className="mt-4 text-sm font-medium text-[#4F5752]">
              HanziFlow · Loading HSK 3.0 (3,000 chars)…
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeOverview
                dataIndex={dataIndex}
                etymologyFamilyCount={
                  etymologyFamilies.length || dataIndex.etymologyFamilyCount || 22
                }
                etymologyNodeCount={
                  etymologyFamilies.length > 0
                    ? etymologyFamilies.reduce((sum, f) => sum + f.nodes.length, 0)
                    : dataIndex.etymologyNodeCount || 111
                }
                cultureGalleryCount={
                  cultureGalleries.length || dataIndex.cultureGalleryCount || 20
                }
                cultureCharCount={
                  cultureGalleries.length > 0
                    ? cultureGalleries.reduce((sum, g) => sum + g.entries.length, 0)
                    : dataIndex.cultureCharCount || 320
                }
                userState={userState}
                onNavigate={navigateTab}
                onSelectHskLevelFromHome={handleSelectHskLevelFromHome}
                onJumpToStudyChar={handleJumpToStudy}
                onOpenGuide={() => setShowOnboarding(true)}
                onReplaySplash={() => setShowSplash(true)}
                t={t}
              />
            )}

            {activeTab === 'study' && (
              <Suspense fallback={<SectionSpinner label="正在进入汉字识记工作台…" />}>
                {studyLoading && levelChars.length === 0 ? (
                  <SectionSpinner
                    label={`正在加载 HSK ${selectedLevel === 7 ? '7–9' : selectedLevel} 级字库…`}
                  />
                ) : (
                  <StudyModule
                    dataIndex={dataIndex}
                    levelCharacters={levelChars}
                    activeEntry={activeStudyEntry}
                    charMap={charMap}
                    searchIndex={searchIndex}
                    selectedLevel={selectedLevel}
                    onSelectLevel={setSelectedLevel}
                    onSelectChar={handleSelectChar}
                    language={userState.language}
                    uiLang={effectiveUiLang}
                    userState={userState}
                    onToggleVocab={handleToggleVocab}
                    onToggleLearned={handleToggleLearned}
                    onSaveSectionReview={handleSaveSectionReview}
                    onClearAllSectionReviews={handleClearAllSectionReviews}
                    onOpenEtymology={handleOpenEtymology}
                    onGoToQuiz={() => navigateTab('quiz')}
                    mobileFocusToken={mobileFocusToken}
                    t={t}
                  />
                )}
              </Suspense>
            )}

            {activeTab === 'etymology' && (
              <Suspense fallback={<SectionSpinner label="正在进入字源探索…" />}>
                {etymologyLoading || cultureGalleries.length === 0 ? (
                  <SectionSpinner
                    label={`正在加载 ${dataIndex.cultureGalleryCount ?? 20} 大文化微展厅与五体演变图谱…`}
                  />
                ) : (
                  <EtymologyModule
                    families={etymologyFamilies}
                    galleries={cultureGalleries}
                    searchIndex={searchIndex}
                    target={etymologyTarget}
                    language={userState.language}
                    uiLang={effectiveUiLang}
                    onJumpToStudy={handleJumpToStudy}
                    t={t}
                  />
                )}
              </Suspense>
            )}

            {activeTab === 'quiz' && (
              <Suspense fallback={<SectionSpinner label="正在进入自我检测与趣味游戏…" />}>
                {quizLoading || quizCharacters.length === 0 ? (
                  <SectionSpinner label="正在准备自测题库与互动游戏…" />
                ) : (
                  <QuizAndVocabModule
                    characters={quizCharacters}
                    assemblyPuzzles={assemblyPuzzles}
                    pictureQuizItems={pictureQuizItems}
                    etymologyFamilies={etymologyFamilies}
                    language={userState.language}
                    userState={userState}
                    onRecordMistake={handleRecordMistake}
                    onRecordPassedChars={handleRecordPassedChars}
                    onCompleteCheckIn={handleCompleteCheckIn}
                    onToggleVocabMastered={handleToggleVocabMastered}
                    onRemoveVocab={handleRemoveVocab}
                    onUnlockCard={handleUnlockCard}
                    onShiftSimulatedDays={handleShiftSimulatedDays}
                    onJumpToStudy={handleJumpToStudy}
                    t={t}
                  />
                )}
              </Suspense>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-[#DDD6C8] bg-[#FAF8F3] py-5 text-center text-xs text-[#4F5752]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <span className="font-serif-cn font-semibold text-[#1A1D1B]" translate="no">
            墨韵汉字 · HanziFlow
          </span>{' '}
          — {t.brand.tagline}
        </div>
      </footer>
    </div>
  );
}
