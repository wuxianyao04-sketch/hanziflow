import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  HelpCircle,
  Play,
  Volume2,
} from 'lucide-react';
import type { AppTab, DataIndex, HskLevel, UserLearningState } from '../types/hanzi';
import type { UiDictionary } from '../i18n/translations';
import { calculateStreak } from '../services/storage';
import { speakChinese } from '../services/speech';

interface HomeOverviewProps {
  dataIndex: DataIndex;
  etymologyNodeCount: number;
  etymologyFamilyCount: number;
  userState: UserLearningState;
  onNavigate: (tab: AppTab) => void;
  onSelectHskLevelFromHome: (level: HskLevel) => void;
  onJumpToStudyChar?: (char: string, level: HskLevel) => void;
  onOpenGuide: () => void;
  onReplaySplash: () => void;
  t: UiDictionary;
}

const LIVE_HERO_READINGS = [
  {
    pinyin: 'chà',
    pos: '形 / 动',
    word: '差不多',
    meaning: '欠缺；不够标准；不相当',
    example: '现在差十分八点，我们快点儿走，别迟到了。',
    examplePy: 'Xiàn zài chà shí fēn bā diǎn, wǒ men kuài diǎnr zǒu, bié chí dào le.',
  },
  {
    pinyin: 'chā',
    pos: '名',
    word: '时差',
    meaning: '不同之点，区别；减法得数',
    example: '刚飞到国外那两天，我还在努力倒时差。',
    examplePy: 'Gāng fēi dào guó wài nà liǎng tiān, wǒ hái zài nǔ lì dǎo shí chā.',
  },
  {
    pinyin: 'chāi',
    pos: '动 / 名',
    word: '出差',
    meaning: '受派遣外出办公务；公务职务',
    example: '爸爸下周要去上海出差三天，周五晚上回来。',
    examplePy: 'Bà ba xià zhōu yào qù Shàng hǎi chū chāi sān tiān, zhōu wǔ wǎn shang huí lai.',
  },
];

/**
 * Editorial Xuan-Paper Home Portal following design-taste-frontend + Web Interface Guidelines:
 * - Real interactive product UI right in the first screen (live polyphone card preview)
 * - Equal content edges, restrained two-accent ink palette, plain factual copy, 3 direct partition cards
 */
