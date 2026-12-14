import { useEffect, useRef, useState } from 'react';
import { Info, Pause, Play, RotateCcw } from 'lucide-react';
import type { EtymologyNode, EvolutionStageKey, LangCode } from '../types/hanzi';
import type { UiDictionary } from '../i18n/translations';
import { SmoothEvolutionCanvas } from './SmoothEvolutionCanvas';

interface EvolutionTheaterProps {
  node: EtymologyNode;
  language: LangCode;
  uiLang: LangCode;
  t: UiDictionary;
  compact?: boolean;
}

const STAGE_COLOR_MAP: Record<EvolutionStageKey, string> = {
  oracle: '#7A4B2A',
  bronze: '#5C4A28',
  seal: '#87261A',
  clerical: '#264573',
  regular: '#1A1D1B',
};

/**
 * Reusable 60fps continuous 5-stage script evolution theater (Oracle -> Bronze -> Seal -> Clerical -> Regular).
 * Shared cleanly between Culture Micro-Galleries (for the 47 overlapping icons) and the 5-Stage Evolution Graph tab.
 */
export function EvolutionTheater({ node, language, uiLang, t, compact = false }: EvolutionTheaterProps) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [progress, setProgress] = useState<number>(prefersReducedMotion ? node.stages.length - 1 : 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(!prefersReducedMotion);
  const [glideTick, setGlideTick] = useState<number>(0);
  const targetGlideRef = useRef<number | null>(null);

  // Reset cleanly whenever the displayed character changes
  useEffect(() => {
    targetGlideRef.current = null;
    setProgress(prefersReducedMotion ? node.stages.length - 1 : 0);
    setIsPlaying(!prefersReducedMotion);
  }, [node.char, node.stages.length, prefersReducedMotion]);

  // Silky 60fps requestAnimationFrame loop for both continuous auto-play and smooth stage-to-stage glide
  useEffect(() => {
    const maxProgress = node.stages.length - 1;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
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
  }, [isPlaying, node.stages.length, glideTick]);

  const nearestStageIdx = Math.max(
    0,
    Math.min(node.stages.length - 1, Math.round(progress)),
  );
  const currentStage = node.stages[nearestStageIdx] ?? node.stages[0];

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

  const firstStage = node.stages[0]?.stage ?? 'oracle';
  const stageCountLabel =
    firstStage === 'oracle'
      ? uiLang === 'zh'
        ? '五体连续字形演变（甲骨 → 金文 → 小篆 → 隶书 → 楷书）'
        : '5-Stage Script Evolution (Oracle → Regular)'
      : firstStage === 'bronze'
        ? uiLang === 'zh'
          ? '四体严谨断代演变（始见周代金文 → 小篆 → 隶书 → 楷书 · 不伪造甲骨文）'
          : '4-Stage Attested Evolution (First attested in Zhou Bronze — no fabricated Oracle Bone)'
        : uiLang === 'zh'
          ? '三体严谨断代演变（始见秦汉小篆 → 隶书 → 楷书 · 不伪造甲骨文与金文）'
          : '3-Stage Attested Evolution (First attested in Qin-Han Seal — no fabricated Oracle/Bronze)';

  const gridColsClass =
    node.stages.length === 4
      ? 'grid-cols-4'
      : node.stages.length === 3
        ? 'grid-cols-3'
        : 'grid-cols-5';

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#4F5752]">{stageCountLabel}</span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              targetGlideRef.current = null;
              if (!isPlaying && progress >= node.stages.length - 1.02) {
                handleReplay();
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] bg-[#1F4E43] px-3 py-1.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#163A32]"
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
            className="hf-btn inline-flex items-center gap-1 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] px-2.5 py-1.5 text-xs font-medium text-[#4F5752] hover:border-[#1F4E43] hover:text-[#1A1D1B]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.etymology.replayEvolution}</span>
          </button>
        </div>
      </div>

      {/* Main Specimen Morphing Canvas */}
      <div
        className={`flex flex-col items-center justify-center rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8]/70 px-4 ${
          compact ? 'py-5' : 'py-6'
        }`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <span
            className="rounded-[4px] px-2.5 py-0.5 text-xs font-semibold text-[#FAF8F3] transition-colors duration-200"
            style={{ backgroundColor: STAGE_COLOR_MAP[currentStage.stage] }}
          >
            {t.etymology.stages[currentStage.stage]}
          </span>
          <span className="text-xs font-medium text-[#4F5752]">
            {currentStage.era[language]}
          </span>
        </div>

        <div
          className={`mizige flex items-center justify-center rounded-[6px] bg-[#FAF8F3] ${
            compact ? 'h-44 w-44' : 'h-48 w-48'
          }`}
        >
          <SmoothEvolutionCanvas
            stages={node.stages}
            progress={progress}
            size={compact ? 160 : 176}
          />
        </div>

        <p className="mt-3.5 min-h-[20px] max-w-md text-center text-sm font-medium text-[#1A1D1B]">
          {currentStage.note[language]}
        </p>

        {/* Continuous 0..400 Floating-Point Scrubber */}
        <div className="mt-3.5 w-full max-w-md">
          <input
            type="range"
            aria-label={`「${node.char}」${stageCountLabel}`}
            min={0}
            max={(node.stages.length - 1) * 100}
            step={1}
            value={Math.round(progress * 100)}
            onChange={(e) => {
              targetGlideRef.current = null;
              setIsPlaying(false);
              setProgress(Number(e.target.value) / 100);
            }}
            className="w-full cursor-pointer accent-[#A83324]"
          />
          <div className="mt-1 flex justify-between text-[11px] font-medium text-[#4F5752]">
            {node.stages.map((st, idx) => (
              <span
                key={st.stage}
                className={idx === nearestStageIdx ? 'font-bold text-[#A83324]' : ''}
              >
                {t.etymology.stages[st.stage]}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic Quick Glide Thumbnails (5-stage Oracle or 4-stage Bronze) */}
      <div className={`grid gap-2 ${gridColsClass}`}>
        {node.stages.map((st, idx) => {
          const selected = idx === nearestStageIdx;
          return (
            <button
              key={st.stage}
              type="button"
              aria-pressed={selected}
              onClick={() => handleGlideToStage(idx)}
              className={`hf-btn flex flex-col items-center rounded-[6px] border p-2 ${
                selected
                  ? 'border-[#A83324] bg-[#A83324]/8'
                  : 'border-[#DDD6C8] bg-[#FAF8F3] hover:border-[#1F4E43]'
              }`}
            >
              <svg viewBox="0 0 100 100" className="h-10 w-10">
                {st.svgPaths.map((d, pIdx) => (
                  <path
                    key={pIdx}
                    d={d}
                    fill="none"
                    stroke={STAGE_COLOR_MAP[st.stage]}
                    strokeWidth={st.strokeWidth ?? 5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </svg>
              <span
                className={`mt-1 truncate text-[11px] font-semibold ${
                  selected ? 'text-[#A83324]' : 'text-[#4F5752]'
                }`}
              >
                {t.etymology.stages[st.stage]}
              </span>
            </button>
          );
        })}
      </div>

      {node.sourceCitation && (
        <div className="flex items-start gap-1.5 pt-1 text-[11px] text-[#4F5752]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#264573]" aria-hidden="true" />
          <span>
            {node.sourceCitation[language]}
            {language === 'zh' ? '（连续形变仅作教学辅助演示）' : ' (smooth morphing is a visual learning aid)'}
          </span>
        </div>
      )}
    </div>
  );
}
