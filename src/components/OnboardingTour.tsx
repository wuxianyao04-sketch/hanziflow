import { useState } from 'react';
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
  onComplete: (target?: { tab: AppTab; studyMode?: 'hsk' | 'scene' }) => void;
}

export function OnboardingTour({
  language,
  uiMode,
  onLanguageChange,
  onUiModeChange,
  onComplete,
}: OnboardingTourProps) {
  const [step, setStep] = useState(0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="First-time Onboarding Guide"
    >
      <div className="animate-fade-up relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#E2D6C3] bg-[#FFFDF9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFE7DB] bg-[#FAF4E8] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="seal-stamp flex h-8 w-8 items-center justify-center rounded-lg text-white">
              <span className="font-hanzi text-lg font-bold">墨</span>
            </div>
            <div>
              <h2 className="font-serif-cn text-base font-bold text-[#1F1D1A]">
                初次见面 · 新手引导教学
              </h2>
              <p className="text-[11px] text-[#7A7064]">Quick Guide · 3 步开启汉字学习</p>
            </div>
          </div>

          <button
            onClick={() => onComplete()}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-[#7A7064] transition hover:bg-[#EFE6D7] hover:text-[#1F1D1A]"
          >
            <span>跳过 · Skip</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B83B2A]/10 px-3 py-1 text-xs font-semibold text-[#9E2A1B]">
                  <Globe className="h-3.5 w-3.5" />
                  <span>第 1 步 · 选择母语释义与界面模式</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#1F1D1A]">
                  选择你熟悉的释义语言
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#665E54]">
                  默认保留<strong>中文主界面 + 双语操作提示</strong>，生词释义与情景翻译随下方语言实时切换。
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {LANGUAGES.map((lang) => {
                  const selected = lang.code === language;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => onLanguageChange(lang.code)}
                      className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition ${
                        selected
                          ? 'border-[#B83B2A] bg-[#B83B2A]/8 ring-1 ring-[#B83B2A]'
                          : 'border-[#E6DDD0] bg-[#FAF7F1] hover:border-[#CBBBA4]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-lg">{lang.flag}</span>
                        <span className="text-sm font-bold text-[#1F1D1A]">{lang.nativeName}</span>
                      </span>
                      {selected && <CheckCircle2 className="h-4 w-4 text-[#B83B2A]" />}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  onClick={() => onUiModeChange('immersive-zh')}
                  className={`rounded-xl border p-3 text-left transition ${
                    uiMode === 'immersive-zh'
                      ? 'border-[#B83B2A] bg-[#FAF6EE] ring-1 ring-[#B83B2A]/50'
                      : 'border-[#E5DAC8] bg-[#FFFDF9]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#1F1D1A]">中文主界面 + 双语提示（推荐）</div>
                  <div className="mt-0.5 text-[11px] text-[#756B5F]">Chinese UI + localized glosses</div>
                </button>
                <button
                  onClick={() => onUiModeChange('localized')}
                  className={`rounded-xl border p-3 text-left transition ${
                    uiMode === 'localized'
                      ? 'border-[#2F6F5E] bg-[#FAF6EE] ring-1 ring-[#2F6F5E]/50'
                      : 'border-[#E5DAC8] bg-[#FFFDF9]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#1F1D1A]">全母语界面 / Full Localized</div>
                  <div className="mt-0.5 text-[11px] text-[#756B5F]">Translate all buttons & menus</div>
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F6F5E]/12 px-3 py-1 text-xs font-semibold text-[#235648]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>第 2 步 · 认识三大分区与闭环动线</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#1F1D1A]">
                  识记 → 探源 → 自测，一键互通
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="text-xs font-bold text-[#B83B2A]">1. 汉字识记</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#524B42]">
                    HSK 1–9 级全部 3,000 字、生活场景对话、米字格笔顺描红，以及形近/平翘舌/前后鼻音对比。
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="text-xs font-bold text-[#2F6F5E]">2. 字源探索</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#524B42]">
                    16 大部件字族关联图谱，拖动滑块 60fps 丝滑观看甲骨文到楷书演变，浏览文化知识卡。
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="text-xs font-bold text-[#9B6D1B]">3. 自我检测</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#524B42]">
                    生词本百词斩过关与 7 天复现复习，还有拼字、看图选字、时间轴集卡三大趣味游戏。
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C28C2C]/15 px-3 py-1 text-xs font-semibold text-[#8E5B13]">
                  <Flame className="h-3.5 w-3.5" />
                  <span>第 3 步 · 选择起点直接开始</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#1F1D1A]">
                  想先体验哪个分区？
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <button
                  onClick={() => onComplete({ tab: 'study', studyMode: 'hsk' })}
                  className="group rounded-2xl border border-[#E5DAC8] bg-[#FAF6EE] p-4 text-left transition hover:border-[#B83B2A] hover:bg-white"
                >
                  <BookOpen className="h-5 w-5 text-[#B83B2A]" />
                  <h4 className="mt-2.5 text-sm font-bold text-[#1F1D1A]">汉字识记 · HSK 1–9</h4>
                  <p className="mt-1 text-xs text-[#665E54]">按等级或生活场景认读与描红</p>
                </button>

                <button
                  onClick={() => onComplete({ tab: 'etymology' })}
                  className="group rounded-2xl border border-[#E5DAC8] bg-[#FAF6EE] p-4 text-left transition hover:border-[#2F6F5E] hover:bg-white"
                >
                  <Compass className="h-5 w-5 text-[#2F6F5E]" />
                  <h4 className="mt-2.5 text-sm font-bold text-[#1F1D1A]">字源探索 · 演变图谱</h4>
                  <p className="mt-1 text-xs text-[#665E54]">体验 60fps 五体丝滑变形与文化卡</p>
                </button>

                <button
                  onClick={() => onComplete({ tab: 'quiz' })}
                  className="group rounded-2xl border border-[#E5DAC8] bg-[#FAF6EE] p-4 text-left transition hover:border-[#C28C2C] hover:bg-white"
                >
                  <Flame className="h-5 w-5 text-[#9B6D1B]" />
                  <h4 className="mt-2.5 text-sm font-bold text-[#1F1D1A]">自我检测 · 趣味游戏</h4>
                  <p className="mt-1 text-xs text-[#665E54]">生词过关、拼字与时间轴集卡</p>
                </button>
              </div>
            </div>
          )}

          <div className="mt-7 flex items-center justify-between border-t border-[#EFE7DB] pt-4">
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  onClick={() => setStep(i)}
                  className={`h-2 rounded-full transition-all ${
                    step === i ? 'w-6 bg-[#B83B2A]' : 'w-2 bg-[#DDD2C0]'
                  }`}
                  aria-label={`Step ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              {step > 0 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#DDD2C0] bg-[#FAF6EE] px-4 py-2 text-xs font-semibold text-[#4A433B] hover:bg-[#EFE6D7]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>上一步</span>
                </button>
              )}

              {step < 2 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#B83B2A] px-5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#9C2E1F]"
                >
                  <span>下一步</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => onComplete({ tab: 'home' })}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#1F1D1A] px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#3A352E]"
                >
                  <span>进入首页</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