export function HomeOverview({
  dataIndex,
  etymologyNodeCount,
  etymologyFamilyCount,
  userState,
  onNavigate,
  onSelectHskLevelFromHome,
  onJumpToStudyChar,
  onOpenGuide,
  onReplaySplash,
  t,
}: HomeOverviewProps) {
  const [heroReadingIdx, setHeroReadingIdx] = useState(0);
  const streak = calculateStreak(userState.checkIns, userState.simulatedDaysOffset ?? 0);
  const vocabCount = Object.keys(userState.vocabulary).length;
  const activeDemo = LIVE_HERO_READINGS[heroReadingIdx] ?? LIVE_HERO_READINGS[0];

  return (
    <div className="animate-fade-up space-y-12 pb-16 pt-2">
      {/* Screen 1: Editorial Split Hero with Live Interactive Hanzi App-Frame */}
      <section className="grid items-center gap-8 rounded-2xl border border-[#E4DACA] bg-[#FFFDF9] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="tabular-nums inline-flex items-center rounded-md border border-[#B43424]/25 bg-[#B43424]/8 px-2.5 py-1 text-xs font-semibold text-[#8E2316]">
              HSK 3.0 标准 · 全量 {dataIndex.totalLoadedChars.toLocaleString('zh-CN')} 字
            </span>
            <button
              type="button"
              onClick={onOpenGuide}
              className="hf-btn inline-flex min-h-[32px] items-center gap-1 rounded-md border border-[#DED2BF] bg-[#F8F5EE] px-2.5 py-1 text-xs font-medium text-[#575047] hover:border-[#245F50] hover:text-[#1B4B3F]"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>新手教学</span>
            </button>
            <button
              type="button"
              onClick={onReplaySplash}
              className="hf-btn inline-flex min-h-[32px] items-center gap-1 rounded-md border border-[#DED2BF] bg-[#F8F5EE] px-2.5 py-1 text-xs font-medium text-[#575047] hover:border-[#B43424] hover:text-[#8E2316]"
            >
              <Play className="h-3 w-3" aria-hidden="true" />
              <span>重播开幕</span>
            </button>
          </div>

          <div className="space-y-3">
            <h1 className="font-serif-cn text-3xl font-bold leading-[1.2] tracking-tight text-[#181614] sm:text-4xl lg:text-[42px]">
              {t.home.heroTitle}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#575047] sm:text-base">
              面向国际中文学习者的离线可用汉字工作台：覆盖 HSK 1–9 级全量三千字、268 个多音字分音释义、8,924 句生活化例句与甲骨文至楷书五体演变。
            </p>
          </div>

          {/* Primary + Secondary Verb-Object Actions (at most 2 hero actions) */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('study')}
              className="hf-btn inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#B43424] px-6 py-3 text-sm font-semibold text-[#FFFDF9] hover:bg-[#972517]"
            >
              <span>开始汉字识记</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('etymology')}
              className="hf-btn inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#D4C6B1] bg-[#F8F5EE] px-5 py-3 text-sm font-semibold text-[#181614] hover:border-[#245F50] hover:bg-[#EFF7F3] hover:text-[#1B4B3F]"
            >
              <Compass className="h-4 w-4 text-[#245F50]" aria-hidden="true" />
              <span>探索字源演变</span>
            </button>
          </div>

          {/* Hard Fact Metrics Strip */}
          <dl className="grid grid-cols-2 gap-4 border-t border-[#ECE3D5] pt-5 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-[#665E54]">HSK 3.0 词表</dt>
              <dd className="tabular-nums mt-0.5 font-serif-cn text-xl font-bold text-[#181614]">
                {dataIndex.totalLoadedChars.toLocaleString('zh-CN')} 字
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#665E54]">多音字分音</dt>
              <dd className="tabular-nums mt-0.5 font-serif-cn text-xl font-bold text-[#181614]">
                268 字
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#665E54]">生活化例句</dt>
              <dd className="tabular-nums mt-0.5 font-serif-cn text-xl font-bold text-[#181614]">
                8,924 句
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#665E54]">释义语言</dt>
              <dd className="tabular-nums mt-0.5 font-serif-cn text-xl font-bold text-[#181614]">
                6 语实时切换
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Live Interactive Product Specimen (Real UI App-Frame, Zero Placeholder) */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E0D4C1] bg-[#F8F5EE] p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="mizige flex h-20 w-20 shrink-0 items-center justify-center rounded-xl"
                  aria-hidden="true"
                >
                  <span className="font-hanzi text-5xl font-bold text-[#181614]">差</span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span translate="no" className="whitespace-nowrap text-base font-bold text-[#B43424] sm:text-xl">
                      chà / chā / chāi
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#575047]">
                    <span className="whitespace-nowrap rounded bg-[#B43424]/10 px-1.5 py-0.5 font-semibold text-[#8E2316]">
                      多音字 · 3音
                    </span>
                    <span className="whitespace-nowrap">HSK 1 级 · 部首 工</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => speakChinese(activeDemo.word)}
                aria-label={`听读例词 ${activeDemo.word}`}
                className="hf-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DED2BF] bg-[#FFFDF9] text-[#181614] hover:border-[#B43424] hover:text-[#B43424]"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Polyphone Reading Switcher */}
            <div
              role="tablist"
              aria-label="切换多音字「差」的三个读音"
              className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-[#E4DACA] bg-[#FFFDF9] p-1"
            >
              {LIVE_HERO_READINGS.map((item, idx) => {
                const selected = idx === heroReadingIdx;
                return (
                  <button
                    key={item.pinyin}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setHeroReadingIdx(idx)}
                    className={`hf-btn flex min-h-[38px] flex-col items-center justify-center rounded-lg px-2 py-1 text-xs ${
                      selected
                        ? 'bg-[#181614] font-bold text-[#FFFDF9]'
                        : 'text-[#575047] hover:bg-[#F2ECE1] hover:text-[#181614]'
                    }`}
                  >
                    <span translate="no">{item.pinyin}</span>
                    <span className={`text-[10px] ${selected ? 'text-[#E4DACA]' : 'text-[#665E54]'}`}>
                      {item.word}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Reading Meaning + Everyday Example */}
            <div className="mt-3 space-y-2 rounded-xl border border-[#E4DACA] bg-[#FFFDF9] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
                <span className="whitespace-nowrap font-semibold text-[#245F50]">
                  {activeDemo.pos} · {activeDemo.word}
                </span>
                <span className="text-[#665E54]">{activeDemo.meaning}</span>
              </div>
              <p className="font-serif-cn text-[15px] font-semibold leading-relaxed text-[#181614]">
                {activeDemo.example}
              </p>
              <p translate="no" className="text-xs text-[#665E54]">
                {activeDemo.examplePy}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-[#665E54]">点击上方读音切换真实分义例句</span>
              <button
                type="button"
                onClick={() =>
                  onJumpToStudyChar ? onJumpToStudyChar('差', 1) : onNavigate('study')
                }
                className="inline-flex items-center gap-1 font-semibold text-[#B43424] hover:underline"
              >
                <span>打开完整字卡</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Screen 2: Three Core Partitions (Unified Card Family, Flat Surface, Crisp Hover Lift) */}
      <section aria-labelledby="home-partitions-heading" className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              id="home-partitions-heading"
              className="font-serif-cn text-2xl font-bold text-[#181614]"
            >
              三大核心学习分区
            </h2>
            <p className="mt-1 text-sm text-[#575047]">
              从分级识记、部件探源到间隔复习自测，全流程互通直达。
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {/* Partition 1: Study */}
          <button
            type="button"
            onClick={() => onNavigate('study')}
            className="hf-card-link group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4DACA] bg-[#FFFDF9] p-6 text-left hover:border-[#B43424]/55 hover:shadow-md"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 right-3 select-none font-hanzi text-8xl text-[#B43424]/[0.05] transition-transform duration-300 group-hover:scale-105"
            >
              识
            </div>
            <div>
              <div className="mb-5 flex items-center justify-between gap-2">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B43424]/10 text-[#B43424]"
                  aria-hidden="true"
                >
                  <BookOpen className="h-5 w-5" />
                </div>
                <span className="tabular-nums rounded-md bg-[#F2ECE1] px-2.5 py-1 text-xs font-semibold text-[#575047]">
                  {dataIndex.totalLoadedChars.toLocaleString('zh-CN')} 字全开放
                </span>
              </div>
              <h3 className="font-serif-cn text-xl font-bold text-[#181614]">{t.nav.study}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#575047]">
                HSK 1–9 级分级字库、268 个多音字分音释义、8,924 句生活化分义例句、米字格笔顺描红、动态意象与形近/易混音对比。
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B43424]">
              <span>进入汉字识记</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* Partition 2: Etymology */}
          <button
            type="button"
            onClick={() => onNavigate('etymology')}
            className="hf-card-link group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4DACA] bg-[#FFFDF9] p-6 text-left hover:border-[#245F50]/55 hover:shadow-md"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 right-3 select-none font-hanzi text-8xl text-[#245F50]/[0.05] transition-transform duration-300 group-hover:scale-105"
            >
              源
            </div>
            <div>
              <div className="mb-5 flex items-center justify-between gap-2">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#245F50]/10 text-[#245F50]"
                  aria-hidden="true"
                >
                  <Compass className="h-5 w-5" />
                </div>
                <span className="tabular-nums rounded-md bg-[#F2ECE1] px-2.5 py-1 text-xs font-semibold text-[#575047]">
                  {etymologyFamilyCount} 大家族 · {etymologyNodeCount} 字
                </span>
              </div>
              <h3 className="font-serif-cn text-xl font-bold text-[#181614]">{t.nav.etymology}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#575047]">
                按核心部件串联关联字族，60fps 连续呈现甲骨文、金文、小篆、隶书到楷书五体笔画变形，附文献出处与文化卡片。
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#245F50]">
              <span>进入字源探索</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* Partition 3: Quiz & Vocab */}
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="hf-card-link group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4DACA] bg-[#FFFDF9] p-6 text-left hover:border-[#9A6B19]/60 hover:shadow-md"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 right-3 select-none font-hanzi text-8xl text-[#9A6B19]/[0.06] transition-transform duration-300 group-hover:scale-105"
            >
              测
            </div>
            <div>
              <div className="mb-5 flex items-center justify-between gap-2">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9A6B19]/12 text-[#855B12]"
                  aria-hidden="true"
                >
                  <Flame className="h-5 w-5" />
                </div>
                <span className="tabular-nums rounded-md bg-[#F2ECE1] px-2.5 py-1 text-xs font-semibold text-[#575047]">
                  生词 {vocabCount} · 打卡 {streak} 天
                </span>
              </div>
              <h3 className="font-serif-cn text-xl font-bold text-[#181614]">{t.nav.quiz}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#575047]">
                生词本优先过关与 7 天自动复现复习机制，结合部件拼装、看图选字、五体时间轴集卡三大互动巩固练习。
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#855B12]">
              <span>进入自我检测</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </section>

      {/* Quick HSK 1–9 Level Jump Bar */}
      <section
        aria-labelledby="home-hsk-jump-heading"
        className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E4DACA] bg-[#FFFDF9] px-5 py-4 sm:flex-row sm:items-center"
      >
        <h2 id="home-hsk-jump-heading" className="text-xs font-bold tracking-wide text-[#575047]">
          按 HSK 3.0 等级直达字表
        </h2>
        <div className="flex flex-wrap gap-2">
          {dataIndex.levels.map((lvl) => (
            <button
              key={lvl.level}
              type="button"
              onClick={() => onSelectHskLevelFromHome(lvl.level)}
              className="hf-btn tabular-nums min-h-[36px] rounded-lg border border-[#DED2BF] bg-[#F8F5EE] px-3 py-1.5 text-xs font-semibold text-[#181614] hover:border-[#B43424] hover:bg-[#B43424] hover:text-white"
            >
              {lvl.level === 7 ? 'HSK 7–9 级' : `HSK ${lvl.level} 级`}
              <span className="ml-1 opacity-75">({lvl.loadedCount})</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
