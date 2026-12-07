import { useState } from 'react';
import {
  BookOpen,
  Compass,
  Globe,
  HelpCircle,
  Home,
  CheckSquare,
  ChevronDown,
  Languages,
  Sparkles,
} from 'lucide-react';
import type { AppTab, LangCode, UiMode } from '../types/hanzi';
import { LANGUAGES, type UiDictionary } from '../i18n/translations';

interface NavbarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  language: LangCode;
  onLanguageChange: (lang: LangCode) => void;
  uiMode: UiMode;
  onUiModeChange: (mode: UiMode) => void;
  onOpenGuide: () => void;
  onReplaySplash: () => void;
  vocabCount: number;
  dueReviewCount: number;
  t: UiDictionary;
}

export function Navbar({
  activeTab,
  onTabChange,
  language,
  onLanguageChange,
  uiMode,
  onUiModeChange,
  onOpenGuide,
  onReplaySplash,
  vocabCount,
  dueReviewCount,
  t,
}: NavbarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];
  const quizBadge = dueReviewCount > 0 ? dueReviewCount : vocabCount;

  const navItems: { id: AppTab; label: string; enHint: string; icon: typeof Home; badge?: number }[] = [
    { id: 'home', label: t.nav.home, enHint: 'Home', icon: Home },
    { id: 'study', label: t.nav.study, enHint: 'Study', icon: BookOpen },
    { id: 'etymology', label: t.nav.etymology, enHint: 'Origins', icon: Compass },
    { id: 'quiz', label: t.nav.quiz, enHint: 'Check', icon: CheckSquare, badge: quizBadge > 0 ? quizBadge : undefined },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DDD0] bg-[#F9F6F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          onClick={() => onTabChange('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="seal-stamp flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#FFFDF9] transition-transform duration-200 group-hover:scale-105">
            <span className="font-hanzi text-2xl font-bold leading-none">墨</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-serif-cn text-lg font-bold tracking-wide text-[#1F1D1A] sm:text-xl">
                {t.brand.name}
              </span>
              <span className="hidden rounded-full border border-[#D8CBB8] bg-[#F3ECE0] px-2 py-0.5 text-[11px] font-medium text-[#7A5438] sm:inline-block">
                {t.brand.subtitle}
              </span>
            </div>
            <p className="hidden text-xs text-[#6B6358] md:block">{t.brand.badge}</p>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-1 shadow-xs lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#B83B2A] text-[#FFFDF9] shadow-xs'
                    : 'text-[#524B42] hover:bg-[#F3ECE0] hover:text-[#1F1D1A]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex items-baseline gap-1">
                  <span>{item.label}</span>
                  {uiMode === 'immersive-zh' && (
                    <span className={`text-[10px] ${active ? 'text-white/75' : 'text-[#8E8477]'}`}>
                      {item.enHint}
                    </span>
                  )}
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                      active ? 'bg-white/25 text-white' : 'bg-[#B83B2A]/12 text-[#B83B2A]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Guide + Gloss Language + UI Mode Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenGuide}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD2C0] bg-[#FFFDF9] px-2.5 py-2 text-xs font-semibold text-[#574F45] shadow-xs transition hover:border-[#2F6F5E]/50 hover:text-[#235648]"
            title="新手教学引导 / Quick Guide"
          >
            <HelpCircle className="h-4 w-4 text-[#2F6F5E]" />
            <span className="hidden md:inline">新手引导</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setLangMenuOpen((v) => !v)}
              className="flex items-center gap-2 rounded-xl border border-[#DDD2C0] bg-[#FFFDF9] px-3 py-2 text-sm font-medium text-[#2A2621] shadow-xs transition hover:border-[#B83B2A]/50 hover:bg-[#FAF4EB]"
              aria-label="Switch Language"
            >
              <Globe className="h-4 w-4 text-[#B83B2A]" />
              <span>{currentLang.flag}</span>
              <span className="hidden sm:inline">
                {uiMode === 'immersive-zh' ? `释义:${currentLang.shortLabel}` : currentLang.nativeName}
              </span>
              <span className="sm:hidden">{currentLang.shortLabel}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#7A7165]" />
            </button>

            {langMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setLangMenuOpen(false)} />
                <div className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-[#E2D8C8] bg-[#FFFDF9] p-2 shadow-xl">
                  {/* UI Mode Toggle */}
                  <div className="mb-2 rounded-xl border border-[#EBE2D5] bg-[#FAF6EE] p-2">
                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-[#6E6458]">
                      <Languages className="h-3.5 w-3.5 text-[#B83B2A]" />
                      <span>界面模式 / UI Mode</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        onClick={() => onUiModeChange('immersive-zh')}
                        className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                          uiMode === 'immersive-zh'
                            ? 'bg-[#B83B2A] text-white shadow-xs'
                            : 'bg-[#FFFDF9] text-[#5B5349] hover:bg-[#EFE7DA]'
                        }`}
                      >
                        中文界面+双语
                      </button>
                      <button
                        onClick={() => onUiModeChange('localized')}
                        className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition ${
                          uiMode === 'localized'
                            ? 'bg-[#2F6F5E] text-white shadow-xs'
                            : 'bg-[#FFFDF9] text-[#5B5349] hover:bg-[#EFE7DA]'
                        }`}
                      >
                        全母语界面
                      </button>
                    </div>
                  </div>

                  <div className="px-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#8C8275]">
                    释义语言 / Meaning Language
                  </div>
                  {LANGUAGES.map((lang) => {
                    const selected = lang.code === language;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                          selected
                            ? 'bg-[#B83B2A]/10 font-semibold text-[#9E2A1B]'
                            : 'text-[#3A352E] hover:bg-[#F4EEE4]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span>{lang.flag}</span>
                          <span>{lang.nativeName}</span>
                        </span>
                        <span className="text-xs uppercase text-[#8A8074]">{lang.code}</span>
                      </button>
                    );
                  })}

                  <div className="mt-2 border-t border-[#EFE7DB] pt-2">
                    <button
                      onClick={() => {
                        setLangMenuOpen(false);
                        onReplaySplash();
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#6E6356] transition hover:bg-[#F4EEE4] hover:text-[#B83B2A]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#C28C2C]" />
                      <span>重播水墨开幕动画 · Replay Intro</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Bar */}
      <nav className="flex items-center justify-around border-t border-[#EBE2D5] bg-[#FFFDF9]/95 px-2 py-1.5 lg:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-xs font-medium transition ${
                active ? 'bg-[#B83B2A]/10 text-[#B83B2A]' : 'text-[#655D53]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate max-w-full px-1 text-[11px]">{item.label}</span>
              {item.badge !== undefined && (
                <span className="absolute right-3 top-1 rounded-full bg-[#B83B2A] px-1.5 text-[10px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
