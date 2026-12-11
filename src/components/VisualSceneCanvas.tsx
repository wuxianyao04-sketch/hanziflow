interface VisualSceneCanvasProps {
  sceneKey: string;
  compact?: boolean;
  hideChar?: boolean;
}

const COLOR_SWATCHES: Record<string, { fill: string; bg: string; ring: string }> = {
  black: { fill: '#1C1B19', bg: '#EFECE6', ring: '#57534E' },
  red: { fill: '#C83228', bg: '#FDF1EE', ring: '#E88A80' },
  yellow: { fill: '#EAB308', bg: '#FEF9E7', ring: '#FACC15' },
  blue: { fill: '#2563EB', bg: '#EFF6FF', ring: '#93C5FD' },
  green: { fill: '#2E8B57', bg: '#ECFDF3', ring: '#86EFAC' },
  gray: { fill: '#78716C', bg: '#F4F3F1', ring: '#A8A29E' },
  purple: { fill: '#7E22CE', bg: '#FAF5FF', ring: '#D8B4FE' },
  pink: { fill: '#EC4899', bg: '#FDF2F8', ring: '#F9A8D4' },
  white: { fill: '#FFFFFF', bg: '#E7E0D3', ring: '#B8AEA0' },
};

/**
 * Lightweight animated Xuan-paper SVG scene illustrations for character meaning visualization
 * and the "Look at Picture -> Choose Character" game. Covers 42 classic scenes + 147 concrete review scenes.
 */
