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
  onComplete: (target?: { tab: AppTab; studyMode?: 'core50' | 'hsk' | 'scene' }) => void;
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
        {/* Top Accent Strip */}
        <div className="flex items-center justify-between border-b border-[#EFE7DB] bg-[#FAF4E8] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="seal-stamp flex h-8 w-8 items-center justify-center rounded-lg text-white">
              <span className="font-hanzi text-lg font-bold">墨</span>
            </div>
            <div>
              <h2 className="font-serif-cn text-base font-bold text-[#1F1D1A]">
                初次见面 · 新手引导教学
              </h2>
              <p className="text-[11px] text-[#7A7064]">Quick Guide · 3 步开启高效汉字学习</p>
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

        {/* Body Content */}
        <div className="p-6 sm:p-7">
          {/* STEP 0: Language & UI Mode Picker */}
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B83B2A]/10 px-3 py-1 text-xs font-semibold text-[#9E2A1B]">
                  <Globe className="h-3.5 w-3.5" />
                  <span>第 1 步 / Step 1 · 选择你的母语释义与界面模式</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#1F1D1A]">
                  选择你熟悉的释义语言
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#665E54]">
                  默认保留<strong>中文主界面 + 双语操作提示</strong>，帮你沉浸在中文环境，生词释义与例句翻译随下方所选母语实时切换。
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

              <div className="rounded-2xl border border-[#EAE1D4] bg-[#FAF6EE] p-3.5">
                <div className="text-xs font-bold text-[#5E554A]">界面显示模式 / Interface Mode</div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <button
                    onClick={() => onUiModeChange('immersive-zh')}
                    className={`rounded-xl border p-2.5 text-left transition ${
                      uiMode === 'immersive-zh'
                        ? 'border-[#B83B2A] bg-white ring-1 ring-[#B83B2A]/50'
                        : 'border-[#E5DAC8] bg-[#FFFDF9]/70'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#1F1D1A]">中文主界面 + 双语提示（推荐）</div>
                    <div className="mt-0.5 text-[11px] text-[#756B5F]">
                      Chinese UI with bilingual hints & localized glosses
                    </div>
                  </button>
                  <button
                    onClick={() => onUiModeChange('localized')}
                    className={`rounded-xl border p-2.5 text-left transition ${
                      uiMode === 'localized'
                        ? 'border-[#2F6F5E] bg-white ring-1 ring-[#2F6F5E]/50'
                        : 'border-[#E5DAC8] bg-[#FFFDF9]/70'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#1F1D1A]">全母语界面 / Full Localized UI</div>
                    <div className="mt-0.5 text-[11px] text-[#756B5F]">
                      Translate all menus and buttons into your language
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 1: Learning Loop Walkthrough */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F6F5E]/12 px-3 py-1 text-xs font-semibold text-[#235648]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>第 2 步 / Step 2 · 认识「四步闭环学习动线」</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#1F1D1A]">
                  每个汉字怎么学最有效？
                </h3>
                <p className="mt-1 text-xs text-[#665E54]">
                  以「木」为例，所有模块已打通一键流转，不再需要来回翻找菜单：
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#B83B2A]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B83B2A] text-[11px] text-white">
                      1
                    </span>
                    <span>选字与听写 · Study & Trace</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#524B42]">
                    按<strong>50 标杆字、生活场景或 HSK 1–9 级（3000 字）</strong>选字；听双速读音、在米字格动画描红、看动态意象图与情景对话。
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2F6F5E]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2F6F5E] text-[11px] text-white">
                      2
                    </span>
                    <span>探字源与联字族 · Origins</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#524B42]">
                    在详情页一键进入字源探索，观看甲骨文→楷书演变，从「木」点击图谱延伸学习「林、森、休」，阅读文化知识卡。
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2B4C7E]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2B4C7E] text-[11px] text-white">
                      3
                    </span>
                    <span>辨音辨形 · Contrasts</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#524B42]">
                    遇到易混字直接并排对比：<strong>形近字</strong>（日/目、已/己）与<strong>平翘舌/前后鼻音</strong>（四/是、神/升），一键交替听读。
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#9B6D1B]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C28C2C] text-[11px] text-white">
                      4
                    </span>
                    <span>自测游戏与 7 天复现 · Retain</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#524B42]">
                    易忘字一键入「生词本」百词斩式优先过关，通过后 7 天自动复现；还能玩拼字、看图选字和时间轴集卡！
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Pick Your Starting Path */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C28C2C]/15 px-3 py-1 text-xs font-semibold text-[#8E5B13]">
                  <Flame className="h-3.5 w-3.5" />
                  <span>第 3 步 / Step 3 · 选择你的专属起点</span>
                </span>
                <h3 className="mt-3 font-serif-cn text-xl font-bold text-[#1F1D1A]">
                  想从哪里开始今天的第一课？
                </h3>
                <p className="mt-1 text-xs text-[#665E54]">
                  点击任意卡片立即进入，之后可随时通过顶部「新手引导」按钮重看本教学。
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <button
                  onClick={() => onComplete({ tab: 'study', studyMode: 'core50' })}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5DAC8] bg-[#FAF6EE] p-4 text-left transition hover:border-[#B83B2A] hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B83B2A]/12 text-[#B83B2A]">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <h4 className="mt-3 text-sm font-bold text-[#1F1D1A]">初学推荐 · 50 标杆字</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#665E54]">
                      精选高频基础字 + 校园/饮食情景对话，新手最易上手
                    </p>
                  </div>
                  <span className="mt-3 text-xs font-bold text-[#B83B2A] group-hover:underline">
                    立刻进入 →
                  </span>
                </button>

                <button
                  onClick={() => onComplete({ tab: 'etymology' })}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5DAC8] bg-[#FAF6EE] p-4 text-left transition hover:border-[#2F6F5E] hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2F6F5E]/12 text-[#2F6F5E]">
                      <Compass className="h-5 w-5" />
                    </div>
                    <h4 className="mt-3 text-sm font-bold text-[#1F1D1A]">文化探索 · 字源演变</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#665E54]">
                      从「木-林-森」看五体演变图谱与春节「福」字文化卡
                    </p>
                  </div>
                  <span className="mt-3 text-xs font-bold text-[#2F6F5E] group-hover:underline">
                    探索字源 →
                  </span>
                </button>

                <button
                  onClick={() => onComplete({ tab: 'study', studyMode: 'hsk' })}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5DAC8] bg-[#FAF6EE] p-4 text-left transition hover:border-[#2B4C7E] hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2B4C7E]/12 text-[#2B4C7E]">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <h4 className="mt-3 text-sm font-bold text-[#1F1D1A]">HSK 3.0 全量 3000 字</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#665E54]">
                      直达 HSK 1–9 级完整分级字库与跨全库瞬时检索
                    </p>
                  </div>
                  <span className="mt-3 text-xs font-bold text-[#2B4C7E] group-hover:underline">
                    浏览全库 →
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="mt-7 flex items-center justify-between border-t border-[#EFE7DB] pt-4">
            {/* Step Dots */}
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
                  <span>进入首页概览</span>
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
