import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  ChevronDown,
  Compass,
  Download,
  Globe,
  HelpCircle,
  Languages,
  Sparkles,
  Upload,
} from 'lucide-react';
import type { AppTab, LangCode, UiMode, UserLearningState } from '../types/hanzi';
import { LANGUAGES, type UiDictionary } from '../i18n/translations';
import { validateImportedState } from '../services/storage';

interface NavbarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  language: LangCode;
  onLanguageChange: (lang: LangCode) => void;
  uiMode: UiMode;
  onUiModeChange: (mode: UiMode) => void;
  userState: UserLearningState;
  onImportState: (next: UserLearningState) => void;
  onOpenGuide: () => void;
  onReplaySplash: () => void;
  vocabCount: number;
  dueReviewCount: number;
  t: UiDictionary;
}

const MAX_IMPORT_BYTES = 5 * 1024 * 1024; // 5 MB safety cap

export function Navbar({
  activeTab,
  onTabChange,
  language,
  onLanguageChange,
  uiMode,
  onUiModeChange,
  userState,
  onImportState,
  onOpenGuide,
  onReplaySplash,
  vocabCount,
  dueReviewCount,
  t,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [importNotice, setImportNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];
  const quizBadge = dueReviewCount > 0 ? dueReviewCount : vocabCount;

  // Escape closes dropdown cleanly
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Auto-dismiss transient backup feedback banner
  useEffect(() => {
    if (!importNotice) return;
    const timer = window.setTimeout(() => setImportNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [importNotice]);

  const navItems: {
    id: AppTab;
    label: string;
    enHint: string;
    icon: typeof BookOpen;
    badge?: number;
  }[] = [
    { id: 'study', label: t.nav.study, enHint: 'Study', icon: BookOpen },
    { id: 'etymology', label: t.nav.etymology, enHint: 'Origins', icon: Compass },
    {
      id: 'quiz',
      label: t.nav.quiz,
      enHint: 'Check',
      icon: CheckSquare,
      badge: quizBadge > 0 ? quizBadge : undefined,
    },
  ];

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(userState, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hanziflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setImportNotice({ ok: true, msg: '学习进度备份已导出' });
    setMenuOpen(false);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > MAX_IMPORT_BYTES) {
        setImportNotice({ ok: false, msg: '备份文件超过 5 MB 限制，请检查文件是否正确。' });
        return;
      }
      const parsed: unknown = JSON.parse(await file.text());
      const valid = validateImportedState(parsed);
      if (valid) {
        onImportState(valid);
        setImportNotice({ ok: true, msg: '学习进度备份已成功导入' });
      } else {
        setImportNotice({ ok: false, msg: '备份格式不合法，请选择由 HanziFlow 导出的 JSON 文件。' });
      }
    } catch {
      setImportNotice({ ok: false, msg: '无法解析备份 JSON，请确认文件未损坏。' });
    } finally {
      e.target.value = '';
      setMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DACA] bg-[#F8F5EE]/94 backdrop-blur-md">
      {/* Accessible Skip Link (Web Interface Guidelines & tasteskill) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#181614] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FFFDF9] focus:shadow-lg"
      >
        跳至主要内容 / Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand -> returns to Home Portal */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onTabChange('home');
          }}
          className="group flex min-h-[44px] items-center gap-3 rounded-xl pr-2 text-left"
          aria-label="返回首页 — 墨韵汉字 HanziFlow"
        >
          <div
            className="seal-stamp flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#FFFDF9] transition-transform duration-200 group-hover:scale-[1.04]"
            aria-hidden="true"
          >
            <span className="font-hanzi text-2xl font-bold leading-none">墨</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-serif-cn text-lg font-bold tracking-wide text-[#181614] sm:text-xl">
                {t.brand.name}
              </span>
              <span
                translate="no"
                className="hidden rounded-md border border-[#DED2BF] bg-[#F2ECE1] px-2 py-0.5 text-[11px] font-semibold tracking-tight text-[#575047] sm:inline-block"
              >
                {t.brand.subtitle}
              </span>
            </div>
            <p className="hidden text-xs text-[#575047] md:block">{t.brand.badge}</p>
          </div>
        </a>

        {/* Desktop 3-Partition Navigation */}
        <nav
          aria-label="主导航"
          className="hidden items-center gap-1 rounded-xl border border-[#E4DACA] bg-[#FFFDF9] p-1 lg:flex"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onTabChange(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`hf-btn relative inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium ${
                  active
                    ? 'bg-[#181614] text-[#FFFDF9]'
                    : 'text-[#575047] hover:bg-[#F2ECE1] hover:text-[#181614]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="flex items-baseline gap-1.5">
                  <span>{item.label}</span>
                  {uiMode === 'immersive-zh' && (
                    <span
                      translate="no"
                      className={`text-[11px] font-normal ${active ? 'text-[#E6DDD0]' : 'text-[#665E54]'}`}
                    >
                      {item.enHint}
                    </span>
                  )}
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`tabular-nums rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                      active ? 'bg-[#B43424] text-white' : 'bg-[#B43424]/12 text-[#972517]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Guide + Language/Settings Dropdown */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenGuide}
            className="hf-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DED2BF] bg-[#FFFDF9] px-3 py-1.5 text-xs font-semibold text-[#3C362F] hover:border-[#245F50] hover:text-[#1B4B3F]"
            aria-label="打开新手引导教学"
          >
            <HelpCircle className="h-4 w-4 text-[#245F50]" aria-hidden="true" />
            <span className="hidden md:inline">新手引导</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="切换释义语言与偏好设置"
              className="hf-btn flex min-h-[40px] items-center gap-2 rounded-xl border border-[#DED2BF] bg-[#FFFDF9] px-3 py-1.5 text-sm font-medium text-[#181614] hover:border-[#B43424] hover:bg-[#FAF5EB]"
            >
              <Globe className="h-4 w-4 text-[#B43424]" aria-hidden="true" />
              <span aria-hidden="true">{currentLang.flag}</span>
              <span className="hidden sm:inline">
                {uiMode === 'immersive-zh' ? `释义: ${currentLang.shortLabel}` : currentLang.nativeName}
              </span>
              <span className="sm:hidden">{currentLang.shortLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#575047] transition-transform duration-150 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {menuOpen && (
              <>
                <button
                  type="button"
                  aria-label="关闭设置菜单"
                  tabIndex={-1}
                  className="fixed inset-0 z-40 cursor-default bg-transparent"
                  onClick={() => setMenuOpen(false)}
                />
                <div
                  role="menu"
                  aria-label="语言与备份设置"
                  className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-[#DED2BF] bg-[#FFFDF9] p-2 shadow-xl"
                >
                  <div className="mb-2 rounded-xl border border-[#ECE3D5] bg-[#F8F5EE] p-2">
                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold text-[#575047]">
                      <Languages className="h-3.5 w-3.5 text-[#B43424]" aria-hidden="true" />
                      <span>界面模式 / UI Mode</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        type="button"
                        onClick={() => onUiModeChange('immersive-zh')}
                        className={`hf-btn rounded-lg px-2 py-1.5 text-[11px] font-semibold ${
                          uiMode === 'immersive-zh'
                            ? 'bg-[#B43424] text-white'
                            : 'bg-[#FFFDF9] text-[#575047] hover:bg-[#EFE7DA]'
                        }`}
                      >
                        中文界面+双语
                      </button>
                      <button
                        type="button"
                        onClick={() => onUiModeChange('localized')}
                        className={`hf-btn rounded-lg px-2 py-1.5 text-[11px] font-semibold ${
                          uiMode === 'localized'
                            ? 'bg-[#245F50] text-white'
                            : 'bg-[#FFFDF9] text-[#575047] hover:bg-[#EFE7DA]'
                        }`}
                      >
                        全母语界面
                      </button>
                    </div>
                  </div>

                  <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#665E54]">
                    释义语言 / Meaning Language
                  </div>
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={lang.code === language}
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setMenuOpen(false);
                      }}
                      className={`hf-btn flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm ${
                        lang.code === language
                          ? 'bg-[#B43424]/10 font-semibold text-[#8E2316]'
                          : 'text-[#2F2A24] hover:bg-[#F2ECE1]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span aria-hidden="true">{lang.flag}</span>
                        <span>{lang.nativeName}</span>
                      </span>
                      <span translate="no" className="text-xs uppercase text-[#665E54]">
                        {lang.code}
                      </span>
                    </button>
                  ))}

                  <div className="mt-2 space-y-1 border-t border-[#ECE3D5] pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onReplaySplash();
                      }}
                      className="hf-btn flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#575047] hover:bg-[#F2ECE1] hover:text-[#B43424]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#9A6B19]" aria-hidden="true" />
                      <span>重播水墨开幕动画</span>
                    </button>
                    <div className="grid grid-cols-2 gap-1 pt-0.5">
                      <button
                        type="button"
                        onClick={handleExport}
                        className="hf-btn inline-flex items-center justify-center gap-1 rounded-lg bg-[#F2ECE1] px-2 py-2 text-[11px] font-semibold text-[#3C362F] hover:bg-[#E7DEC9]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>导出备份</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="hf-btn inline-flex items-center justify-center gap-1 rounded-lg bg-[#F2ECE1] px-2 py-2 text-[11px] font-semibold text-[#3C362F] hover:bg-[#E7DEC9]"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>导入备份</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              aria-label="选择学习进度 JSON 备份文件"
              className="hidden"
              onChange={handleImport}
            />
          </div>
        </div>
      </div>

      {/* Inline accessible backup status banner */}
      {importNotice && (
        <div
          role="status"
          aria-live="polite"
          className={`border-t px-4 py-2 text-center text-xs font-semibold ${
            importNotice.ok
              ? 'border-[#245F50]/25 bg-[#EFF7F3] text-[#1B4B3F]'
              : 'border-[#B43424]/25 bg-[#FDF2F0] text-[#8E2316]'
          }`}
        >
          {importNotice.msg}
        </div>
      )}

      {/* Mobile 3-Partition Navigation Strip (>= 44px touch targets) */}
      <nav
        aria-label="移动端主导航"
        className="flex items-center justify-around border-t border-[#E4DACA] bg-[#FFFDF9]/96 px-2 py-1 lg:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onTabChange(item.id);
              }}
              aria-current={active ? 'page' : undefined}
              className={`hf-btn relative flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-xs font-medium ${
                active ? 'bg-[#B43424]/10 text-[#972517]' : 'text-[#575047]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span className="max-w-full truncate text-[11px] font-semibold">{item.label}</span>
              {item.badge !== undefined && (
                <span className="tabular-nums absolute right-4 top-1 rounded-full bg-[#B43424] px-1.5 text-[10px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
