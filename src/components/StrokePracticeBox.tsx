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
      strokeColor: '#1F1D1A',
      radicalColor: '#B83B2A',
      outlineColor: '#D6C9B8',
      drawingColor: '#2F6F5E',
      drawingWidth: 16,
      strokeAnimationSpeed: 1.05,
      delayBetweenStrokes: 240,
      charDataLoader: (character, onComplete, onError) => {
        void (async () => {
          try {
            const localRes = await fetch(`./hanzi-writer-data/${encodeURIComponent(character)}.json`);
            if (localRes.ok) {
              const json = await localRes.json();
              onComplete(json);
              return;
            }
            const cdnRes = await fetch(
              `https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(character)}.json`,
            );
            if (cdnRes.ok) {
              const json = await cdnRes.json();
              onComplete(json);
              return;
            }
            setLoadFailed(true);
            onError(new Error('Stroke data unavailable'));
          } catch (err) {
            setLoadFailed(true);
            onError(err);
          }
        })();
      },
    });

    writerRef.current = writer;

    return () => {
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
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-[#E6DDD0] bg-[#FAF6EE] p-4">
      <div className="flex w-full items-center justify-between">
        <span className="text-xs font-semibold text-[#5E564C]">{t.study.strokeOrderTitle}</span>
        {quizSuccess && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#2F6F5E]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#235648]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t.study.writingSuccess}
          </span>
        )}
      </div>

      {/* Mi-Zi-Ge Grid */}
      <div className="mizige flex h-[200px] w-[200px] items-center justify-center rounded-xl shadow-inner">
        {loadFailed ? (
          <span className="font-hanzi text-8xl text-[#1F1D1A]">{char}</span>
        ) : (
          <div ref={containerRef} className="touch-none" />
        )}
      </div>

      {mode === 'quiz' && !quizSuccess && (
        <p className="text-center text-xs text-[#2F6F5E]">{t.study.writingHint}</p>
      )}

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={handleAnimate}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            mode === 'view'
              ? 'bg-[#B83B2A] text-white shadow-xs hover:bg-[#992D1E]'
              : 'border border-[#D8CBB8] bg-[#FFFDF9] text-[#3A352E] hover:bg-[#F3ECE0]'
          }`}
        >
          <Play className="h-3.5 w-3.5" />
          <span>{t.study.animateStroke}</span>
        </button>

        <button
          onClick={handleStartQuiz}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            mode === 'quiz'
              ? 'bg-[#2F6F5E] text-white shadow-xs hover:bg-[#24594B]'
              : 'border border-[#D8CBB8] bg-[#FFFDF9] text-[#3A352E] hover:bg-[#F3ECE0]'
          }`}
        >
          <PenTool className="h-3.5 w-3.5" />
          <span>{t.study.practiceWrite}</span>
        </button>

        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] px-2.5 py-1.5 text-xs font-medium text-[#5A5349] transition hover:bg-[#F3ECE0]"
          title={t.study.resetWrite}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t.study.resetWrite}</span>
        </button>
      </div>
    </div>
  );
}
