import type { ReactNode } from 'react';

export interface SceneRenderContext {
  hideChar: boolean;
  uid: string;
}

export type SceneRenderer = (ctx: SceneRenderContext) => ReactNode;

export function SceneSvg({ bg = '#F5F0E6', children }: { bg?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full">
      <rect width="240" height="120" fill={bg} />
      {children}
    </svg>
  );
}

/** Animated vermilion indicator triangle pointing down to a target x, y */
export function PointerDown({ x, y }: { x: number; y: number }) {
  return (
    <polygon
      points={`${x},${y} ${x - 7},${y - 11} ${x + 7},${y - 11}`}
      fill="#B83B2A"
      style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }}
    />
  );
}

export function makeColorScene(
  fill: string,
  bg: string,
  ring: string,
  innerStroke?: string,
): SceneRenderer {
  return () => (
    <SceneSvg bg={bg}>
      <path
        d="M42 82 Q115 62 198 78"
        fill="none"
        stroke={fill}
        strokeWidth="20"
        strokeLinecap="round"
        opacity="0.86"
        style={{ animation: 'hfDrift 4s ease-in-out infinite' }}
      />
      <circle
        cx="120"
        cy="54"
        r="27"
        fill={fill}
        stroke={ring}
        strokeWidth="3.5"
        style={{ transformOrigin: '120px 54px', animation: 'hfPulse 2.8s ease-in-out infinite' }}
      />
      {innerStroke && (
        <circle cx="120" cy="54" r="23" fill="none" stroke={innerStroke} strokeWidth="1.2" opacity="0.6" />
      )}
    </SceneSvg>
  );
}

export function makeNumberScene(label: string, dotCount?: number): SceneRenderer {
  return () => {
    const isLarge = label.length >= 3;
    const dots = dotCount ?? 0;
    return (
      <SceneSvg bg="#F7F1E5">
        <rect x="44" y="16" width="152" height="88" rx="12" fill="#FFFDF9" stroke="#D8CBB8" strokeWidth="2.8" />
        <text
          x="120"
          y={dots > 0 ? '60' : '74'}
          textAnchor="middle"
          fontFamily="ui-rounded, system-ui, sans-serif"
          fontSize={isLarge ? (label.length >= 5 ? '30' : '38') : dots > 0 ? '40' : '50'}
          fontWeight="800"
          fill="#B83B2A"
          style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}
        >
          {label}
        </text>
        {dots > 0 && (
          <g>
            {Array.from({ length: dots }, (_, i) => {
              const cols = dots <= 5 ? dots : Math.ceil(dots / 2);
              const row = dots <= 5 ? 0 : Math.floor(i / cols);
              const col = dots <= 5 ? i : i % cols;
              const rowCount = dots <= 5 ? dots : row === 0 ? cols : dots - cols;
              const spacing = 18;
              const startX = 120 - ((rowCount - 1) * spacing) / 2;
              const cx = startX + col * spacing;
              const cy = dots <= 5 ? 84 : row === 0 ? 77 : 92;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="4.5"
                  fill="#2F6F5E"
                  style={{
                    transformOrigin: `${cx}px ${cy}px`,
                    animation: `hfPulse 2.4s ease-in-out ${i * 0.08}s infinite`,
                  }}
                />
              );
            })}
          </g>
        )}
      </SceneSvg>
    );
  };
}

export function makeArrowScene(
  dir: 'up' | 'down' | 'left' | 'right',
): SceneRenderer {
  const animMap = {
    up: 'hfArrowUp 1.8s ease-in-out infinite',
    down: 'hfArrowDown 1.8s ease-in-out infinite',
    left: 'hfArrowLeft 1.8s ease-in-out infinite',
    right: 'hfArrowRight 1.8s ease-in-out infinite',
  };
  const rotMap = { up: -90, down: 90, left: 180, right: 0 };
  return () => (
    <SceneSvg bg="#F3EFE6">
      <circle cx="120" cy="60" r="42" fill="#FFFDF9" stroke="#DDD2C0" strokeWidth="2.5" />
      <g style={{ animation: animMap[dir] }}>
        <g transform={`rotate(${rotMap[dir]} 120 60)`}>
          <line x1="94" y1="60" x2="136" y2="60" stroke="#B83B2A" strokeWidth="9" strokeLinecap="round" />
          <polygon points="154,60 130,42 130,78" fill="#B83B2A" />
        </g>
      </g>
    </SceneSvg>
  );
}

export function makeCompassScene(
  dir: 'N' | 'S' | 'E' | 'W',
  angle: number,
): SceneRenderer {
  const labelPos = {
    N: { x: 120, y: 19 },
    S: { x: 120, y: 113 },
    E: { x: 176, y: 65 },
    W: { x: 64, y: 65 },
  }[dir];
  return () => (
    <SceneSvg bg="#F3EFE6">
      <circle cx="120" cy="62" r="36" fill="#FFFDF9" stroke="#264573" strokeWidth="3" />
      <text x={labelPos.x} y={labelPos.y} textAnchor="middle" fontSize="13" fontWeight="800" fill="#B83B2A">
        {dir}
      </text>
      <g transform={`rotate(${angle} 120 62)`}>
        <g style={{ transformOrigin: '120px 62px', animation: 'hfCompass 3.2s ease-in-out infinite' }}>
          <polygon points="120,32 110,62 130,62" fill="#B83B2A" />
          <polygon points="120,92 110,62 130,62" fill="#94A3B8" />
          <circle cx="120" cy="62" r="4" fill="#FFFDF9" stroke="#264573" strokeWidth="2" />
        </g>
      </g>
    </SceneSvg>
  );
}

export function makePositionScene(
  mode: 'in' | 'out' | 'center' | 'front' | 'back',
): SceneRenderer {
  return () => (
    <SceneSvg bg="#F5F0E6">
      {mode === 'in' && (
        <>
          <rect x="78" y="26" width="84" height="68" rx="10" fill="#FFFDF9" stroke="#264573" strokeWidth="3.5" />
          <circle cx="120" cy="60" r="14" fill="#B83B2A" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.2s ease-in-out infinite' }} />
        </>
      )}
      {mode === 'out' && (
        <>
          <rect x="64" y="28" width="74" height="64" rx="10" fill="#FFFDF9" stroke="#94A3B8" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="174" cy="60" r="14" fill="#B83B2A" style={{ animation: 'hfArrowRight 2s ease-in-out infinite' }} />
        </>
      )}
      {mode === 'center' && (
        <>
          <rect x="64" y="24" width="112" height="72" rx="10" fill="#FFFDF9" stroke="#264573" strokeWidth="3" />
          <line x1="120" y1="24" x2="120" y2="96" stroke="#D1C7B7" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="64" y1="60" x2="176" y2="60" stroke="#D1C7B7" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="120" cy="60" r="12" fill="#B83B2A" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.2s ease-in-out infinite' }} />
        </>
      )}
      {mode === 'front' && (
        <>
          <rect x="92" y="28" width="64" height="54" rx="8" fill="#C9C0B1" stroke="#8C8378" strokeWidth="2.5" />
          <rect x="76" y="42" width="64" height="54" rx="8" fill="#B83B2A" stroke="#FFFDF9" strokeWidth="2.5" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }} />
        </>
      )}
      {mode === 'back' && (
        <>
          <rect x="94" y="24" width="64" height="54" rx="8" fill="#B83B2A" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }} />
          <rect x="74" y="44" width="64" height="54" rx="8" fill="#D5CDC0" stroke="#8C8378" strokeWidth="2.5" />
        </>
      )}
    </SceneSvg>
  );
}
