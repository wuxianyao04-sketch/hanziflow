import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import type { AppTab, DataIndex, HskLevel, UserLearningState } from '../types/hanzi';
import type { UiDictionary } from '../i18n/translations';
import { calculateStreak } from '../services/storage';

interface HomeOverviewProps {
  dataIndex: DataIndex;
  etymologyNodeCount: number;
  etymologyFamilyCount: number;
  userState: UserLearningState;
  onNavigate: (tab: AppTab) => void;
  onSelectHskLevelFromHome: (level: HskLevel) => void;
  onOpenGuide: () => void;
  onReplaySplash: () => void;
  t: UiDictionary;
}

/**
 * Streamlined Xuan-Paper Home Portal: directly presents the 3 core partitions above the fold.
 */
export function HomeOverview({
  dataIndex,
  etymologyNodeCount,
  etymologyFamilyCount,
  userState,
  onNavigate,
  onSelectHskLevelFromHome,
  onOpenGuide,
  onReplaySplash,
  t,
}: HomeOverviewProps) {
  const streak = calculateStreak(userState.checkIns, userState.simulatedDaysOffset ?? 0);
  const vocabCount = Object.keys(userState.vocabulary).length;

  return (
    <div className="animate-fade-up space-y-8 pb-14 pt-2">
      {/* Clean Minimal Hero Header */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E5DAC8] bg-gradient-to-br from-[#FFFDF9] via-[#FAF4E8] to-[#F3E9D8] px-6 py-8 shadow-sm sm:px-10 sm:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-6 select-none font-hanzi text-[170px] leading-none text-[#B83B2A]/[0.055] sm:text-[220px]"
        >
          墨
        </div>

        <div className="relative max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B83B2A]/25 bg-[#B83B2A]/8 px-3 py-1 text-xs font-semibold text-[#9E2A1B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>HSK 3.0 1–9 级 · 全量 {dataIndex.totalLoadedChars} 字</span>
            </span>
            <button
              onClick={onOpenGuide}
              className="inline-flex items-center gap-1 rounded-full border border-[#DDD2C0] bg-[#FFFDF9]/80 px-3 py-1 text-xs font-medium text-[#62594E] transition hover:border-[#2F6F5E] hover:text-[#235648]"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>新手教学</span>
            </button>
            <button
              onClick={onReplaySplash}
              className="inline-flex items-center gap-1 rounded-full border border-[#DDD2C0] bg-[#FFFDF9]/80 px-3 py-1 text-xs font-medium text-[#62594E] transition hover:border-[#B83B2A] hover:text-[#B83B2A]"
            >
              <span>重播开幕</span>
            </button>
          </div>

          <h1 className="font-serif-cn text-2xl font-bold leading-snug tracking-tight text-[#1F1D1A] sm:text-4xl">
            {t.home.heroTitle}
          </h1>

          <p className="text-sm leading-relaxed text-[#5C544A] sm:text-base">
            请选择下方三大核心分区，直接开启汉字识记、字源动态演变或打卡自测。
          </p>
        </div>
      </section>

      {/* Three Direct Partition Entrances */}
      <section className="grid gap-6 md:grid-cols-3">
        {/* Partition 1: Character Study */}
        <button
          onClick={() => onNavigate('study')}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5DAC8] bg-[#FFFDF9] p-7 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#B83B2A]/55 hover:shadow-lg"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 right-3 select-none font-hanzi text-8xl text-[#B83B2A]/[0.06] transition-transform duration-300 group-hover:scale-110"
          >
            识
          </div>
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B83B2A]/12 text-[#B83B2A]">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-[#B83B2A]/10 px-3 py-1 text-xs font-semibold text-[#9E2A1B]">
                {dataIndex.totalLoadedChars} 字全开放
              </span>
            </div>
            <h2 className="font-serif-cn text-xl font-bold text-[#1F1D1A]">{t.nav.study}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C554B]">
              HSK 3.0 1–9 级分级字库、校园/饮食/交通/购物情景对话、米字格笔顺描红、动态意象图及形近/易混音对比。
            </p>
          </div>
          <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#B83B2A]">
            <span>进入汉字识记</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        {/* Partition 2: Etymology Explorer */}
        <button
          onClick={() => onNavigate('etymology')}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5DAC8] bg-[#FFFDF9] p-7 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#2F6F5E]/55 hover:shadow-lg"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 right-3 select-none font-hanzi text-8xl text-[#2F6F5E]/[0.06] transition-transform duration-300 group-hover:scale-110"
          >
            源
          </div>
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2F6F5E]/12 text-[#2F6F5E]">
                <Compass className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-[#2F6F5E]/10 px-3 py-1 text-xs font-semibold text-[#235648]">
                {etymologyFamilyCount} 大家族 · {etymologyNodeCount} 字
              </span>
            </div>
            <h2 className="font-serif-cn text-xl font-bold text-[#1F1D1A]">{t.nav.etymology}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C554B]">
              按核心部件串联关联图谱，60fps 丝滑呈现甲骨文至楷书五体连续演变，附权威出处与 8 张文化知识卡片。
            </p>
          </div>
          <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#2F6F5E]">
            <span>进入字源探索</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        {/* Partition 3: Self-Check & Games */}
        <button
          onClick={() => onNavigate('quiz')}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5DAC8] bg-[#FFFDF9] p-7 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#C28C2C]/60 hover:shadow-lg"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 right-3 select-none font-hanzi text-8xl text-[#C28C2C]/[0.07] transition-transform duration-300 group-hover:scale-110"
          >
            测
          </div>
          <div>
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C28C2C]/15 text-[#9B6D1B]">
                <Flame className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-[#C28C2C]/14 px-3 py-1 text-xs font-semibold text-[#8C6115]">
                生词 {vocabCount} · 打卡 {streak} 天
              </span>
            </div>
            <h2 className="font-serif-cn text-xl font-bold text-[#1F1D1A]">{t.nav.quiz}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C554B]">
              生词本百词斩式优先过关、7 天自动复现复习，以及部件拼装、看图选字、演变时间轴集卡三大趣味游戏。
            </p>
          </div>
          <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#9B6D1B]">
            <span>进入自我检测</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>
      </section>

      {/* Compact Quick HSK 1–9 Jump Row */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] px-5 py-4 shadow-xs">
        <span className="text-xs font-bold text-[#5C544A]">按 HSK 3.0 等级直达：</span>
        <div className="flex flex-wrap gap-1.5">
          {dataIndex.levels.map((lvl) => (
            <button
              key={lvl.level}
              onClick={() => onSelectHskLevelFromHome(lvl.level)}
              className="rounded-xl border border-[#DDD2C0] bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold text-[#2F2A24] transition hover:border-[#B83B2A] hover:bg-[#B83B2A] hover:text-white"
            >
              {lvl.level === 7 ? 'HSK 7–9 级' : `HSK ${lvl.level} 级`}
              <span className="ml-1 opacity-70">({lvl.loadedCount})</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
