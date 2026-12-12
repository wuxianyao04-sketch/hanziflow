import { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { Play, PenTool, RotateCcw, CheckCircle2 } from 'lucide-react';
import type { UiDictionary } from '../i18n/translations';

interface StrokePracticeBoxProps {
  char: string;
  t: UiDictionary;
}

export function StrokePracticeBox({ char, t }: StrokePracticeBoxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const [mode, setMode] = useState<'view' | 'quiz'>('view');
  const [quizSuccess, setQuizSuccess] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    const controller = new AbortController();

    el.innerHTML = '';
    setMode('view');
    setQuizSuccess(false);
    setLoadFailed(false);

    const writer = HanziWriter.create(el, char, {
      width: 196,
      height: 196,
      padding: 14,
      showOutline: true,
      showCharacter: true,
      strokeColor: '#1A1D1B',
      radicalColor: '#A83324',
      outlineColor: '#D6CEC0',
      drawingColor: '#1F4E43',
      drawingWidth: 16,
      strokeAnimationSpeed: 1.05,
      delayBetweenStrokes: 240,
      charDataLoader: (character, onComplete, onError) => {
        void (async () => {
          try {
            const localRes = await fetch(`./hanzi-writer-data/${encodeURIComponent(character)}.json`, {
              signal: controller.signal,
            });
            if (cancelled) return;
            if (localRes.ok) {
              const json = await localRes.json();
              if (!cancelled) onComplete(json);
              return;
            }
            const cdnRes = await fetch(
              `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(character)}.json`,
              { signal: controller.signal },
            );
            if (cancelled) return;
            if (cdnRes.ok) {
              const json = await cdnRes.json();
              if (!cancelled) onComplete(json);
              return;
            }
            if (!cancelled) {
              setLoadFailed(true);
              onError(new Error('Stroke data unavailable'));
            }
          } catch (err) {
            if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) return;
            setLoadFailed(true);
            onError(err);
          }
        })();
      },
    });

    writerRef.current = writer;

    return () => {
      cancelled = true;
      controller.abort();
      el.innerHTML = '';
      writerRef.current = null;
    };
  }, [char]);

  const handleAnimate = () => {
    setMode('view');
    setQuizSuccess(false);
    writerRef.current?.cancelQuiz();
    writerRef.current?.showCharacter();
    writerRef.current?.animateCharacter();
  };

  const handleStartQuiz = () => {
    setMode('quiz');
    setQuizSuccess(false);
    writerRef.current?.quiz({
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      onComplete: () => {
        setQuizSuccess(true);
      },
    });
  };

  const handleReset = () => {
    setQuizSuccess(false);
    if (mode === 'quiz') {
      handleStartQuiz();
    } else {
      writerRef.current?.showCharacter();
    }
  };

  return (
    <div className="flex min-w-0 flex-col items-center gap-3 rounded-lg border border-[#DDD6C8] bg-[#F3EFE8]/60 p-4">
      <div className="flex w-full items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#4F5752]">{t.study.strokeOrderTitle}</span>
        <span aria-live="polite">
          {quizSuccess && (
            <span className="inline-flex items-center gap-1 rounded bg-[#1F4E43]/12 px-2 py-0.5 text-[11px] font-semibold text-[#163A32]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t.study.writingSuccess}
            </span>
          )}
        </span>
      </div>

      {/* Mi-Zi-Ge Grid */}
      <div className="mizige flex h-[200px] w-[200px] max-w-full items-center justify-center rounded-md">
        {loadFailed ? (
          <span className="font-hanzi text-8xl text-[#1A1D1B]">{char}</span>
        ) : (
          <div ref={containerRef} className="touch-none" />
        )}
      </div>

      {mode === 'quiz' && !quizSuccess && (
        <p className="text-center text-xs text-[#1F4E43]">{t.study.writingHint}</p>
      )}

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleAnimate}
          className={`hf-btn inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-xs font-semibold ${
            mode === 'view'
              ? 'bg-[#1F4E43] text-[#FAF8F3] hover:bg-[#163A32]'
              : 'border border-[#DDD6C8] bg-[#FAF8F3] text-[#1A1D1B] hover:border-[#1F4E43]'
          }`}
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.study.animateStroke}</span>
        </button>

        <button
          type="button"
          onClick={handleStartQuiz}
          className={`hf-btn inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-xs font-semibold ${
            mode === 'quiz'
              ? 'bg-[#A83324] text-[#FAF8F3] hover:bg-[#87261A]'
              : 'border border-[#DDD6C8] bg-[#FAF8F3] text-[#1A1D1B] hover:border-[#1F4E43]'
          }`}
        >
          <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.study.practiceWrite}</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="hf-btn inline-flex items-center gap-1 rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] px-2.5 py-1.5 text-xs font-medium text-[#4F5752] hover:border-[#1A1D1B] hover:text-[#1A1D1B]"
          title={t.study.resetWrite}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.study.resetWrite}</span>
        </button>
      </div>
    </div>
  );
}
