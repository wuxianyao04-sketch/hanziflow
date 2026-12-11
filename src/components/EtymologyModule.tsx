import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  GitBranch,
  Info,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type {
  CultureCard,
  EtymologyCategory,
  EtymologyFamily,
  LangCode,
} from '../types/hanzi';
import type { UiDictionary } from '../i18n/translations';
import { speakChinese } from '../services/speech';
import { VisualSceneCanvas } from './VisualSceneCanvas';
import { SmoothEvolutionCanvas } from './SmoothEvolutionCanvas';

interface EtymologyModuleProps {
  families: EtymologyFamily[];
  cultureCards: CultureCard[];
  initialFamilyId?: string | null;
  initialChar?: string | null;
  language: LangCode;
  onJumpToStudy: (char: string) => void;
  t: UiDictionary;
}

type EtymologySubTab = 'graph' | 'culture';
const STAGE_COLORS = ['#7A4B2A', '#5C4A28', '#8E261A', '#2B4C7E', '#1F1D1A'];

function CultureMotifBanner({ card }: { card: CultureCard }) {
  const sceneMap: Partial<Record<CultureCard['motif'], string>> = {
    fu: 'fu',
    spring: 'spring',
    tea: 'tea',
    moon: 'moon',
    mountain: 'mountain',
  };
  if (sceneMap[card.motif]) {
    return <VisualSceneCanvas sceneKey={sceneMap[card.motif]!} compact />;
  }
  return (
    <div className="flex h-32 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#E4D9C8] bg-gradient-to-br from-[#FAF3E6] to-[#EFE5D3]">
      {card.motif === 'home' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <path d="M54 62 L120 22 L186 62" fill="none" stroke="#8E261A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="74" y="60" width="92" height="44" rx="4" fill="#FFFDF9" stroke="#7A5438" strokeWidth="3" />
          <rect x="108" y="72" width="24" height="32" rx="3" fill="#B83B2A" opacity="0.85" />
        </svg>
      )}
      {card.motif === 'harmony' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <circle cx="96" cy="60" r="30" fill="#2F6F5E" opacity="0.2" stroke="#2F6F5E" strokeWidth="2.5" />
          <circle cx="144" cy="60" r="30" fill="#B83B2A" opacity="0.18" stroke="#B83B2A" strokeWidth="2.5" />
          <text x="120" y="70" textAnchor="middle" fontFamily="'Kaiti SC','STKaiti',serif" fontSize="34" fontWeight="700" fill="#1F1D1A">和</text>
        </svg>
      )}
      {card.motif === 'jade' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <circle cx="120" cy="60" r="36" fill="#2F6F5E" opacity="0.22" stroke="#2F6F5E" strokeWidth="5" />
          <circle cx="120" cy="60" r="14" fill="#F9F6F0" stroke="#2F6F5E" strokeWidth="3" />
          <path d="M120 12 L120 24" stroke="#B83B2A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export function EtymologyModule({
  families,
  cultureCards,
  initialFamilyId,
  initialChar,
  language,
  onJumpToStudy,
  t,
}: EtymologyModuleProps) {
  const [subTab, setSubTab] = useState<EtymologySubTab>('graph');
  const [category, setCategory] = useState<'all' | EtymologyCategory>('all');
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(
    initialFamilyId ?? families[0]?.id ?? '',
  );
  const [selectedChar, setSelectedChar] = useState<string>(
    initialChar ?? families[0]?.nodes[0]?.char ?? '',
  );

  // Continuous 60fps evolution progress in [0, 4]
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [progress, setProgress] = useState<number>(prefersReducedMotion ? 4 : 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(!prefersReducedMotion);
  const [glideTick, setGlideTick] = useState<number>(0);
  const targetGlideRef = useRef<number | null>(null);

  const totalNodes = useMemo(
    () => families.reduce((sum, f) => sum + f.nodes.length, 0),
    [families],
  );

  useEffect(() => {
    if (!initialFamilyId) return;
    setSubTab('graph');
    setCategory('all');
    setSelectedFamilyId(initialFamilyId);
    const fam = families.find((f) => f.id === initialFamilyId);
    if (fam) {
      const target =
        initialChar && fam.nodes.some((n) => n.char === initialChar)
          ? initialChar
          : fam.nodes[0].char;
      setSelectedChar(target);
      targetGlideRef.current = null;
      setProgress(0);
      setIsPlaying(true);
    }
  }, [initialFamilyId, initialChar, families]);

  const filteredFamilies = useMemo(
    () => (category === 'all' ? families : families.filter((f) => f.category === category)),
    [category, families],
  );

  const activeFamily = useMemo(
    () =>
      filteredFamilies.find((f) => f.id === selectedFamilyId) ??
      filteredFamilies[0] ??
      families[0],
    [filteredFamilies, selectedFamilyId, families],
  );

  const activeNode = useMemo(
    () => activeFamily?.nodes.find((n) => n.char === selectedChar) ?? activeFamily?.nodes[0] ?? null,
    [activeFamily, selectedChar],
  );

  // Silky 60fps requestAnimationFrame loop for both continuous auto-play and smooth stage-to-stage glide
  useEffect(() => {
    if (subTab !== 'graph' || !activeNode) return;
    const maxProgress = activeNode.stages.length - 1;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05); // seconds, capped for tab-switch safety
      lastTime = now;

      if (targetGlideRef.current !== null) {
        const dest = targetGlideRef.current;
        setProgress((prev) => {
          const diff = dest - prev;
          if (Math.abs(diff) < 0.012) {
            targetGlideRef.current = null;
            return dest;
          }
          return prev + diff * Math.min(1, dt * 8.5);
        });
        rafId = requestAnimationFrame(tick);
      } else if (isPlaying) {
        setProgress((prev) => {
          // Gentle speed modulation: slightly slower right near integer milestones so learners appreciate each script
          const distToStage = Math.abs(prev - Math.round(prev));
          const speed = distToStage < 0.12 ? 0.36 : 0.72;
          const next = prev + dt * speed;
          if (next >= maxProgress) {
            setIsPlaying(false);
            return maxProgress;
          }
          return next;
        });
        rafId = requestAnimationFrame(tick);
      }
    };

    if (isPlaying || targetGlideRef.current !== null) {
      rafId = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, subTab, activeNode, glideTick]);

  if (!activeFamily || !activeNode) return null;

  const nearestStageIdx = Math.max(
    0,
    Math.min(activeNode.stages.length - 1, Math.round(progress)),
  );
  const currentStage = activeNode.stages[nearestStageIdx] ?? activeNode.stages[0];

  const handleSelectFamily = (fam: EtymologyFamily) => {
    setSelectedFamilyId(fam.id);
    setSelectedChar(fam.nodes[0].char);
    targetGlideRef.current = null;
    setProgress(0);
    setIsPlaying(true);
  };

  const handleSelectNode = (char: string) => {
    setSelectedChar(char);
    targetGlideRef.current = null;
    setProgress(0);
    setIsPlaying(true);
  };

  const handleGlideToStage = (idx: number) => {
    setIsPlaying(false);
    if (prefersReducedMotion) {
      targetGlideRef.current = null;
      setProgress(idx);
      return;
    }
    targetGlideRef.current = idx;
    setGlideTick((n) => n + 1);
  };

  const handleReplay = () => {
    targetGlideRef.current = null;
    setProgress(0);
    setIsPlaying(true);
  };

  const categories: { id: 'all' | EtymologyCategory; label: string }[] = [
    { id: 'all', label: `${t.etymology.allCategories} (${families.length}组·${totalNodes}字)` },
    { id: 'plant', label: t.etymology.catPlant },
    { id: 'nature', label: t.etymology.catNature },
    { id: 'human', label: t.etymology.catHuman },
    { id: 'object', label: t.etymology.catObject },
    { id: 'life', label: t.etymology.catLife },
  ];

  return (
    <div className="animate-fade-up space-y-6 pb-12">
      {/* Header + Sub-tabs */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif-cn text-2xl font-bold text-[#1F1D1A]">{t.etymology.title}</h1>
          <p className="mt-0.5 text-sm text-[#665E54]">{t.etymology.subtitle}</p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-[#E4DACA] bg-[#F2ECE0] p-1 sm:self-auto">
          <button
            type="button"
            aria-pressed={subTab === 'graph'}
            onClick={() => setSubTab('graph')}
            className={`hf-btn inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
              subTab === 'graph'
                ? 'bg-[#245F50] text-white shadow-xs'
                : 'text-[#575047] hover:text-[#181614]'
            }`}
          >
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">部件图谱与演变 ({totalNodes}字)</span>
          </button>
          <button
            type="button"
            aria-pressed={subTab === 'culture'}
            onClick={() => setSubTab('culture')}
            className={`hf-btn inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
              subTab === 'culture'
                ? 'bg-[#B43424] text-white shadow-xs'
                : 'text-[#575047] hover:text-[#181614]'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">文化知识卡片 ({cultureCards.length})</span>
          </button>
        </div>
      </div>

      {/* TAB A: COMPONENT GRAPH & 60FPS SMOOTH MORPHING EVOLUTION */}
      {subTab === 'graph' && (
        <>
          <div className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`hf-btn rounded-xl px-3 py-1.5 text-xs font-semibold ${
                    category === cat.id
                      ? 'bg-[#245F50] text-white shadow-xs'
                      : 'bg-[#F2ECE0] text-[#575047] hover:bg-[#E7DEC9]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* 16 Component Families Grid */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
              {filteredFamilies.map((fam) => {
                const active = fam.id === activeFamily.id;
                return (
                  <button
                    key={fam.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectFamily(fam)}
                    className={`flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-[border-color,background-color,box-shadow] duration-150 ${
                      active
                        ? 'border-[#245F50] bg-[#245F50]/[0.08] shadow-xs ring-1 ring-[#245F50]/40'
                        : 'border-[#E8DEC9] bg-[#F8F5EE] hover:border-[#CBBBA4] hover:bg-[#FFFDF9]'
                    }`}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-hanzi text-2xl font-bold text-white shadow-xs"
                      style={{ backgroundColor: fam.accentColor }}
                    >
                      {fam.rootComponent}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#1F1D1A]">
                        {fam.nodes.map((n) => n.char).join(' · ')}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-[#6E665B]">
                        {fam.title[language]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Interactive Association Graph */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1F1D1A]">
                  <GitBranch className="h-4 w-4 text-[#2F6F5E]" />
                  <span>可点击关联图谱 · {activeFamily.rootComponent}</span>
                </div>
                <p className="mt-1 text-xs text-[#6E665C]">{activeFamily.subtitle[language]}</p>

                <div className="mt-3 flex flex-wrap gap-2 text-[10px]">
                  <span className="rounded-full bg-[#2F6F5E]/12 px-2.5 py-0.5 font-semibold text-[#235648]">
                    ● 字源演变关系
                  </span>
                  <span className="rounded-full bg-[#2B4C7E]/12 px-2.5 py-0.5 font-semibold text-[#234574]">
                    ● 构字部件联系
                  </span>
                </div>

                <div className="mt-4 max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
                  {activeFamily.nodes.map((node, index) => {
                    const isSelected = node.char === activeNode.char;
                    const isStructural = node.relationType === 'structural';
                    return (
                      <div key={node.char}>
                        {index > 0 && (
                          <div className="mb-1.5 ml-6 flex flex-wrap items-center gap-1.5 text-[11px] text-[#8E8273]">
                            <span
                              className={`inline-block h-3.5 w-0.5 ${
                                isStructural ? 'bg-[#2B4C7E]/50' : 'bg-[#2F6F5E]/60'
                              }`}
                            />
                            <span>
                              {node.parentChar ?? activeFamily.rootComponent} → {node.char}
                            </span>
                            <span className="rounded-md bg-[#F2ECE1] px-1.5 py-0.5 text-[10px] font-medium text-[#6B5E4F]">
                              {node.components.join(' + ')}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                isStructural
                                  ? 'bg-[#2B4C7E]/10 text-[#234574]'
                                  : 'bg-[#2F6F5E]/10 text-[#235648]'
                              }`}
                            >
                              {isStructural ? '构字联系' : '字源演变'}
                            </span>
                          </div>
                        )}

                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelectNode(node.char)}
                          className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-[border-color,background-color,box-shadow] duration-150 ${
                            isSelected
                              ? 'border-[#245F50] bg-[#245F50]/[0.09] shadow-xs'
                              : 'border-[#E8DEC9] bg-[#F8F5EE] hover:border-[#C7B79F] hover:bg-[#FFFDF9]'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-xl font-hanzi text-3xl font-bold ${
                                isSelected
                                  ? 'bg-[#2F6F5E] text-white'
                                  : 'border border-[#E3D8C8] bg-[#FFFDF9] text-[#1F1D1A]'
                              }`}
                            >
                              {node.char}
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-sm font-bold text-[#B83B2A]">
                                  {node.pinyin}
                                </span>
                                <span className="rounded-full bg-[#EFE7DA] px-2 py-0.5 text-[10px] font-semibold text-[#5E554A]">
                                  {t.etymology.formations[node.formation]}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs font-medium text-[#3A342D]">
                                {node.meaning[language]}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 transition ${
                              isSelected ? 'text-[#2F6F5E] translate-x-0.5' : 'text-[#B2A797]'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: 60fps Silky Morphing Evolution Theater */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE7DB] pb-4">
                  <div className="flex items-center gap-3.5">
                    <span className="font-hanzi text-5xl font-bold text-[#1F1D1A]">
                      {activeNode.char}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-[#B43424]" translate="no">
                          {activeNode.pinyin}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakChinese(activeNode.char)}
                          className="hf-btn inline-flex items-center gap-1 rounded-lg bg-[#181614] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#2F2A24]"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.etymology.pronounce}</span>
                        </button>
                      </div>
                      <p className="mt-1 text-sm text-[#575047]">{activeNode.meaning[language]}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToStudy(activeNode.char)}
                    className="hf-btn inline-flex items-center gap-1.5 rounded-xl border border-[#B43424]/30 bg-[#B43424]/8 px-3.5 py-2 text-xs font-semibold text-[#98291B] hover:bg-[#B43424]/15"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.etymology.goToStudy}</span>
                  </button>
                </div>

                {/* Morphing Stage */}
                <div className="mt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6F665B]">
                      <Sparkles className="h-3.5 w-3.5 text-[#C28C2C]" />
                      <span>丝滑连续演变剧场 · 60fps Morph</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          targetGlideRef.current = null;
                          if (!isPlaying && progress >= activeNode.stages.length - 1.02) {
                            handleReplay();
                          } else {
                            setIsPlaying((p) => !p);
                          }
                        }}
                        className="hf-btn inline-flex items-center gap-1.5 rounded-xl bg-[#245F50] px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#1D4E41]"
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isPlaying ? t.etymology.pauseEvolution : t.etymology.playEvolution}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReplay}
                        className="hf-btn inline-flex items-center gap-1 rounded-xl border border-[#DDD1BE] bg-[#F8F5EE] px-2.5 py-1.5 text-xs font-medium text-[#575047] hover:bg-[#ECE3D5]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.etymology.replayEvolution}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col items-center justify-center rounded-2xl border border-[#E3D7C4] bg-gradient-to-b from-[#FAF4E8] to-[#F3EAD8] px-6 py-7">
                    <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-xs font-bold text-white shadow-xs transition-colors duration-300"
                        style={{ backgroundColor: STAGE_COLORS[nearestStageIdx] }}
                      >
                        {t.etymology.stages[currentStage.stage]}
                      </span>
                      <span className="rounded-full border border-[#D8CBB8] bg-[#FFFDF9]/80 px-2.5 py-0.5 text-xs font-medium text-[#6B6155]">
                        {currentStage.era[language]}
                      </span>
                    </div>

                    <div className="mizige flex h-52 w-52 items-center justify-center rounded-2xl bg-[#FFFDF9]/95 shadow-sm">
                      <SmoothEvolutionCanvas
                        stages={activeNode.stages}
                        progress={progress}
                        size={188}
                      />
                    </div>

                    <p className="mt-4 min-h-[20px] max-w-md text-center text-sm font-medium text-[#474038] transition-opacity duration-200">
                      {currentStage.note[language]}
                    </p>

                    {/* Continuous 0..400 Floating-Point Scrubber */}
                    <div className="mt-4 w-full max-w-md">
                      <input
                        type="range"
                        aria-label={`「${activeNode.char}」五体演变进度：从甲骨文到楷书`}
                        min={0}
                        max={(activeNode.stages.length - 1) * 100}
                        step={1}
                        value={Math.round(progress * 100)}
                        onChange={(e) => {
                          targetGlideRef.current = null;
                          setIsPlaying(false);
                          setProgress(Number(e.target.value) / 100);
                        }}
                        className="w-full cursor-pointer accent-[#B43424]"
                      />
                      <div className="mt-1 flex justify-between text-[10px] font-medium text-[#8C8072]">
                        {activeNode.stages.map((st, idx) => (
                          <span
                            key={st.stage}
                            className={idx === nearestStageIdx ? 'font-bold text-[#B83B2A]' : ''}
                          >
                            {t.etymology.stages[st.stage]}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 5-Stage Quick Glide Thumbnails */}
                  <div className="mt-3 grid grid-cols-5 gap-2">
                    {activeNode.stages.map((st, idx) => {
                      const selected = idx === nearestStageIdx;
                      return (
                        <button
                          key={st.stage}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => handleGlideToStage(idx)}
                          className={`hf-btn flex flex-col items-center rounded-xl border p-2 ${
                            selected
                              ? 'border-[#B43424] bg-[#B43424]/8 ring-1 ring-[#B43424]/50'
                              : 'border-[#E8DEC9] bg-[#F8F5EE] hover:border-[#CBBBA4]'
                          }`}
                        >
                          <svg viewBox="0 0 100 100" className="h-11 w-11">
                            {st.svgPaths.map((d, pIdx) => (
                              <path
                                key={pIdx}
                                d={d}
                                fill="none"
                                stroke={STAGE_COLORS[idx]}
                                strokeWidth={st.strokeWidth ?? 5}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            ))}
                          </svg>
                          <span
                            className={`mt-1 truncate text-[10px] font-semibold ${
                              selected ? 'text-[#B83B2A]' : 'text-[#6B6358]'
                            }`}
                          >
                            {t.etymology.stages[st.stage]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Story + Source Citation */}
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4 sm:col-span-2">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                        {t.etymology.storyTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2F2A24]">
                        {activeNode.story.zh}
                      </p>
                      {language !== 'zh' && (
                        <p className="mt-2 text-xs leading-relaxed text-[#574F45]">
                          {activeNode.story[language]}
                        </p>
                      )}
                    </div>

                    {activeNode.sourceCitation && (
                      <div className="mt-3 flex items-start gap-1.5 border-t border-[#E6DDD0] pt-2.5 text-[11px] text-[#7D7265]">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2B4C7E]" />
                        <span>
                          {activeNode.sourceCitation[language]}（连续形变仅作教学辅助演示）
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                        {t.etymology.componentsTitle}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        {activeNode.components.map((comp, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DDD2C0] bg-[#FFFDF9] font-hanzi text-lg font-bold text-[#1F1D1A]">
                              {comp}
                            </span>
                            {idx < activeNode.components.length - 1 && (
                              <span className="text-xs font-bold text-[#9A8E7E]">+</span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 border-t border-[#E6DDD0] pt-3">
                      <span className="text-[11px] text-[#7A7064]">{t.etymology.formationTitle}</span>
                      <div className="mt-1 text-xs font-bold text-[#2F6F5E]">
                        {t.etymology.formations[activeNode.formation]}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* TAB B: CULTURAL KNOWLEDGE CARDS */}
      {subTab === 'culture' && (
        <div className="grid gap-5 md:grid-cols-2">
          {cultureCards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs transition hover:border-[#CBBBA4] hover:shadow-sm"
            >
              <div className="space-y-4">
                <CultureMotifBanner card={card} />
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="seal-stamp flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white">
                      <span className="font-hanzi text-3xl font-bold">{card.char}</span>
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-[#F3ECE0] px-2.5 py-0.5 text-[11px] font-semibold text-[#7A5438]">
                        {card.theme.zh}
                        {language !== 'zh' ? ` · ${card.theme[language]}` : ''}
                      </span>
                      <h3 className="mt-1 font-serif-cn text-lg font-bold text-[#1F1D1A]">
                        {card.title[language]}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakChinese(card.char)}
                    aria-label={`朗读「${card.char}」(${card.pinyin})`}
                    className="hf-btn flex items-center gap-1 rounded-xl border border-[#DDD1BE] bg-[#F8F5EE] px-2.5 py-1.5 text-xs font-bold text-[#B43424] hover:bg-[#ECE3D5]"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span translate="no">{card.pinyin}</span>
                  </button>
                </div>

                <div className="space-y-2 rounded-2xl bg-[#FAF6EE] p-4 text-sm leading-relaxed text-[#2F2A24]">
                  <p>{card.summary.zh}</p>
                  {language !== 'zh' && (
                    <p className="text-xs text-[#595147]">{card.summary[language]}</p>
                  )}
                </div>

                <div className="rounded-2xl border border-[#EBD8BC] bg-[#FFF9EF] p-3.5 text-xs leading-relaxed text-[#5E4A29]">
                  <div className="mb-1 font-bold text-[#8E5B13]">文化习俗 · Cultural Insight</div>
                  <p>{card.customNote.zh}</p>
                  {language !== 'zh' && (
                    <p className="mt-1 text-[#705D3D]">{card.customNote[language]}</p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex justify-end border-t border-[#EFE7DB] pt-3">
                <button
                  type="button"
                  onClick={() => onJumpToStudy(card.char)}
                  className="hf-btn inline-flex items-center gap-1.5 rounded-xl bg-[#181614] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2F2A24]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>去识记模块学「{card.char}」</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
