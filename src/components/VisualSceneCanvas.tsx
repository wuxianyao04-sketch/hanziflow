interface VisualSceneCanvasProps {
  sceneKey: string;
  compact?: boolean;
  hideChar?: boolean;
}

/**
 * 42 lightweight animated Xuan-paper SVG scene illustrations for character meaning visualization
 * and the "Look at Picture -> Choose Character" game. Zero external assets/video required.
 */
export function VisualSceneCanvas({ sceneKey, compact = false, hideChar = false }: VisualSceneCanvasProps) {
  const heightClass = compact ? 'h-32' : 'h-44';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#E4D9C8] bg-[#F7F1E5] ${heightClass}`}
      aria-label={`Visual scene: ${sceneKey}`}
    >
      <style>{`
        @keyframes hfWave { 0% { transform: translateX(0); } 100% { transform: translateX(-28px); } }
        @keyframes hfFall { 0% { transform: translateY(-10px); opacity: 0; } 30% { opacity: 1; } 100% { transform: translateY(26px); opacity: 0; } }
        @keyframes hfFlame { 0%,100% { transform: scaleY(1) translateY(0); } 50% { transform: scaleY(1.08) translateY(-2px); } }
        @keyframes hfSway { 0%,100% { transform: rotate(-1.5deg); } 50% { transform: rotate(1.5deg); } }
        @keyframes hfFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes hfSteam { 0% { transform: translateY(6px); opacity: 0; } 50% { opacity: 0.7; } 100% { transform: translateY(-10px); opacity: 0; } }
        @keyframes hfTrain { 0% { transform: translateX(-18px); } 100% { transform: translateX(18px); } }
        @keyframes hfPulse { 0%,100% { transform: scale(1); opacity: 0.92; } 50% { transform: scale(1.09); opacity: 1; } }
        @keyframes hfDrift { 0%,100% { transform: translateX(-6px); } 50% { transform: translateX(8px); } }
        @keyframes hfTwinkle { 0%,100% { opacity: 0.35; transform: scale(0.85); } 50% { opacity: 1; transform: scale(1.15); } }
        @keyframes hfRipple { 0% { transform: scale(0.75); opacity: 0.85; } 100% { transform: scale(1.45); opacity: 0; } }
        @keyframes hfSpinSlow { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>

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

      {/* === 25 NEW BESPOKE ANIMATED XUAN-PAPER VISUAL SCENES === */}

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
