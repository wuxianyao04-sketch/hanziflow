import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  AppTab,
  AssemblyPuzzle,
  CultureCard,
  DataIndex,
  EtymologyFamily,
  HanziEntry,
  HskLevel,
  LangCode,
  PhoneticConfusableGroup,
  PictureQuizItem,
  ReviewSectionKey,
  SceneTheme,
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
  loadCultureCards,
  loadDataIndex,
  loadEtymologyFamilies,
  loadHskLevelChars,
  loadPhoneticConfusables,
  loadPictureQuizItems,
  loadSceneThemes,
  loadSearchIndex,
} from './services/dataLoader';
import { Navbar } from './components/Navbar';
import { HomeOverview } from './components/HomeOverview';
import { StudyModule, type StudyBrowseMode } from './components/StudyModule';
import { EtymologyModule } from './components/EtymologyModule';
import { QuizAndVocabModule } from './components/QuizAndVocabModule';
import { OpeningSplash } from './components/OpeningSplash';
import { OnboardingTour } from './components/OnboardingTour';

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
  const [studyBrowseMode, setStudyBrowseMode] = useState<StudyBrowseMode>('hsk');
  const [selectedLevel, setSelectedLevel] = useState<HskLevel>(1);

  const [coreFeaturedChars, setCoreFeaturedChars] = useState<HanziEntry[]>([]);
  const [levelChars, setLevelChars] = useState<HanziEntry[]>([]);
  const [extraResolvedMap, setExtraResolvedMap] = useState<Record<string, HanziEntry>>({});
  const [searchIndex, setSearchIndex] = useState<SearchIndexRow[]>([]);

  const [etymologyFamilies, setEtymologyFamilies] = useState<EtymologyFamily[]>([]);
  const [sceneThemes, setSceneThemes] = useState<SceneTheme[]>([]);
  const [phoneticGroups, setPhoneticGroups] = useState<PhoneticConfusableGroup[]>([]);
  const [cultureCards, setCultureCards] = useState<CultureCard[]>([]);
  const [assemblyPuzzles, setAssemblyPuzzles] = useState<AssemblyPuzzle[]>([]);
  const [pictureQuizItems, setPictureQuizItems] = useState<PictureQuizItem[]>([]);

  const [selectedStudyChar, setSelectedStudyChar] = useState<string>('木');
  const [etymologyTarget, setEtymologyTarget] = useState<{
    familyId: string | null;
    char: string | null;
  }>({ familyId: null, char: null });

  const [loadError, setLoadError] = useState<string | null>(null);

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

  // Initial lightweight bundle load (core 306 + HSK 1 + 3,000-char search index + enrichments)
  useEffect(() => {
    Promise.all([
      loadDataIndex(),
      loadCoreFeaturedChars(),
      loadHskLevelChars(1),
      loadSearchIndex(),
      loadEtymologyFamilies(),
      loadSceneThemes(),
      loadPhoneticConfusables(),
      loadCultureCards(),
      loadAssemblyPuzzles(),
      loadPictureQuizItems(),
    ])
      .then(([idx, core, hsk1, sIdx, fams, scenes, phonetics, culture, puzzles, picQuiz]) => {
        setDataIndex(idx);
        setCoreFeaturedChars(core);
        setLevelChars(hsk1);
        setSearchIndex(sIdx);
        setEtymologyFamilies(fams);
        setSceneThemes(scenes);
        setPhoneticGroups(phonetics);
        setCultureCards(culture);
        setAssemblyPuzzles(puzzles);
        setPictureQuizItems(picQuiz);
      })
      .catch((err) => {
        setLoadError(err instanceof Error ? err.message : 'Failed to load data');
      });
  }, []);

  // Lazy-load the selected HSK 3.0 level shard (1..6 or 7-9) on demand
  useEffect(() => {
    if (!dataIndex) return;
    loadHskLevelChars(selectedLevel).then((chars) => {
      setLevelChars(chars);
      if (
        studyBrowseMode === 'hsk' &&
        chars.length > 0 &&
        !chars.some((c) => c.char === selectedStudyChar)
      ) {
        setSelectedStudyChar(chars[0].char);
      }
    });
  }, [selectedLevel, dataIndex]);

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
      if (targetLevel && targetLevel !== selectedLevel) {
        setSelectedLevel(targetLevel);
      }
      if (!charMap.has(char)) {
        findCharacterEntry(char).then((found) => {
          if (found) {
            setExtraResolvedMap((prev) => ({ ...prev, [found.char]: found }));
          }
        });
      }
    },
    [charMap, selectedLevel],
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

  const handleCompleteOnboarding = (target?: {
    tab: AppTab;
    studyMode?: 'hsk' | 'scene';
  }) => {
    setUserState((prev) => ({ ...prev, onboardingCompleted: true }));
    setShowOnboarding(false);
    if (target) {
      if (target.studyMode) setStudyBrowseMode(target.studyMode);
      navigateTab(target.tab);
    }
  };

  const handleSelectHskLevelFromHome = (level: HskLevel) => {
    setStudyBrowseMode('hsk');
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

  const handleOpenEtymology = (familyId: string, char: string) => {
    setEtymologyTarget({ familyId, char });
    navigateTab('etymology');
  };

  const handleJumpToStudy = (char: string) => {
    handleSelectChar(char);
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

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 sm:px-6">
        {loadError ? (
          <div className="rounded-2xl border border-[#B83B2A]/30 bg-[#FFFDF9] p-8 text-center text-sm text-[#9E2A1B]">
            {loadError}
          </div>
        ) : !dataIndex ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="seal-stamp flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl text-white">
              <span className="font-hanzi text-3xl font-bold">墨</span>
            </div>
            <p className="mt-4 text-sm font-medium text-[#6B6358]">
              HanziFlow · Loading HSK 3.0 (3,000 chars)...
            </p>
          </div>
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeOverview
                dataIndex={dataIndex}
                etymologyFamilyCount={etymologyFamilies.length}
                etymologyNodeCount={etymologyFamilies.reduce((sum, f) => sum + f.nodes.length, 0)}
                userState={userState}
                onNavigate={navigateTab}
                onSelectHskLevelFromHome={handleSelectHskLevelFromHome}
                onOpenGuide={() => setShowOnboarding(true)}
                onReplaySplash={() => setShowSplash(true)}
                t={t}
              />
            )}

            {activeTab === 'study' && (
              <StudyModule
                dataIndex={dataIndex}
                coreCharacters={coreFeaturedChars}
                levelCharacters={levelChars}
                activeEntry={activeStudyEntry}
                charMap={charMap}
                searchIndex={searchIndex}
                scenes={sceneThemes}
                phoneticGroups={phoneticGroups}
                browseMode={studyBrowseMode}
                onBrowseModeChange={setStudyBrowseMode}
                selectedLevel={selectedLevel}
                onSelectLevel={setSelectedLevel}
                onSelectChar={handleSelectChar}
                language={userState.language}
                userState={userState}
                onToggleVocab={handleToggleVocab}
                onToggleLearned={handleToggleLearned}
                onSaveSectionReview={handleSaveSectionReview}
                onClearAllSectionReviews={handleClearAllSectionReviews}
                onOpenEtymology={handleOpenEtymology}
                onGoToQuiz={() => navigateTab('quiz')}
                t={t}
              />
            )}

            {activeTab === 'etymology' && (
              <EtymologyModule
                families={etymologyFamilies}
                cultureCards={cultureCards}
                initialFamilyId={etymologyTarget.familyId}
                initialChar={etymologyTarget.char}
                language={userState.language}
                onJumpToStudy={handleJumpToStudy}
                t={t}
              />
            )}

            {activeTab === 'quiz' && (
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
          </>
        )}
      </main>

      <footer className="border-t border-[#E6DDD0] bg-[#F5EFE4]/70 py-5 text-center text-xs text-[#7A7165]">
        <div className="mx-auto max-w-7xl px-4">
          <span className="font-serif-cn font-semibold text-[#4A433B]">
            墨韵汉字 · HanziFlow
          </span>{' '}
          — {t.brand.tagline}
        </div>
      </footer>
    </div>
  );
}
