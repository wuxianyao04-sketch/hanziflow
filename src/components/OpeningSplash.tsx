import { useCallback, useEffect, useRef, useState } from 'react';
import { SkipForward } from 'lucide-react';

interface OpeningSplashProps {
  onFinish: () => void;
}

/**
 * Ink-Wash & Vermilion Seal Opening Choreography (~2.5s).
 * Respects prefers-reduced-motion, prevents double onFinish firing, and supports Escape skip.
 */
export function OpeningSplash({ onFinish }: OpeningSplashProps) {
  const [exiting, setExiting] = useState(false);
  const finishedRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const completeOnce = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAllTimers();
    onFinish();
  }, [clearAllTimers, onFinish]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    setExiting(true);
    clearAllTimers();
    timersRef.current.push(window.setTimeout(completeOnce, 180));
  }, [clearAllTimers, completeOnce]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      completeOnce();
      return;
    }

    timersRef.current.push(
      window.setTimeout(() => setExiting(true), 2100),
      window.setTimeout(completeOnce, 2550),
    );
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearAllTimers();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [clearAllTimers, completeOnce, handleSkip]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F3EFE8] transition-opacity duration-400 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="墨韵汉字开幕动画"
    >
      <button
        type="button"
        onClick={handleSkip}
        className="hf-btn absolute right-5 top-5 z-20 inline-flex min-h-[40px] items-center gap-1.5 rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] px-4 py-1.5 text-xs font-semibold text-[#4F5752] hover:border-[#1F4E43] hover:text-[#1F4E43]"
      >
        <span>跳过 · Skip</span>
        <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[400px] w-[400px] rounded-full bg-radial from-[#181614]/18 via-[#245F50]/8 to-transparent blur-2xl"
        style={{ animation: 'hfInkSpread 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-around font-hanzi text-8xl text-[#181614] opacity-[0.05] sm:text-9xl"
      >
        <span>木</span>
        <span>日</span>
        <span>水</span>
        <span>山</span>
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative flex h-36 w-36 items-center justify-center">
          <svg viewBox="0 0 140 140" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle
              cx="70"
              cy="70"
              r="58"
              fill="none"
              stroke="#181614"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="360"
              opacity="0.72"
              style={{ animation: 'hfBrushSweep 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            />
          </svg>

          <div
            className="seal-stamp flex h-22 w-22 items-center justify-center rounded-2xl text-[#FFFDF9]"
            style={{ animation: 'hfSealDrop 0.7s cubic-bezier(0.2, 0.9, 0.3, 1.1) 0.4s both' }}
          >
            <span className="font-hanzi text-5xl font-bold leading-none">墨</span>
          </div>
        </div>

        <div
          className="mt-6 space-y-2"
          style={{ animation: 'hfTitleRise 0.6s ease-out 0.85s both' }}
        >
          <div className="flex items-center justify-center gap-2.5">
            <p className="font-serif-cn text-3xl font-bold tracking-[0.18em] text-[#181614] sm:text-4xl">
              墨韵汉字
            </p>
            <span
              translate="no"
              className="rounded-md border border-[#B43424]/30 bg-[#B43424]/8 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-[#8E2316]"
            >
              HanziFlow
            </span>
          </div>
          <p className="text-sm font-medium tracking-wider text-[#575047]">
            HSK 3.0 三千字 · 识记 · 探源 · 自测
          </p>
          <p className="text-xs text-[#665E54]">
            From Ancient Origins to Everyday Fluency · 3,000 Characters
          </p>
        </div>

        <div
          className="mt-7 h-1 w-40 overflow-hidden rounded-full bg-[#DDD6C8]"
          aria-hidden="true"
        >
          <div
            className="h-full origin-left rounded-full bg-[#1F4E43]"
            style={{ animation: 'hfBarProgress 2.1s linear forwards' }}
          />
        </div>
      </div>
    </div>
  );
}
