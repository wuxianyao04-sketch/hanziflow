import { useMemo } from 'react';
import type { EvolutionStage, EvolutionStageKey } from '../types/hanzi';

interface Point {
  x: number;
  y: number;
}

const SAMPLES = 24;
const STAGE_RGB_MAP: Record<EvolutionStageKey, [number, number, number]> = {
  oracle: [122, 75, 42],  // Oracle sepia
  bronze: [92, 74, 40],   // Bronze patina
  seal: [142, 38, 26],    // Seal vermilion
  clerical: [43, 76, 126], // Clerical indigo
  regular: [31, 29, 26],  // Regular ink
};

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerpColor(a: [number, number, number], b: [number, number, number], t: number): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function samplePath(d: string): Point[] {
  if (typeof document === 'undefined') return [];
  const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  pathEl.setAttribute('d', d);
  let total = 0;
  try {
    total = pathEl.getTotalLength();
  } catch {
    return [];
  }
  if (!Number.isFinite(total) || total <= 0) return [];
  const pts: Point[] = [];
  for (let i = 0; i <= SAMPLES; i += 1) {
    const p = pathEl.getPointAtLength((total * i) / SAMPLES);
    pts.push({ x: p.x, y: p.y });
  }
  return pts;
}

function centroidOf(pts: Point[]): Point {
  if (pts.length === 0) return { x: 50, y: 50 };
  let sx = 0;
  let sy = 0;
  for (const p of pts) {
    sx += p.x;
    sy += p.y;
  }
  return { x: sx / pts.length, y: sy / pts.length };
}

function pointsToPath(pts: Point[]): string {
  if (pts.length === 0) return '';
  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i += 1) {
    d += ` L${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
  }
  return d;
}

interface SmoothEvolutionCanvasProps {
  stages: EvolutionStage[];
  /** Continuous progress value in [0, stages.length - 1] */
  progress: number;
  size?: number;
}

/**
 * 60fps continuous SVG stroke-morphing renderer for Oracle -> Bronze -> Seal -> Clerical -> Regular.
 */
export function SmoothEvolutionCanvas({
  stages,
  progress,
  size = 192,
}: SmoothEvolutionCanvasProps) {
  // Pre-sample every stage's strokes once per character
  const sampledStages = useMemo(() => {
    return stages.map((st) => ({
      stage: st.stage,
      strokeWidth: st.strokeWidth ?? 5,
      strokes: st.svgPaths.map((d) => samplePath(d)).filter((pts) => pts.length > 0),
    }));
  }, [stages]);

  const maxIdx = Math.max(0, sampledStages.length - 1);
  const clamped = Math.max(0, Math.min(maxIdx, progress));
  const idxA = Math.min(Math.floor(clamped), Math.max(0, maxIdx - 1));
  const idxB = Math.min(idxA + 1, maxIdx);
  const rawT = idxA === idxB ? 0 : clamped - idxA;
  const t = easeInOutCubic(rawT);

  const stageA = sampledStages[idxA];
  const stageB = sampledStages[idxB];

  if (!stageA || !stageB) return null;

  const color = lerpColor(
    STAGE_RGB_MAP[stageA.stage] ?? STAGE_RGB_MAP.oracle,
    STAGE_RGB_MAP[stageB.stage] ?? STAGE_RGB_MAP.regular,
    t,
  );
  const strokeWidth = stageA.strokeWidth + (stageB.strokeWidth - stageA.strokeWidth) * t;
  const maxStrokes = Math.max(stageA.strokes.length, stageB.strokes.length);

  const renderedStrokes: { d: string; opacity: number }[] = [];

  for (let k = 0; k < maxStrokes; k += 1) {
    const ptsA = stageA.strokes[k];
    const ptsB = stageB.strokes[k];

    if (ptsA && ptsB) {
      const morphed = ptsA.map((pa, i) => {
        const pb = ptsB[i] ?? ptsB[ptsB.length - 1];
        return {
          x: pa.x + (pb.x - pa.x) * t,
          y: pa.y + (pb.y - pa.y) * t,
        };
      });
      renderedStrokes.push({ d: pointsToPath(morphed), opacity: 1 });
    } else if (ptsA) {
      // Gently fold out retiring stroke toward its centroid
      const c = centroidOf(ptsA);
      const shrink = t * 0.32;
      const faded = ptsA.map((pa) => ({
        x: pa.x + (c.x - pa.x) * shrink,
        y: pa.y + (c.y - pa.y) * shrink,
      }));
      renderedStrokes.push({ d: pointsToPath(faded), opacity: Math.max(0, 1 - t * 1.15) });
    } else if (ptsB) {
      // Gently unfold emerging stroke from its centroid
      const c = centroidOf(ptsB);
      const expand = (1 - t) * 0.32;
      const emerged = ptsB.map((pb) => ({
        x: pb.x + (c.x - pb.x) * expand,
        y: pb.y + (c.y - pb.y) * expand,
      }));
      renderedStrokes.push({ d: pointsToPath(emerged), opacity: Math.min(1, t * 1.15) });
    }
  }

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="overflow-visible">
      {renderedStrokes.map((st, idx) =>
        st.opacity > 0.01 ? (
          <path
            key={idx}
            d={st.d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={st.opacity}
          />
        ) : null,
      )}
    </svg>
  );
}
