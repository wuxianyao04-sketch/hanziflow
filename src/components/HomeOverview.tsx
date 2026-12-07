import { useRef, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Compass,
  Database,
  Download,
  Flame,
  Layers,
  Sparkles,
  Upload,
} from 'lucide-react';
import type { AppTab, DataIndex, HskLevel, UserLearningState } from '../types/hanzi';
import type { UiDictionary } from '../i18n/translations';
import { calculateStreak, validateImportedState } from '../services/storage';

interface HomeOverviewProps {
  dataIndex: DataIndex;
  userState: UserLearningState;
  onNavigate: (tab: AppTab) => void;
  onSelectHskLevelFromHome: (level: HskLevel) => void;
  onOpenGuide: () => void;
  onReplaySplash: () => void;
  onImportState: (next: UserLearningState) => void;
  t: UiDictionary;
}

export function HomeOverview({
  dataIndex,
  userState,
  onNavigate,
  onSelectHskLevelFromHome,
  onOpenGuide,
  onReplaySplash,
  onImportState,
  t,
}: HomeOverviewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const streak = calculateStreak(userState.checkIns);
  const vocabCount = Object.keys(userState.vocabulary).length;
  const learnedCount = userState.learnedChars.length;

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(userState, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hanziflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const valid = validateImportedState(parsed);
      if (!valid) {
        setImportFeedback({ ok: false, msg: t.home.importError });
        return;
      }
      onImportState(valid);
      setImportFeedback({ ok: true, msg: t.home.importSuccess });
    } catch {
      setImportFeedback({ ok: false, msg: t.home.importError });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="animate-fade-up space-y-10 pb-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E5DAC8] bg-gradient-to-br from-[#FFFDF9] via-[#FAF4E8] to-[#F3E9D8] p-6 shadow-sm sm:p-10">
        {/* Decorative Watermark Characters */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-8 select-none font-hanzi text-[180px] leading-none text-[#B83B2A]/[0.06] sm:text-[240px]"
        >
          字
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-28 hidden select-none font-hanzi text-[120px] leading-none text-[#2F6F5E]/[0.06] lg:block"
        >
          源
        </div>

        <div className="relative max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#B83B2A]/25 bg-[#B83B2A]/8 px-3.5 py-1 text-xs font-semibold text-[#9E2A1B]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.brand.badge}</span>
          </div>

          <h1 className="font-serif-cn text-2xl font-bold leading-snug tracking-tight text-[#1F1D1A] sm:text-4xl sm:leading-tight">
            {t.home.heroTitle}
          </h1>

          <p className="text-sm leading-relaxed text-[#574F45] sm:text-base">
            {t.home.heroDesc}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onNavigate('study')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B83B2A] px-5 py-3 text-sm font-semibold text-[#FFFDF9] shadow-sm transition hover:bg-[#9B2D1E]"
            >
              <BookOpen className="h-4 w-4" />
              <span>{t.home.startLearning}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('etymology')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#2F6F5E]/30 bg-[#2F6F5E]/10 px-5 py-3 text-sm font-semibold text-[#235648] transition hover:bg-[#2F6F5E]/18"
            >
              <Compass className="h-4 w-4" />
              <span>{t.home.exploreEtymology}</span>
            </button>
            <button
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D7C9B4] bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-[#332E28] transition hover:border-[#B83B2A]/40 hover:bg-[#FAF4EA]"
            >
              <Flame className="h-4 w-4 text-[#C28C2C]" />
              <span>{t.home.startCheckIn}</span>
            </button>
            <button
              onClick={onOpenGuide}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-3 text-xs font-semibold text-[#6A6054] transition hover:bg-[#EFE6D8] hover:text-[#1F1D1A]"
            >
              <span>新手教学引导</span>
            </button>
            <button
              onClick={onReplaySplash}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-3 text-xs font-semibold text-[#8A7D6D] transition hover:bg-[#EFE6D8] hover:text-[#B83B2A]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>重播开幕</span>
            </button>
          </div>
        </div>
      </section>

      {/* Recommended Closed-Loop Learning Flow Strip */}
      <section className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif-cn text-base font-bold text-[#1F1D1A]">
            推荐学习动线 · 以「木」为例的四步闭环
          </h2>
          <span className="text-xs text-[#7A7064]">各模块一键互通，点击任意步骤立即体验</span>
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <button
            onClick={() => onNavigate('study')}
            className="flex items-center gap-3 rounded-xl border border-[#EAE1D4] bg-[#FAF7F1] p-3 text-left transition hover:border-[#B83B2A]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B83B2A] text-xs font-bold text-white">
              1
            </span>
            <div>
              <div className="text-xs font-bold text-[#1F1D1A]">识记「木」· 笔顺与情景</div>
              <div className="text-[11px] text-[#6E655A]">听双速读音 · 米字格描红</div>
            </div>
          </button>
          <button
            onClick={() => onNavigate('etymology')}
            className="flex items-center gap-3 rounded-xl border border-[#EAE1D4] bg-[#FAF7F1] p-3 text-left transition hover:border-[#2F6F5E]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2F6F5E] text-xs font-bold text-white">
              2
            </span>
            <div>
              <div className="text-xs font-bold text-[#1F1D1A]">探源演变 · 联学「林·森」</div>
              <div className="text-[11px] text-[#6E655A]">五体演变 · 部件图谱跳转</div>
            </div>
          </button>
          <button
            onClick={() => onNavigate('quiz')}
            className="flex items-center gap-3 rounded-xl border border-[#EAE1D4] bg-[#FAF7F1] p-3 text-left transition hover:border-[#C28C2C]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C28C2C] text-xs font-bold text-white">
              3
            </span>
            <div>
              <div className="text-xs font-bold text-[#1F1D1A]">趣味拼字与看图辨字</div>
              <div className="text-[11px] text-[#6E655A]">木+木=林 · 集汉字收藏卡</div>
            </div>
          </button>
          <button
            onClick={() => onNavigate('quiz')}
            className="flex items-center gap-3 rounded-xl border border-[#EAE1D4] bg-[#FAF7F1] p-3 text-left transition hover:border-[#2B4C7E]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2B4C7E] text-xs font-bold text-white">
              4
            </span>
            <div>
              <div className="text-xs font-bold text-[#1F1D1A]">生词过关 & 7 天复现</div>
              <div className="text-[11px] text-[#6E655A]">错字自动收录 · 科学巩固</div>
            </div>
          </button>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#70675C]">
            <span>{t.home.statsLearned}</span>
            <CheckCircle2 className="h-4 w-4 text-[#2F6F5E]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-[#1F1D1A]">{learnedCount}</span>
            <span className="text-xs text-[#7A7165]">/ {dataIndex.totalLoadedChars} {t.home.charsUnit}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#70675C]">
            <span>{t.home.statsVocab}</span>
            <BookMarked className="h-4 w-4 text-[#B83B2A]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-[#1F1D1A]">{vocabCount}</span>
            <span className="text-xs text-[#7A7165]">{t.home.charsUnit}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#70675C]">
            <span>{t.home.statsStreak}</span>
            <Flame className="h-4 w-4 text-[#C28C2C]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-[#1F1D1A]">{streak}</span>
            <span className="text-xs text-[#7A7165]">{t.home.daysUnit}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#70675C]">
            <span>{t.home.statsBank}</span>
            <Layers className="h-4 w-4 text-[#2B4C7E]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-[#1F1D1A]">{dataIndex.totalLoadedChars}</span>
            <span className="text-xs text-[#7A7165]">/ {dataIndex.totalTargetChars} {t.home.charsUnit}</span>
          </div>
        </div>
      </section>

      {/* Three Core Modules */}
      <section className="space-y-4">
        <h2 className="font-serif-cn text-xl font-bold text-[#1F1D1A]">{t.home.modulesHeading}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {/* Module 1 */}
          <button
            onClick={() => onNavigate('study')}
            className="group flex flex-col justify-between rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-6 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#B83B2A]/45 hover:shadow-md"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B83B2A]/10 text-[#B83B2A]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#B83B2A]/10 px-2.5 py-1 text-xs font-medium text-[#9E2A1B]">
                  {t.home.module1Tag}
                </span>
              </div>
              <h3 className="font-serif-cn text-lg font-bold text-[#1F1D1A]">{t.home.module1Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C554B]">{t.home.module1Desc}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B83B2A]">
              <span>{t.home.startLearning}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Module 2 */}
          <button
            onClick={() => onNavigate('etymology')}
            className="group flex flex-col justify-between rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-6 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#2F6F5E]/45 hover:shadow-md"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2F6F5E]/10 text-[#2F6F5E]">
                  <Compass className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#2F6F5E]/10 px-2.5 py-1 text-xs font-medium text-[#24584A]">
                  {t.home.module2Tag}
                </span>
              </div>
              <h3 className="font-serif-cn text-lg font-bold text-[#1F1D1A]">{t.home.module2Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C554B]">{t.home.module2Desc}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F6F5E]">
              <span>{t.home.exploreEtymology}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Module 3 */}
          <button
            onClick={() => onNavigate('quiz')}
            className="group flex flex-col justify-between rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-6 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#C28C2C]/50 hover:shadow-md"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C28C2C]/14 text-[#9B6D1B]">
                  <Flame className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#C28C2C]/14 px-2.5 py-1 text-xs font-medium text-[#8C6115]">
                  {t.home.module3Tag}
                </span>
              </div>
              <h3 className="font-serif-cn text-lg font-bold text-[#1F1D1A]">{t.home.module3Title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C554B]">{t.home.module3Desc}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B6D1B]">
              <span>{t.home.startCheckIn}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </section>

      {/* HSK 3.0 3000-Char Full Matrix */}
      <section className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif-cn text-lg font-bold text-[#1F1D1A]">
              HSK 3.0 全量 1–9 级字库（全部 3,000 字已上线）
            </h2>
            <p className="mt-1 text-sm text-[#635B51]">
              严格对标《国际中文教育中文水平等级标准》，按等级分片按需加载，点击任意等级直接进入学习。
            </p>
          </div>
          <span className="self-start rounded-full border border-[#2F6F5E]/30 bg-[#2F6F5E]/10 px-3 py-1 text-xs font-bold text-[#235648] sm:self-auto">
            已全面上线 {dataIndex.totalLoadedChars} / {dataIndex.totalTargetChars} 字
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {dataIndex.levels.map((lvl) => {
            const ready = lvl.status === 'ready';
            const pct = Math.round((lvl.loadedCount / lvl.totalStandardCount) * 100);
            return (
              <button
                key={lvl.level}
                onClick={() => onSelectHskLevelFromHome(lvl.level)}
                className={`rounded-xl border p-3 text-left transition hover:-translate-y-0.5 ${
                  ready
                    ? 'border-[#2F6F5E]/40 bg-[#2F6F5E]/[0.06] hover:border-[#2F6F5E] hover:bg-[#2F6F5E]/12'
                    : 'border-[#EAE2D6] bg-[#FAF7F2] opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1F1D1A]">
                    {lvl.level === 7 ? t.common.hsk79 : t.common.hskLevel.replace('{n}', String(lvl.level))}
                  </span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                      ready ? 'bg-[#2F6F5E] text-white' : 'bg-[#E5DDD0] text-[#6E665C]'
                    }`}
                  >
                    {ready ? t.study.levelReady : t.study.levelExpanding}
                  </span>
                </div>
                <div className="mt-2 text-xs text-[#6B6358]">
                  {lvl.loadedCount} / {lvl.totalStandardCount}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E8DFD2]">
                  <div
                    className={`h-full rounded-full ${ready ? 'bg-[#2F6F5E]' : 'bg-[#C9BFA9]'}`}
                    style={{ width: `${Math.max(pct, ready ? 100 : 8)}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Storage Abstraction & Backup Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5DAC8] bg-[#F5EFE4]/80 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2B4C7E]/12 text-[#2B4C7E]">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#1F1D1A]">{t.home.storageBannerTitle}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#625A50]">{t.home.storageBannerDesc}</p>
            {importFeedback && (
              <p
                className={`mt-1.5 text-xs font-medium ${
                  importFeedback.ok ? 'text-[#2F6F5E]' : 'text-[#B83B2A]'
                }`}
              >
                {importFeedback.msg}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#332E28] transition hover:border-[#B83B2A]/40"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.home.exportData}</span>
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#332E28] transition hover:border-[#2F6F5E]/40"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>{t.home.importData}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleImportFile}
          />
        </div>
      </section>
    </div>
  );
}
