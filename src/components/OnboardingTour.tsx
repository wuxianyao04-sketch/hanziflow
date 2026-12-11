import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  Globe,
  Sparkles,
  X,
} from 'lucide-react';
import type { AppTab, LangCode, UiMode } from '../types/hanzi';
import { LANGUAGES } from '../i18n/translations';

interface OnboardingTourProps {
  language: LangCode;
  uiMode: UiMode;
  onLanguageChange: (lang: LangCode) => void;
  onUiModeChange: (mode: UiMode) => void;
  onComplete: (target?: { tab: AppTab }) => void;
}

export function OnboardingTour({
  language,
  uiMode,
  onLanguageChange,
  onUiModeChange,
  onComplete,
}: OnboardingTourProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181614]/55 p-4 backdrop-blur-xs overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onComplete();
      }}
    >
      <div className="animate-fade-up relative max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-[#DFD4C2] bg-[#FFFDF9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#ECE3D5] bg-[#F8F5EE] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="seal-stamp flex h-8 w-8 items-center justify-center rounded-lg text-white">
              <span className="font-hanzi text-lg font-bold" aria-hidden="true">墨</span>
            </div>
            <div>
              <h2 id="onboarding-dialog-title" className="font-serif-cn text-base font-bold text-[#181614]">
                初次见面 · 新手引导教学
              </h2>
              <p className="text-[11px] text-[#665E54]">Quick Guide · 3 步开启汉字学习</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onComplete()}
            className="hf-btn inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-[#575047] hover:bg-[#ECE3D5] hover:text-[#181614]"
          >
            <span>跳过 · Skip</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B43424]/10 px-3 py-1 text-xs font-semibold text-[#98291B]">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>第 1 步 · 选择母语释义与界面模式</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#181614]">
                  选择你熟悉的释义语言
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#575047]">
                  默认保留<strong>中文主界面 + 双语操作提示</strong>，生词释义与例句翻译随下方语言实时切换。
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {LANGUAGES.map((lang) => {
                  const selected = lang.code === language;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onLanguageChange(lang.code)}
                      className={`hf-btn flex items-center justify-between rounded-xl border px-3.5 py-3 text-left ${
                        selected
                          ? 'border-[#B43424] bg-[#B43424]/8 ring-1 ring-[#B43424]'
                          : 'border-[#E4DACA] bg-[#F8F5EE] hover:border-[#CBBBA4]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-lg" aria-hidden="true">{lang.flag}</span>
                        <span className="text-sm font-bold text-[#181614]">{lang.nativeName}</span>
                      </span>
                      {selected && <CheckCircle2 className="h-4 w-4 text-[#B43424]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  aria-pressed={uiMode === 'immersive-zh'}
                  onClick={() => onUiModeChange('immersive-zh')}
                  className={`hf-btn rounded-xl border p-3 text-left ${
                    uiMode === 'immersive-zh'
                      ? 'border-[#B43424] bg-[#F8F5EE] ring-1 ring-[#B43424]/50'
                      : 'border-[#E4DACA] bg-[#FFFDF9]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#181614]">中文主界面 + 双语提示（推荐）</div>
                  <div className="mt-0.5 text-[11px] text-[#665E54]">Chinese UI + localized glosses</div>
                </button>
                <button
                  type="button"
                  aria-pressed={uiMode === 'localized'}
                  onClick={() => onUiModeChange('localized')}
                  className={`hf-btn rounded-xl border p-3 text-left ${
                    uiMode === 'localized'
                      ? 'border-[#245F50] bg-[#F8F5EE] ring-1 ring-[#245F50]/50'
                      : 'border-[#E4DACA] bg-[#FFFDF9]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#181614]">全母语界面 / Full Localized</div>
                  <div className="mt-0.5 text-[11px] text-[#665E54]">Translate all buttons & menus</div>
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#245F50]/12 px-3 py-1 text-xs font-semibold text-[#1D4E41]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>第 2 步 · 认识三大分区与闭环动线</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#181614]">
                  识记 → 探源 → 自测，一键互通
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E4DACA] bg-[#F8F5EE] p-4">
                  <div className="text-xs font-bold text-[#B43424]">1. 汉字识记</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#575047]">
                    HSK 1–9 级全部 3,000 字、268 组多音字逐音释义、8,924 条日常例句、米字格描红与形音辨析。
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DACA] bg-[#F8F5EE] p-4">
                  <div className="text-xs font-bold text-[#245F50]">2. 字源探索</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#575047]">
                    16 大部件字族关联图谱，拖动滑块 60fps 丝滑观看甲骨文到楷书演变，浏览文化知识卡。
                  </p>
                </div>
                <div className="rounded-xl border border-[#E4DACA] bg-[#F8F5EE] p-4">
                  <div className="text-xs font-bold text-[#9A6B19]">3. 自我检测</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#575047]">
                    生词本过关与 7 天复现复习，还有拼字、看图选字、时间轴集卡三大趣味游戏。
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9A6B19]/15 px-3 py-1 text-xs font-semibold text-[#7A5311]">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>第 3 步 · 选择起点直接开始</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#181614]">
                  想先体验哪个分区？
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => onComplete({ tab: 'study' })}
                  className="hf-card-link group rounded-xl border border-[#E4DACA] bg-[#F8F5EE] p-4 text-left hover:border-[#B43424] hover:bg-white"
                >
                  <BookOpen className="h-5 w-5 text-[#B43424]" aria-hidden="true" />
                  <h4 className="mt-2.5 text-sm font-bold text-[#181614]">汉字识记 · HSK 1–9</h4>
                  <p className="mt-1 text-xs text-[#575047]">按 HSK 1–9 分级认读、描红与辨析</p>
                </button>

                <button
                  type="button"
                  onClick={() => onComplete({ tab: 'etymology' })}
                  className="hf-card-link group rounded-xl border border-[#E4DACA] bg-[#F8F5EE] p-4 text-left hover:border-[#245F50] hover:bg-white"
                >
                  <Compass className="h-5 w-5 text-[#245F50]" aria-hidden="true" />
                  <h4 className="mt-2.5 text-sm font-bold text-[#181614]">字源探索 · 演变图谱</h4>
                  <p className="mt-1 text-xs text-[#575047]">体验 60fps 五体丝滑变形与文化卡</p>
                </button>

                <button
                  type="button"
                  onClick={() => onComplete({ tab: 'quiz' })}
                  className="hf-card-link group rounded-xl border border-[#E4DACA] bg-[#F8F5EE] p-4 text-left hover:border-[#9A6B19] hover:bg-white"
                >
                  <Flame className="h-5 w-5 text-[#9A6B19]" aria-hidden="true" />
                  <h4 className="mt-2.5 text-sm font-bold text-[#181614]">自我检测 · 趣味游戏</h4>
                  <p className="mt-1 text-xs text-[#575047]">生词过关、拼字与时间轴集卡</p>
                </button>
              </div>
            </div>
          )}

          <div className="mt-7 flex items-center justify-between border-t border-[#ECE3D5] pt-4">
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setStep(i)}
                  className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                    step === i ? 'w-6 bg-[#B43424]' : 'w-2 bg-[#DDD2C0]'
                  }`}
                  aria-label={`第 ${i + 1} 步`}
                  aria-current={step === i ? 'step' : undefined}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="hf-btn inline-flex items-center gap-1 rounded-xl border border-[#DDD1BE] bg-[#F8F5EE] px-4 py-2 text-xs font-semibold text-[#2F2A24] hover:bg-[#ECE3D5]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>上一步</span>
                </button>
              )}

              {step < 2 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="hf-btn inline-flex items-center gap-1 rounded-xl bg-[#B43424] px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#98291B]"
                >
                  <span>下一步</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onComplete({ tab: 'home' })}
                  className="hf-btn inline-flex items-center gap-1 rounded-xl bg-[#181614] px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#2F2A24]"
                >
                  <span>进入首页</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
