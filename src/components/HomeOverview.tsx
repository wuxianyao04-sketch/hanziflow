import { useState } from 'react';
import {
  ArrowRight,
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
  cultureGalleryCount: number;
  cultureCharCount: number;
  userState: UserLearningState;
  onNavigate: (tab: AppTab) => void;
  onSelectHskLevelFromHome: (level: HskLevel) => void;
  onJumpToStudyChar?: (char: string, level: HskLevel) => void;
  onOpenGuide: () => void;
  onReplaySplash: () => void;
  t: UiDictionary;
}

interface SpecimenReading {
  pinyin: string;
  pos: string;
  word: string;
  meaning: string;
  example: string;
  examplePy: string;
}

interface ArchivalSpecimen {
  char: string;
  level: HskLevel;
  levelLabel: string;
  pinyinSummary: string;
  meta: string;
  readings: SpecimenReading[];
  rows: [string, string, string][];
}

const ARCHIVAL_SPECIMENS: ArchivalSpecimen[] = [
  {
    char: '差',
    level: 1,
    levelLabel: 'HSK 1',
    pinyinSummary: 'chà / chā / chāi',
    meta: '部首：工 · 笔画：9 画 · 多音字（3 音）',
    readings: [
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
    ],
    rows: [
      ['着', 'zhe / zháo', '上部同从「羊」头变体，下为「目」而非「工」'],
      ['茶', 'chá', '易混读音对照：差 chā/chà 与茶 chá 声调区别'],
      ['养', 'yǎng', '上同「羊」头，下部为「介」，表抚养、养护'],
    ],
  },
  {
    char: '和',
    level: 1,
    levelLabel: 'HSK 1',
    pinyinSummary: 'hé / huò',
    meta: '部首：口 · 笔画：8 画 · 构字：禾（表声）+ 口（吹笙应和）',
    readings: [
      {
        pinyin: 'hé',
        pos: '连 / 形',
        word: '和平',
        meaning: '连词“与”；温和、和谐',
        example: '我和室友周末常去学校旁边的公园散步。',
        examplePy: 'Wǒ hé shì yǒu zhōu mò cháng qù xué xiào páng biān de gōng yuán sàn bù.',
      },
      {
        pinyin: 'huò',
        pos: '动',
        word: '和面',
        meaning: '在粉状物中加水搅拌揉合',
        example: '奶奶正在厨房里和面，准备包饺子。',
        examplePy: 'Nǎi nai zhèng zài chú fáng lǐ huò miàn, zhǔn bèi bāo jiǎo zi.',
      },
    ],
    rows: [
      ['知', 'zhī', '左为「矢」非「禾」，指明辨认知'],
      ['合', 'hé', '同音不同形，表聚合、适合'],
      ['河', 'hé', '从「氵」表江河，与连词「和」区分'],
    ],
  },
  {
    char: '春',
    level: 1,
    levelLabel: 'HSK 1',
    pinyinSummary: 'chūn',
    meta: '部首：日 · 笔画：9 画 · 构字：草木萌芽于日光之下',
    readings: [
      {
        pinyin: 'chūn',
        pos: '名',
        word: '春天',
        meaning: '春季；一年的第一季',
        example: '春天的杭州特别暖和，湖边开满了花。',
        examplePy: 'Chūn tiān de Háng zhōu tè bié nuǎn huo, hú biān kāi mǎn le huā.',
      },
    ],
    rows: [
      ['看', 'kàn', '下部为「目」非「日」，表观看'],
      ['泰', 'tài', '下部为「氺」表安定通泰'],
      ['纯', 'chún', '平翘舌及声调对照：chūn 与 chún'],
    ],
  },
  {
    char: '辨',
    level: 6,
    levelLabel: 'HSK 6',
    pinyinSummary: 'biàn',
    meta: '部首：辛 · 笔画：16 画 · 构字：两辛之间以刀剖分',
    readings: [
      {
        pinyin: 'biàn',
        pos: '动',
        word: '分辨',
        meaning: '分别、判别、识别真伪',
        example: '结合部首和语境，就能很快分辨这两个形近字。',
        examplePy: 'Jié hé bù shǒu hé yǔ jìng, jiù néng hěn kuài fēn biàn zhè liǎng gè xíng jìn zì.',
      },
    ],
    rows: [
      ['辩', 'biàn', '中间为「讠」，用于辩论、辩解'],
      ['辫', 'biàn', '中间为「纟」，指发辫'],
      ['瓣', 'bàn', '中间为「瓜」，指花瓣、蒜瓣'],
    ],
  },
];

