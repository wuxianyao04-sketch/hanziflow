interface VisualSceneCanvasProps {
  sceneKey: string;
  compact?: boolean;
  hideChar?: boolean;
}

/**
 * Lightweight animated SVG scene illustrations for character meaning explanation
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
    </div>
  );
}
