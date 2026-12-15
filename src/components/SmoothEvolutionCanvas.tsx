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

interface EvolutionGlyphSvgProps {
  stage: EvolutionStage;
  color: string;
  className?: string;
}

/**
 * Renders a single EvolutionStage cleanly in either authentic outline fill mode
 * (verified paleographic/calligraphic SVGs) or legacy stroke mode.
 */
export function EvolutionGlyphSvg({ stage, color, className }: EvolutionGlyphSvgProps) {
  const isFill = stage.renderMode === 'fill';
  const vb = stage.viewBox ?? '0 0 100 100';

  return (
    <svg viewBox={vb} className={className} aria-hidden="true">
      <g transform={stage.transform}>
        {stage.svgPaths.map((d, idx) =>
          isFill ? (
            <path key={idx} d={d} fill={color} fillRule="nonzero" />
          ) : (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={color}
              strokeWidth={stage.strokeWidth ?? 5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ),
        )}
      </g>
    </svg>
  );
}

interface SmoothEvolutionCanvasProps {
  stages: EvolutionStage[];
  /** Continuous progress value in [0, stages.length - 1] */
  progress: number;
  size?: number;
}

/**
 * 60fps continuous renderer across verified historical script stages.
 * Uses silky pigment cross-dissolve + gentle scale for authentic filled outline SVGs,
 * and falls back to polyline stroke morphing if any stage uses stroke mode.
 */
export function SmoothEvolutionCanvas({
  stages,
  progress,
  size = 192,
}: SmoothEvolutionCanvasProps) {
  const usesFillOutlines = stages.some((st) => st.renderMode === 'fill');

  const sampledStages = useMemo(() => {
    if (usesFillOutlines) return [];
    return stages.map((st) => ({
      stage: st.stage,
      strokeWidth: st.strokeWidth ?? 5,
      strokes: st.svgPaths.map((d) => samplePath(d)).filter((pts) => pts.length > 0),
    }));
  }, [stages, usesFillOutlines]);

  const maxIdx = Math.max(0, stages.length - 1);
  const clamped = Math.max(0, Math.min(maxIdx, progress));
  const idxA = Math.min(Math.floor(clamped), Math.max(0, maxIdx - 1));
  const idxB = Math.min(idxA + 1, maxIdx);
  const rawT = idxA === idxB ? 0 : clamped - idxA;
  const t = easeInOutCubic(rawT);

  const stageObjA = stages[idxA];
  const stageObjB = stages[idxB];
  if (!stageObjA || !stageObjB) return null;

  const color = lerpColor(
    STAGE_RGB_MAP[stageObjA.stage] ?? STAGE_RGB_MAP.oracle,
    STAGE_RGB_MAP[stageObjB.stage] ?? STAGE_RGB_MAP.regular,
    t,
  );

  // Authentic outline mode: silky pigment & scale cross-dissolve between real rubbings & calligraphy
  if (usesFillOutlines) {
    const sameStage = idxA === idxB || t <= 0.001;
    const opacityA = sameStage ? 1 : Math.max(0, 1 - t);
    const opacityB = sameStage ? 0 : Math.min(1, t);
    const scaleA = sameStage ? 1 : 1 - 0.05 * t;
    const scaleB = sameStage ? 1 : 0.95 + 0.05 * t;

    return (
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        {opacityA > 0.01 && (
          <div
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={{ opacity: opacityA, transform: `scale(${scaleA.toFixed(4)})` }}
          >
            <EvolutionGlyphSvg stage={stageObjA} color={color} className="h-full w-full" />
          </div>
        )}
        {opacityB > 0.01 && (
          <div
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={{ opacity: opacityB, transform: `scale(${scaleB.toFixed(4)})` }}
          >
            <EvolutionGlyphSvg stage={stageObjB} color={color} className="h-full w-full" />
          </div>
        )}
      </div>
    );
  }

  // Legacy stroke-morphing fallback
  const stageA = sampledStages[idxA];
  const stageB = sampledStages[idxB];
  if (!stageA || !stageB) return null;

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
      const c = centroidOf(ptsA);
      const shrink = t * 0.32;
      const faded = ptsA.map((pa) => ({
        x: pa.x + (c.x - pa.x) * shrink,
        y: pa.y + (c.y - pa.y) * shrink,
      }));
      renderedStrokes.push({ d: pointsToPath(faded), opacity: Math.max(0, 1 - t * 1.15) });
    } else if (ptsB) {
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