/**
 * Impeccable Archival Desk & Folio Home Portal (04-impeccable style):
 * - Zero eyebrows/kickers, heavy 2px sumi masthead divider
 * - Interactive left character index + right archival specimen sheet with brush-reveal clip-path
 * - De-cardified 3-column typographic navigation strip + clean HSK 1-9 hairline index
 */
export function HomeOverview({
  dataIndex,
  etymologyNodeCount,
  etymologyFamilyCount,
  cultureGalleryCount,
  cultureCharCount,
  userState,
  onNavigate,
  onSelectHskLevelFromHome,
  onJumpToStudyChar,
  onOpenGuide,
  onReplaySplash,
  t,
}: HomeOverviewProps) {
  const [specimenIdx, setSpecimenIdx] = useState(0);
  const [readingIdx, setReadingIdx] = useState(0);

  const streak = calculateStreak(userState.checkIns, userState.simulatedDaysOffset ?? 0);
  const vocabCount = Object.keys(userState.vocabulary).length;

  const activeSpecimen = ARCHIVAL_SPECIMENS[specimenIdx] ?? ARCHIVAL_SPECIMENS[0];
  const activeReading = activeSpecimen.readings[readingIdx] ?? activeSpecimen.readings[0];

  const handleSelectSpecimen = (idx: number) => {
    setSpecimenIdx(idx);
    setReadingIdx(0);
  };

  return (
    <div className="space-y-12 pb-16 pt-2">
      {/* Archival Masthead — Zero Eyebrows, 2px Sumi Bottom Rule */}
      <header className="archival-masthead flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="min-w-0 max-w-2xl">
          <h1 className="font-serif-cn text-3xl font-bold leading-[1.15] tracking-tight text-[#1A1D1B] sm:text-4xl lg:text-[42px]">
            {t.home.heroTitle}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4F5752] sm:text-base">
            面向国际中文学习者的典籍案头式汉字工作台：收录 HSK 1–9 级全量{' '}
            <span className="tabular-nums font-semibold text-[#1A1D1B]">
              {dataIndex.totalLoadedChars.toLocaleString('zh-CN')}
            </span>{' '}
            字、268 个多音字逐音释义、8,924 句生活例句与甲骨文至楷书五体演变。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex items-center gap-1.5 font-semibold text-[#1F4E43] underline decoration-[#1F4E43]/40 underline-offset-4 hover:decoration-[#1F4E43]"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>新手教学</span>
          </button>
          <button
            type="button"
            onClick={onReplaySplash}
            className="inline-flex items-center gap-1.5 font-semibold text-[#4F5752] underline decoration-[#DDD6C8] underline-offset-4 hover:text-[#1A1D1B] hover:decoration-[#1A1D1B]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>重播开幕</span>
          </button>
        </div>
      </header>

      {/* Main Archival Folio: Left Index + Actions | Right Specimen Sheet */}
      <section className="grid items-start gap-8 border-b border-[#DDD6C8] pb-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Index Column */}
        <aside className="space-y-6 lg:col-span-4" aria-label="精选示范字表">
          <div>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-xs font-semibold text-[#4F5752]">案头示范字目</span>
              <span className="tabular-nums text-xs text-[#4F5752]">点击右侧即刻展开</span>
            </div>
            <ul className="border-t border-[#DDD6C8]">
              {ARCHIVAL_SPECIMENS.map((item, idx) => {
                const active = idx === specimenIdx;
                return (
                  <li key={item.char}>
                    <button
                      type="button"
                      aria-current={active ? 'true' : undefined}
                      onClick={() => handleSelectSpecimen(idx)}
                      className={`grid w-full grid-cols-[42px_1fr_auto] items-baseline gap-2.5 border-b border-[#DDD6C8] px-2.5 py-3 text-left transition-colors duration-150 ${
                        active
                          ? 'bg-[#1F4E43] text-[#FAF8F3]'
                          : 'bg-transparent text-[#1A1D1B] hover:bg-[#1F4E43]/6'
                      }`}
                    >
                      <span className="font-hanzi text-2xl font-bold leading-none">
                        {item.char}
                      </span>
                      <span translate="no" className="truncate text-sm font-semibold">
                        {item.pinyinSummary}
                      </span>
                      <span
                        className={`tabular-nums text-xs ${
                          active ? 'text-[#D6E6E1]' : 'text-[#4F5752]'
                        }`}
                      >
                        {item.levelLabel}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Direct Actions */}
          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
            <button
              type="button"
              onClick={() => onNavigate('study')}
              className="hf-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[#1F4E43] px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] hover:bg-[#163A32]"
            >
              <span>开始汉字识记</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('etymology')}
              className="hf-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] border border-[#1A1D1B]/25 bg-[#FAF8F3] px-5 py-2.5 text-sm font-semibold text-[#1A1D1B] hover:border-[#1F4E43] hover:text-[#1F4E43]"
            >
              <span>探索五体字源</span>
            </button>
          </div>

          {/* Hard Fact Tabular Ledger */}
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#DDD6C8] pt-4 text-xs">
            <div>
              <dt className="text-[#4F5752]">HSK 3.0 词表</dt>
              <dd className="tabular-nums mt-0.5 font-serif-cn text-lg font-bold text-[#1A1D1B]">
                {dataIndex.totalLoadedChars.toLocaleString('zh-CN')} 字
              </dd>
            </div>
            <div>
              <dt className="text-[#4F5752]">多音字分音</dt>
              <dd className="tabular-nums mt-0.5 font-serif-cn text-lg font-bold text-[#1A1D1B]">
                268 字
              </dd>
            </div>
            <div>
              <dt className="text-[#4F5752]">生活化例句</dt>
              <dd className="tabular-nums mt-0.5 font-serif-cn text-lg font-bold text-[#1A1D1B]">
                8,924 句
              </dd>
            </div>
            <div>
              <dt className="text-[#4F5752]">多语种释义</dt>
              <dd className="tabular-nums mt-0.5 font-serif-cn text-lg font-bold text-[#1A1D1B]">
                6 语实时切换
              </dd>
            </div>
          </dl>
        </aside>

        {/* Right Archival Specimen Sheet */}
        <article
          aria-live="polite"
          className="folio-sheet p-5 sm:p-8 lg:col-span-8"
        >
          {/* Specimen Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD6C8] pb-5">
            <div className="flex min-w-0 items-center gap-4 sm:gap-6">
              <span
                key={activeSpecimen.char}
                className="brush-reveal font-hanzi shrink-0 text-7xl leading-none text-[#1A1D1B] sm:text-[88px]"
              >
                {activeSpecimen.char}
              </span>
              <div className="min-w-0">
                <p
                  translate="no"
                  className="text-xl font-bold text-[#A83324] sm:text-2xl"
                >
                  {activeSpecimen.pinyinSummary}
                </p>
                <p className="tabular-nums mt-1 text-xs leading-relaxed text-[#4F5752] sm:text-sm">
                  {activeSpecimen.meta}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => speakChinese(`${activeSpecimen.char}。${activeReading.example}`)}
              className="hf-btn inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-[6px] bg-[#1F4E43] px-4 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-[#163A32] sm:text-sm"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>朗读该字与例句</span>
            </button>
          </div>

          {/* Polyphone Reading Tabs (only when specimen has multiple readings) */}
          {activeSpecimen.readings.length > 1 && (
            <div
              role="tablist"
              aria-label={`切换「${activeSpecimen.char}」的不同读音`}
              className="mt-5 flex flex-wrap gap-2"
            >
              {activeSpecimen.readings.map((r, idx) => {
                const selected = idx === readingIdx;
                return (
                  <button
                    key={r.pinyin}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setReadingIdx(idx)}
                    className={`hf-btn inline-flex items-baseline gap-1.5 rounded-[6px] border px-3 py-1.5 text-xs font-semibold ${
                      selected
                        ? 'border-[#1F4E43] bg-[#1F4E43] text-[#FAF8F3]'
                        : 'border-[#DDD6C8] bg-[#F3EFE8] text-[#1A1D1B] hover:border-[#1F4E43]'
                    }`}
                  >
                    <span translate="no" className="text-sm font-bold">
                      {r.pinyin}
                    </span>
                    <span className={selected ? 'text-[#D6E6E1]' : 'text-[#4F5752]'}>
                      {r.word}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Everyday Example Quote */}
          <div className="mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-serif-cn text-base font-bold text-[#1A1D1B]">日常语境</h2>
              <span className="text-xs font-medium text-[#1F4E43]">
                {activeReading.pos} · {activeReading.word}（{activeReading.meaning}）
              </span>
            </div>
            <p className="font-serif-cn mt-2 text-lg leading-relaxed text-[#1A1D1B] sm:text-xl">
              {activeReading.example}
            </p>
            <p translate="no" className="mt-1 text-xs leading-relaxed text-[#4F5752] sm:text-sm">
              {activeReading.examplePy}
            </p>
          </div>

          {/* Archival Comparison Table */}
          <div className="mt-7">
            <h2 className="font-serif-cn text-base font-bold text-[#1A1D1B]">形近与易混对照</h2>
            <div className="mt-2 overflow-x-auto">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th className="w-16">对照字</th>
                    <th className="w-28">拼音</th>
                    <th>区分要点</th>
                  </tr>
                </thead>
                <tbody>
                  {activeSpecimen.rows.map(([ch, py, note]) => (
                    <tr key={ch}>
                      <td className="font-hanzi text-2xl font-bold text-[#1A1D1B]">{ch}</td>
                      <td translate="no" className="font-semibold text-[#A83324]">
                        {py}
                      </td>
                      <td className="text-[#4F5752]">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Direct Jump to Full Workbench */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 pt-1 text-xs sm:text-sm">
            <span className="text-[#4F5752]">
              可在识记工作台体验米字格笔顺描红、六语释义与人工核查评价
            </span>
            <button
              type="button"
              onClick={() =>
                onJumpToStudyChar
                  ? onJumpToStudyChar(activeSpecimen.char, activeSpecimen.level)
                  : onNavigate('study')
              }
              className="inline-flex items-center gap-1 font-semibold text-[#1F4E43] underline underline-offset-4 hover:text-[#163A32]"
            >
              <span>打开「{activeSpecimen.char}」完整字卡</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </article>
      </section>

      {/* De-Cardified 3-Column Editorial Partition Strip (Matches 04-impeccable .craft-notes) */}
      <section aria-labelledby="partitions-heading" className="space-y-6 border-b border-[#DDD6C8] pb-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="partitions-heading" className="font-serif-cn text-2xl font-bold text-[#1A1D1B]">
            三大核心学习分区
          </h2>
          <span className="text-sm text-[#4F5752]">识记、探源、自测全流程互通直达</span>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif-cn text-lg font-bold text-[#1A1D1B]">{t.nav.study}</h3>
                <span className="tabular-nums text-xs font-semibold text-[#A83324]">
                  {dataIndex.totalLoadedChars.toLocaleString('zh-CN')} 字
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#4F5752]">
                覆盖 HSK 1–9 级全量词表。每字配备米字格交互笔顺、多音字逐音释义、日常分义例句、形近字与易混读音对照表，支持六语实时切换。
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('study')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F4E43] underline underline-offset-4 hover:text-[#163A32]"
              >
                <span>进入汉字识记</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif-cn text-lg font-bold text-[#1A1D1B]">{t.nav.etymology}</h3>
                <span className="tabular-nums text-xs font-semibold text-[#1F4E43]">
                  {cultureGalleryCount} 展厅 · {cultureCharCount} 文化字
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#4F5752]">
                以 {cultureGalleryCount} 大传统文化微展厅串起 {cultureCharCount} 个精选汉字，融合 {etymologyFamilyCount} 组（{etymologyNodeCount} 字）60fps 五体连续演变剧场与全库 3,000 字六书部件溯源。
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('etymology')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F4E43] underline underline-offset-4 hover:text-[#163A32]"
              >
                <span>进入字源探索</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif-cn text-lg font-bold text-[#1A1D1B]">{t.nav.quiz}</h3>
                <span className="tabular-nums text-xs font-semibold text-[#8A5E14]">
                  生词 {vocabCount} · 连续 {streak} 天
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#4F5752]">
                生词本优先过关与 7 天周期复现复习，结合汉字部件拼装、看图选字、五体时间轴集卡三款互动练习，巩固记忆闭环。
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F4E43] underline underline-offset-4 hover:text-[#163A32]"
              >
                <span>进入自我检测</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HSK 1–9 Hairline Quick-Jump Index */}
      <section aria-labelledby="hsk-quickjump-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="hsk-quickjump-heading" className="font-serif-cn text-lg font-bold text-[#1A1D1B]">
            按 HSK 3.0 等级直达识记
          </h2>
          <span className="tabular-nums text-xs text-[#4F5752]">
            已掌握 {userState.learnedChars.length} / {dataIndex.totalLoadedChars.toLocaleString('zh-CN')} 字
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {dataIndex.levels.map((lvl) => (
            <button
              key={lvl.level}
              type="button"
              onClick={() => onSelectHskLevelFromHome(lvl.level)}
              className="hf-btn flex items-baseline justify-between rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] px-3.5 py-2.5 text-left hover:border-[#1F4E43] hover:bg-[#1F4E43] hover:text-[#FAF8F3] group"
            >
              <span className="text-xs font-bold text-[#1A1D1B] group-hover:text-[#FAF8F3]">
                {lvl.level === 7 ? 'HSK 7–9' : `HSK ${lvl.level}`}
              </span>
              <span className="tabular-nums text-[11px] font-medium text-[#4F5752] group-hover:text-[#D6E6E1]">
                {lvl.loadedCount} 字
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
