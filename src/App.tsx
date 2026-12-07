import { useEffect, useMemo, useState } from 'react';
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
  SceneTheme,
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
  loadAssemblyPuzzles,
  loadCultureCards,
  loadDataIndex,
  loadEtymologyFamilies,
  loadHskLevelChars,
  loadPhoneticConfusables,
  loadPictureQuizItems,
  loadSceneThemes,
} from './services/dataLoader';
import { Navbar } from './components/Navbar';
import { HomeOverview } from './components/HomeOverview';
import { StudyModule } from './components/StudyModule';
import { EtymologyModule } from './components/EtymologyModule';
import { QuizAndVocabModule } from './components/QuizAndVocabModule';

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

  const [activeTab, setActiveTab] = useState<AppTab>(() => readTabFromHash());
  const [dataIndex, setDataIndex] = useState<DataIndex | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<HskLevel>(1);
  const [levelChars, setLevelChars] = useState<HanziEntry[]>([]);
  const [hsk1Chars, setHsk1Chars] = useState<HanziEntry[]>([]);
  const [etymologyFamilies, setEtymologyFamilies] = useState<EtymologyFamily[]>([]);
  const [sceneThemes, setSceneThemes] = useState<SceneTheme[]>([]);
  const [phoneticGroups, setPhoneticGroups] = useState<PhoneticConfusableGroup[]>([]);
  const [cultureCards, setCultureCards] = useState<CultureCard[]>([]);
  const [assemblyPuzzles, setAssemblyPuzzles] = useState<AssemblyPuzzle[]>([]);
  const [pictureQuizItems, setPictureQuizItems] = useState<PictureQuizItem[]>([]);

  const [selectedStudyChar, setSelectedStudyChar] = useState<string | null>('木');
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

  const navigateTab = (tab: AppTab) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.location.hash = tab;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  // Effective UI dictionary respects dual UI Mode:
  // 'immersive-zh' keeps UI chrome in Chinese (with bilingual hints) while meanings switch to userState.language!
  // 'localized' translates the entire UI to userState.language.
  const effectiveUiLang: LangCode = userState.uiMode === 'immersive-zh' ? 'zh' : userState.language;
  const t = UI_TRANSLATIONS[effectiveUiLang];

  useEffect(() => {
    document.documentElement.lang = effectiveUiLang;
  }, [effectiveUiLang]);

  useEffect(() => {
    Promise.all([
      loadDataIndex(),
      loadHskLevelChars(1),
      loadEtymologyFamilies(),
      loadSceneThemes(),
      loadPhoneticConfusables(),
      loadCultureCards(),
      loadAssemblyPuzzles(),
      loadPictureQuizItems(),
    ])
      .then(([idx, hsk1, fams, scenes, phonetics, culture, puzzles, picQuiz]) => {
        setDataIndex(idx);
        setHsk1Chars(hsk1);
        setLevelChars(hsk1);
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

  useEffect(() => {
    if (!dataIndex) return;
    loadHskLevelChars(selectedLevel).then((chars) => {
      setLevelChars(chars);
      if (chars.length > 0 && !chars.some((c) => c.char === selectedStudyChar)) {
        setSelectedStudyChar(chars[0].char);
      }
    });
  }, [selectedLevel, dataIndex]);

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

  // Passed quiz characters automatically schedule a 7-day spaced review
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
    setSelectedLevel(1);
    setSelectedStudyChar(char);
    navigateTab('study');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        activeTab={activeTab}
        onTabChange={navigateTab}
        language={userState.language}
        onLanguageChange={handleLanguageChange}
        uiMode={userState.uiMode}
        onUiModeChange={handleUiModeChange}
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
            <p className="mt-4 text-sm font-medium text-[#6B6358]">HanziFlow · Loading HSK 3.0...</p>
          </div>
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeOverview
                dataIndex={dataIndex}
                userState={userState}
                onNavigate={navigateTab}
                onImportState={(next) => setUserState(next)}
                t={t}
              />
            )}

            {activeTab === 'study' && (
              <StudyModule
                dataIndex={dataIndex}
                characters={levelChars}
                scenes={sceneThemes}
                phoneticGroups={phoneticGroups}
                selectedLevel={selectedLevel}
                onSelectLevel={setSelectedLevel}
                selectedChar={selectedStudyChar}
                onSelectChar={setSelectedStudyChar}
                language={userState.language}
                userState={userState}
                onToggleVocab={handleToggleVocab}
                onToggleLearned={handleToggleLearned}
                onOpenEtymology={handleOpenEtymology}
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
                characters={hsk1Chars}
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