export function VisualSceneCanvas({
  sceneKey,
  compact = false,
  hideChar = false,
}: VisualSceneCanvasProps) {
  const heightClass = compact ? 'h-32' : 'h-44';
  const [prefix, sub = ''] = sceneKey.includes(':') ? sceneKey.split(':') : [sceneKey, ''];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#E4D9C8] bg-[#F7F1E5] ${heightClass}`}
      aria-label={`Visual scene: ${sceneKey}`}
    >
      <style>{`
        @keyframes hfWave { 0% { transform: translateX(0); } 100% { transform: translateX(-28px); } }
        @keyframes hfFall { 0% { transform: translateY(-10px); opacity: 0; } 30% { opacity: 1; } 100% { transform: translateY(26px); opacity: 0; } }
        @keyframes hfFlame { 0%,100% { transform: scaleY(1) translateY(0); } 50% { transform: scaleY(1.08) translateY(-2px); } }
        @keyframes hfSway { 0%,100% { transform: rotate(-1.8deg); } 50% { transform: rotate(1.8deg); } }
        @keyframes hfFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes hfSteam { 0% { transform: translateY(6px); opacity: 0; } 50% { opacity: 0.7; } 100% { transform: translateY(-10px); opacity: 0; } }
        @keyframes hfTrain { 0% { transform: translateX(-18px); } 100% { transform: translateX(18px); } }
        @keyframes hfPulse { 0%,100% { transform: scale(1); opacity: 0.92; } 50% { transform: scale(1.09); opacity: 1; } }
        @keyframes hfDrift { 0%,100% { transform: translateX(-6px); } 50% { transform: translateX(8px); } }
        @keyframes hfTwinkle { 0%,100% { opacity: 0.35; transform: scale(0.85); } 50% { opacity: 1; transform: scale(1.15); } }
        @keyframes hfRipple { 0% { transform: scale(0.75); opacity: 0.85; } 100% { transform: scale(1.45); opacity: 0; } }
        @keyframes hfSpinSlow { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes hfBlink { 0%,42%,58%,100% { transform: scaleY(1); } 50% { transform: scaleY(0.12); } }
      `}</style>

      {/* ==================== 1. COLOR SWATCHES (color:*) ==================== */}
      {prefix === 'color' && (() => {
        const sw = COLOR_SWATCHES[sub] ?? COLOR_SWATCHES.red;
        return (
          <svg viewBox="0 0 240 120" className="h-full w-full">
            <rect width="240" height="120" fill={sw.bg} />
            <path d="M46 78 Q115 58 194 74" fill="none" stroke={sw.fill} strokeWidth="22" strokeLinecap="round" opacity="0.88" />
            <circle cx="120" cy="54" r="28" fill={sw.fill} stroke={sw.ring} strokeWidth="3.5" style={{ transformOrigin: '120px 54px', animation: 'hfPulse 2.6s ease-in-out infinite' }} />
          </svg>
        );
      })()}

      {/* ==================== 2. NUMBERS & MATH (num:* / math:*) ==================== */}
      {prefix === 'num' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F8F2E6" />
          <rect x="66" y="18" width="108" height="84" rx="14" fill="#FFFDF9" stroke="#D8CBB8" strokeWidth="3" />
          <text
            x="120"
            y={sub === '2x' ? '68' : '78'}
            textAnchor="middle"
            fontFamily="ui-rounded, system-ui, sans-serif"
            fontSize={sub === '2x' ? '26' : '54'}
            fontWeight="800"
            fill="#B83B2A"
            style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}
          >
            {sub === '2x' ? '2 → 4 → 8' : sub}
          </text>
        </svg>
      )}

      {prefix === 'math' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F7F1E5" />
          {sub === 'half' && (
            <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
              <path d="M114 26 A34 34 0 0 0 114 94 Z" fill="#D95338" />
              <path d="M126 26 A34 34 0 0 1 126 94 Z" fill="#F2B880" stroke="#D95338" strokeWidth="2.5" />
              <line x1="120" y1="16" x2="120" y2="104" stroke="#2B4C7E" strokeWidth="2.5" strokeDasharray="5 4" />
            </g>
          )}
          {sub === 'plus' && (
            <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
              <circle cx="120" cy="60" r="36" fill="#FFFDF9" stroke="#2F6F5E" strokeWidth="3" />
              <line x1="120" y1="38" x2="120" y2="82" stroke="#2F6F5E" strokeWidth="7" strokeLinecap="round" />
              <line x1="98" y1="60" x2="142" y2="60" stroke="#2F6F5E" strokeWidth="7" strokeLinecap="round" />
            </g>
          )}
          {sub === 'multiply' && (
            <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
              <circle cx="120" cy="60" r="36" fill="#FFFDF9" stroke="#2B4C7E" strokeWidth="3" />
              <line x1="102" y1="42" x2="138" y2="78" stroke="#2B4C7E" strokeWidth="7" strokeLinecap="round" />
              <line x1="138" y1="42" x2="102" y2="78" stroke="#2B4C7E" strokeWidth="7" strokeLinecap="round" />
            </g>
          )}
          {sub === 'cross' && (
            <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.2s ease-in-out infinite' }}>
              <circle cx="120" cy="60" r="36" fill="#FDF2F0" stroke="#B83B2A" strokeWidth="3.5" />
              <line x1="102" y1="42" x2="138" y2="78" stroke="#B83B2A" strokeWidth="7" strokeLinecap="round" />
              <line x1="138" y1="42" x2="102" y2="78" stroke="#B83B2A" strokeWidth="7" strokeLinecap="round" />
            </g>
          )}
          {sub === 'circle' && (
            <circle cx="120" cy="60" r="34" fill="none" stroke="#B83B2A" strokeWidth="6" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.6s ease-in-out infinite' }} />
          )}
        </svg>
      )}

      {/* ==================== 3. DIRECTIONS & COMPASS (dir:*) ==================== */}
      {prefix === 'dir' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F3EFE6" />
          {sub === 'north' && (
            <>
              <circle cx="120" cy="64" r="38" fill="#FFFDF9" stroke="#2B4C7E" strokeWidth="3" />
              <text x="120" y="21" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B83B2A">N</text>
              <polygon points="120,32 110,64 130,64" fill="#B83B2A" />
              <polygon points="120,96 110,64 130,64" fill="#94A3B8" />
            </>
          )}
          {sub === 'turn' && (
            <>
              <path d="M64 98 L64 62 Q64 36 96 36 L168 36" fill="none" stroke="#B83B2A" strokeWidth="10" strokeLinecap="round" />
              <polygon points="184,36 160,22 160,50" fill="#B83B2A" />
            </>
          )}
          {(sub === 'left' || sub === 'right' || sub === 'up' || sub === 'down') && (
            <g
              transform={
                sub === 'left'
                  ? 'rotate(180 120 60)'
                  : sub === 'up'
                    ? 'rotate(-90 120 60)'
                    : sub === 'down'
                      ? 'rotate(90 120 60)'
                      : undefined
              }
            >
              <circle cx="120" cy="60" r="40" fill="#FFFDF9" stroke="#DDD2C0" strokeWidth="2.5" />
              <line x1="88" y1="60" x2="144" y2="60" stroke="#B83B2A" strokeWidth="10" strokeLinecap="round" />
              <polygon points="160,60 136,42 136,78" fill="#B83B2A" />
            </g>
          )}
        </svg>
      )}

      {/* ==================== 4. VISUAL CONTRAST PAIRS (contrast:*) ==================== */}
      {prefix === 'contrast' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F6F0E4" />
          {sub === 'down' && (
            <>
              <line x1="42" y1="96" x2="200" y2="96" stroke="#9CA3AF" strokeWidth="2.5" />
              <line x1="42" y1="24" x2="42" y2="96" stroke="#9CA3AF" strokeWidth="2.5" />
              <polyline points="54,34 98,50 142,68 186,86" fill="none" stroke="#B83B2A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <polygon points="194,90 176,92 184,76" fill="#B83B2A" />
            </>
          )}
          {sub === 'up' && (
            <>
              <line x1="42" y1="96" x2="200" y2="96" stroke="#9CA3AF" strokeWidth="2.5" />
              <line x1="42" y1="24" x2="42" y2="96" stroke="#9CA3AF" strokeWidth="2.5" />
              <polyline points="54,86 98,70 142,48 186,30" fill="none" stroke="#2F6F5E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <polygon points="194,26 184,40 176,24" fill="#2F6F5E" />
            </>
          )}
          {sub === 'dark' && (
            <>
              <rect x="28" y="22" width="84" height="76" rx="8" fill="#FDF2D6" stroke="#D6C8B2" />
              <circle cx="70" cy="60" r="16" fill="#E59A38" />
              <rect x="128" y="22" width="84" height="76" rx="8" fill="#1E2536" stroke="#B83B2A" strokeWidth="3" />
              <path d="M176 44 C162 48 160 72 176 76 C167 70 167 50 176 44 Z" fill="#CBD5E1" />
              <polygon points="170,18 163,8 177,8" fill="#B83B2A" style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }} />
            </>
          )}
          {(sub === 'tall' || sub === 'short') && (
            <>
              <line x1="36" y1="102" x2="204" y2="102" stroke="#A89F91" strokeWidth="3" />
              <rect x="70" y="30" width="28" height="72" rx="6" fill={sub === 'tall' ? '#B83B2A' : '#BDB4A5'} />
              <rect x="142" y="62" width="28" height="40" rx="6" fill={sub === 'short' ? '#B83B2A' : '#BDB4A5'} />
              <polygon
                points={sub === 'tall' ? '84,24 77,13 91,13' : '156,56 149,45 163,45'}
                fill="#B83B2A"
                style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }}
              />
            </>
          )}
          {(sub === 'wide' || sub === 'narrow') && (
            <>
              <rect x="34" y="38" width="102" height="52" rx="8" fill={sub === 'wide' ? '#2F6F5E' : '#C8BFB0'} />
              <rect x="164" y="38" width="32" height="52" rx="6" fill={sub === 'narrow' ? '#2F6F5E' : '#C8BFB0'} />
              <polygon
                points={sub === 'wide' ? '85,30 78,19 92,19' : '180,30 173,19 187,19'}
                fill="#B83B2A"
                style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }}
              />
            </>
          )}
          {(sub === 'thick' || sub === 'thin') && (
            <>
              <rect x="44" y="36" width="66" height="54" rx="6" fill={sub === 'thick' ? '#B83B2A' : '#C8BFB0'} />
              <rect x="138" y="56" width="62" height="12" rx="4" fill={sub === 'thin' ? '#B83B2A' : '#C8BFB0'} />
              <polygon
                points={sub === 'thick' ? '77,28 70,17 84,17' : '169,48 162,37 176,37'}
                fill="#B83B2A"
                style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }}
              />
            </>
          )}
          {(sub === 'fine' || sub === 'coarse') && (
            <>
              <line x1="46" y1="44" x2="126" y2="44" stroke={sub === 'coarse' ? '#B83B2A' : '#B8AEA0'} strokeWidth="16" strokeLinecap="round" />
              <line x1="46" y1="82" x2="126" y2="82" stroke={sub === 'fine' ? '#B83B2A' : '#8A8073'} strokeWidth="3" strokeLinecap="round" />
              <polygon
                points={sub === 'fine' ? '144,82 158,75 158,89' : '144,44 158,37 158,51'}
                fill="#B83B2A"
              />
            </>
          )}
          {(sub === 'shallow' || sub === 'deep') && (
            <>
              <rect x="42" y="28" width="62" height="72" rx="4" fill="#FFFDF9" stroke="#64748B" strokeWidth="2.5" />
              <rect x="44" y="40" width="58" height="58" fill={sub === 'deep' ? '#2563EB' : '#93C5FD'} />
              <rect x="136" y="28" width="62" height="72" rx="4" fill="#FFFDF9" stroke="#64748B" strokeWidth="2.5" />
              <rect x="138" y="80" width="58" height="18" fill={sub === 'shallow' ? '#2563EB' : '#93C5FD'} />
              <polygon
                points={sub === 'shallow' ? '167,22 160,11 174,11' : '73,22 66,11 80,11'}
                fill="#B83B2A"
                style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }}
              />
            </>
          )}
          {(sub === 'fast' || sub === 'slow') && (
            <>
              <g opacity={sub === 'fast' ? 1 : 0.45}>
                <line x1="36" y1="42" x2="72" y2="42" stroke="#B83B2A" strokeWidth="3" strokeDasharray="6 4" />
                <circle cx="96" cy="34" r="7" fill="#B83B2A" />
                <path d="M94 42 L86 58 L74 68 M86 58 L102 68" stroke="#B83B2A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              </g>
              <g opacity={sub === 'slow' ? 1 : 0.45}>
                <ellipse cx="166" cy="84" rx="18" ry="11" fill="#2F6F5E" />
                <circle cx="188" cy="82" r="5.5" fill="#4D8F6B" />
                <line x1="154" y1="94" x2="152" y2="100" stroke="#235648" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="176" y1="94" x2="178" y2="100" stroke="#235648" strokeWidth="3.5" strokeLinecap="round" />
              </g>
              <polygon
                points={sub === 'fast' ? '96,20 89,9 103,9' : '166,64 159,53 173,53'}
                fill="#B83B2A"
                style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }}
              />
            </>
          )}
          {(sub === 'big' || sub === 'small') && (
            <>
              <circle cx="84" cy="62" r="34" fill={sub === 'big' ? '#B83B2A' : '#C8BFB0'} />
              <circle cx="168" cy="72" r="13" fill={sub === 'small' ? '#B83B2A' : '#C8BFB0'} />
              <polygon
                points={sub === 'big' ? '84,22 77,11 91,11' : '168,52 161,41 175,41'}
                fill="#B83B2A"
              />
            </>
          )}
        </svg>
      )}

      {/* ==================== 5. EXPRESSIONS & GESTURES (face:* / gesture:*) ==================== */}
      {prefix === 'face' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#FAF2E4" />
          <circle cx="120" cy="62" r="36" fill="#FDE0B6" stroke="#C68B59" strokeWidth="3" />
          {sub === 'smile' && (
            <>
              <path d="M102 52 Q107 46 112 52 M128 52 Q133 46 138 52" fill="none" stroke="#3C2F23" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M102 70 Q120 86 138 70" fill="none" stroke="#B83B2A" strokeWidth="3.8" strokeLinecap="round" />
              <circle cx="96" cy="64" r="5" fill="#F4978E" opacity="0.65" />
              <circle cx="144" cy="64" r="5" fill="#F4978E" opacity="0.65" />
            </>
          )}
          {sub === 'cry' && (
            <>
              <path d="M101 52 Q107 56 113 52 M127 52 Q133 56 139 52" fill="none" stroke="#3C2F23" strokeWidth="3" strokeLinecap="round" />
              <path d="M106 78 Q120 68 134 78" fill="none" stroke="#7A4C2E" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M105 60 L103 76 M135 60 L137 76" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" style={{ animation: 'hfFall 1.6s linear infinite' }} />
            </>
          )}
          {sub === 'angry' && (
            <>
              <line x1="98" y1="45" x2="113" y2="51" stroke="#B83B2A" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="142" y1="45" x2="127" y2="51" stroke="#B83B2A" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="107" cy="56" r="3.5" fill="#1F1D1A" />
              <circle cx="133" cy="56" r="3.5" fill="#1F1D1A" />
              <path d="M106 78 Q120 68 134 78" fill="none" stroke="#B83B2A" strokeWidth="3.6" strokeLinecap="round" />
            </>
          )}
          {sub === 'shock' && (
            <>
              <circle cx="107" cy="53" r="5" fill="#1F1D1A" />
              <circle cx="133" cy="53" r="5" fill="#1F1D1A" />
              <ellipse cx="120" cy="76" rx="8" ry="10" fill="#B83B2A" />
            </>
          )}
          {(sub === 'fear' || sub === 'worry') && (
            <>
              <line x1="98" y1="50" x2="112" y2="46" stroke="#574B3E" strokeWidth="3" strokeLinecap="round" />
              <line x1="142" y1="50" x2="128" y2="46" stroke="#574B3E" strokeWidth="3" strokeLinecap="round" />
              <circle cx="107" cy="56" r="3.8" fill="#1F1D1A" />
              <circle cx="133" cy="56" r="3.8" fill="#1F1D1A" />
              <path d="M106 78 Q113 72 120 78 T134 78" fill="none" stroke="#574B3E" strokeWidth="3" strokeLinecap="round" />
              <path d="M148 40 C148 40 143 49 148 52 C153 49 148 40 148 40 Z" fill="#3B82F6" />
            </>
          )}
          {sub === 'sleepy' && (
            <>
              <path d="M100 56 Q107 61 114 56 M126 56 Q133 61 140 56" fill="none" stroke="#4A3E31" strokeWidth="3" strokeLinecap="round" />
              <circle cx="120" cy="74" r="4" fill="#B86B52" />
              <text x="164" y="36" fontSize="18" fontWeight="800" fill="#2B4C7E" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>Zzz</text>
            </>
          )}
          {sub === 'silent' && (
            <>
              <circle cx="107" cy="54" r="3.5" fill="#1F1D1A" />
              <circle cx="133" cy="54" r="3.5" fill="#1F1D1A" />
              <line x1="108" y1="73" x2="132" y2="73" stroke="#574B3E" strokeWidth="3" strokeLinecap="round" />
              <rect x="116" y="64" width="8" height="26" rx="4" fill="#E8B48A" stroke="#9C6B43" strokeWidth="2" />
            </>
          )}
        </svg>
      )}

      {prefix === 'gesture' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F5EFE4" />
          {sub === 'no' && (
            <>
              <circle cx="120" cy="60" r="36" fill="#FDF2F0" stroke="#B83B2A" strokeWidth="5" />
              <line x1="95" y1="35" x2="145" y2="85" stroke="#B83B2A" strokeWidth="6" strokeLinecap="round" />
            </>
          )}
          {sub === 'thumb' && (
            <g style={{ transformOrigin: '120px 64px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
              <rect x="82" y="54" width="20" height="38" rx="4" fill="#2B4C7E" />
              <path d="M102 58 L116 30 C120 24 128 26 127 34 L124 50 L150 50 C157 50 160 56 156 62 L150 86 C148 90 143 92 136 92 L102 92 Z" fill="#F3C39B" stroke="#9A653D" strokeWidth="2.5" />
            </g>
          )}
          {sub === 'bow' && (
            <>
              <circle cx="108" cy="40" r="11" fill="#2B4C7E" />
              <path d="M98 54 Q118 52 130 74 L112 96 L94 96 Z" fill="#2F6F5E" />
              <path d="M124 62 L142 58" stroke="#E5B28A" strokeWidth="5" strokeLinecap="round" />
              <path d="M136 32 Q150 38 152 50" fill="none" stroke="#B83B2A" strokeWidth="2.5" strokeDasharray="4 3" />
            </>
          )}
          {sub === 'clap' && (
            <>
              <circle cx="96" cy="44" r="11" fill="#2B4C7E" />
              <circle cx="144" cy="44" r="11" fill="#B83B2A" />
              <path d="M78 94 C78 68 90 62 114 68 L120 72" fill="#2B4C7E" />
              <path d="M162 94 C162 68 150 62 126 68 L120 72" fill="#B83B2A" />
              <path d="M120 28 C114 22 106 26 110 33 L120 42 L130 33 C134 26 126 22 120 28 Z" fill="#D94E3A" />
            </>
          )}
        </svg>
      )}

      {/* ==================== 6. PEOPLE & ROLES (person:*) ==================== */}
      {prefix === 'person' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F6F0E6" />
          {sub === 'friends' ? (
            <>
              {[76, 120, 164].map((cx, i) => (
                <g key={cx} style={{ animation: `hfFloat 2.8s ease-in-out ${i * 0.25}s infinite` }}>
                  <circle cx={cx} cy="46" r="12" fill={i === 1 ? '#B83B2A' : i === 0 ? '#2B4C7E' : '#2F6F5E'} />
                  <path d={`M${cx - 20} 96 C${cx - 20} 74 ${cx - 10} 66 ${cx} 66 C${cx + 10} 66 ${cx + 20} 74 ${cx + 20} 96 Z`} fill={i === 1 ? '#B83B2A' : i === 0 ? '#2B4C7E' : '#2F6F5E'} />
                </g>
              ))}
            </>
          ) : (
            <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
              {sub === 'teacher' && <rect x="136" y="28" width="58" height="40" rx="4" fill="#245446" stroke="#8C6239" strokeWidth="3" />}
              <circle cx={sub === 'teacher' ? 92 : 120} cy="44" r="16" fill="#F5CBA7" stroke="#A6744C" strokeWidth="2" />
              {(sub === 'grandpa' || sub === 'grandma') && (
                <path d="M104 40 Q120 20 136 40" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2" />
              )}
              {(sub === 'woman' || sub === 'girl' || sub === 'grandma') && (
                <path d="M102 44 Q100 64 106 70 M138 44 Q140 64 134 70" stroke={sub === 'grandma' ? '#9CA3AF' : '#3B281E'} strokeWidth="5" strokeLinecap="round" fill="none" />
              )}
              {sub === 'police' && <path d="M102 34 L138 34 L132 24 L108 24 Z" fill="#1E3A8A" />}
              <path
                d={`M${(sub === 'teacher' ? 92 : 120) - 26} 102 C${(sub === 'teacher' ? 92 : 120) - 26} 74 ${(sub === 'teacher' ? 92 : 120) - 14} 64 ${sub === 'teacher' ? 92 : 120} 64 C${(sub === 'teacher' ? 92 : 120) + 14} 64 ${(sub === 'teacher' ? 92 : 120) + 26} 74 ${(sub === 'teacher' ? 92 : 120) + 26} 102 Z`}
                fill={
                  sub === 'woman' || sub === 'girl'
                    ? '#C84B5A'
                    : sub === 'police'
                      ? '#1E3A8A'
                      : '#2B4C7E'
                }
              />
              {sub === 'dad' && <polygon points="120,66 116,84 120,90 124,84" fill="#B83B2A" />}
            </g>
          )}
        </svg>
      )}

      {/* ==================== 7. BODY PARTS (body:*) ==================== */}
      {prefix === 'body' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F5EFE5" />
          {sub === 'blink' && (
            <g style={{ transformOrigin: '120px 60px', animation: 'hfBlink 2.4s ease-in-out infinite' }}>
              <path d="M56 60 Q120 22 184 60 Q120 98 56 60 Z" fill="#FFFDF9" stroke="#2B4C7E" strokeWidth="3.5" />
              <circle cx="120" cy="60" r="16" fill="#2F6F5E" />
              <circle cx="120" cy="60" r="7" fill="#1F1D1A" />
            </g>
          )}
          {sub === 'ear' && (
            <>
              <path d="M114 30 C138 24 148 54 134 76 C126 88 112 92 108 82" fill="none" stroke="#8C5A38" strokeWidth="5" strokeLinecap="round" />
              <path d="M118 46 C128 46 130 62 120 68" fill="none" stroke="#B87A52" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M76 48 Q66 60 76 72 M64 40 Q50 60 64 80" fill="none" stroke="#2F6F5E" strokeWidth="3" strokeLinecap="round" style={{ animation: 'hfPulse 2s ease-in-out infinite' }} />
            </>
          )}
          {sub === 'tooth' && (
            <path d="M98 32 C98 22 142 22 142 32 C146 54 138 72 134 92 C130 98 124 80 120 74 C116 80 110 98 106 92 C102 72 94 54 98 32 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
          )}
          {sub === 'brain' && (
            <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
              <path d="M92 74 C76 72 74 50 88 44 C88 30 108 26 118 36 C128 26 148 30 150 44 C164 50 162 72 146 74 C140 86 100 86 92 74 Z" fill="#F4A5AE" stroke="#B83B2A" strokeWidth="3" />
              <line x1="120" y1="36" x2="120" y2="82" stroke="#B83B2A" strokeWidth="2.5" />
            </g>
          )}
          {sub === 'muscle' && (
            <path d="M78 82 L106 82 C116 82 126 68 122 56 C138 52 152 62 152 78 C152 92 134 98 104 98 L78 98 Z M78 82 L84 44 C86 36 98 38 96 48 L92 74" fill="#E6A97E" stroke="#8C522B" strokeWidth="3" strokeLinejoin="round" />
          )}
          {!['blink', 'ear', 'tooth', 'brain', 'muscle'].includes(sub) && (() => {
            const targetY: Record<string, number> = {
              head: 28,
              face: 32,
              brow: 26,
              nose: 31,
              mouth: 36,
              shoulder: 48,
              chest: 56,
              waist: 68,
              body: 60,
              leg: 86,
              foot: 102,
            };
            const cy = targetY[sub] ?? 56;
            return (
              <>
                <circle cx="120" cy="30" r="12" fill="#94A3B8" />
                <rect x="106" y="44" width="28" height="32" rx="7" fill="#94A3B8" />
                <line x1="104" y1="48" x2="88" y2="68" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
                <line x1="136" y1="48" x2="152" y2="68" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
                <line x1="113" y1="76" x2="110" y2="102" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
                <line x1="127" y1="76" x2="130" y2="102" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
                <circle cx="120" cy={cy} r="11" fill="none" stroke="#B83B2A" strokeWidth="3.5" style={{ transformOrigin: `120px ${cy}px`, animation: 'hfPulse 1.8s ease-in-out infinite' }} />
                <line x1="136" y1={cy} x2="164" y2={cy} stroke="#B83B2A" strokeWidth="2.5" />
              </>
            );
          })()}
        </svg>
      )}

      {/* ==================== 8. FOODS & KITCHEN (food:*) ==================== */}
      {prefix === 'food' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#FAF3E6" />
          {sub === 'veg' && (
            <g style={{ animation: 'hfSway 3s ease-in-out infinite', transformOrigin: '120px 96px' }}>
              <path d="M104 94 C98 76 104 62 120 62 C136 62 142 76 136 94 Z" fill="#E8F5E9" stroke="#2E7D32" strokeWidth="2.5" />
              <circle cx="106" cy="48" r="18" fill="#43A047" />
              <circle cx="124" cy="42" r="20" fill="#2E7D32" />
              <circle cx="138" cy="52" r="16" fill="#66BB6A" />
            </g>
          )}
          {sub === 'rice' && (
            <>
              <path d="M76 64 Q120 34 164 64 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <path d="M72 64 L168 64 C164 88 148 98 120 98 C92 98 76 88 72 64 Z" fill="#2B4C7E" />
            </>
          )}
          {sub === 'noodle' && (
            <>
              <line x1="94" y1="26" x2="164" y2="26" stroke="#8C5A32" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="94" y1="33" x2="164" y2="31" stroke="#8C5A32" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M104 28 Q100 50 104 70 M114 28 Q118 50 112 70 M124 28 Q120 50 124 70" fill="none" stroke="#F4C44E" strokeWidth="3.5" />
              <path d="M72 68 L168 68 C164 90 148 100 120 100 C92 100 76 90 72 68 Z" fill="#B83B2A" />
            </>
          )}
          {sub === 'dumpling' && (
            <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
              <path d="M74 78 C74 48 166 48 166 78 C150 86 90 86 74 78 Z" fill="#FFFDF9" stroke="#C7B8A1" strokeWidth="3" />
              <path d="M88 58 Q104 50 120 58 T152 58" fill="none" stroke="#D6C7B0" strokeWidth="2.5" />
            </g>
          )}
          {sub === 'meat' && (
            <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
              <rect x="74" y="42" width="92" height="44" rx="20" fill="#B84336" stroke="#7F261D" strokeWidth="3" />
              <path d="M88 56 Q120 52 152 58 M88 70 Q120 66 152 72" fill="none" stroke="#F8D2C8" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}
          {sub === 'egg' && (
            <>
              <ellipse cx="120" cy="66" rx="44" ry="26" fill="#FFFFFF" stroke="#E2D8C8" strokeWidth="2.5" />
              <circle cx="124" cy="64" r="15" fill="#F59E0B" />
            </>
          )}
          {sub === 'cake' && (
            <>
              <rect x="78" y="54" width="84" height="40" rx="6" fill="#F6C89F" stroke="#B87A4B" strokeWidth="2.5" />
              <path d="M78 66 Q92 74 106 66 T134 66 T162 66" fill="none" stroke="#FFFDF9" strokeWidth="5" />
              <circle cx="120" cy="46" r="7" fill="#DC2626" />
            </>
          )}
          {sub === 'chili' && (
            <path d="M82 82 C108 86 146 68 158 36 C142 40 116 62 82 82 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
          )}
          {sub === 'lemon' && (
            <ellipse cx="120" cy="62" rx="34" ry="24" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" />
          )}
          {sub === 'banana' && (
            <path d="M78 72 Q120 96 164 42 Q134 74 78 72 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="4" strokeLinejoin="round" />
          )}
          {sub === 'salt' && (
            <>
              <rect x="98" y="34" width="44" height="58" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
              <rect x="104" y="24" width="32" height="10" rx="3" fill="#64748B" />
            </>
          )}
          {sub === 'bottle' && (
            <>
              <rect x="112" y="20" width="16" height="22" rx="2" fill="#2F6F5E" />
              <rect x="98" y="40" width="44" height="62" rx="10" fill="#3D8B74" stroke="#1F4E40" strokeWidth="2.5" />
              <rect x="104" y="58" width="32" height="22" fill="#FAF3E6" />
            </>
          )}
          {sub === 'chopsticks' && (
            <>
              <line x1="74" y1="28" x2="162" y2="92" stroke="#8C5A32" strokeWidth="5" strokeLinecap="round" />
              <line x1="88" y1="22" x2="168" y2="86" stroke="#A46D42" strokeWidth="5" strokeLinecap="round" />
            </>
          )}
          {sub === 'bowl' && (
            <path d="M68 54 L172 54 C168 84 148 98 120 98 C92 98 72 84 68 54 Z" fill="#2B4C7E" stroke="#1D3557" strokeWidth="3" />
          )}
          {sub === 'pot' && (
            <>
              <rect x="76" y="48" width="88" height="44" rx="8" fill="#374151" />
              <line x1="62" y1="58" x2="76" y2="58" stroke="#1F2937" strokeWidth="6" strokeLinecap="round" />
              <line x1="164" y1="58" x2="178" y2="58" stroke="#1F2937" strokeWidth="6" strokeLinecap="round" />
              <path d="M80 46 Q120 28 160 46 Z" fill="#6B7280" />
            </>
          )}
          {sub === 'honey' && (
            <>
              <rect x="92" y="38" width="56" height="58" rx="12" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
              <rect x="98" y="28" width="44" height="10" rx="4" fill="#78350F" />
            </>
          )}
        </svg>
      )}

      {/* ==================== 9. SPECIFIC ANIMALS (animal:*) ==================== */}
      {prefix === 'animal' && sub !== '' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F2F3E8" />
          {sub === 'fish' && (
            <g style={{ animation: 'hfDrift 2.8s ease-in-out infinite' }}>
              <rect width="240" height="120" fill="#E0F2FE" />
              <ellipse cx="114" cy="62" rx="34" ry="18" fill="#E76F51" />
              <polygon points="146,62 172,44 172,80" fill="#E76F51" />
              <circle cx="94" cy="58" r="3.5" fill="#1F1D1A" />
            </g>
          )}
          {sub === 'cat' && (
            <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
              <circle cx="120" cy="64" r="24" fill="#F4A261" />
              <polygon points="98,48 96,24 114,40" fill="#E76F51" />
              <polygon points="142,48 144,24 126,40" fill="#E76F51" />
              <circle cx="111" cy="60" r="3" fill="#1F1D1A" />
              <circle cx="129" cy="60" r="3" fill="#1F1D1A" />
              <line x1="84" y1="64" x2="102" y2="66" stroke="#6B4F3A" strokeWidth="2" />
              <line x1="156" y1="64" x2="138" y2="66" stroke="#6B4F3A" strokeWidth="2" />
            </g>
          )}
          {sub === 'dog' && (
            <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
              <ellipse cx="116" cy="68" rx="30" ry="17" fill="#B07D4F" />
              <circle cx="148" cy="52" r="14" fill="#B07D4F" />
              <ellipse cx="140" cy="54" rx="5" ry="11" fill="#7A4E28" />
              <circle cx="154" cy="49" r="2.5" fill="#1F1D1A" />
              <circle cx="161" cy="53" r="3" fill="#1F1D1A" />
              <path d="M86 62 Q72 46 80 38" fill="none" stroke="#7A4E28" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="96" y1="82" x2="96" y2="100" stroke="#7A4E28" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="134" y1="82" x2="134" y2="100" stroke="#7A4E28" strokeWidth="4.5" strokeLinecap="round" />
            </g>
          )}
          {sub === 'rabbit' && (
            <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
              <ellipse cx="110" cy="32" rx="6" ry="18" fill="#FFFFFF" stroke="#E5989B" strokeWidth="2.5" />
              <ellipse cx="130" cy="32" rx="6" ry="18" fill="#FFFFFF" stroke="#E5989B" strokeWidth="2.5" />
              <circle cx="120" cy="68" r="24" fill="#FFFFFF" stroke="#D4C7B8" strokeWidth="2.5" />
              <circle cx="112" cy="64" r="3" fill="#DC2626" />
              <circle cx="128" cy="64" r="3" fill="#DC2626" />
            </g>
          )}
          {sub === 'bug' && (
            <g style={{ animation: 'hfFloat 2.2s ease-in-out infinite' }}>
              <ellipse cx="102" cy="56" rx="18" ry="13" fill="#F4A261" opacity="0.88" />
              <ellipse cx="138" cy="56" rx="18" ry="13" fill="#F4A261" opacity="0.88" />
              <rect x="116" y="42" width="8" height="34" rx="4" fill="#2B2D42" />
            </g>
          )}
          {sub === 'shell' && (
            <path d="M78 86 C74 44 166 44 162 86 L136 96 L104 96 Z" fill="#F7C59F" stroke="#B56546" strokeWidth="3" />
          )}
          {sub === 'frog' && (
            <>
              <ellipse cx="120" cy="70" rx="30" ry="20" fill="#4CAF50" />
              <circle cx="104" cy="48" r="9" fill="#4CAF50" />
              <circle cx="136" cy="48" r="9" fill="#4CAF50" />
              <circle cx="104" cy="47" r="3.5" fill="#1F1D1A" />
              <circle cx="136" cy="47" r="3.5" fill="#1F1D1A" />
            </>
          )}
          {sub === 'dragon' && (
            <path d="M56 82 Q86 30 120 62 T184 38" fill="none" stroke="#B83B2A" strokeWidth="10" strokeLinecap="round" style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }} />
          )}
          {!['fish', 'cat', 'dog', 'rabbit', 'bug', 'shell', 'frog', 'dragon'].includes(sub) && (
            <g style={{ animation: 'hfDrift 3s ease-in-out infinite' }}>
              <ellipse
                cx="118"
                cy="66"
                rx="34"
                ry="19"
                fill={
                  sub === 'sheep'
                    ? '#FFFFFF'
                    : sub === 'pig'
                      ? '#F4ACB7'
                      : sub === 'tiger'
                        ? '#F59E0B'
                        : sub === 'chicken' || sub === 'duck'
                          ? '#FACC15'
                          : '#8C5A34'
                }
                stroke="#6E4424"
                strokeWidth="2"
              />
              <circle
                cx="152"
                cy="50"
                r="13"
                fill={
                  sub === 'sheep'
                    ? '#FFFFFF'
                    : sub === 'pig'
                      ? '#F4ACB7'
                      : sub === 'tiger'
                        ? '#F59E0B'
                        : sub === 'chicken' || sub === 'duck'
                          ? '#FACC15'
                          : '#8C5A34'
                }
                stroke="#6E4424"
                strokeWidth="2"
              />
              {sub === 'cow' && <path d="M144 38 Q140 28 148 30 M158 38 Q164 28 156 30" stroke="#374151" strokeWidth="3" fill="none" />}
              {sub === 'deer' && <path d="M148 38 L144 22 M156 38 L162 22" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />}
              {sub === 'tiger' && <path d="M106 50 L106 72 M118 48 L118 74 M130 50 L130 72" stroke="#1F1D1A" strokeWidth="3" />}
              <circle cx="156" cy="48" r="2.2" fill="#1F1D1A" />
              <line x1="98" y1="84" x2="98" y2="100" stroke="#6E4424" strokeWidth="4" strokeLinecap="round" />
              <line x1="136" y1="84" x2="136" y2="100" stroke="#6E4424" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}
        </svg>
      )}

      {/* ==================== 10. EVERYDAY CONCRETE OBJECTS (obj:*) ==================== */}
      {prefix === 'obj' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F6F0E4" />
          {(sub === 'book' || sub === 'classroom') && (
            <>
              <path d="M62 88 L62 34 Q92 26 120 38 Q148 26 178 34 L178 88 Q148 80 120 92 Q92 80 62 88 Z" fill="#FFFDF9" stroke="#2B4C7E" strokeWidth="3" />
              <line x1="120" y1="38" x2="120" y2="92" stroke="#2B4C7E" strokeWidth="2.5" />
            </>
          )}
          {sub === 'pen' && (
            <>
              <line x1="72" y1="92" x2="168" y2="92" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 4" />
              <polygon points="104,84 152,28 164,38 116,92 98,92" fill="#2B4C7E" />
              <polygon points="98,92 104,84 116,92" fill="#E5A23C" />
            </>
          )}
          {sub === 'exam100' && (
            <>
              <rect x="78" y="18" width="84" height="86" rx="6" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="2.5" />
              <text x="120" y="62" textAnchor="middle" fontSize="28" fontWeight="800" fill="#B83B2A">100</text>
              <line x1="96" y1="70" x2="144" y2="70" stroke="#B83B2A" strokeWidth="2.5" />
            </>
          )}
          {sub === 'magnifier' && (
            <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
              <circle cx="110" cy="52" r="24" fill="#E0F2FE" stroke="#2B4C7E" strokeWidth="4.5" />
              <line x1="128" y1="70" x2="156" y2="96" stroke="#8C5A32" strokeWidth="7" strokeLinecap="round" />
            </g>
          )}
          {(sub === 'ticket' || sub === 'pricetag') && (
            <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
              <rect x="66" y="36" width="108" height="48" rx="8" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
              <line x1="142" y1="38" x2="142" y2="82" stroke="#B45309" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="82" cy="60" r="5" fill="#F6F0E4" stroke="#B45309" strokeWidth="2" />
            </g>
          )}
          {sub === 'award' && (
            <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.6s ease-in-out infinite' }}>
              <path d="M92 28 L148 28 L142 64 C140 76 100 76 98 64 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
              <rect x="114" y="72" width="12" height="16" fill="#B45309" />
              <rect x="98" y="88" width="44" height="8" rx="3" fill="#78350F" />
            </g>
          )}
          {sub === 'ball' && (
            <g style={{ transformOrigin: '120px 60px', animation: 'hfFloat 2s ease-in-out infinite' }}>
              <circle cx="120" cy="60" r="30" fill="#EA580C" stroke="#7C2D12" strokeWidth="3" />
              <path d="M90 60 L150 60 M120 30 L120 90 M98 39 Q120 60 98 81 M142 39 Q120 60 142 81" fill="none" stroke="#7C2D12" strokeWidth="2.2" />
            </g>
          )}
          {sub === 'bed' && (
            <>
              <rect x="52" y="68" width="136" height="18" rx="4" fill="#8C5A32" />
              <rect x="52" y="42" width="10" height="56" rx="3" fill="#6E4424" />
              <rect x="178" y="56" width="10" height="42" rx="3" fill="#6E4424" />
              <rect x="64" y="56" width="32" height="12" rx="5" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="96" y="54" width="80" height="16" rx="5" fill="#3B82F6" />
            </>
          )}
          {sub === 'chair' && (
            <>
              <rect x="96" y="24" width="10" height="74" rx="3" fill="#8C5A32" />
              <rect x="96" y="60" width="48" height="10" rx="3" fill="#A46D42" />
              <rect x="134" y="66" width="10" height="32" rx="3" fill="#8C5A32" />
            </>
          )}
          {sub === 'desk' && (
            <>
              <rect x="58" y="46" width="124" height="12" rx="3" fill="#8C5A32" />
              <rect x="70" y="58" width="10" height="40" fill="#6E4424" />
              <rect x="160" y="58" width="10" height="40" fill="#6E4424" />
            </>
          )}
          {(sub === 'wash' || sub === 'swim') && (
            <>
              <rect width="240" height="120" fill="#E0F2FE" />
              <path d="M0 72 Q60 60 120 72 T240 72 L240 120 L0 120 Z" fill="#38BDF8" />
              <circle cx="102" cy="48" r="8" fill="#FFFFFF" opacity="0.85" style={{ animation: 'hfFloat 2s ease-in-out infinite' }} />
              <circle cx="136" cy="40" r="11" fill="#FFFFFF" opacity="0.85" style={{ animation: 'hfFloat 2.4s ease-in-out 0.3s infinite' }} />
            </>
          )}
          {sub === 'run' && (
            <g style={{ animation: 'hfDrift 2.2s ease-in-out infinite' }}>
              <circle cx="126" cy="34" r="10" fill="#B83B2A" />
              <path d="M122 44 L112 68 L92 88 M112 68 L134 88 M118 52 L98 58 M118 52 L140 46" fill="none" stroke="#B83B2A" strokeWidth="5" strokeLinecap="round" />
            </g>
          )}
          {sub === 'lamp' && (
            <g style={{ transformOrigin: '120px 54px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
              <circle cx="120" cy="48" r="24" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
              <rect x="110" y="72" width="20" height="14" rx="3" fill="#64748B" />
            </g>
          )}
          {sub === 'lantern' && (
            <g style={{ transformOrigin: '120px 20px', animation: 'hfSway 3s ease-in-out infinite' }}>
              <line x1="120" y1="14" x2="120" y2="28" stroke="#78350F" strokeWidth="3" />
              <ellipse cx="120" cy="58" rx="30" ry="26" fill="#DC2626" stroke="#F59E0B" strokeWidth="3" />
              <line x1="120" y1="84" x2="120" y2="104" stroke="#F59E0B" strokeWidth="4" />
            </g>
          )}
          {sub === 'tent' && (
            <polygon points="120,24 62,96 178,96" fill="#2F6F5E" stroke="#1E4D40" strokeWidth="3" />
          )}
          {sub === 'brick' && (
            <>
              <rect x="64" y="34" width="52" height="24" fill="#B84A39" stroke="#FFFDF9" strokeWidth="2" />
              <rect x="118" y="34" width="52" height="24" fill="#B84A39" stroke="#FFFDF9" strokeWidth="2" />
              <rect x="50" y="60" width="52" height="24" fill="#A63D2D" stroke="#FFFDF9" strokeWidth="2" />
              <rect x="104" y="60" width="52" height="24" fill="#A63D2D" stroke="#FFFDF9" strokeWidth="2" />
              <rect x="158" y="60" width="32" height="24" fill="#A63D2D" stroke="#FFFDF9" strokeWidth="2" />
            </>
          )}
          {sub === 'frame' && (
            <>
              <rect x="68" y="22" width="104" height="76" rx="4" fill="none" stroke="#8C5A32" strokeWidth="8" />
              <rect x="78" y="32" width="84" height="56" fill="#FFFDF9" stroke="#D6C7B0" strokeWidth="2" />
            </>
          )}
          {sub === 'basket' && (
            <>
              <path d="M74 52 L166 52 L154 94 L86 94 Z" fill="#D4A373" stroke="#8C5A32" strokeWidth="3" />
              <path d="M90 52 C90 24 150 24 150 52" fill="none" stroke="#8C5A32" strokeWidth="4" />
            </>
          )}
          {sub === 'scissors' && (
            <>
              <circle cx="90" cy="82" r="12" fill="none" stroke="#B83B2A" strokeWidth="4" />
              <circle cx="150" cy="82" r="12" fill="none" stroke="#B83B2A" strokeWidth="4" />
              <line x1="98" y1="72" x2="146" y2="26" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
              <line x1="142" y1="72" x2="94" y2="26" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
            </>
          )}
          {sub === 'ruler' && (
            <>
              <rect x="52" y="46" width="136" height="28" rx="4" fill="#FDE047" stroke="#B45309" strokeWidth="2.5" />
              {[70, 88, 106, 124, 142, 160, 174].map((x, idx) => (
                <line key={x} x1={x} y1="46" x2={x} y2={idx % 2 === 0 ? 60 : 54} stroke="#78350F" strokeWidth="2.2" />
              ))}
            </>
          )}
          {sub === 'mirror' && (
            <>
              <ellipse cx="120" cy="54" rx="28" ry="34" fill="#E0F2FE" stroke="#8C5A32" strokeWidth="5" />
              <line x1="106" y1="42" x2="124" y2="28" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            </>
          )}
          {sub === 'umbrella' && (
            <>
              <path d="M66 64 C66 28 174 28 174 64 Z" fill="#2B4C7E" />
              <path d="M120 64 L120 94 C120 102 110 102 110 94" fill="none" stroke="#6E4424" strokeWidth="4" strokeLinecap="round" />
            </>
          )}
          {sub === 'hat' && (
            <>
              <path d="M84 68 C84 36 156 36 156 68 Z" fill="#D97706" />
              <ellipse cx="120" cy="70" rx="56" ry="10" fill="#F59E0B" />
            </>
          )}
          {sub === 'shoe' && (
            <path d="M74 52 L112 52 L134 72 L166 76 C174 78 174 92 164 92 L74 92 Z" fill="#2B4C7E" stroke="#1E3A8A" strokeWidth="2.5" />
          )}
          {sub === 'sock' && (
            <path d="M104 26 L132 26 L132 68 L154 80 C162 86 154 98 142 94 L104 80 Z" fill="#EC4899" stroke="#9D174D" strokeWidth="2.5" />
          )}
          {sub === 'towel' && (
            <>
              <line x1="68" y1="30" x2="172" y2="30" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
              <rect x="86" y="30" width="68" height="64" rx="4" fill="#60A5FA" stroke="#2563EB" strokeWidth="2.5" />
            </>
          )}
          {sub === 'pill' && (
            <g transform="rotate(-28 120 60)">
              <rect x="82" y="46" width="38" height="28" rx="14" fill="#DC2626" />
              <rect x="114" y="46" width="44" height="28" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
            </g>
          )}
          {sub === 'stairs' && (
            <polyline points="56,96 88,96 88,74 120,74 120,52 152,52 152,30 184,30" fill="none" stroke="#6E4A2F" strokeWidth="6" strokeLinejoin="round" />
          )}
          {sub === 'road' && (
            <>
              <polygon points="94,20 146,20 190,104 50,104" fill="#64748B" />
              <line x1="120" y1="26" x2="120" y2="100" stroke="#FDE047" strokeWidth="4" strokeDasharray="10 8" />
            </>
          )}
          {sub === 'building' && (
            <>
              <rect x="82" y="22" width="76" height="82" rx="4" fill="#3B536E" />
              {[34, 52, 70].map((y) =>
                [96, 116, 136].map((x) => (
                  <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" fill="#FDE68A" />
                )),
              )}
            </>
          )}
          {sub === 'bridge' && (
            <>
              <rect y="82" width="240" height="38" fill="#60A5FA" />
              <path d="M36 82 Q120 34 204 82" fill="none" stroke="#8C5A32" strokeWidth="10" />
            </>
          )}
          {sub === 'stop' && (
            <>
              <polygon points="102,22 138,22 158,42 158,78 138,98 102,98 82,78 82,42" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" />
              <rect x="98" y="55" width="44" height="10" rx="3" fill="#FFFFFF" />
            </>
          )}
          {sub === 'sprout' && (
            <g style={{ transformOrigin: '120px 98px', animation: 'hfSway 3s ease-in-out infinite' }}>
              <rect y="96" width="240" height="24" fill="#B59B7C" />
              <path d="M120 96 L120 52" stroke="#2E7D32" strokeWidth="5" strokeLinecap="round" />
              <path d="M120 68 Q92 56 96 38 Q118 42 120 64" fill="#43A047" />
              <path d="M120 60 Q148 48 144 30 Q122 34 120 56" fill="#2E7D32" />
            </g>
          )}
          {sub === 'candle' && (
            <>
              <rect x="108" y="54" width="24" height="46" rx="4" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="2.5" />
              <path d="M120 24 C130 36 128 48 120 50 C112 48 110 36 120 24 Z" fill="#F59E0B" style={{ transformOrigin: '120px 50px', animation: 'hfFlame 1.4s ease-in-out infinite' }} />
            </>
          )}
          {sub === 'trash' && (
            <>
              <rect x="88" y="34" width="64" height="8" rx="3" fill="#475569" />
              <path d="M94 42 L146 42 L140 96 L100 96 Z" fill="#64748B" />
            </>
          )}
          {sub === 'kite' && (
            <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
              <polygon points="120,22 152,54 120,86 88,54" fill="#E76F51" stroke="#2B4C7E" strokeWidth="2.5" />
              <path d="M120 86 Q130 100 144 108" fill="none" stroke="#64748B" strokeWidth="2.5" />
            </g>
          )}
          {sub === 'mask' && (
            <>
              <rect x="78" y="42" width="84" height="42" rx="10" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
              <path d="M78 50 Q58 50 58 62 T78 74 M162 50 Q182 50 182 62 T162 74" fill="none" stroke="#0284C7" strokeWidth="2.5" />
            </>
          )}
          {sub === 'suitcase' && (
            <>
              <rect x="86" y="36" width="68" height="62" rx="10" fill="#2B4C7E" />
              <path d="M106 36 L106 22 L134 22 L134 36" fill="none" stroke="#475569" strokeWidth="4" />
            </>
          )}
          {sub === 'shop' && (
            <>
              <path d="M66 48 L80 48 L92 84 L154 84 L166 54 L84 54" fill="none" stroke="#B83B2A" strokeWidth="4" strokeLinejoin="round" />
              <circle cx="98" cy="94" r="6" fill="#1F1D1A" />
              <circle cx="146" cy="94" r="6" fill="#1F1D1A" />
            </>
          )}
          {sub === 'phone' && (
            <>
              <rect x="94" y="18" width="52" height="84" rx="8" fill="#1E293B" />
              <rect x="99" y="26" width="42" height="64" rx="4" fill="#E0F2FE" />
            </>
          )}
          {sub === 'rainbow' && (
            <>
              <path d="M52 94 A68 68 0 0 1 188 94" fill="none" stroke="#EF4444" strokeWidth="7" />
              <path d="M60 94 A60 60 0 0 1 180 94" fill="none" stroke="#F59E0B" strokeWidth="7" />
              <path d="M68 94 A52 52 0 0 1 172 94" fill="none" stroke="#10B981" strokeWidth="7" />
              <path d="M76 94 A44 44 0 0 1 164 94" fill="none" stroke="#3B82F6" strokeWidth="7" />
            </>
          )}
        </svg>
      )}

      {/* ==================== CLASSIC 42 VERIFIED SCENES ==================== */}

      {sceneKey === 'river' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <defs>
            <linearGradient id="skyR" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DCEBF2" />
              <stop offset="100%" stopColor="#F5EFE3" />
            </linearGradient>
          </defs>
          <rect width="240" height="120" fill="url(#skyR)" />
          <path d="M0 64 Q55 32 115 58 T240 52 L240 120 L0 120 Z" fill="#A4BFA8" opacity="0.55" />
          <path d="M0 78 Q70 62 140 76 T240 72 L240 120 L0 120 Z" fill="#4A89A8" />
          <g style={{ animation: 'hfWave 2.8s linear infinite' }}>
            <path d="M-20 88 Q0 82 20 88 T60 88 T100 88 T140 88 T180 88 T220 88 T260 88" fill="none" stroke="#E5F6FD" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M-10 102 Q10 96 30 102 T70 102 T110 102 T150 102 T190 102 T230 102 T270 102" fill="none" stroke="#BCE4F5" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {sceneKey === 'water' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#E3F0F6" />
          <path d="M120 22 C120 22 92 58 92 76 C92 92 104 102 120 102 C136 102 148 92 148 76 C148 58 120 22 120 22 Z" fill="#3B82A6" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }} />
          <path d="M108 72 C108 82 114 88 120 90" fill="none" stroke="#DDF4FF" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="120" cy="108" rx="48" ry="6" fill="none" stroke="#6BA7C4" strokeWidth="2" opacity="0.6" />
        </svg>
      )}

      {sceneKey === 'mountain' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F4EDE0" />
          <circle cx="188" cy="30" r="14" fill="#D96B4F" opacity="0.82" />
          <path d="M10 118 L66 44 L118 118 Z" fill="#6F8C7E" opacity="0.7" />
          <path d="M68 118 L124 22 L182 118 Z" fill="#3E6B5C" />
          <path d="M138 118 L188 50 L236 118 Z" fill="#5A8071" opacity="0.85" />
          <path d="M24 94 Q75 84 125 94 T224 90" fill="none" stroke="#FFFDF9" strokeWidth="8" strokeLinecap="round" opacity="0.7" style={{ animation: 'hfFloat 3.5s ease-in-out infinite' }} />
        </svg>
      )}

      {sceneKey === 'fire' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#2B1D1A" />
          <g style={{ transformOrigin: '120px 104px', animation: 'hfFlame 1.4s ease-in-out infinite' }}>
            <path d="M120 18 C144 44 156 64 152 84 C148 98 136 106 120 106 C104 106 92 98 88 84 C84 64 96 44 120 18 Z" fill="#D94E2A" />
            <path d="M120 42 C134 58 140 72 138 86 C136 96 128 102 120 102 C112 102 104 96 102 86 C100 72 106 58 120 42 Z" fill="#F29F3D" />
            <path d="M120 66 C128 76 130 86 128 94 C126 99 123 101 120 101 C117 101 114 99 112 94 C110 86 112 76 120 66 Z" fill="#FCE28B" />
          </g>
        </svg>
      )}

      {sceneKey === 'rain' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#DDE7EE" />
          <path d="M72 48 C62 48 56 40 58 31 C60 22 70 18 78 21 C84 12 100 10 110 18 C122 12 140 16 146 26 C158 26 168 34 166 43 C164 49 156 50 148 50 L72 50 Z" fill="#7D96A8" />
          {[78, 102, 126, 150, 90, 114, 138].map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={56 + (i % 2) * 10}
              x2={x - 5}
              y2={72 + (i % 2) * 10}
              stroke="#3B799E"
              strokeWidth="2.8"
              strokeLinecap="round"
              style={{ animation: `hfFall 1.3s linear ${i * 0.18}s infinite` }}
            />
          ))}
        </svg>
      )}

      {sceneKey === 'tree' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F4F0E4" />
          <rect y="98" width="240" height="22" fill="#D4C7AD" />
          <g style={{ transformOrigin: '120px 100px', animation: 'hfSway 3.2s ease-in-out infinite' }}>
            <rect x="114" y="58" width="12" height="44" rx="4" fill="#7C5233" />
            <circle cx="120" cy="46" r="28" fill="#3D7A5A" />
            <circle cx="98" cy="54" r="18" fill="#4D8F6B" />
            <circle cx="142" cy="54" r="18" fill="#2F6F5E" />
          </g>
        </svg>
      )}

      {sceneKey === 'woods' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F2EFE4" />
          <rect y="98" width="240" height="22" fill="#CFC4AB" />
          {[84, 156].map((cx, i) => (
            <g key={cx} style={{ transformOrigin: `${cx}px 100px`, animation: `hfSway 3.4s ease-in-out ${i * 0.4}s infinite` }}>
              <rect x={cx - 5} y="60" width="10" height="40" rx="3" fill="#7C5233" />
              <circle cx={cx} cy="48" r="24" fill={i === 0 ? '#3E7B5D' : '#2F6F5E'} />
              <circle cx={cx - 16} cy="56" r="14" fill="#508F6E" />
              <circle cx={cx + 16} cy="56" r="14" fill="#366E56" />
            </g>
          ))}
        </svg>
      )}

      {sceneKey === 'forest' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#EBF0E6" />
          <rect y="96" width="240" height="24" fill="#B8C4AE" />
          {[56, 120, 184].map((cx, i) => (
            <g key={cx}>
              <rect x={cx - 4} y="62" width="8" height="36" fill="#6E4A2F" />
              <polygon points={`${cx},20 ${cx - 26},68 ${cx + 26},68`} fill={i === 1 ? '#25594A' : '#35725C'} />
              <polygon points={`${cx},38 ${cx - 30},82 ${cx + 30},82`} fill={i === 1 ? '#2F6F5E' : '#43846C'} />
            </g>
          ))}
        </svg>
      )}

      {sceneKey === 'sun' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#FDF3DF" />
          <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
            <circle cx="120" cy="60" r="26" fill="#D95338" />
            <circle cx="120" cy="60" r="36" fill="none" stroke="#E5A23C" strokeWidth="3" strokeDasharray="6 7" />
          </g>
        </svg>
      )}

      {sceneKey === 'sunmoon' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="120" height="120" fill="#FDF1DA" />
          <rect x="120" width="120" height="120" fill="#23314A" />
          <circle cx="62" cy="60" r="22" fill="#D95338" />
          <path d="M188 38 C166 42 162 78 188 84 C172 78 172 44 188 38 Z" fill="#F4D37B" />
          <circle cx="150" cy="36" r="2" fill="#FFF7D6" />
          <circle cx="204" cy="30" r="2.2" fill="#FFF7D6" />
        </svg>
      )}

      {sceneKey === 'moon' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#1F2B42" />
          <path d="M136 28 C100 34 94 86 134 94 C112 84 114 40 136 28 Z" fill="#F6D87E" style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }} />
          <circle cx="66" cy="36" r="2.2" fill="#FFF6D6" />
          <circle cx="176" cy="40" r="2.5" fill="#FFF6D6" />
          <circle cx="164" cy="78" r="1.8" fill="#FFF6D6" />
          <circle cx="84" cy="76" r="2" fill="#FFF6D6" />
        </svg>
      )}

      {sceneKey === 'field' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F5EEDB" />
          <rect x="52" y="22" width="136" height="78" rx="8" fill="#8FB36B" stroke="#5B7D3E" strokeWidth="4" />
          <line x1="120" y1="22" x2="120" y2="100" stroke="#5B7D3E" strokeWidth="4" />
          <line x1="52" y1="61" x2="188" y2="61" stroke="#5B7D3E" strokeWidth="4" />
          <path d="M68 48 Q74 36 80 48 M142 86 Q148 74 154 86" fill="none" stroke="#E5F2C9" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {sceneKey === 'tea' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F5EFE3" />
          <path d="M90 54 L150 54 L144 92 C142 98 134 102 120 102 C106 102 98 98 96 92 Z" fill="#2F6F5E" />
          <ellipse cx="120" cy="54" rx="30" ry="7" fill="#90B883" stroke="#235648" strokeWidth="2" />
          <path d="M108 42 Q104 30 110 20" fill="none" stroke="#A69986" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
          <path d="M126 40 Q130 28 124 18" fill="none" stroke="#A69986" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out 0.6s infinite' }} />
        </svg>
      )}

      {sceneKey === 'spring' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#FDF3F1" />
          <path d="M24 98 Q100 62 212 36" fill="none" stroke="#7A5438" strokeWidth="5" strokeLinecap="round" />
          {[
            [80, 74],
            [128, 56],
            [172, 46],
            [106, 48],
          ].map(([cx, cy], idx) => (
            <g key={idx} style={{ animation: `hfFloat 2.8s ease-in-out ${idx * 0.3}s infinite` }}>
              <circle cx={cx} cy={cy} r="9" fill="#E9869A" />
              <circle cx={cx} cy={cy} r="3" fill="#FCE38A" />
            </g>
          ))}
        </svg>
      )}

      {sceneKey === 'fu' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F9EFE3" />
          <rect x="82" y="22" width="76" height="76" rx="6" transform="rotate(45 120 60)" fill="#B83B2A" stroke="#E5B75B" strokeWidth="3" />
          {!hideChar && (
            <text x="120" y="72" textAnchor="middle" fontFamily="'Kaiti SC','STKaiti',serif" fontSize="38" fontWeight="700" fill="#FBE5A2">
              福
            </text>
          )}
          {hideChar && (
            <circle cx="120" cy="60" r="14" fill="none" stroke="#FBE5A2" strokeWidth="2.5" strokeDasharray="4 4" />
          )}
        </svg>
      )}

      {sceneKey === 'campus' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F4EFE6" />
          <path d="M62 86 L62 34 Q92 26 120 38 Q148 26 178 34 L178 86 Q148 78 120 90 Q92 78 62 86 Z" fill="#FFFDF9" stroke="#2B4C7E" strokeWidth="3" />
          <line x1="120" y1="38" x2="120" y2="90" stroke="#2B4C7E" strokeWidth="2.5" />
          <line x1="76" y1="50" x2="108" y2="52" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="76" y1="62" x2="108" y2="64" stroke="#8C8275" strokeWidth="2" strokeLinecap="round" />
          <line x1="132" y1="52" x2="164" y2="50" stroke="#2F6F5E" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="132" y1="64" x2="164" y2="62" stroke="#8C8275" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      {sceneKey === 'transport' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#EBF2F6" />
          <line x1="12" y1="88" x2="228" y2="88" stroke="#8A96A3" strokeWidth="4" />
          <g style={{ animation: 'hfTrain 2.6s ease-in-out infinite alternate' }}>
            <path d="M52 54 L164 54 Q188 54 196 76 L196 84 L52 84 Z" fill="#FFFDF9" stroke="#2B4C7E" strokeWidth="3" />
            <rect x="64" y="62" width="22" height="11" rx="2" fill="#5D8BB0" />
            <rect x="94" y="62" width="22" height="11" rx="2" fill="#5D8BB0" />
            <rect x="124" y="62" width="22" height="11" rx="2" fill="#5D8BB0" />
            <line x1="54" y1="78" x2="192" y2="78" stroke="#B83B2A" strokeWidth="3" />
          </g>
        </svg>
      )}

      {sceneKey === 'cloud' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#E3EFF7" />
          <g style={{ animation: 'hfDrift 4.2s ease-in-out infinite' }}>
            <path d="M68 68 C56 68 50 58 54 48 C58 38 70 36 78 40 C86 26 112 24 124 38 C136 32 154 38 156 50 C168 52 174 62 166 68 Z" fill="#FFFDF9" stroke="#9DBBD1" strokeWidth="2" />
          </g>
          <path d="M36 86 Q86 78 134 86 T214 82" fill="none" stroke="#6E9CB8" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="16 8" style={{ animation: 'hfDrift 3.2s ease-in-out infinite reverse' }} />
        </svg>
      )}

      {sceneKey === 'snow' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#E8F1F8" />
          <path d="M0 94 Q60 80 120 92 T240 88 L240 120 L0 120 Z" fill="#FFFFFF" />
          {[48, 86, 122, 158, 194, 68, 142].map((x, i) => (
            <g key={x} style={{ animation: `hfFall 2.4s linear ${i * 0.32}s infinite` }}>
              <circle cx={x} cy={22 + (i % 3) * 12} r="3.5" fill="#7CA8C9" />
              <circle cx={x} cy={22 + (i % 3) * 12} r="1.5" fill="#FFFFFF" />
            </g>
          ))}
        </svg>
      )}

      {sceneKey === 'lightning' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#232D3F" />
          <path d="M72 44 C60 44 56 34 62 26 C68 18 84 16 94 22 C104 12 130 12 140 24 C154 20 170 28 168 40 C166 46 158 46 150 46 Z" fill="#50627D" />
          <polygon points="124,42 106,72 120,72 110,104 142,64 126,64 136,42" fill="#F8D258" style={{ animation: 'hfPulse 1.3s ease-in-out infinite', transformOrigin: '124px 72px' }} />
        </svg>
      )}

      {sceneKey === 'star' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#1C253B" />
          {[
            [120, 56, 16],
            [62, 36, 8],
            [180, 38, 9],
            [82, 84, 7],
            [164, 82, 8],
          ].map(([cx, cy, r], i) => (
            <polygon
              key={i}
              points={`${cx},${cy - r} ${cx + r * 0.28},${cy - r * 0.28} ${cx + r},${cy} ${cx + r * 0.28},${cy + r * 0.28} ${cx},${cy + r} ${cx - r * 0.28},${cy + r * 0.28} ${cx - r},${cy} ${cx - r * 0.28},${cy - r * 0.28}`}
              fill="#FBE28A"
              style={{ transformOrigin: `${cx}px ${cy}px`, animation: `hfTwinkle ${2 + i * 0.3}s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </svg>
      )}

      {sceneKey === 'flower' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F9F3EA" />
          <path d="M120 108 Q116 84 120 62" fill="none" stroke="#3D7A5A" strokeWidth="4" strokeLinecap="round" />
          <path d="M120 88 Q96 80 88 68 Q106 70 120 82" fill="#4D8F6B" />
          <path d="M120 84 Q144 76 152 64 Q134 66 120 78" fill="#3D7A5A" />
          <g style={{ transformOrigin: '120px 52px', animation: 'hfPulse 3.2s ease-in-out infinite' }}>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse key={deg} cx="120" cy="34" rx="9" ry="16" fill="#E07388" opacity="0.88" transform={`rotate(${deg} 120 52)`} />
            ))}
            <circle cx="120" cy="52" r="9" fill="#F4C753" />
          </g>
        </svg>
      )}

      {sceneKey === 'fruit' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#FAF2E4" />
          <path d="M120 26 Q124 18 134 16" fill="none" stroke="#6E4A2F" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M122 24 Q138 14 148 26 Q134 34 122 24 Z" fill="#4A8A5F" />
          <g style={{ transformOrigin: '120px 64px', animation: 'hfFloat 2.8s ease-in-out infinite' }}>
            <path d="M120 34 C94 30 78 52 84 76 C88 94 104 102 120 98 C136 102 152 94 156 76 C162 52 146 30 120 34 Z" fill="#C94A34" />
            <path d="M98 52 Q94 64 100 74" fill="none" stroke="#F4A893" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {sceneKey === 'food' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#FAF3E6" />
          <path d="M74 62 Q120 34 166 62 Z" fill="#FFFDF9" stroke="#D9CEBC" strokeWidth="2" />
          <path d="M68 62 L172 62 C170 88 152 100 120 100 C88 100 70 88 68 62 Z" fill="#2B4C7E" />
          <rect x="96" y="98" width="48" height="6" rx="2" fill="#1E365C" />
          <line x1="142" y1="30" x2="188" y2="54" stroke="#8A5A32" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="138" y1="38" x2="186" y2="60" stroke="#8A5A32" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M100 40 Q96 28 102 18" fill="none" stroke="#B5A897" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
          <path d="M120 36 Q124 24 118 14" fill="none" stroke="#B5A897" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out 0.6s infinite' }} />
        </svg>
      )}

      {sceneKey === 'house' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F5EFE3" />
          <rect y="98" width="240" height="22" fill="#DDD0B8" />
          <path d="M54 56 Q120 20 186 56 L176 62 Q120 34 64 62 Z" fill="#B83B2A" />
          <rect x="74" y="56" width="92" height="44" fill="#FFFDF9" stroke="#7A5438" strokeWidth="2.5" />
          <rect x="108" y="70" width="24" height="30" rx="2" fill="#8A5A32" />
          <rect x="82" y="68" width="16" height="16" rx="2" fill="#F4C768" style={{ animation: 'hfPulse 3s ease-in-out infinite' }} />
          <rect x="142" y="68" width="16" height="16" rx="2" fill="#F4C768" style={{ animation: 'hfPulse 3s ease-in-out 0.5s infinite' }} />
        </svg>
      )}

      {sceneKey === 'door' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F4ECE0" />
          <rect x="66" y="18" width="108" height="88" rx="4" fill="#5A3A24" />
          <rect x="74" y="24" width="44" height="78" fill="#B83B2A" stroke="#E5B75B" strokeWidth="2" />
          <rect x="122" y="24" width="44" height="78" fill="#A83223" stroke="#E5B75B" strokeWidth="2" />
          <circle cx="110" cy="64" r="4.5" fill="#F6D87E" />
          <circle cx="130" cy="64" r="4.5" fill="#F6D87E" />
        </svg>
      )}

      {sceneKey === 'city' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#EFEAE0" />
          <rect x="38" y="54" width="32" height="52" fill="#7D8C96" />
          <rect x="80" y="34" width="38" height="72" fill="#3B536E" />
          <path d="M126 52 L156 30 L186 52 Z" fill="#B83B2A" />
          <rect x="134" y="52" width="44" height="54" fill="#5E6E78" />
          <rect x="184" y="64" width="24" height="42" fill="#8B9AA3" />
          <rect y="104" width="240" height="16" fill="#C9BEA8" />
        </svg>
      )}

      {sceneKey === 'heart' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#FDF2EE" />
          <circle cx="120" cy="60" r="34" fill="none" stroke="#E89A8C" strokeWidth="2" style={{ transformOrigin: '120px 60px', animation: 'hfRipple 2.4s ease-out infinite' }} />
          <path
            d="M120 92 C120 92 80 68 80 46 C80 34 90 26 102 26 C110 26 116 31 120 38 C124 31 130 26 138 26 C150 26 160 34 160 46 C160 68 120 92 120 92 Z"
            fill="#C94436"
            style={{ transformOrigin: '120px 60px', animation: 'hfPulse 1.8s ease-in-out infinite' }}
          />
        </svg>
      )}

      {sceneKey === 'eye' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F2F4F7" />
          <path d="M46 60 Q120 18 194 60 Q120 102 46 60 Z" fill="#FFFDF9" stroke="#2B4C7E" strokeWidth="3.5" />
          <g style={{ animation: 'hfDrift 3.6s ease-in-out infinite' }}>
            <circle cx="120" cy="60" r="20" fill="#2F6F5E" />
            <circle cx="120" cy="60" r="9" fill="#1F1D1A" />
            <circle cx="114" cy="54" r="3.5" fill="#FFFFFF" />
          </g>
        </svg>
      )}

      {sceneKey === 'speech' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F5F1E8" />
          <rect x="44" y="28" width="96" height="50" rx="16" fill="#2F6F5E" />
          <polygon points="64,76 54,94 82,78" fill="#2F6F5E" />
          <line x1="64" y1="46" x2="118" y2="46" stroke="#FFFDF9" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="64" y1="60" x2="100" y2="60" stroke="#CFE5DC" strokeWidth="3" strokeLinecap="round" />
          <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
            <rect x="116" y="48" width="82" height="44" rx="14" fill="#B83B2A" />
            <polygon points="178,90 190,104 162,92" fill="#B83B2A" />
            <line x1="134" y1="66" x2="180" y2="66" stroke="#FFFDF9" strokeWidth="3" strokeLinecap="round" />
            <line x1="134" y1="78" x2="164" y2="78" stroke="#F8D2C8" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {sceneKey === 'hand' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F6F0E4" />
          <g style={{ transformOrigin: '120px 84px', animation: 'hfSway 2.6s ease-in-out infinite' }}>
            <path d="M98 96 L98 56 C98 50 106 50 106 56 L106 36 C106 30 114 30 114 36 L114 30 C114 24 122 24 122 30 L122 36 C122 30 130 30 130 36 L130 58 L138 48 C144 42 152 48 146 56 L134 80 L132 96 Z" fill="#E3B58F" stroke="#8A5A32" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
          <path d="M62 88 Q82 72 90 60" fill="none" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 5" />
        </svg>
      )}

      {sceneKey === 'walk' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F2EFE5" />
          <path d="M20 96 Q84 70 126 78 T224 44" fill="none" stroke="#8C7E6E" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
          <g style={{ animation: 'hfDrift 2.8s ease-in-out infinite' }}>
            <circle cx="118" cy="36" r="9" fill="#1F1D1A" />
            <path d="M118 46 L114 68 L100 88 M114 68 L130 86 M116 54 L100 64 M116 54 L132 62" fill="none" stroke="#B83B2A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      )}

      {sceneKey === 'bird' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#E6F1F6" />
          <g style={{ animation: 'hfFloat 2.2s ease-in-out infinite' }}>
            <path d="M72 64 Q96 36 120 56 Q144 36 168 64 Q142 54 120 66 Q98 54 72 64 Z" fill="#2B4C7E" />
          </g>
          <g style={{ animation: 'hfFloat 2.6s ease-in-out 0.5s infinite' }}>
            <path d="M148 34 Q162 20 176 32 Q190 20 202 34 Q188 28 176 36 Q164 28 148 34 Z" fill="#5A7C9E" />
          </g>
        </svg>
      )}

      {sceneKey === 'animal' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F2F3E8" />
          <rect y="94" width="240" height="26" fill="#C4D4AE" />
          <g style={{ animation: 'hfDrift 3s ease-in-out infinite' }}>
            <ellipse cx="122" cy="64" rx="34" ry="18" fill="#8C5A34" />
            <circle cx="156" cy="48" r="12" fill="#8C5A34" />
            <polygon points="150,38 154,28 159,37" fill="#6E4424" />
            <circle cx="160" cy="46" r="2" fill="#FFFDF9" />
            <line x1="98" y1="78" x2="94" y2="98" stroke="#6E4424" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="112" y1="78" x2="112" y2="98" stroke="#6E4424" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="136" y1="78" x2="136" y2="98" stroke="#6E4424" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="146" y1="78" x2="152" y2="98" stroke="#6E4424" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M88 60 Q74 56 76 74" fill="none" stroke="#5A371C" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {sceneKey === 'boat' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#E1EFF6" />
          <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
            <line x1="120" y1="24" x2="120" y2="76" stroke="#6E4A2F" strokeWidth="3" />
            <polygon points="122,26 164,66 122,66" fill="#FFFDF9" stroke="#B83B2A" strokeWidth="2" />
            <polygon points="118,34 86,66 118,66" fill="#F5E4C8" stroke="#8C6A4A" strokeWidth="1.5" />
            <path d="M72 74 L168 74 L154 90 L86 90 Z" fill="#7A4C2E" />
          </g>
          <path d="M0 90 Q30 84 60 90 T120 90 T180 90 T240 90 L240 120 L0 120 Z" fill="#3B7DA0" />
        </svg>
      )}

      {sceneKey === 'flight' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#DDEEF9" />
          <path d="M36 92 C28 92 26 84 32 80 C38 74 54 74 60 82 C68 80 76 86 72 92 Z" fill="#FFFFFF" opacity="0.85" />
          <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
            <path d="M68 62 L176 46 Q190 44 186 52 L168 62 L134 68 L112 92 L102 92 L114 68 L82 70 L66 80 L60 76 L72 64 L58 54 L66 52 Z" fill="#2B4C7E" />
            <line x1="88" y1="62" x2="164" y2="52" stroke="#F8D258" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {sceneKey === 'money' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#FAF2DE" />
          <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.8s ease-in-out infinite' }}>
            <circle cx="120" cy="60" r="36" fill="#D9A036" stroke="#9C6B16" strokeWidth="4" />
            <circle cx="120" cy="60" r="28" fill="none" stroke="#F6DC8C" strokeWidth="2" />
            <rect x="109" y="49" width="22" height="22" fill="#FAF2DE" stroke="#9C6B16" strokeWidth="3" />
          </g>
        </svg>
      )}

      {sceneKey === 'clock' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F4EFE4" />
          <circle cx="120" cy="60" r="38" fill="#FFFDF9" stroke="#2B4C7E" strokeWidth="4" />
          <circle cx="120" cy="60" r="3" fill="#B83B2A" />
          <line x1="120" y1="60" x2="120" y2="34" stroke="#1F1D1A" strokeWidth="3" strokeLinecap="round" />
          <line x1="120" y1="60" x2="142" y2="66" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" style={{ transformOrigin: '120px 60px', animation: 'hfSpinSlow 14s linear infinite' }} />
        </svg>
      )}

      {sceneKey === 'music' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F6F0FA" />
          <line x1="28" y1="42" x2="212" y2="42" stroke="#D2C4DE" strokeWidth="1.8" />
          <line x1="28" y1="58" x2="212" y2="58" stroke="#D2C4DE" strokeWidth="1.8" />
          <line x1="28" y1="74" x2="212" y2="74" stroke="#D2C4DE" strokeWidth="1.8" />
          <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
            <line x1="100" y1="32" x2="100" y2="78" stroke="#7A3E8A" strokeWidth="3.5" />
            <line x1="146" y1="24" x2="146" y2="70" stroke="#7A3E8A" strokeWidth="3.5" />
            <line x1="100" y1="32" x2="146" y2="24" stroke="#B83B2A" strokeWidth="5" />
            <ellipse cx="92" cy="80" rx="10" ry="7" fill="#7A3E8A" />
            <ellipse cx="138" cy="72" rx="10" ry="7" fill="#B83B2A" />
          </g>
        </svg>
      )}

      {sceneKey === 'clothes' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F7F1E9" />
          <g style={{ transformOrigin: '120px 24px', animation: 'hfSway 3.4s ease-in-out infinite' }}>
            <path d="M96 24 L144 24 L172 48 L156 62 L146 52 L146 98 L94 98 L94 52 L84 62 L68 48 Z" fill="#2F6F5E" stroke="#1E4D40" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M106 24 L120 42 L134 24" fill="none" stroke="#F6D87E" strokeWidth="2.8" />
            <line x1="120" y1="42" x2="120" y2="98" stroke="#F6D87E" strokeWidth="2" strokeDasharray="4 4" />
          </g>
        </svg>
      )}

      {sceneKey === 'health' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#EEF7F2" />
          <circle cx="120" cy="60" r="34" fill="#FFFFFF" stroke="#2F6F5E" strokeWidth="3" />
          <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.2s ease-in-out infinite' }}>
            <rect x="113" y="40" width="14" height="40" rx="3" fill="#2F6F5E" />
            <rect x="100" y="53" width="40" height="14" rx="3" fill="#2F6F5E" />
          </g>
          <path d="M24 64 L64 64 L74 46 L84 78 L92 64" fill="none" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M148 64 L158 64 L168 48 L178 76 L186 64 L216 64" fill="none" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {sceneKey === 'people' && (
        <svg viewBox="0 0 240 120" className="h-full w-full">
          <rect width="240" height="120" fill="#F6F0E6" />
          <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
            <circle cx="96" cy="44" r="13" fill="#2B4C7E" />
            <path d="M72 96 C72 72 82 64 96 64 C110 64 120 72 120 96 Z" fill="#2B4C7E" />
          </g>
          <g style={{ animation: 'hfFloat 3s ease-in-out 0.4s infinite' }}>
            <circle cx="144" cy="44" r="13" fill="#B83B2A" />
            <path d="M120 96 C120 72 130 64 144 64 C158 64 168 72 168 96 Z" fill="#B83B2A" />
          </g>
        </svg>
      )}
    </div>
  );
}
