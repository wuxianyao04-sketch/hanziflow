import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type {
  EtymologyCategory,
  EtymologyFamily,
  EvolutionStage,
  LangCode,
} from '../types/hanzi';
import type { UiDictionary } from '../i18n/translations';
import { speakChinese } from '../services/speech';

interface EtymologyModuleProps {
  families: EtymologyFamily[];
  initialFamilyId?: string | null;
  initialChar?: string | null;
  language: LangCode;
  onJumpToStudy: (char: string) => void;
  t: UiDictionary;
}

const STAGE_COLORS = ['#7A4B2A', '#5C4A28', '#8E261A', '#2B4C7E', '#1F1D1A'];

function StageSvg({
  stage,
  color,
  animateKey,
  size = 180,
}: {
  stage: EvolutionStage;
  color: string;
  animateKey: string;
  size?: number;
}) {
  return (
    <svg
      key={animateKey}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible"
      aria-label={stage.stage}
    >
      {stage.svgPaths.map((d, idx) => (
        <path
          key={idx}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={stage.strokeWidth ?? 5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-stroke-draw"
          style={{ animationDelay: `${idx * 90}ms` }}
        />
      ))}
    </svg>
  );
}

export function EtymologyModule({
  families,
  initialFamilyId,
  initialChar,
  language,
  onJumpToStudy,
  t,
}: EtymologyModuleProps) {
  const [category, setCategory] = useState<'all' | EtymologyCategory>('all');
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(
    initialFamilyId ?? families[0]?.id ?? '',
  );
  const [selectedChar, setSelectedChar] = useState<string>(
    initialChar ?? families[0]?.nodes[0]?.char ?? '',
  );
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playNonce, setPlayNonce] = useState<number>(0);

  // Sync external jump requests (e.g. clicking "View Etymology" from Study Module)
  useEffect(() => {
    if (initialFamilyId) {
      setCategory('all');
      setSelectedFamilyId(initialFamilyId);
      const fam = families.find((f) => f.id === initialFamilyId);
      if (fam) {
        const target = initialChar && fam.nodes.some((n) => n.char === initialChar)
          ? initialChar
          : fam.nodes[0].char;
        setSelectedChar(target);
        setStageIdx(0);
        setIsPlaying(true);
        setPlayNonce((n) => n + 1);
      }
    }
  }, [initialFamilyId, initialChar, families]);

  const filteredFamilies = useMemo(() => {
    if (category === 'all') return families;
    return families.filter((f) => f.category === category);
  }, [category, families]);

  const activeFamily = useMemo(() => {
    return (
      filteredFamilies.find((f) => f.id === selectedFamilyId) ??
      filteredFamilies[0] ??
      families[0]
    );
  }, [filteredFamilies, selectedFamilyId, families]);

  const activeNode = useMemo(() => {
    if (!activeFamily) return null;
    return activeFamily.nodes.find((n) => n.char === selectedChar) ?? activeFamily.nodes[0];
  }, [activeFamily, selectedChar]);

  // Auto-advance evolution animation every 1.9 seconds while playing
  useEffect(() => {
    if (!isPlaying || !activeNode) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => {
        if (prev >= activeNode.stages.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1850);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeNode]);

  if (!activeFamily || !activeNode) return null;

  const currentStage = activeNode.stages[stageIdx] ?? activeNode.stages[0];

  const handleSelectFamily = (fam: EtymologyFamily) => {
    setSelectedFamilyId(fam.id);
    setSelectedChar(fam.nodes[0].char);
    setStageIdx(0);
    setIsPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const handleSelectNode = (char: string) => {
    setSelectedChar(char);
    setStageIdx(0);
    setIsPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const handleReplay = () => {
    setStageIdx(0);
    setIsPlaying(true);
    setPlayNonce((n) => n + 1);
  };

  const categories: { id: 'all' | EtymologyCategory; label: string }[] = [
    { id: 'all', label: t.etymology.allCategories },
    { id: 'plant', label: t.etymology.catPlant },
    { id: 'nature', label: t.etymology.catNature },
    { id: 'human', label: t.etymology.catHuman },
    { id: 'object', label: t.etymology.catObject },
    { id: 'life', label: t.etymology.catLife },
  ];

  return (
    <div className="animate-fade-up space-y-6 pb-12">
      {/* Header & Category Tabs */}
      <div className="rounded-2xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h1 className="font-serif-cn text-2xl font-bold text-[#1F1D1A]">{t.etymology.title}</h1>
            <p className="mt-0.5 text-sm text-[#665E54]">{t.etymology.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  category === cat.id
                    ? 'bg-[#2F6F5E] text-white shadow-xs'
                    : 'bg-[#F3ECE0] text-[#5B5349] hover:bg-[#E7DEC9]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Component Family Selector Strip */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredFamilies.map((fam) => {
            const active = fam.id === activeFamily.id;
            return (
              <button
                key={fam.id}
                onClick={() => handleSelectFamily(fam)}
                className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                  active
                    ? 'border-[#2F6F5E] bg-[#2F6F5E]/[0.08] shadow-xs ring-1 ring-[#2F6F5E]/40'
                    : 'border-[#E9E0D3] bg-[#FAF7F1] hover:border-[#CBBBA4] hover:bg-[#FFFDF9]'
                }`}
              >
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-hanzi text-2xl font-bold text-white shadow-xs"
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

      {/* Main Content: Family Derivation Tree + Dynamic Evolution Theater */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Component Derivation Graph */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1F1D1A]">
              <GitBranch className="h-4 w-4 text-[#2F6F5E]" />
              <span>{t.etymology.familyTreeTitle}</span>
            </div>
            <p className="mt-1 text-xs text-[#6E665C]">{activeFamily.subtitle[language]}</p>

            {/* Derivation Chain Visual */}
            <div className="mt-4 space-y-2.5">
              {activeFamily.nodes.map((node, index) => {
                const isSelected = node.char === activeNode.char;
                const isRoot = index === 0;
                return (
                  <div key={node.char} className="relative">
                    {!isRoot && (
                      <div className="mb-1.5 ml-6 flex items-center gap-1.5 text-[11px] text-[#8E8273]">
                        <span className="inline-block h-3.5 w-px bg-[#D5C7B3]" />
                        <span>
                          {node.parentChar ?? activeFamily.rootComponent} → {node.char}
                        </span>
                        <span className="rounded-md bg-[#F2ECE1] px-1.5 py-0.5 text-[10px] font-medium text-[#6B5E4F]">
                          {node.components.join(' + ')}
                        </span>
                      </div>
                    )}

                    <button
                      onClick={() => handleSelectNode(node.char)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                        isSelected
                          ? 'border-[#2F6F5E] bg-[#2F6F5E]/[0.09] shadow-xs'
                          : 'border-[#EAE1D4] bg-[#FAF7F1] hover:border-[#C7B79F] hover:bg-[#FFFDF9]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-hanzi text-3xl font-bold ${
                            isSelected
                              ? 'bg-[#2F6F5E] text-white'
                              : 'border border-[#E3D8C8] bg-[#FFFDF9] text-[#1F1D1A]'
                          }`}
                        >
                          {node.char}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#B83B2A]">{node.pinyin}</span>
                            <span className="rounded-full bg-[#EFE7DA] px-2 py-0.5 text-[10px] font-semibold text-[#5E554A]">
                              {t.etymology.formations[node.formation]}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-[#3A342D]">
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

            <p className="mt-4 text-[11px] text-[#8B8175]">{t.etymology.familyTreeHint}</p>
          </div>
        </div>

        {/* Right: Dynamic Evolution Theater & Cultural Explanation */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs sm:p-6">
            {/* Top Character Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE7DB] pb-4">
              <div className="flex items-center gap-3.5">
                <span className="font-hanzi text-5xl font-bold text-[#1F1D1A]">
                  {activeNode.char}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-[#B83B2A]">{activeNode.pinyin}</span>
                    <button
                      onClick={() => speakChinese(activeNode.char)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#1F1D1A] px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-[#3A352E]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>{t.etymology.pronounce}</span>
                    </button>
                  </div>
                  <p className="mt-1 text-sm text-[#574F45]">{activeNode.meaning[language]}</p>
                </div>
              </div>

              <button
                onClick={() => onJumpToStudy(activeNode.char)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B83B2A]/30 bg-[#B83B2A]/8 px-3.5 py-2 text-xs font-semibold text-[#9E2A1B] transition hover:bg-[#B83B2A]/15"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{t.etymology.goToStudy}</span>
              </button>
            </div>

            {/* Evolution Theater Stage */}
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6F665B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C28C2C]" />
                  <span>{t.etymology.evolutionTitle}</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (!isPlaying && stageIdx === activeNode.stages.length - 1) {
                        handleReplay();
                      } else {
                        setIsPlaying((p) => !p);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#2F6F5E] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#235648]"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>
                      {isPlaying ? t.etymology.pauseEvolution : t.etymology.playEvolution}
                    </span>
                  </button>
                  <button
                    onClick={handleReplay}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#DDD2C0] bg-[#FAF6EE] px-2.5 py-1.5 text-xs font-medium text-[#524B42] hover:bg-[#EFE7DA]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.etymology.replayEvolution}</span>
                  </button>
                </div>
              </div>

              {/* Animated Parchment Stage Canvas */}
              <div className="relative mt-3 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#E3D7C4] bg-gradient-to-b from-[#FAF4E8] to-[#F3EAD8] px-6 py-7">
                {/* Era badge */}
                <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold text-white shadow-xs"
                    style={{ backgroundColor: STAGE_COLORS[stageIdx] }}
                  >
                    {t.etymology.stages[currentStage.stage]}
                  </span>
                  <span className="rounded-full border border-[#D8CBB8] bg-[#FFFDF9]/80 px-2.5 py-0.5 text-xs font-medium text-[#6B6155]">
                    {currentStage.era[language]}
                  </span>
                </div>

                {/* Large animated vector evolution glyph */}
                <div className="mizige flex h-52 w-52 items-center justify-center rounded-2xl bg-[#FFFDF9]/95 shadow-sm">
                  <StageSvg
                    stage={currentStage}
                    color={STAGE_COLORS[stageIdx]}
                    animateKey={`${activeNode.char}-${stageIdx}-${playNonce}`}
                    size={184}
                  />
                </div>

                <p className="mt-4 max-w-md text-center text-sm font-medium text-[#474038]">
                  {currentStage.note[language]}
                </p>

                {/* Interactive Timeline Slider */}
                <div className="mt-5 w-full max-w-md">
                  <input
                    type="range"
                    min={0}
                    max={activeNode.stages.length - 1}
                    value={stageIdx}
                    onChange={(e) => {
                      setIsPlaying(false);
                      setStageIdx(Number(e.target.value));
                    }}
                    className="w-full accent-[#B83B2A]"
                  />
                </div>
              </div>

              {/* 5-Stage Panorama Strip */}
              <div className="mt-3 grid grid-cols-5 gap-2">
                {activeNode.stages.map((st, idx) => {
                  const selected = idx === stageIdx;
                  return (
                    <button
                      key={st.stage}
                      onClick={() => {
                        setIsPlaying(false);
                        setStageIdx(idx);
                        setPlayNonce((n) => n + 1);
                      }}
                      className={`flex flex-col items-center rounded-xl border p-2 transition ${
                        selected
                          ? 'border-[#B83B2A] bg-[#B83B2A]/8 ring-1 ring-[#B83B2A]/50'
                          : 'border-[#EAE1D4] bg-[#FAF7F1] hover:border-[#CBBBA4]'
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

            {/* Cultural Story + Components Breakdown */}
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4 sm:col-span-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A7064]">
                  {t.etymology.storyTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2F2A24]">
                  {activeNode.story[language]}
                </p>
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
    </div>
  );
}
