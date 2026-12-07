import { useEffect, useState } from 'react';
import { SkipForward } from 'lucide-react';

interface OpeningSplashProps {
  onFinish: () => void;
}

/**
 * New-Chinese Ink-Wash & Vermilion Seal Opening Animation (~2.7s).
 * Skippable anytime; replays cleanly on demand for live competition demos.
 */
export function OpeningSplash({ onFinish }: OpeningSplashProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setExiting(true), 2250);
    const doneTimer = window.setTimeout(() => onFinish(), 2750);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFinish]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onFinish, 220);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F8F3E8] transition-opacity duration-500 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-label="Opening Animation"
    >
      <style>{`
        @keyframes hfInkSpread {
          0% { transform: scale(0.35); opacity: 0; }
          45% { opacity: 0.22; }
          100% { transform: scale(1.65); opacity: 0.08; }
        }
        @keyframes hfSealDrop {
          0% { transform: scale(1.9) rotate(-8deg); opacity: 0; }
          65% { transform: scale(0.95) rotate(1deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes hfBrushSweep {
          0% { stroke-dashoffset: 360; opacity: 0.1; }
          100% { stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes hfTitleRise {
          0% { transform: translateY(16px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        className="absolute right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#D8CBB8] bg-[#FFFDF9]/85 px-3.5 py-1.5 text-xs font-semibold text-[#5C5349] shadow-xs backdrop-blur-xs transition hover:border-[#B83B2A] hover:text-[#B83B2A]"
      >
        <span>跳过 · Skip</span>
        <SkipForward className="h-3.5 w-3.5" />
      </button>

      {/* Ink-wash expanding ripples */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-radial from-[#1F1D1A]/20 via-[#2F6F5E]/10 to-transparent blur-2xl"
        style={{ animation: 'hfInkSpread 2.4s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      />

      {/* Subtle floating ancient script watermarks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-around opacity-[0.06] select-none font-hanzi text-8xl text-[#1F1D1A] sm:text-9xl"
      >
        <span>木</span>
        <span>日</span>
        <span>水</span>
        <span>山</span>
      </div>

      {/* Center Choreography */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        {/* Animated Brush Circle + Seal Stamp */}
        <div className="relative flex h-36 w-36 items-center justify-center">
          <svg viewBox="0 0 140 140" className="absolute inset-0 h-full w-full">
            <circle
              cx="70"
              cy="70"
              r="58"
              fill="none"
              stroke="#1F1D1A"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="360"
              opacity="0.75"
              style={{ animation: 'hfBrushSweep 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
            />
          </svg>

          <div
            className="seal-stamp flex h-22 w-22 items-center justify-center rounded-2xl text-[#FFFDF9]"
            style={{ animation: 'hfSealDrop 0.75s cubic-bezier(0.2, 0.9, 0.3, 1.1) 0.45s both' }}
          >
            <span className="font-hanzi text-5xl font-bold leading-none">墨</span>
          </div>
        </div>

        {/* Brand Reveal */}
        <div
          className="mt-6 space-y-2"
          style={{ animation: 'hfTitleRise 0.7s ease-out 0.95s both' }}
        >
          <div className="flex items-center justify-center gap-2.5">
            <h1 className="font-serif-cn text-3xl font-bold tracking-[0.18em] text-[#1F1D1A] sm:text-4xl">
              墨韵汉字
            </h1>
            <span className="rounded-full border border-[#B83B2A]/30 bg-[#B83B2A]/8 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-[#9E2A1B]">
              HanziFlow
            </span>
          </div>
          <p className="text-sm font-medium tracking-wider text-[#62594E]">
            HSK 3.0 三千字 · 识记 · 探源 · 自测
          </p>
          <p className="text-xs text-[#8D8275]">
            From Ancient Origins to Everyday Fluency · 3,000 Characters
          </p>
        </div>

        {/* Progress Ink Bar */}
        <div className="mt-7 h-1 w-40 overflow-hidden rounded-full bg-[#E3D9C8]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2F6F5E] via-[#B83B2A] to-[#C28C2C]"
            style={{
              width: '100%',
              transformOrigin: 'left',
              animation: 'hfBrushSweep 2.2s linear forwards',
            }}
          />
        </div>
      </div>
    </div>
  );
}
