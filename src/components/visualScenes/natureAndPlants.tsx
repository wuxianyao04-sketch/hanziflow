import { SceneSvg, type SceneRenderer } from './primitives';

/**
 * Category 1 & 2: Nature, Weather, Landscape, Plants & Concrete Foods (97 distinct animated scenes)
 */
export const NATURE_AND_PLANT_SCENES: Record<string, SceneRenderer> = {
  // ==================== 1. NATURE, WEATHER & LANDSCAPE ====================
  sun: () => (
    <SceneSvg bg="#FCF3E0">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSpinSlow 24s linear infinite' }}>
        <circle cx="120" cy="60" r="37" fill="none" stroke="#E09B32" strokeWidth="3.2" strokeDasharray="7 8" />
      </g>
      <circle cx="120" cy="60" r="25" fill="#D44D32" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 3s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  moon: () => (
    <SceneSvg bg="#1F2B42">
      <path d="M138 26 C100 32 94 86 136 94 C112 84 114 38 138 26 Z" fill="#F5D77A" style={{ animation: 'hfFloat 3.4s ease-in-out infinite' }} />
      {[[62, 34, 2.2], [178, 38, 2.5], [164, 80, 1.8], [82, 78, 2.1]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF6D6" style={{ transformOrigin: `${cx}px ${cy}px`, animation: `hfTwinkle ${2.2 + i * 0.4}s ease-in-out ${i * 0.3}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  sunmoon: () => (
    <SceneSvg bg="#FCF0D8">
      <rect x="120" width="120" height="120" fill="#212F47" />
      <g style={{ transformOrigin: '62px 60px', animation: 'hfPulse 3s ease-in-out infinite' }}>
        <circle cx="62" cy="60" r="22" fill="#D44D32" />
        <circle cx="62" cy="60" r="30" fill="none" stroke="#E5A23C" strokeWidth="2.5" strokeDasharray="5 6" />
      </g>
      <path d="M190 36 C166 42 162 78 190 84 C172 78 172 44 190 36 Z" fill="#F4D37B" style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }} />
      <circle cx="150" cy="36" r="2" fill="#FFF7D6" style={{ animation: 'hfTwinkle 2.4s ease-in-out infinite' }} />
      <circle cx="204" cy="30" r="2.2" fill="#FFF7D6" style={{ animation: 'hfTwinkle 2.8s ease-in-out 0.5s infinite' }} />
    </SceneSvg>
  ),

  star: () => (
    <SceneSvg bg="#1C253B">
      {[[120, 56, 17], [60, 36, 8], [182, 38, 9], [80, 86, 7], [166, 84, 8]].map(([cx, cy, r], i) => (
        <polygon
          key={i}
          points={`${cx},${cy - r} ${cx + r * 0.28},${cy - r * 0.28} ${cx + r},${cy} ${cx + r * 0.28},${cy + r * 0.28} ${cx},${cy + r} ${cx - r * 0.28},${cy + r * 0.28} ${cx - r},${cy} ${cx - r * 0.28},${cy - r * 0.28}`}
          fill="#FBE28A"
          style={{ transformOrigin: `${cx}px ${cy}px`, animation: `hfTwinkle ${2 + i * 0.3}s ease-in-out ${i * 0.2}s infinite` }}
        />
      ))}
    </SceneSvg>
  ),

  cloud: () => (
    <SceneSvg bg="#E3EFF7">
      <g style={{ animation: 'hfDrift 4.4s ease-in-out infinite' }}>
        <path d="M62 72 C50 72 44 62 48 52 C52 42 64 40 72 44 C82 28 110 26 124 42 C136 35 156 40 158 54 C172 56 176 68 166 72 Z" fill="#FFFDF9" stroke="#9BB8CE" strokeWidth="2.2" />
      </g>
      <g style={{ animation: 'hfDrift 5.2s ease-in-out infinite reverse' }} opacity="0.72">
        <path d="M126 94 C118 94 114 88 118 82 C122 76 134 74 142 78 C150 70 170 72 174 82 C182 82 186 90 180 94 Z" fill="#FFFFFF" stroke="#AFC8DB" strokeWidth="1.8" />
      </g>
    </SceneSvg>
  ),

  wind: () => (
    <SceneSvg bg="#EBF3F4">
      <path d="M28 42 L134 42 C148 42 152 28 138 26 C128 25 124 34 130 38" fill="none" stroke="#4D8099" strokeWidth="3.6" strokeLinecap="round" strokeDasharray="120" style={{ animation: 'hfFlowDash 2.2s linear infinite' }} />
      <path d="M44 64 L168 64 C186 64 190 48 174 46 C162 45 158 55 166 59" fill="none" stroke="#2F6F5E" strokeWidth="4" strokeLinecap="round" strokeDasharray="140" style={{ animation: 'hfFlowDash 1.9s linear 0.3s infinite' }} />
      <path d="M36 86 L124 86 C138 86 142 98 128 100 C118 101 114 93 120 89" fill="none" stroke="#6B9AB0" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="110" style={{ animation: 'hfFlowDash 2.5s linear 0.5s infinite' }} />
      <path d="M188 78 Q204 68 212 80 Q198 90 188 78 Z" fill="#4A8A68" style={{ transformOrigin: '200px 79px', animation: 'hfDrift 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  rain: () => (
    <SceneSvg bg="#DDE7EE">
      <path d="M70 48 C60 48 54 40 56 31 C58 22 68 18 76 21 C84 12 100 10 112 18 C124 12 142 16 148 26 C160 26 170 34 168 43 C166 49 158 50 150 50 L70 50 Z" fill="#738EA2" />
      {[76, 100, 124, 148, 88, 112, 136].map((x, i) => (
        <line key={x} x1={x} y1={56 + (i % 2) * 10} x2={x - 5} y2={72 + (i % 2) * 10} stroke="#357499" strokeWidth="2.8" strokeLinecap="round" style={{ animation: `hfFall 1.3s linear ${i * 0.18}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  snow: () => (
    <SceneSvg bg="#E6F0F7">
      <path d="M0 94 Q60 80 120 92 T240 88 L240 120 L0 120 Z" fill="#FFFFFF" />
      {[48, 86, 122, 158, 194, 68, 142].map((x, i) => {
        const y = 24 + (i % 3) * 12;
        return (
          <g key={x} style={{ animation: `hfFall 2.4s linear ${i * 0.32}s infinite` }}>
            <line x1={x} y1={y - 5} x2={x} y2={y + 5} stroke="#5B92BA" strokeWidth="1.6" strokeLinecap="round" />
            <line x1={x - 4.5} y1={y - 2.5} x2={x + 4.5} y2={y + 2.5} stroke="#5B92BA" strokeWidth="1.6" strokeLinecap="round" />
            <line x1={x - 4.5} y1={y + 2.5} x2={x + 4.5} y2={y - 2.5} stroke="#5B92BA" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      })}
    </SceneSvg>
  ),

  ice: () => (
    <SceneSvg bg="#E5F1F8">
      <ellipse cx="120" cy="96" rx="44" ry="8" fill="#BBD6E8" opacity="0.6" />
      <g style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }}>
        <polygon points="84,42 120,24 156,42 120,58" fill="#DDF3FF" stroke="#5E9EC4" strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="84,42 120,58 120,92 84,76" fill="#A9D6F0" stroke="#5E9EC4" strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="156,42 120,58 120,92 156,76" fill="#7BB8DC" stroke="#5E9EC4" strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="96" y1="44" x2="112" y2="34" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" style={{ animation: 'hfGlint 2.4s ease-in-out infinite' }} />
      </g>
    </SceneSvg>
  ),

  lightning: () => (
    <SceneSvg bg="#232D3F">
      <path d="M72 44 C60 44 56 34 62 26 C68 18 84 16 94 22 C104 12 130 12 140 24 C154 20 170 28 168 40 C166 46 158 46 150 46 Z" fill="#50627D" />
      <polygon points="124,42 106,72 120,72 110,104 142,64 126,64 136,42" fill="#F8D258" style={{ animation: 'hfPulse 1.3s ease-in-out infinite', transformOrigin: '124px 72px' }} />
    </SceneSvg>
  ),

  rainbow: () => (
    <SceneSvg bg="#EDF5FA">
      <g style={{ transformOrigin: '120px 94px', animation: 'hfBreathe 3.4s ease-in-out infinite' }}>
        <path d="M48 94 A72 72 0 0 1 192 94" fill="none" stroke="#D14A34" strokeWidth="7" strokeLinecap="round" />
        <path d="M56 94 A64 64 0 0 1 184 94" fill="none" stroke="#E59B2C" strokeWidth="7" strokeLinecap="round" />
        <path d="M64 94 A56 56 0 0 1 176 94" fill="none" stroke="#3F8F64" strokeWidth="7" strokeLinecap="round" />
        <path d="M72 94 A48 48 0 0 1 168 94" fill="none" stroke="#3872AD" strokeWidth="7" strokeLinecap="round" />
        <path d="M80 94 A40 40 0 0 1 160 94" fill="none" stroke="#7A4C9A" strokeWidth="6" strokeLinecap="round" />
      </g>
      <ellipse cx="52" cy="96" rx="22" ry="10" fill="#FFFDF9" />
      <ellipse cx="188" cy="96" rx="22" ry="10" fill="#FFFDF9" />
    </SceneSvg>
  ),

  mountain: () => (
    <SceneSvg bg="#F4EDE0">
      <circle cx="188" cy="30" r="14" fill="#D96B4F" opacity="0.82" />
      <path d="M10 118 L66 44 L118 118 Z" fill="#6F8C7E" opacity="0.72" />
      <path d="M68 118 L124 22 L182 118 Z" fill="#366253" />
      <path d="M138 118 L188 50 L236 118 Z" fill="#5A8071" opacity="0.86" />
      <path d="M24 94 Q75 84 125 94 T224 90" fill="none" stroke="#FFFDF9" strokeWidth="8" strokeLinecap="round" opacity="0.74" style={{ animation: 'hfDrift 4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  water: () => (
    <SceneSvg bg="#E3F0F6">
      <path d="M120 20 C120 20 92 56 92 74 C92 90 104 100 120 100 C136 100 148 90 148 74 C148 56 120 20 120 20 Z" fill="#3B82A6" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }} />
      <path d="M108 70 C108 80 114 86 120 88" fill="none" stroke="#DDF4FF" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="120" cy="106" rx="42" ry="5.5" fill="none" stroke="#6BA7C4" strokeWidth="2.2" style={{ transformOrigin: '120px 106px', animation: 'hfRipple 2.4s ease-out infinite' }} />
    </SceneSvg>
  ),

  river: ({ uid }) => (
    <svg viewBox="0 0 240 120" className="h-full w-full">
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DCEBF2" />
          <stop offset="100%" stopColor="#F5EFE3" />
        </linearGradient>
      </defs>
      <rect width="240" height="120" fill={`url(#${uid}-sky)`} />
      <path d="M0 64 Q55 32 115 58 T240 52 L240 120 L0 120 Z" fill="#A4BFA8" opacity="0.58" />
      <path d="M0 78 Q70 62 140 76 T240 72 L240 120 L0 120 Z" fill="#4A89A8" />
      <g style={{ animation: 'hfWave 2.8s linear infinite' }}>
        <path d="M-20 88 Q0 82 20 88 T60 88 T100 88 T140 88 T180 88 T220 88 T260 88" fill="none" stroke="#E5F6FD" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M-10 102 Q10 96 30 102 T70 102 T110 102 T150 102 T190 102 T230 102 T270 102" fill="none" stroke="#BCE4F5" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  ),

  sea: () => (
    <SceneSvg bg="#FBEBD6">
      <circle cx="120" cy="56" r="18" fill="#D96B4F" opacity="0.88" style={{ animation: 'hfPulse 3.4s ease-in-out infinite' }} />
      <rect y="58" width="240" height="62" fill="#235A84" />
      <g style={{ animation: 'hfWave 2.4s linear infinite' }}>
        <path d="M-28 68 Q-14 58 0 68 T28 68 T56 68 T84 68 T112 68 T140 68 T168 68 T196 68 T224 68 T252 68 T280 68" fill="none" stroke="#9ED2EE" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <g style={{ animation: 'hfWave 3.2s linear infinite reverse' }}>
        <path d="M-28 88 Q-14 78 0 88 T28 88 T56 88 T84 88 T112 88 T140 88 T168 88 T196 88 T224 88 T252 88 T280 88" fill="none" stroke="#DCEFF9" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  fire: () => (
    <SceneSvg bg="#2B1D1A">
      <g style={{ transformOrigin: '120px 104px', animation: 'hfFlame 1.4s ease-in-out infinite' }}>
        <path d="M120 18 C144 44 156 64 152 84 C148 98 136 106 120 106 C104 106 92 98 88 84 C84 64 96 44 120 18 Z" fill="#D94E2A" />
        <path d="M120 42 C134 58 140 72 138 86 C136 96 128 102 120 102 C112 102 104 96 102 86 C100 72 106 58 120 42 Z" fill="#F29F3D" />
        <path d="M120 66 C128 76 130 86 128 94 C126 99 123 101 120 101 C117 101 114 99 112 94 C110 86 112 76 120 66 Z" fill="#FCE28B" />
      </g>
    </SceneSvg>
  ),

  'nature:flame': () => (
    <SceneSvg bg="#261A17">
      {[84, 120, 156].map((cx, i) => (
        <g key={cx} style={{ transformOrigin: `${cx}px 104px`, animation: `hfFlame ${1.2 + i * 0.2}s ease-in-out ${i * 0.18}s infinite` }}>
          <path d={`M${cx} ${i === 1 ? 18 : 34} C${cx + 18} 54 ${cx + 22} 78 ${cx + 16} 96 C${cx + 10} 106 ${cx - 10} 106 ${cx - 16} 96 C${cx - 22} 78 ${cx - 18} 54 ${cx} ${i === 1 ? 18 : 34} Z`} fill={i === 1 ? '#E04F28' : '#C93E22'} />
          <path d={`M${cx} ${i === 1 ? 48 : 60} C${cx + 9} 68 ${cx + 10} 84 ${cx} 98 C${cx - 10} 84 ${cx - 9} 68 ${cx} ${i === 1 ? 48 : 60} Z`} fill="#F8D264" />
        </g>
      ))}
    </SceneSvg>
  ),

  field: () => (
    <SceneSvg bg="#F5EEDB">
      <rect x="52" y="22" width="136" height="78" rx="8" fill="#8FB36B" stroke="#5B7D3E" strokeWidth="4" />
      <line x1="120" y1="22" x2="120" y2="100" stroke="#5B7D3E" strokeWidth="4" />
      <line x1="52" y1="61" x2="188" y2="61" stroke="#5B7D3E" strokeWidth="4" />
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M72 48 Q78 36 84 48 M146 48 Q152 36 158 48 M76 86 Q82 74 88 86 M142 86 Q148 74 154 86" fill="none" stroke="#E8F5CC" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  stone: () => (
    <SceneSvg bg="#F3EEE4">
      <rect y="94" width="240" height="26" fill="#DDD3C2" />
      <polygon points="56,96 70,56 106,42 146,52 162,96" fill="#7D7B76" stroke="#52504C" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points="106,42 146,52 132,96 96,96" fill="#95928C" />
      <polygon points="134,96 148,68 176,62 192,96" fill="#6B6965" stroke="#4D4B47" strokeWidth="2.4" strokeLinejoin="round" />
      <line x1="84" y1="62" x2="102" y2="52" stroke="#E6E2DA" strokeWidth="3" strokeLinecap="round" style={{ animation: 'hfGlint 2.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  spring: () => (
    <SceneSvg bg="#FDF3F1">
      <path d="M24 98 Q100 62 212 36" fill="none" stroke="#7A5438" strokeWidth="5" strokeLinecap="round" />
      {[[80, 74], [128, 56], [172, 46], [106, 48]].map(([cx, cy], idx) => (
        <g key={idx} style={{ animation: `hfFloat 2.8s ease-in-out ${idx * 0.3}s infinite` }}>
          <circle cx={cx} cy={cy} r="9" fill="#E9869A" />
          <circle cx={cx} cy={cy} r="3" fill="#FCE38A" />
        </g>
      ))}
    </SceneSvg>
  ),

  'nature:springwater': () => (
    <SceneSvg bg="#EBF4F6">
      <ellipse cx="120" cy="96" rx="58" ry="12" fill="#4B8FB3" opacity="0.85" />
      <path d="M120 92 Q112 42 82 54 M120 92 Q128 42 158 54" fill="none" stroke="#3B82A6" strokeWidth="4" strokeLinecap="round" strokeDasharray="70" style={{ animation: 'hfFlowDash 1.6s linear infinite' }} />
      <path d="M120 92 L120 34" stroke="#6DB3D4" strokeWidth="5" strokeLinecap="round" strokeDasharray="60" style={{ animation: 'hfFlowDash 1.3s linear infinite' }} />
      <ellipse cx="120" cy="96" rx="34" ry="6" fill="none" stroke="#E3F5FC" strokeWidth="2" style={{ transformOrigin: '120px 96px', animation: 'hfRipple 2s ease-out infinite' }} />
    </SceneSvg>
  ),

  'nature:lake': () => (
    <SceneSvg bg="#EFF3EC">
      <path d="M0 54 Q60 28 120 48 T240 44 L240 72 L0 72 Z" fill="#8EAD9B" opacity="0.65" />
      <ellipse cx="120" cy="84" rx="84" ry="22" fill="#4A89A8" />
      <ellipse cx="120" cy="84" rx="44" ry="9" fill="none" stroke="#DDF2FA" strokeWidth="2.2" style={{ transformOrigin: '120px 84px', animation: 'hfRipple 3s ease-out infinite' }} />
    </SceneSvg>
  ),

  'nature:waterfall': () => (
    <SceneSvg bg="#E8F1F4">
      <path d="M0 24 L92 24 L84 102 L0 102 Z" fill="#6E7D74" />
      <rect x="86" y="24" width="46" height="78" fill="#529AC0" />
      {[96, 109, 122].map((x, i) => (
        <line key={x} x1={x} y1="26" x2={x} y2="96" stroke="#E5F6FD" strokeWidth="3" strokeDasharray="16 10" style={{ animation: `hfFlowDash 1.1s linear ${i * 0.2}s infinite` }} />
      ))}
      <ellipse cx="110" cy="102" rx="46" ry="10" fill="#FFFDF9" opacity="0.82" style={{ transformOrigin: '110px 102px', animation: 'hfPulse 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'nature:island': () => (
    <SceneSvg bg="#E3F2FA">
      <rect y="78" width="240" height="42" fill="#3B82A6" />
      <path d="M64 82 Q120 46 176 82 Z" fill="#D4B57E" stroke="#9C7A4C" strokeWidth="2" />
      <g style={{ transformOrigin: '120px 66px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M120 66 Q124 44 130 34" fill="none" stroke="#7C5233" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M130 34 Q112 28 106 38 M130 34 Q148 26 154 38 M130 34 Q124 18 136 20" fill="none" stroke="#2F6F5E" strokeWidth="4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'nature:cliff': () => (
    <SceneSvg bg="#EFEBE0">
      <path d="M0 26 L132 26 L112 118 L0 118 Z" fill="#6E6B64" stroke="#4A4842" strokeWidth="2.5" />
      <path d="M0 26 L132 26 L132 34 L0 34 Z" fill="#4A8A68" />
      <path d="M148 64 Q176 58 206 64" fill="none" stroke="#FFFDF9" strokeWidth="8" strokeLinecap="round" opacity="0.78" style={{ animation: 'hfDrift 3.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'nature:hill': () => (
    <SceneSvg bg="#F4F1E4">
      <path d="M0 118 Q64 42 156 118 Z" fill="#7DA368" />
      <path d="M92 118 Q166 56 240 118 Z" fill="#5D8A54" />
      <circle cx="192" cy="30" r="12" fill="#E59A38" style={{ transformOrigin: '192px 30px', animation: 'hfPulse 3s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'nature:dam': () => (
    <SceneSvg bg="#EAF2F6">
      <rect x="0" y="54" width="108" height="66" fill="#3B82A6" />
      <polygon points="104,34 134,34 156,118 104,118" fill="#8B8D8F" stroke="#575A5E" strokeWidth="2.5" />
      <rect x="148" y="92" width="92" height="28" fill="#5DA3C7" />
      <path d="M126 56 Q152 62 162 94" fill="none" stroke="#DDF4FF" strokeWidth="4" strokeDasharray="10 6" style={{ animation: 'hfFlowDash 1.2s linear infinite' }} />
    </SceneSvg>
  ),

  'nature:sand': () => (
    <SceneSvg bg="#FAF2DF">
      <path d="M0 86 Q60 52 134 78 T240 70 L240 120 L0 120 Z" fill="#DFB66A" />
      <path d="M0 98 Q84 74 166 96 T240 88 L240 120 L0 120 Z" fill="#C99B4E" />
      {[60, 118, 178].map((x, i) => (
        <circle key={x} cx={x} cy={46 + i * 6} r="2.2" fill="#B8873C" style={{ animation: `hfDrift 2.4s ease-in-out ${i * 0.3}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'nature:soil': () => (
    <SceneSvg bg="#F6F0E4">
      <path d="M44 96 Q120 34 196 96 Z" fill="#8C5A32" stroke="#5E3B1E" strokeWidth="2.5" />
      <circle cx="96" cy="78" r="3.5" fill="#B68558" />
      <circle cx="136" cy="72" r="4" fill="#6E4424" />
      <circle cx="118" cy="86" r="3" fill="#B68558" />
      <path d="M120 58 L120 38 Q132 32 136 42" fill="none" stroke="#3E825B" strokeWidth="3.5" strokeLinecap="round" style={{ transformOrigin: '120px 58px', animation: 'hfSway 2.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'nature:smoke': () => (
    <SceneSvg bg="#EFECE6">
      <rect x="94" y="88" width="52" height="22" rx="4" fill="#6E6A63" />
      {[106, 122, 136].map((x, i) => (
        <path key={x} d={`M${x} 84 Q${x - 10} 62 ${x + 6} 44 T${x - 4} 16`} fill="none" stroke="#8C8984" strokeWidth="5" strokeLinecap="round" opacity="0.65" style={{ animation: `hfSteam 2.6s ease-in-out ${i * 0.45}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'nature:fog': () => (
    <SceneSvg bg="#E6ECEE">
      <polygon points="84,96 104,44 124,96" fill="#6D877D" opacity="0.55" />
      <polygon points="122,96 146,36 170,96" fill="#567268" opacity="0.62" />
      {[54, 72, 90].map((y, i) => (
        <line key={y} x1="28" y1={y} x2="212" y2={y} stroke="#FFFDF9" strokeWidth="9" strokeLinecap="round" opacity="0.72" style={{ animation: `hfDrift ${3.4 + i * 0.6}s ease-in-out ${i * 0.3}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'nature:wave': () => (
    <SceneSvg bg="#E6F2F8">
      <g style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }}>
        <path d="M20 96 C54 96 68 38 118 38 C142 38 148 56 134 62 C122 67 116 54 126 48 C100 46 88 76 116 88 L220 88 L220 118 L20 118 Z" fill="#2B6A94" />
        <path d="M74 64 Q100 32 134 46" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'nature:sunrise': () => (
    <SceneSvg bg="#FCEBD2">
      <g style={{ animation: 'hfArrowUp 3.2s ease-in-out infinite' }}>
        <circle cx="120" cy="72" r="24" fill="#D95338" />
        <path d="M84 54 L94 60 M156 54 L146 60 M120 34 L120 44" stroke="#E59A38" strokeWidth="3.2" strokeLinecap="round" />
      </g>
      <rect y="74" width="240" height="46" fill="#4A7A68" />
    </SceneSvg>
  ),

  'nature:sunset': () => (
    <SceneSvg bg="#F6D5B8">
      <g style={{ animation: 'hfArrowDown 3.4s ease-in-out infinite' }}>
        <circle cx="120" cy="68" r="24" fill="#C2412A" />
      </g>
      <rect y="74" width="240" height="46" fill="#3B4559" />
      <line x1="88" y1="84" x2="152" y2="84" stroke="#E59A38" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </SceneSvg>
  ),

  'nature:night': () => (
    <SceneSvg bg="#1A2438">
      <path d="M84 26 C64 30 62 56 84 60 C72 54 72 34 84 26 Z" fill="#F5D77A" style={{ animation: 'hfFloat 3s ease-in-out infinite' }} />
      <rect x="134" y="64" width="54" height="44" fill="#2C3A52" />
      <polygon points="126,64 161,44 196,64" fill="#3D4E6B" />
      <rect x="152" y="76" width="16" height="16" rx="2" fill="#F7D560" style={{ animation: 'hfPulse 2.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'nature:autumn': () => (
    <SceneSvg bg="#FAF0E2">
      {[[74, 40, '#C9442A'], [126, 30, '#E0862B'], [168, 44, '#B83B2A']].map(([x, y, c], i) => (
        <g key={i} style={{ animation: `hfFall 2.8s ease-in-out ${i * 0.6}s infinite` }}>
          <path d={`M${x} ${Number(y) - 10} L${Number(x) + 10} ${Number(y) + 4} L${x} ${Number(y) + 12} L${Number(x) - 10} ${Number(y) + 4} Z`} fill={String(c)} />
        </g>
      ))}
      <rect y="98" width="240" height="22" fill="#D9B382" />
    </SceneSvg>
  ),

  'nature:winter': () => (
    <SceneSvg bg="#E7EFF5">
      <path d="M36 96 L114 68 L178 44 M114 68 L142 36 M88 78 L112 92" fill="none" stroke="#5A4638" strokeWidth="4.5" strokeLinecap="round" />
      {[70, 126, 174].map((x, i) => (
        <circle key={x} cx={x} cy={28 + i * 10} r="3.5" fill="#7CA8C9" style={{ animation: `hfFall 2.2s linear ${i * 0.5}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'nature:summer': () => (
    <SceneSvg bg="#FDF2DA">
      <circle cx="120" cy="48" r="22" fill="#E0532C" style={{ transformOrigin: '120px 48px', animation: 'hfPulse 2.2s ease-in-out infinite' }} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line key={deg} x1="120" y1="16" x2="120" y2="23" stroke="#E59B2C" strokeWidth="3.2" strokeLinecap="round" transform={`rotate(${deg} 120 48)`} />
      ))}
      <path d="M0 94 Q60 84 120 94 T240 94 L240 120 L0 120 Z" fill="#4A8A68" />
    </SceneSvg>
  ),

  'nature:glow': () => (
    <SceneSvg bg="#FCE6DA">
      <path d="M36 46 Q96 28 164 46" fill="none" stroke="#E0644B" strokeWidth="14" strokeLinecap="round" opacity="0.72" style={{ animation: 'hfDrift 3.6s ease-in-out infinite' }} />
      <path d="M68 68 Q132 52 204 68" fill="none" stroke="#EE9F4D" strokeWidth="14" strokeLinecap="round" opacity="0.78" style={{ animation: 'hfDrift 4.2s ease-in-out infinite reverse' }} />
      <path d="M24 94 Q120 82 216 94 L240 120 L0 120 Z" fill="#5D6B7E" opacity="0.65" />
    </SceneSvg>
  ),

  'nature:drought': () => (
    <SceneSvg bg="#FBF0DC">
      <circle cx="184" cy="30" r="14" fill="#D95338" style={{ transformOrigin: '184px 30px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
      <rect y="74" width="240" height="46" fill="#C9A063" />
      <path d="M40 74 L58 94 L46 116 M112 74 L126 92 L116 116 M126 92 L152 98 M180 74 L168 96 L186 114" fill="none" stroke="#7A5229" strokeWidth="2.8" strokeLinecap="round" />
    </SceneSvg>
  ),

  'nature:shore': () => (
    <SceneSvg bg="#EEF4F6">
      <path d="M0 64 Q80 58 140 120 L0 120 Z" fill="#D6B985" />
      <path d="M96 74 Q166 64 240 74 L240 120 L130 120 Z" fill="#3B82A6" />
      <path d="M104 76 Q132 88 146 116" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'nature:pond': () => (
    <SceneSvg bg="#EFF3E8">
      <ellipse cx="120" cy="68" rx="76" ry="30" fill="#4B8FB3" stroke="#7B9E70" strokeWidth="4" />
      <path d="M88 64 A16 10 0 1 1 106 72 L96 64 Z" fill="#3E825B" style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }} />
      <ellipse cx="146" cy="70" rx="18" ry="6" fill="none" stroke="#DDF4FF" strokeWidth="2" style={{ transformOrigin: '146px 70px', animation: 'hfRipple 2.4s ease-out infinite' }} />
    </SceneSvg>
  ),

  'nature:peak': () => (
    <SceneSvg bg="#F2EEE4">
      <polygon points="54,116 120,16 186,116" fill="#365E52" />
      <polygon points="120,16 100,48 114,42 124,52 140,46" fill="#FFFDF9" />
      <path d="M40 76 Q120 66 200 76" fill="none" stroke="#FFFDF9" strokeWidth="7" strokeLinecap="round" opacity="0.72" style={{ animation: 'hfDrift 3.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'nature:bay': () => (
    <SceneSvg bg="#E4F1F8">
      <path d="M0 24 Q96 24 96 60 Q96 96 0 96 L0 120 L240 120 L240 0 L0 0 Z" fill="#8FB37C" opacity="0.25" />
      <path d="M0 20 L146 20 C96 20 82 42 82 60 C82 78 96 100 146 100 L0 100 Z" fill="#C4B084" />
      <path d="M116 54 Q152 46 188 54 M124 72 Q160 64 196 72" fill="none" stroke="#3B82A6" strokeWidth="3.5" strokeLinecap="round" style={{ animation: 'hfWave 2.8s linear infinite' }} />
    </SceneSvg>
  ),

  'nature:stream': () => (
    <SceneSvg bg="#EFF3EA">
      <path d="M126 14 C86 38 158 58 106 86 C86 98 92 110 96 118" fill="none" stroke="#4B92B8" strokeWidth="20" strokeLinecap="round" />
      <path d="M126 14 C86 38 158 58 106 86 C86 98 92 110 96 118" fill="none" stroke="#DDF4FF" strokeWidth="3" strokeDasharray="10 10" style={{ animation: 'hfFlowDash 1.6s linear infinite' }} />
    </SceneSvg>
  ),

  // ==================== 2. PLANTS & CONCRETE FOODS ====================
  tree: () => (
    <SceneSvg bg="#F4F0E4">
      <rect y="98" width="240" height="22" fill="#D4C7AD" />
      <g style={{ transformOrigin: '120px 100px', animation: 'hfSway 3.2s ease-in-out infinite' }}>
        <rect x="114" y="58" width="12" height="44" rx="4" fill="#7C5233" />
        <circle cx="120" cy="46" r="28" fill="#3D7A5A" />
        <circle cx="98" cy="54" r="18" fill="#4D8F6B" />
        <circle cx="142" cy="54" r="18" fill="#2F6F5E" />
      </g>
    </SceneSvg>
  ),

  woods: () => (
    <SceneSvg bg="#F2EFE4">
      <rect y="98" width="240" height="22" fill="#CFC4AB" />
      {[84, 156].map((cx, i) => (
        <g key={cx} style={{ transformOrigin: `${cx}px 100px`, animation: `hfSway 3.4s ease-in-out ${i * 0.4}s infinite` }}>
          <rect x={cx - 5} y="60" width="10" height="40" rx="3" fill="#7C5233" />
          <circle cx={cx} cy="48" r="24" fill={i === 0 ? '#3E7B5D' : '#2F6F5E'} />
          <circle cx={cx - 16} cy="56" r="14" fill="#508F6E" />
          <circle cx={cx + 16} cy="56" r="14" fill="#366E56" />
        </g>
      ))}
    </SceneSvg>
  ),

  forest: () => (
    <SceneSvg bg="#EBF0E6">
      <rect y="96" width="240" height="24" fill="#B8C4AE" />
      {[56, 120, 184].map((cx, i) => (
        <g key={cx} style={{ transformOrigin: `${cx}px 96px`, animation: `hfSway ${3.2 + i * 0.35}s ease-in-out ${i * 0.25}s infinite` }}>
          <rect x={cx - 4} y="62" width="8" height="36" fill="#6E4A2F" />
          <polygon points={`${cx},20 ${cx - 26},68 ${cx + 26},68`} fill={i === 1 ? '#25594A' : '#35725C'} />
          <polygon points={`${cx},38 ${cx - 30},82 ${cx + 30},82`} fill={i === 1 ? '#2F6F5E' : '#43846C'} />
        </g>
      ))}
    </SceneSvg>
  ),

  sprout: () => (
    <SceneSvg bg="#F5F1E6">
      <rect y="94" width="240" height="26" fill="#C4B094" />
      <g style={{ transformOrigin: '120px 94px', animation: 'hfSway 2.8s ease-in-out infinite' }}>
        <path d="M120 94 L120 48" stroke="#2F6F5E" strokeWidth="5" strokeLinecap="round" />
        <path d="M120 68 Q90 54 96 36 Q118 42 120 64" fill="#4C9668" />
        <path d="M120 58 Q150 44 144 26 Q122 32 120 54" fill="#2F6F5E" />
      </g>
    </SceneSvg>
  ),

  leaf: () => (
    <SceneSvg bg="#F4F2E7">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M68 88 C74 42 118 24 168 30 C162 76 122 96 68 88 Z" fill="#3E825B" stroke="#24573B" strokeWidth="2.5" />
        <path d="M58 94 Q112 62 158 36" fill="none" stroke="#BCE0C8" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M98 68 L94 48 M122 54 L120 38 M112 64 L132 68" fill="none" stroke="#BCE0C8" strokeWidth="2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  flower: () => (
    <SceneSvg bg="#F9F3EA">
      <path d="M120 108 Q116 84 120 62" fill="none" stroke="#3D7A5A" strokeWidth="4" strokeLinecap="round" />
      <path d="M120 88 Q96 80 88 68 Q106 70 120 82" fill="#4D8F6B" />
      <path d="M120 84 Q144 76 152 64 Q134 66 120 78" fill="#3D7A5A" />
      <g style={{ transformOrigin: '120px 52px', animation: 'hfPulse 3.2s ease-in-out infinite' }}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse key={deg} cx="120" cy="34" rx="9" ry="16" fill="#E07388" opacity="0.88" transform={`rotate(${deg} 120 52)`} />
        ))}
        <circle cx="120" cy="52" r="9" fill="#F4C753" />
      </g>
    </SceneSvg>
  ),

  bamboo: () => (
    <SceneSvg bg="#F3F2E8">
      <g style={{ transformOrigin: '104px 110px', animation: 'hfSway 3.4s ease-in-out infinite' }}>
        <rect x="98" y="16" width="10" height="94" rx="3" fill="#3E7C59" />
        {[40, 66, 90].map((y) => <line key={y} x1="95" y1={y} x2="111" y2={y} stroke="#234F37" strokeWidth="3" strokeLinecap="round" />)}
        <path d="M98 46 Q74 36 66 48 Q84 54 98 48" fill="#52966D" />
        <path d="M108 32 Q132 20 138 32 Q122 40 108 35" fill="#2F6F5E" />
      </g>
      <g style={{ transformOrigin: '142px 110px', animation: 'hfSway 3.8s ease-in-out 0.4s infinite' }}>
        <rect x="136" y="24" width="9" height="86" rx="3" fill="#4E8E68" />
        {[50, 76, 98].map((y) => <line key={y} x1="133" y1={y} x2="148" y2={y} stroke="#234F37" strokeWidth="2.8" strokeLinecap="round" />)}
        <path d="M145 54 Q170 44 176 56 Q160 62 145 56" fill="#3E7C59" />
      </g>
    </SceneSvg>
  ),

  fruit: () => (
    <SceneSvg bg="#FAF2E4">
      <g style={{ transformOrigin: '120px 64px', animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M120 26 Q124 18 134 16" fill="none" stroke="#6E4A2F" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M122 24 Q138 14 148 26 Q134 34 122 24 Z" fill="#4A8A5F" />
        <path d="M120 34 C94 30 78 52 84 76 C88 94 104 102 120 98 C136 102 152 94 156 76 C162 52 146 30 120 34 Z" fill="#C94A34" />
        <path d="M98 52 Q94 64 100 74" fill="none" stroke="#F4A893" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'plant:cypress': () => (
    <SceneSvg bg="#EEF2EA">
      <rect y="98" width="240" height="22" fill="#C9C1AF" />
      <g style={{ transformOrigin: '120px 98px', animation: 'hfSway 3.4s ease-in-out infinite' }}>
        <rect x="115" y="76" width="10" height="24" fill="#6E4A2F" />
        <polygon points="120,16 94,52 146,52" fill="#235747" />
        <polygon points="120,34 86,70 154,70" fill="#2C6955" />
        <polygon points="120,54 80,86 160,86" fill="#34755E" />
      </g>
    </SceneSvg>
  ),

  'plant:willow': () => (
    <SceneSvg bg="#EFF4EC">
      <path d="M24 22 Q120 30 216 20" fill="none" stroke="#7A5233" strokeWidth="4" />
      {[68, 96, 124, 152, 180].map((x, i) => (
        <g key={x} style={{ transformOrigin: `${x}px 24px`, animation: `hfSway ${2.6 + i * 0.25}s ease-in-out ${i * 0.15}s infinite` }}>
          <path d={`M${x} 24 Q${x - 8} 60 ${x + 4} 96`} fill="none" stroke="#4A8F62" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx={x - 4} cy="52" rx="3" ry="6" fill="#63A878" />
          <ellipse cx={x + 2} cy="76" rx="3" ry="6" fill="#4A8F62" />
        </g>
      ))}
    </SceneSvg>
  ),

  'plant:peach': () => (
    <SceneSvg bg="#FCF2EE">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M120 28 C84 36 82 78 120 96 C158 78 156 36 120 28 Z" fill="#F2949C" stroke="#C95966" strokeWidth="2.4" />
        <path d="M120 32 C108 54 110 78 120 94" fill="none" stroke="#E06D7A" strokeWidth="2.4" />
        <path d="M120 30 Q144 18 156 30 Q138 38 120 30 Z" fill="#4A8A5F" />
      </g>
    </SceneSvg>
  ),

  'plant:pear': () => (
    <SceneSvg bg="#FAF5E4">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M120 24 L120 34" stroke="#6E4A2F" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M120 34 C108 34 106 50 96 64 C86 80 98 98 120 98 C142 98 154 80 144 64 C134 50 132 34 120 34 Z" fill="#E6C24C" stroke="#A68218" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'plant:orange': () => (
    <SceneSvg bg="#FBF3E4">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="64" r="30" fill="#E88424" stroke="#B55B10" strokeWidth="2.6" />
        <path d="M120 34 Q136 20 148 30 Q134 38 120 34 Z" fill="#3E825B" />
        <circle cx="106" cy="56" r="2" fill="#F9C584" />
        <circle cx="114" cy="48" r="2" fill="#F9C584" />
      </g>
    </SceneSvg>
  ),

  'plant:grape': () => (
    <SceneSvg bg="#F6F0F8">
      <path d="M120 18 L120 34" stroke="#4A8A5F" strokeWidth="3.5" strokeLinecap="round" />
      <g style={{ transformOrigin: '120px 30px', animation: 'hfSway 3s ease-in-out infinite' }}>
        {[[102, 44], [120, 44], [138, 44], [111, 60], [129, 60], [120, 76], [120, 91]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="10.5" fill={i % 2 === 0 ? '#7A3E8A' : '#652E75'} stroke="#4A1F57" strokeWidth="1.5" />
        ))}
      </g>
    </SceneSvg>
  ),

  'plant:melon': () => (
    <SceneSvg bg="#F2F6EE">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="34" fill="#3B8552" stroke="#1E522F" strokeWidth="2.6" />
        <path d="M104 32 Q96 62 104 92 M120 28 L120 96 M136 32 Q144 62 136 92" fill="none" stroke="#1E522F" strokeWidth="3.5" />
      </g>
    </SceneSvg>
  ),

  'plant:persimmon': () => (
    <SceneSvg bg="#FBF2E8">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <ellipse cx="120" cy="66" rx="34" ry="26" fill="#DE5426" stroke="#9C3210" strokeWidth="2.5" />
        <path d="M100 44 L120 34 L140 44 L128 48 L120 40 L112 48 Z" fill="#3A6B46" />
      </g>
    </SceneSvg>
  ),

  'plant:eggplant': () => (
    <SceneSvg bg="#F6F1F7">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M138 36 C126 36 108 54 94 74 C86 88 102 100 116 92 C136 80 152 58 148 40 Z" fill="#632D78" stroke="#401A52" strokeWidth="2.5" />
        <path d="M132 34 L148 28 L154 44 L142 42 Z" fill="#3E825B" />
      </g>
    </SceneSvg>
  ),

  'plant:mushroom': () => (
    <SceneSvg bg="#F6F1E6">
      <g style={{ transformOrigin: '120px 96px', animation: 'hfBreathe 2.8s ease-in-out infinite' }}>
        <rect x="108" y="62" width="24" height="36" rx="6" fill="#FFFDF9" stroke="#C8B9A2" strokeWidth="2.4" />
        <path d="M72 64 C72 26 168 26 168 64 Z" fill="#C94A34" stroke="#8C271B" strokeWidth="2.4" />
        <circle cx="102" cy="46" r="5" fill="#FFFDF9" />
        <circle cx="126" cy="38" r="6" fill="#FFFDF9" />
        <circle cx="144" cy="50" r="4.5" fill="#FFFDF9" />
      </g>
    </SceneSvg>
  ),

  'plant:radish': () => (
    <SceneSvg bg="#F6F2EA">
      <g style={{ transformOrigin: '120px 44px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M120 42 Q104 20 96 28 M120 42 Q120 16 126 24 M120 42 Q138 22 146 30" fill="none" stroke="#3E825B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M94 52 C94 40 146 40 146 52 C146 74 128 92 120 102 C112 92 94 74 94 52 Z" fill="#FFFDF9" stroke="#C8B9A2" strokeWidth="2.5" />
        <path d="M96 52 C96 42 144 42 144 52 L142 62 L98 62 Z" fill="#D95B5B" opacity="0.85" />
      </g>
    </SceneSvg>
  ),

  'plant:lotus': () => (
    <SceneSvg bg="#EAF4F2">
      <ellipse cx="120" cy="84" rx="64" ry="16" fill="#3E825B" />
      <g style={{ transformOrigin: '120px 76px', animation: 'hfBreathe 3s ease-in-out infinite' }}>
        <path d="M120 34 Q102 58 120 78 Q138 58 120 34 Z" fill="#EB829B" />
        <path d="M96 46 Q92 68 118 78 Q114 58 96 46 Z" fill="#F2A4B6" />
        <path d="M144 46 Q148 68 122 78 Q126 58 144 46 Z" fill="#F2A4B6" />
      </g>
    </SceneSvg>
  ),

  'plant:chrysanthemum': () => (
    <SceneSvg bg="#FBF5E6">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSpinSlow 30s linear infinite' }}>
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <ellipse key={deg} cx="120" cy="34" rx="5.5" ry="18" fill="#EAB324" opacity="0.9" transform={`rotate(${deg} 120 60)`} />
        ))}
        <circle cx="120" cy="60" r="10" fill="#B86B14" />
      </g>
    </SceneSvg>
  ),

  'plant:plum': () => (
    <SceneSvg bg="#FAF1F0">
      <path d="M32 96 Q112 72 204 42" fill="none" stroke="#5E3E2A" strokeWidth="5" strokeLinecap="round" />
      <g style={{ transformOrigin: '124px 60px', animation: 'hfPulse 3s ease-in-out infinite' }}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <circle key={deg} cx="124" cy="46" r="10" fill="#C93B4B" transform={`rotate(${deg} 124 60)`} />
        ))}
        <circle cx="124" cy="60" r="5" fill="#F6D87E" />
      </g>
    </SceneSvg>
  ),

  'plant:branch': () => (
    <SceneSvg bg="#F4F1E6">
      <g style={{ transformOrigin: '42px 86px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M42 86 Q114 66 192 42 M104 68 L138 36 M136 58 L174 74" fill="none" stroke="#7A5233" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="144" cy="32" rx="10" ry="5" transform="rotate(-24 144 32)" fill="#4A8A5F" />
        <ellipse cx="196" cy="40" rx="10" ry="5" fill="#3E7C59" />
      </g>
    </SceneSvg>
  ),

  'plant:wheat': () => (
    <SceneSvg bg="#FAF4E2">
      <g style={{ transformOrigin: '116px 104px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M116 104 Q114 64 132 28" fill="none" stroke="#B68A2C" strokeWidth="4" strokeLinecap="round" />
        {[[122, 56], [126, 44], [130, 32], [114, 52], [118, 40], [122, 28]].map(([cx, cy], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="8" ry="4" transform={`rotate(${i < 3 ? 28 : -28} ${cx} ${cy})`} fill="#E3B23C" stroke="#A67A18" strokeWidth="1.4" />
        ))}
      </g>
    </SceneSvg>
  ),

  'plant:bean': () => (
    <SceneSvg bg="#F2F6EC">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M62 76 Q120 96 178 44 Q138 56 62 76 Z" fill="#4A945A" stroke="#265E34" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="96" cy="72" r="8" fill="#A6D97C" />
        <circle cx="120" cy="68" r="8.5" fill="#A6D97C" />
        <circle cx="144" cy="58" r="8" fill="#A6D97C" />
      </g>
    </SceneSvg>
  ),

  'plant:garlic': () => (
    <SceneSvg bg="#F6F2EA">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <path d="M120 24 L120 42" stroke="#C8B9A2" strokeWidth="6" strokeLinecap="round" />
        <path d="M88 76 C84 52 104 40 120 40 C136 40 156 52 152 76 C150 92 90 92 88 76 Z" fill="#FFFDF9" stroke="#C8B9A2" strokeWidth="2.6" />
        <path d="M108 44 Q102 68 106 88 M132 44 Q138 68 134 88" fill="none" stroke="#DCD2C0" strokeWidth="2.2" />
      </g>
    </SceneSvg>
  ),

  'plant:scallion': () => (
    <SceneSvg bg="#F3F5EC">
      <g style={{ transformOrigin: '120px 98px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M104 96 L94 28 M120 96 L120 22 M136 96 L146 28" stroke="#3E825B" strokeWidth="7" strokeLinecap="round" />
        <path d="M104 96 L101 74 M120 96 L120 72 M136 96 L139 74" stroke="#FFFDF9" strokeWidth="7.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'plant:bud': () => (
    <SceneSvg bg="#F4F5EC">
      <g style={{ transformOrigin: '120px 96px', animation: 'hfBreathe 2.6s ease-in-out infinite' }}>
        <line x1="120" y1="96" x2="120" y2="56" stroke="#3E825B" strokeWidth="5" strokeLinecap="round" />
        <path d="M120 30 C104 42 104 62 120 66 C136 62 136 42 120 30 Z" fill="#6BB36B" stroke="#2F6F46" strokeWidth="2.4" />
      </g>
    </SceneSvg>
  ),

  'plant:vine': () => (
    <SceneSvg bg="#F2F4EA">
      <g style={{ animation: 'hfDrift 3.4s ease-in-out infinite' }}>
        <path d="M34 82 Q76 34 120 64 T206 44" fill="none" stroke="#3E7C59" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="80" cy="54" r="7" fill="#5CA36E" />
        <circle cx="152" cy="68" r="7" fill="#4A8F62" />
        <path d="M120 64 C112 78 128 84 126 74" fill="none" stroke="#3E7C59" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'food:banana': () => (
    <SceneSvg bg="#FAF4E6">
      <g style={{ transformOrigin: '120px 64px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M72 78 C98 100 148 90 168 42 C164 36 158 34 154 38 C142 66 104 78 76 70 C70 68 68 74 72 78 Z" fill="#EFC035" stroke="#A67C14" strokeWidth="2.8" strokeLinejoin="round" />
        <rect x="155" y="30" width="8" height="10" rx="2" transform="rotate(24 159 35)" fill="#7A5229" />
      </g>
    </SceneSvg>
  ),

  'food:veg': () => (
    <SceneSvg bg="#F6F3E8">
      <g style={{ animation: 'hfSway 3s ease-in-out infinite', transformOrigin: '120px 96px' }}>
        <path d="M104 94 C98 76 104 62 120 62 C136 62 142 76 136 94 Z" fill="#EDF7EE" stroke="#2F6F5E" strokeWidth="2.5" />
        <circle cx="104" cy="48" r="18" fill="#4A9466" />
        <circle cx="124" cy="42" r="20" fill="#2F6F5E" />
        <circle cx="138" cy="52" r="16" fill="#63A878" />
      </g>
    </SceneSvg>
  ),

  'food:rice': () => (
    <SceneSvg bg="#F4EDE0">
      <ellipse cx="120" cy="64" rx="54" ry="30" fill="#DFC9A4" stroke="#9C7A4C" strokeWidth="2.5" />
      {[[96, 56, -24], [114, 52, 18], [134, 54, -12], [104, 68, 28], [124, 66, -18], [144, 66, 22], [114, 78, -8], [134, 77, 14]].map(([cx, cy, rot], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="9" ry="4.2" transform={`rotate(${rot} ${cx} ${cy})`} fill="#FFFDF9" stroke="#C8BDA8" strokeWidth="1.4" style={{ animation: `hfFloat 2.8s ease-in-out ${i * 0.14}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  food: () => (
    <SceneSvg bg="#FAF3E6">
      <path d="M74 62 Q120 34 166 62 Z" fill="#FFFDF9" stroke="#D9CEBC" strokeWidth="2" />
      <path d="M68 62 L172 62 C170 88 152 100 120 100 C88 100 70 88 68 62 Z" fill="#2B4C7E" />
      <rect x="96" y="98" width="48" height="6" rx="2" fill="#1E365C" />
      <line x1="142" y1="30" x2="188" y2="54" stroke="#8A5A32" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="138" y1="38" x2="186" y2="60" stroke="#8A5A32" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M100 40 Q96 28 102 18" fill="none" stroke="#B5A897" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
      <path d="M120 36 Q124 24 118 14" fill="none" stroke="#B5A897" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out 0.6s infinite' }} />
    </SceneSvg>
  ),

  'food:noodle': () => (
    <SceneSvg bg="#FAF3E6">
      <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
        <line x1="92" y1="24" x2="168" y2="22" stroke="#8C5A32" strokeWidth="3.6" strokeLinecap="round" />
        <line x1="92" y1="32" x2="168" y2="28" stroke="#8C5A32" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M104 28 Q100 50 104 72 M116 27 Q120 50 114 72 M128 26 Q124 50 128 72" fill="none" stroke="#EAB742" strokeWidth="3.8" strokeLinecap="round" />
      </g>
      <path d="M72 68 L168 68 C164 90 148 100 120 100 C92 100 76 90 72 68 Z" fill="#B83B2A" />
      <rect x="98" y="98" width="44" height="5" rx="2" fill="#8C271B" />
    </SceneSvg>
  ),

  'food:dumpling': () => (
    <SceneSvg bg="#FAF3E6">
      <path d="M104 38 Q100 28 106 20" fill="none" stroke="#B5A897" strokeWidth="2.2" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
      <path d="M132 38 Q136 28 130 20" fill="none" stroke="#B5A897" strokeWidth="2.2" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out 0.5s infinite' }} />
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M72 82 C72 48 168 48 168 82 C150 92 90 92 72 82 Z" fill="#FFFDF9" stroke="#C4B49C" strokeWidth="3" />
        <path d="M86 60 Q104 52 120 60 T154 60" fill="none" stroke="#D1C2AA" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'food:meat': () => (
    <SceneSvg bg="#FAF2E8">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="72" y="40" width="96" height="46" rx="22" fill="#B84336" stroke="#7F261D" strokeWidth="3" />
        <path d="M88 55 Q120 50 152 57 M88 71 Q120 66 152 73" fill="none" stroke="#F8D2C8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="92" cy="63" r="6" fill="#FFFDF9" stroke="#D8C8B4" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'food:egg': () => (
    <SceneSvg bg="#FAF3E6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <ellipse cx="120" cy="64" rx="44" ry="26" fill="#FFFFFF" stroke="#DCD1BE" strokeWidth="2.5" />
        <circle cx="124" cy="62" r="15" fill="#EBA01E" />
        <path d="M116 56 Q119 52 125 53" fill="none" stroke="#FFF4CC" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'food:chili': () => (
    <SceneSvg bg="#FBF2EC">
      <path d="M98 42 Q94 30 100 22" fill="none" stroke="#E0644B" strokeWidth="2.2" strokeLinecap="round" style={{ animation: 'hfSteam 2s ease-in-out infinite' }} />
      <path d="M118 38 Q122 26 116 18" fill="none" stroke="#E0644B" strokeWidth="2.2" strokeLinecap="round" style={{ animation: 'hfSteam 2s ease-in-out 0.5s infinite' }} />
      <g style={{ transformOrigin: '120px 64px', animation: 'hfSway 2.6s ease-in-out infinite' }}>
        <path d="M150 38 Q158 28 166 32" fill="none" stroke="#2F6F5E" strokeWidth="4" strokeLinecap="round" />
        <path d="M78 86 C108 92 148 74 158 40 C142 40 116 64 78 86 Z" fill="#C93326" stroke="#8C1E15" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'food:lemon': () => (
    <SceneSvg bg="#FBF6E6">
      <ellipse cx="120" cy="54" rx="34" ry="24" fill="#EFC32C" stroke="#B68B12" strokeWidth="3" />
      <ellipse cx="120" cy="54" rx="24" ry="16" fill="#FDF2B8" />
      <path d="M120 38 L120 70 M98 54 L142 54" stroke="#EFC32C" strokeWidth="2.2" />
      <path d="M120 82 C120 82 114 92 114 96 C114 100 117 103 120 103 C123 103 126 100 126 96 C126 92 120 82 120 82 Z" fill="#EFC32C" style={{ animation: 'hfFall 1.8s ease-in infinite' }} />
    </SceneSvg>
  ),

  'food:honey': () => (
    <SceneSvg bg="#FAF3E2">
      <rect x="92" y="38" width="56" height="58" rx="14" fill="#E69A1E" stroke="#9C600C" strokeWidth="3" />
      <rect x="98" y="26" width="44" height="12" rx="4" fill="#7A4618" />
      <path d="M98 46 Q110 56 122 46 T142 48" fill="none" stroke="#F8D264" strokeWidth="4" strokeLinecap="round" />
      <path d="M156 56 C156 56 151 66 151 70 C151 74 153 76 156 76 C159 76 161 74 161 70 C161 66 156 56 156 56 Z" fill="#E69A1E" style={{ animation: 'hfFall 2.2s ease-in infinite' }} />
    </SceneSvg>
  ),

  tea: () => (
    <SceneSvg bg="#F5EFE3">
      <path d="M90 54 L150 54 L144 92 C142 98 134 102 120 102 C106 102 98 98 96 92 Z" fill="#2F6F5E" />
      <ellipse cx="120" cy="54" rx="30" ry="7" fill="#90B883" stroke="#235648" strokeWidth="2" />
      <path d="M108 42 Q104 30 110 20" fill="none" stroke="#A69986" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
      <path d="M126 40 Q130 28 124 18" fill="none" stroke="#A69986" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out 0.6s infinite' }} />
    </SceneSvg>
  ),

  'food:wine': () => (
    <SceneSvg bg="#F6EFE6">
      <g style={{ transformOrigin: '108px 80px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <rect x="98" y="22" width="18" height="22" rx="3" fill="#2F6F5E" />
        <rect x="86" y="42" width="42" height="58" rx="12" fill="#2F6F5E" stroke="#1C463B" strokeWidth="2.5" />
        <rect x="94" y="58" width="26" height="24" rx="3" fill="#FAF3E6" />
        <circle cx="107" cy="70" r="6" fill="#B83B2A" />
      </g>
      <path d="M148 76 L176 76 L172 96 C170 100 154 100 152 96 Z" fill="#FFFDF9" stroke="#8C5A32" strokeWidth="2.5" />
      <ellipse cx="162" cy="76" rx="14" ry="4" fill="#E8B95B" />
    </SceneSvg>
  ),

  'food:bun': () => (
    <SceneSvg bg="#FAF4E8">
      <path d="M108 36 Q104 26 110 18 M132 36 Q136 26 130 18" fill="none" stroke="#B5A897" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
      <path d="M74 88 C74 44 166 44 166 88 Z" fill="#FFFDF9" stroke="#CFC2AE" strokeWidth="2.8" style={{ transformOrigin: '120px 88px', animation: 'hfBreathe 2.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'food:cake': () => (
    <SceneSvg bg="#FAF2E4">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfPulse 3s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="34" fill="#DDA04B" stroke="#9C641C" strokeWidth="3" />
        <circle cx="120" cy="62" r="24" fill="none" stroke="#F8D89C" strokeWidth="2.4" strokeDasharray="6 4" />
        <path d="M108 62 L132 62 M120 50 L120 74" stroke="#9C641C" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'food:soup': () => (
    <SceneSvg bg="#FAF3E6">
      <path d="M104 38 Q100 26 106 16 M132 36 Q136 24 130 14" fill="none" stroke="#B5A897" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
      <path d="M68 58 L172 58 C168 88 148 100 120 100 C92 100 72 88 68 58 Z" fill="#B83B2A" />
      <ellipse cx="120" cy="58" rx="50" ry="8" fill="#F2CA6B" />
      <circle cx="106" cy="58" r="3.5" fill="#3E825B" />
      <circle cx="134" cy="57" r="3.5" fill="#3E825B" />
    </SceneSvg>
  ),

  'food:candy': () => (
    <SceneSvg bg="#FAF1F2">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSway 2.6s ease-in-out infinite' }}>
        <polygon points="62,46 86,60 62,74" fill="#E07388" />
        <polygon points="178,46 154,60 178,74" fill="#E07388" />
        <ellipse cx="120" cy="60" rx="34" ry="20" fill="#D94B64" stroke="#9E2A40" strokeWidth="2.4" />
        <path d="M102 44 Q112 60 102 76 M132 42 Q142 60 132 78" fill="none" stroke="#FFFDF9" strokeWidth="3.5" opacity="0.8" />
      </g>
    </SceneSvg>
  ),

  'food:salt': () => (
    <SceneSvg bg="#F4F3EE">
      <g transform="rotate(28 118 48)">
        <rect x="102" y="26" width="32" height="44" rx="6" fill="#FFFFFF" stroke="#8B99A8" strokeWidth="2.6" />
        <rect x="106" y="70" width="24" height="10" rx="3" fill="#64748B" />
      </g>
      {[92, 102, 112].map((x, i) => (
        <circle key={x} cx={x} cy={82 + i * 3} r="2.2" fill="#8B99A8" style={{ animation: `hfFall 1.4s linear ${i * 0.25}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'food:coffee': () => (
    <SceneSvg bg="#F6EFE6">
      <path d="M108 38 Q104 26 110 16 M126 36 Q130 24 124 14" fill="none" stroke="#9C846E" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
      <path d="M84 52 L148 52 L142 88 C140 94 92 94 90 88 Z" fill="#6B4226" />
      <path d="M148 58 C164 58 164 78 145 78" fill="none" stroke="#6B4226" strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="116" cy="96" rx="46" ry="6" fill="#D8C8B4" />
    </SceneSvg>
  ),

  'food:milk': () => (
    <SceneSvg bg="#EDF3F8">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="108" y="20" width="24" height="12" rx="3" fill="#3B6D96" />
        <path d="M106 32 L134 32 L142 52 L142 98 C142 102 98 102 98 98 L98 52 Z" fill="#FFFFFF" stroke="#9BB8CE" strokeWidth="2.6" />
        <rect x="100" y="64" width="40" height="16" fill="#DCEEF7" />
      </g>
    </SceneSvg>
  ),

  'food:grill': () => (
    <SceneSvg bg="#2B1F1C">
      <line x1="56" y1="54" x2="184" y2="54" stroke="#D8C8B4" strokeWidth="3" strokeLinecap="round" />
      {[88, 114, 140].map((x) => <rect key={x} x={x} y="44" width="18" height="20" rx="4" fill="#B84336" />)}
      {[90, 120, 150].map((x, i) => (
        <path key={x} d={`M${x} 96 C${x + 8} 82 ${x + 6} 72 ${x} 66 C${x - 6} 72 ${x - 8} 82 ${x} 96 Z`} fill="#F29F3D" style={{ transformOrigin: `${x}px 96px`, animation: `hfFlame 1.3s ease-in-out ${i * 0.2}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'food:steam': () => (
    <SceneSvg bg="#F6F0E6">
      {[96, 120, 144].map((x, i) => (
        <path key={x} d={`M${x} 42 Q${x - 5} 28 ${x + 3} 16`} fill="none" stroke="#9B9285" strokeWidth="2.8" strokeLinecap="round" style={{ animation: `hfSteam 2s ease-in-out ${i * 0.3}s infinite` }} />
      ))}
      <rect x="74" y="48" width="92" height="22" rx="4" fill="#D4A96A" stroke="#8C5A32" strokeWidth="2.5" />
      <rect x="74" y="72" width="92" height="22" rx="4" fill="#C49654" stroke="#8C5A32" strokeWidth="2.5" />
    </SceneSvg>
  ),

  'food:boil': () => (
    <SceneSvg bg="#FAF1E8">
      <rect x="76" y="48" width="88" height="40" rx="8" fill="#3B424A" />
      {[98, 120, 142].map((x, i) => (
        <circle key={x} cx={x} cy="40" r="6" fill="#DCEFF9" stroke="#5D92BA" strokeWidth="2" style={{ animation: `hfSteam 1.6s ease-in-out ${i * 0.3}s infinite` }} />
      ))}
      <path d="M98 104 Q120 88 142 104" fill="#D94E2A" style={{ transformOrigin: '120px 104px', animation: 'hfFlame 1.2s ease-in-out infinite' }} />
    </SceneSvg>
  ),
};
