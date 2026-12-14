import { PointerDown, SceneSvg, makeColorScene, type SceneRenderer } from './primitives';

/**
 * Expanded concrete visual scenes (115 distinct animated archival scenes covering 132 additional concrete HSK chars)
 */
export const EXPANDED_SCENES: Record<string, SceneRenderer> = {
  // ==================== A. NATURE, WEATHER, TIME & GEOGRAPHY (11) ====================
  'nature:canyon': () => (
    <SceneSvg bg="#F3EDE2">
      <polygon points="0,16 96,16 112,118 0,118" fill="#7D6B5D" />
      <polygon points="240,16 144,16 128,118 240,118" fill="#68584B" />
      <path d="M114 68 L126 68 L130 118 L110 118 Z" fill="#4B8FB3" />
      <line x1="120" y1="74" x2="120" y2="114" stroke="#E3F5FC" strokeWidth="2.5" strokeDasharray="8 6" style={{ animation: 'hfFlowDash 1.5s linear infinite' }} />
    </SceneSvg>
  ),

  'nature:harbor': () => (
    <SceneSvg bg="#E7F2F7">
      <rect y="78" width="240" height="42" fill="#3B7DA0" />
      <rect x="0" y="64" width="94" height="22" fill="#8C7E6E" />
      <rect x="34" y="34" width="12" height="30" fill="#B83B2A" />
      <line x1="40" y1="36" x2="88" y2="54" stroke="#57534E" strokeWidth="3.5" />
      <g style={{ animation: 'hfDrift 3s ease-in-out infinite' }}>
        <path d="M126 70 L186 70 L176 84 L136 84 Z" fill="#264573" />
        <rect x="142" y="54" width="26" height="16" rx="2" fill="#FFFDF9" stroke="#264573" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'nature:pit': () => (
    <SceneSvg bg="#F4EEE3">
      <path d="M0 54 L72 54 L94 98 L146 98 L168 54 L240 54 L240 120 L0 120 Z" fill="#9C7A4C" />
      <path d="M72 54 L94 98 L146 98 L168 54" fill="none" stroke="#5E3B1E" strokeWidth="3.5" />
      <PointerDown x={120} y={84} />
    </SceneSvg>
  ),

  'nature:frost': () => (
    <SceneSvg bg="#E8F1F6">
      <path d="M72 86 C78 44 120 26 168 32 C162 76 122 94 72 86 Z" fill="#8FB8CC" stroke="#4D8099" strokeWidth="2.5" />
      {[[102, 56], [126, 46], [136, 68]].map(([cx, cy], i) => (
        <g key={i} style={{ transformOrigin: `${cx}px ${cy}px`, animation: `hfTwinkle ${2 + i * 0.35}s ease-in-out ${i * 0.2}s infinite` }}>
          <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} stroke="#FFFFFF" strokeWidth="2" />
          <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke="#FFFFFF" strokeWidth="2" />
        </g>
      ))}
    </SceneSvg>
  ),

  'nature:freeze': () => (
    <SceneSvg bg="#DFEEF7">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.8s ease-in-out infinite' }}>
        <polygon points="120,18 158,40 158,82 120,104 82,82 82,40" fill="#B8DFF2" stroke="#3B7DA0" strokeWidth="3" />
        <line x1="120" y1="26" x2="120" y2="96" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="90" y1="44" x2="150" y2="78" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="150" y1="44" x2="90" y2="78" stroke="#FFFFFF" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'nature:overcast': () => (
    <SceneSvg bg="#DCE3E8">
      <circle cx="148" cy="44" r="18" fill="#E5A23C" opacity="0.65" />
      <g style={{ animation: 'hfDrift 3.6s ease-in-out infinite' }}>
        <path d="M64 78 C50 78 44 68 48 56 C52 44 66 42 76 46 C86 30 116 28 130 44 C144 38 164 44 166 58 C180 60 184 74 172 78 Z" fill="#64748B" stroke="#475569" strokeWidth="2.4" />
      </g>
    </SceneSvg>
  ),

  'nature:morning': () => (
    <SceneSvg bg="#FDEFD8">
      <rect y="82" width="240" height="38" fill="#6A9478" />
      <g style={{ animation: 'hfArrowUp 3s ease-in-out infinite' }}>
        <circle cx="120" cy="68" r="22" fill="#E0532C" />
        <line x1="120" y1="30" x2="120" y2="40" stroke="#E59B2C" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="90" y1="44" x2="98" y2="50" stroke="#E59B2C" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="150" y1="44" x2="142" y2="50" stroke="#E59B2C" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'nature:evening': () => (
    <SceneSvg bg="#2B3654">
      <path d="M0 84 Q120 74 240 84 L240 120 L0 120 Z" fill="#1B2338" />
      <path d="M108 26 C84 32 80 68 108 74 C92 66 94 36 108 26 Z" fill="#F5D77A" style={{ animation: 'hfFloat 3s ease-in-out infinite' }} />
      <circle cx="164" cy="36" r="3" fill="#FFF7D6" style={{ animation: 'hfTwinkle 2.2s ease-in-out infinite' }} />
      <circle cx="184" cy="54" r="2.2" fill="#FFF7D6" style={{ animation: 'hfTwinkle 2.6s ease-in-out 0.4s infinite' }} />
    </SceneSvg>
  ),

  'nature:sunbath': () => (
    <SceneSvg bg="#FCF3E0">
      <circle cx="64" cy="30" r="14" fill="#E0532C" style={{ transformOrigin: '64px 30px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
      <line x1="78" y1="42" x2="112" y2="62" stroke="#E5A23C" strokeWidth="2.5" strokeDasharray="5 5" style={{ animation: 'hfFlowDash 1.6s linear infinite' }} />
      <line x1="88" y1="54" x2="196" y2="54" stroke="#7A5233" strokeWidth="3" />
      <rect x="116" y="54" width="54" height="44" rx="4" fill="#5D92BA" stroke="#264573" strokeWidth="2" style={{ transformOrigin: '143px 54px', animation: 'hfSway 3s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'nature:burn': () => (
    <SceneSvg bg="#2A1E1A">
      <line x1="76" y1="96" x2="164" y2="80" stroke="#7A4C2E" strokeWidth="9" strokeLinecap="round" />
      <line x1="76" y1="80" x2="164" y2="96" stroke="#633C22" strokeWidth="9" strokeLinecap="round" />
      <g style={{ transformOrigin: '120px 88px', animation: 'hfFlame 1.3s ease-in-out infinite' }}>
        <path d="M120 20 C142 44 150 64 142 82 C134 90 106 90 98 82 C90 64 98 44 120 20 Z" fill="#D94E2A" />
        <path d="M120 44 C132 58 134 72 120 84 C106 72 108 58 120 44 Z" fill="#F8D264" />
      </g>
    </SceneSvg>
  ),

  'nature:surge': () => (
    <SceneSvg bg="#E3F1F8">
      <path d="M0 84 Q36 52 72 78 T144 68 T216 76 L240 72 L240 120 L0 120 Z" fill="#2B6A94" />
      <g style={{ animation: 'hfWave 1.8s linear infinite' }}>
        <path d="M-24 72 Q0 46 24 70 T72 68 T120 66 T168 68 T216 66 T264 70" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  // ==================== B. PLANTS, FOODS & SENSATIONS (11) ====================
  'plant:jujube': () => (
    <SceneSvg bg="#FAF2EA">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <ellipse cx="104" cy="66" rx="22" ry="26" transform="rotate(-14 104 66)" fill="#9E2A22" stroke="#6E1812" strokeWidth="2.4" />
        <ellipse cx="138" cy="68" rx="22" ry="26" transform="rotate(14 138 68)" fill="#B83B2A" stroke="#7A2218" strokeWidth="2.4" />
        <path d="M118 42 Q126 24 142 28" fill="none" stroke="#4A8A5F" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'plant:ginger': () => (
    <SceneSvg bg="#FAF4E6">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <path d="M74 74 C70 54 94 46 106 54 C112 36 134 36 138 52 C154 44 172 56 164 74 C156 92 84 96 74 74 Z" fill="#DFB66A" stroke="#9C7228" strokeWidth="2.6" />
        <path d="M98 66 Q108 62 114 70 M132 62 Q142 66 146 74" fill="none" stroke="#B5893C" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'plant:reed': () => (
    <SceneSvg bg="#F2F3EA">
      <rect y="94" width="240" height="26" fill="#4B8FB3" opacity="0.65" />
      {[96, 124, 150].map((x, i) => (
        <g key={x} style={{ transformOrigin: `${x}px 96px`, animation: `hfSway ${2.8 + i * 0.3}s ease-in-out ${i * 0.2}s infinite` }}>
          <line x1={x} y1="96" x2={x} y2="30" stroke="#4A8A58" strokeWidth="3.2" />
          <rect x={x - 5} y="24" width="10" height="28" rx="5" fill="#7A4C2E" />
        </g>
      ))}
    </SceneSvg>
  ),

  'plant:firewood': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }}>
        <rect x="64" y="64" width="112" height="20" rx="8" fill="#8C5A32" stroke="#5A371C" strokeWidth="2.4" />
        <rect x="74" y="42" width="102" height="20" rx="8" fill="#A46D42" stroke="#5A371C" strokeWidth="2.4" />
        <circle cx="168" cy="74" r="9" fill="#E3C394" stroke="#5A371C" strokeWidth="2" />
        <circle cx="168" cy="52" r="9" fill="#E3C394" stroke="#5A371C" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'food:oil': () => (
    <SceneSvg bg="#FBF6E6">
      <path d="M120 22 C120 22 92 56 92 76 C92 92 104 102 120 102 C136 102 148 92 148 76 C148 56 120 22 120 22 Z" fill="#E5A924" stroke="#B47610" strokeWidth="2.8" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }} />
      <path d="M108 72 C108 82 114 88 120 90" fill="none" stroke="#FFF4CC" strokeWidth="3.5" strokeLinecap="round" />
    </SceneSvg>
  ),

  'food:sausage': () => (
    <SceneSvg bg="#FAF2EC">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSway 2.8s ease-in-out infinite' }}>
        <path d="M68 74 Q120 34 172 74" fill="none" stroke="#B84336" strokeWidth="22" strokeLinecap="round" />
        <path d="M88 64 Q120 44 152 64" fill="none" stroke="#E88A7E" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        <line x1="58" y1="78" x2="66" y2="72" stroke="#7A2218" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="182" y1="78" x2="174" y2="72" stroke="#7A2218" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'food:juice': () => (
    <SceneSvg bg="#FBF4E4">
      <line x1="136" y1="18" x2="124" y2="54" stroke="#B83B2A" strokeWidth="4" strokeLinecap="round" />
      <polygon points="90,42 150,42 142,98 98,98" fill="#F29F24" stroke="#C47812" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="146" cy="42" r="11" fill="#E88424" stroke="#FFFDF9" strokeWidth="2" style={{ transformOrigin: '146px 42px', animation: 'hfPulse 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'food:fragrant': () => (
    <SceneSvg bg="#FAF4EA">
      <path d="M86 92 C86 68 154 68 154 92 Z" fill="#2F6F5E" />
      {[96, 120, 144].map((x, i) => (
        <path key={x} d={`M${x} 66 Q${x - 8} 48 ${x + 6} 34 T${x - 4} 16`} fill="none" stroke="#D98A42" strokeWidth="3" strokeLinecap="round" style={{ animation: `hfSteam 2.4s ease-in-out ${i * 0.35}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'food:stinky': () => (
    <SceneSvg bg="#F1F2E8">
      <ellipse cx="120" cy="88" rx="34" ry="12" fill="#7D8568" />
      {[96, 120, 144].map((x, i) => (
        <path key={x} d={`M${x} 74 Q${x + 10} 58 ${x - 8} 42 T${x + 6} 18`} fill="none" stroke="#6E8242" strokeWidth="3.2" strokeLinecap="round" style={{ animation: `hfSteam 2.2s ease-in-out ${i * 0.3}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'food:hungry': () => (
    <SceneSvg bg="#FAF3E8">
      <path d="M74 60 L166 60 C162 86 144 98 120 98 C96 98 78 86 74 60 Z" fill="#94A3B8" stroke="#64748B" strokeWidth="2.5" />
      <ellipse cx="120" cy="60" rx="46" ry="8" fill="#FAF3E8" stroke="#64748B" strokeWidth="2.4" />
      <path d="M98 38 Q120 26 142 38" fill="none" stroke="#B83B2A" strokeWidth="3" strokeDasharray="5 5" style={{ animation: 'hfPulse 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'food:thirsty': () => (
    <SceneSvg bg="#FAF2E4">
      <path d="M74 78 Q120 96 166 78 Q120 68 74 78 Z" fill="#C95850" />
      <path d="M120 18 C120 18 104 40 104 50 C104 58 111 64 120 64 C129 64 136 58 136 50 C136 40 120 18 120 18 Z" fill="none" stroke="#3B82A6" strokeWidth="3.2" strokeDasharray="5 4" style={{ animation: 'hfPulse 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  // ==================== C. ANIMALS, ANATOMY & HEALTH (13) ====================
  'animal:feather': () => (
    <SceneSvg bg="#F2F4F8">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M68 92 C76 48 122 24 174 26 C164 68 128 90 68 92 Z" fill="#5D8BB0" stroke="#264573" strokeWidth="2.4" />
        <line x1="60" y1="96" x2="162" y2="34" stroke="#FFFDF9" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:nest': () => (
    <SceneSvg bg="#F5F0E4">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <ellipse cx="106" cy="54" rx="11" ry="14" fill="#E8F0F4" stroke="#8FB4C9" strokeWidth="2" />
        <ellipse cx="132" cy="54" rx="11" ry="14" fill="#E8F0F4" stroke="#8FB4C9" strokeWidth="2" />
        <path d="M68 62 L172 62 C168 92 146 100 120 100 C94 100 72 92 68 62 Z" fill="#9C6B3B" stroke="#6E4424" strokeWidth="2.6" />
        <path d="M78 74 Q120 86 162 74 M86 86 Q120 94 154 86" fill="none" stroke="#6E4424" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'animal:hatch': () => (
    <SceneSvg bg="#FAF3E6">
      <g style={{ animation: 'hfHop 2.2s ease-in-out infinite' }}>
        <circle cx="120" cy="48" r="18" fill="#F2C84B" />
        <circle cx="114" cy="45" r="2.2" fill="#1F1D1A" />
        <circle cx="126" cy="45" r="2.2" fill="#1F1D1A" />
        <polygon points="120,50 116,54 124,54" fill="#D96B27" />
      </g>
      <path d="M88 66 L100 58 L112 68 L124 58 L136 68 L152 60 C152 88 138 98 120 98 C102 98 88 88 88 66 Z" fill="#FFFDF9" stroke="#C8B9A2" strokeWidth="2.6" strokeLinejoin="round" />
    </SceneSvg>
  ),

  'animal:sparrow': () => (
    <SceneSvg bg="#F4F1E8">
      <g style={{ animation: 'hfHop 2s ease-in-out infinite' }}>
        <ellipse cx="116" cy="66" rx="22" ry="16" fill="#9C6E4B" />
        <circle cx="140" cy="52" r="11" fill="#7A5233" />
        <polygon points="150,52 160,55 150,58" fill="#D99B26" />
        <circle cx="144" cy="50" r="2" fill="#FFFDF9" />
        <path d="M94 64 L76 56 L84 72 Z" fill="#6E4424" />
        <line x1="112" y1="82" x2="112" y2="96" stroke="#6E4424" strokeWidth="2.8" />
        <line x1="124" y1="82" x2="124" y2="96" stroke="#6E4424" strokeWidth="2.8" />
      </g>
    </SceneSvg>
  ),

  'animal:herd': () => (
    <SceneSvg bg="#EEF4E8">
      <rect y="88" width="240" height="32" fill="#A6C48A" />
      {[84, 126, 164].map((cx, i) => (
        <g key={cx} style={{ animation: `hfDrift 3.6s ease-in-out ${i * 0.35}s infinite` }}>
          <ellipse cx={cx} cy="72" rx="16" ry="11" fill="#FFFDF9" stroke="#C4BBB0" strokeWidth="2" />
          <circle cx={cx + 16} cy="68" r="6" fill="#4A453F" />
          <line x1={cx - 8} y1="82" x2={cx - 8} y2="92" stroke="#4A453F" strokeWidth="2.8" />
          <line x1={cx + 8} y1="82" x2={cx + 8} y2="92" stroke="#4A453F" strokeWidth="2.8" />
        </g>
      ))}
    </SceneSvg>
  ),

  'animal:hunt': () => (
    <SceneSvg bg="#F4F0E6">
      <circle cx="146" cy="60" r="28" fill="none" stroke="#B83B2A" strokeWidth="3" />
      <circle cx="146" cy="60" r="14" fill="none" stroke="#B83B2A" strokeWidth="2.4" />
      <line x1="146" y1="24" x2="146" y2="96" stroke="#B83B2A" strokeWidth="2" />
      <line x1="110" y1="60" x2="182" y2="60" stroke="#B83B2A" strokeWidth="2" />
      <g style={{ animation: 'hfArrowRight 1.8s ease-in-out infinite' }}>
        <line x1="48" y1="60" x2="112" y2="60" stroke="#7A5233" strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="124,60 106,52 106,68" fill="#475569" />
      </g>
    </SceneSvg>
  ),

  'body:liver': () => (
    <SceneSvg bg="#FAF1EE">
      <path d="M74 78 C70 48 110 30 166 36 C168 58 144 68 122 72 C104 76 86 92 74 78 Z" fill="#9E3B33" stroke="#6E221C" strokeWidth="2.6" style={{ transformOrigin: '120px 60px', animation: 'hfBreathe 2.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:kidney': () => (
    <SceneSvg bg="#FAF2EE">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfBreathe 2.8s ease-in-out infinite' }}>
        <path d="M104 34 C82 32 76 58 84 78 C90 92 110 90 112 74 C112 64 104 62 106 54 C112 46 114 36 104 34 Z" fill="#A6463E" stroke="#6E2620" strokeWidth="2.4" />
        <path d="M136 34 C158 32 164 58 156 78 C150 92 130 90 128 74 C128 64 136 62 134 54 C128 46 126 36 136 34 Z" fill="#A6463E" stroke="#6E2620" strokeWidth="2.4" />
      </g>
    </SceneSvg>
  ),

  'body:spine': () => (
    <SceneSvg bg="#F4F1EA">
      {[26, 42, 58, 74, 90].map((y, i) => (
        <rect key={y} x={106 + (i % 2) * 3} y={y} width="26" height="11" rx="4" fill="#FFFDF9" stroke="#7A7268" strokeWidth="2.4" style={{ animation: `hfPulse 2.4s ease-in-out ${i * 0.15}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'body:pulse': () => (
    <SceneSvg bg="#FDF2EE">
      <path d="M24 64 L78 64 L92 30 L108 94 L124 44 L138 64 L216 64" fill="none" stroke="#C2382B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="240" style={{ animation: 'hfFlowDash 2s linear infinite' }} />
    </SceneSvg>
  ),

  'health:sick': () => (
    <SceneSvg bg="#FBF2EE">
      <circle cx="110" cy="64" r="32" fill="#FDE0B6" stroke="#C68B59" strokeWidth="2.8" />
      <rect x="86" y="36" width="48" height="12" rx="4" fill="#FFFDF9" stroke="#7CBAD9" strokeWidth="2" />
      <line x1="126" y1="74" x2="174" y2="56" stroke="#FFFDF9" strokeWidth="6" strokeLinecap="round" />
      <line x1="128" y1="73" x2="162" y2="60" stroke="#C93326" strokeWidth="2.8" strokeLinecap="round" style={{ animation: 'hfPulse 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'health:wound': () => (
    <SceneSvg bg="#FAF2EC">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.6s ease-in-out infinite' }}>
        <g transform="rotate(-24 120 60)">
          <rect x="64" y="44" width="112" height="32" rx="16" fill="#E8B88A" stroke="#A66F42" strokeWidth="2.6" />
          <rect x="102" y="46" width="36" height="28" rx="4" fill="#FFFDF9" stroke="#C8A888" strokeWidth="2" />
          <circle cx="84" cy="55" r="2" fill="#A66F42" />
          <circle cx="84" cy="65" r="2" fill="#A66F42" />
          <circle cx="156" cy="55" r="2" fill="#A66F42" />
          <circle cx="156" cy="65" r="2" fill="#A66F42" />
        </g>
      </g>
    </SceneSvg>
  ),

  'health:dizzy': () => (
    <SceneSvg bg="#F4F1F8">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSpinSlow 4s linear infinite' }}>
        <path d="M120 60 C120 48 134 48 134 60 C134 76 102 78 102 58 C102 36 146 34 148 62 C150 88 88 92 88 56" fill="none" stroke="#7A3E8A" strokeWidth="4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  // ==================== D. HUMAN ROLES & EXPRESSIONS (12) ====================
  'person:man': () => (
    <SceneSvg bg="#EEF2F6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="106" cy="66" r="24" fill="none" stroke="#264573" strokeWidth="6" />
        <line x1="123" y1="49" x2="152" y2="20" stroke="#264573" strokeWidth="6" strokeLinecap="round" />
        <polyline points="132,20 152,20 152,40" fill="none" stroke="#264573" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'person:woman': () => (
    <SceneSvg bg="#FAF0F2">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="44" r="22" fill="none" stroke="#B83B52" strokeWidth="6" />
        <line x1="120" y1="66" x2="120" y2="100" stroke="#B83B52" strokeWidth="6" strokeLinecap="round" />
        <line x1="104" y1="84" x2="136" y2="84" stroke="#B83B52" strokeWidth="6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'person:child': () => (
    <SceneSvg bg="#FAF4E8">
      <g style={{ animation: 'hfHop 2.2s ease-in-out infinite' }}>
        <circle cx="120" cy="40" r="15" fill="#FDE0B6" stroke="#C68B59" strokeWidth="2.4" />
        <circle cx="104" cy="30" r="5" fill="#3B281E" />
        <circle cx="136" cy="30" r="5" fill="#3B281E" />
        <path d="M104 94 L108 60 L132 60 L136 94 Z" fill="#E07358" />
        <line x1="106" y1="68" x2="88" y2="54" stroke="#FDE0B6" strokeWidth="6" strokeLinecap="round" />
        <line x1="134" y1="68" x2="152" y2="54" stroke="#FDE0B6" strokeWidth="6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'person:friends': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="94" cy="42" r="12" fill="#264573" />
        <path d="M74 96 C74 70 82 62 94 62 C106 62 114 70 114 96 Z" fill="#264573" />
        <circle cx="146" cy="42" r="12" fill="#2F6F5E" />
        <path d="M126 96 C126 70 134 62 146 62 C158 62 166 70 166 96 Z" fill="#2F6F5E" />
        <path d="M106 72 Q120 64 134 72" fill="none" stroke="#E3B58F" strokeWidth="6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'person:farmer': () => (
    <SceneSvg bg="#F7F2E4">
      <g style={{ animation: 'hfSway 3s ease-in-out infinite', transformOrigin: '120px 64px' }}>
        <polygon points="120,22 62,64 178,64" fill="#E3B24C" stroke="#9C6E1C" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="120" cy="76" r="14" fill="#F2C89E" stroke="#A6744C" strokeWidth="2.2" />
      </g>
    </SceneSvg>
  ),

  'person:fisher': () => (
    <SceneSvg bg="#E4F1F8">
      <rect y="86" width="240" height="34" fill="#3B7DA0" />
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M62 76 L142 76 L130 90 L74 90 Z" fill="#7A4C2E" />
        <circle cx="98" cy="56" r="9" fill="#264573" />
        <path d="M108 66 Q142 30 176 40 L176 88" fill="none" stroke="#8C5A32" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'person:chef': () => (
    <SceneSvg bg="#F7F3EC">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M88 64 C74 62 74 36 94 36 C100 20 140 20 146 36 C166 36 166 62 152 64 Z" fill="#FFFFFF" stroke="#B8AEA0" strokeWidth="2.6" />
        <rect x="88" y="64" width="64" height="24" rx="4" fill="#FFFFFF" stroke="#B8AEA0" strokeWidth="2.6" />
      </g>
    </SceneSvg>
  ),

  'person:monk': () => (
    <SceneSvg bg="#FAF3E2">
      <g style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }}>
        <circle cx="120" cy="46" r="20" fill="#F2C89E" stroke="#A6744C" strokeWidth="2.4" />
        <path d="M110 48 Q114 52 118 48 M122 48 Q126 52 130 48" fill="none" stroke="#3C2F23" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M88 102 C88 74 102 68 120 68 C138 68 152 74 152 102 Z" fill="#D98A2B" />
        <path d="M106 72 Q120 86 134 72" fill="none" stroke="#7A4216" strokeWidth="3.5" strokeDasharray="3 4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'face:sad': () => (
    <SceneSvg bg="#EEF0F2">
      <g style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="36" fill="#F5D6B0" stroke="#A68B6B" strokeWidth="3" />
        <line x1="98" y1="50" x2="112" y2="44" stroke="#4A453F" strokeWidth="3" strokeLinecap="round" />
        <line x1="142" y1="50" x2="128" y2="44" stroke="#4A453F" strokeWidth="3" strokeLinecap="round" />
        <circle cx="107" cy="56" r="3.2" fill="#262420" />
        <circle cx="133" cy="56" r="3.2" fill="#262420" />
        <path d="M104 80 Q120 68 136 80" fill="none" stroke="#5D564E" strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'face:shy': () => (
    <SceneSvg bg="#FBF0F2">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="36" fill="#FDE0B6" stroke="#C68B59" strokeWidth="3" />
        <circle cx="96" cy="66" r="8" fill="#EB7A8A" opacity="0.72" style={{ transformOrigin: '96px 66px', animation: 'hfPulse 2s ease-in-out infinite' }} />
        <circle cx="144" cy="66" r="8" fill="#EB7A8A" opacity="0.72" style={{ transformOrigin: '144px 66px', animation: 'hfPulse 2s ease-in-out infinite' }} />
        <circle cx="108" cy="54" r="3" fill="#262420" />
        <circle cx="132" cy="54" r="3" fill="#262420" />
        <path d="M113 72 Q120 77 127 72" fill="none" stroke="#B83B52" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'face:tired': () => (
    <SceneSvg bg="#EFECE6">
      <circle cx="120" cy="62" r="36" fill="#F5D6B0" stroke="#A68B6B" strokeWidth="3" />
      <line x1="98" y1="54" x2="114" y2="54" stroke="#4A453F" strokeWidth="3" strokeLinecap="round" />
      <line x1="126" y1="54" x2="142" y2="54" stroke="#4A453F" strokeWidth="3" strokeLinecap="round" />
      <path d="M106 76 Q120 70 134 76" fill="none" stroke="#6E5A46" strokeWidth="3" strokeLinecap="round" />
      <path d="M158 46 Q172 44 176 54" fill="none" stroke="#64748B" strokeWidth="3" strokeLinecap="round" style={{ animation: 'hfSteam 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'face:pain': () => (
    <SceneSvg bg="#FBF0EC">
      <g style={{ animation: 'hfShake 1.8s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="36" fill="#FAD2B0" stroke="#B83B2A" strokeWidth="3" />
        <polyline points="98,48 112,55 98,62" fill="none" stroke="#3C2F23" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="142,48 128,55 142,62" fill="none" stroke="#3C2F23" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M104 78 Q112 72 120 78 T136 78" fill="none" stroke="#B83B2A" strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  // ==================== E. CONCRETE PHYSICAL ACTIONS (36) ====================
  'action:ride': () => (
    <SceneSvg bg="#F3F0E6">
      <line x1="24" y1="96" x2="216" y2="96" stroke="#A89F91" strokeWidth="3" />
      <g style={{ animation: 'hfDrift 2.2s ease-in-out infinite' }}>
        <circle cx="88" cy="80" r="15" fill="none" stroke="#264573" strokeWidth="4" />
        <circle cx="152" cy="80" r="15" fill="none" stroke="#264573" strokeWidth="4" />
        <polyline points="88,80 116,58 144,58 152,80" fill="none" stroke="#B83B2A" strokeWidth="4" strokeLinejoin="round" />
        <circle cx="124" cy="34" r="8" fill="#264573" />
        <path d="M122 42 L116 58 L138 52" fill="none" stroke="#264573" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:row': () => (
    <SceneSvg bg="#E3F1F8">
      <g style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }}>
        <path d="M74 72 L166 72 L152 88 L88 88 Z" fill="#8C5A32" />
        <circle cx="120" cy="48" r="9" fill="#264573" />
        <line x1="120" y1="58" x2="120" y2="72" stroke="#264573" strokeWidth="5" />
        <line x1="120" y1="62" x2="94" y2="96" stroke="#B83B2A" strokeWidth="4" strokeLinecap="round" style={{ transformOrigin: '120px 62px', animation: 'hfSway 1.6s ease-in-out infinite' }} />
      </g>
      <rect y="88" width="240" height="32" fill="#3B82A6" opacity="0.88" />
    </SceneSvg>
  ),

  'action:movebox': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfDrift 2.4s ease-in-out infinite' }}>
        <circle cx="102" cy="36" r="9" fill="#264573" />
        <path d="M102 46 L102 74 L92 98 M102 74 L114 98 M102 56 L124 62" fill="none" stroke="#264573" strokeWidth="5" strokeLinecap="round" />
        <rect x="118" y="42" width="38" height="34" rx="4" fill="#C99254" stroke="#7A4C2E" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'action:handshake': () => (
    <SceneSvg bg="#FAF3E8">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfFloat 2s ease-in-out infinite' }}>
        <rect x="52" y="48" width="56" height="22" rx="10" fill="#264573" />
        <rect x="132" y="48" width="56" height="22" rx="10" fill="#2F6F5E" />
        <ellipse cx="120" cy="60" rx="22" ry="15" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2.6" />
        <line x1="108" y1="60" x2="132" y2="60" stroke="#8C5A32" strokeWidth="2.4" />
      </g>
    </SceneSvg>
  ),

  'action:grab': () => (
    <SceneSvg bg="#F5EFE6">
      <circle cx="120" cy="76" r="14" fill="#B83B2A" />
      <g style={{ animation: 'hfArrowDown 1.8s ease-in-out infinite' }}>
        <path d="M96 46 C96 28 144 28 144 46 L144 64 M110 42 L110 64 M130 42 L130 64 M96 46 L96 64" fill="none" stroke="#8C5A32" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:hang': () => (
    <SceneSvg bg="#F5F0E6">
      <line x1="60" y1="22" x2="180" y2="22" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
      <g style={{ transformOrigin: '120px 22px', animation: 'hfSway 2.6s ease-in-out infinite' }}>
        <line x1="120" y1="22" x2="120" y2="46" stroke="#64748B" strokeWidth="3" />
        <rect x="92" y="46" width="56" height="48" rx="6" fill="#2F6F5E" stroke="#1E4D40" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'action:knock': () => (
    <SceneSvg bg="#F4ECE0">
      <rect x="132" y="20" width="54" height="84" rx="4" fill="#8C5A32" stroke="#5A3A24" strokeWidth="2.8" />
      <circle cx="144" cy="64" r="4" fill="#F6D87E" />
      <g style={{ animation: 'hfArrowRight 1.3s ease-in-out infinite' }}>
        <circle cx="96" cy="58" r="14" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2.5" />
      </g>
      <path d="M122 44 L128 50 M122 72 L128 66" stroke="#B83B2A" strokeWidth="3" strokeLinecap="round" style={{ animation: 'hfTwinkle 1.3s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:smash': () => (
    <SceneSvg bg="#F6F0E6">
      <polygon points="86,96 106,76 134,76 154,96" fill="#7D7B76" />
      <g style={{ transformOrigin: '154px 72px', animation: 'hfSway 1.3s ease-in-out infinite' }}>
        <line x1="154" y1="72" x2="112" y2="40" stroke="#7A5233" strokeWidth="6" strokeLinecap="round" />
        <rect x="92" y="24" width="38" height="22" rx="4" fill="#475569" />
      </g>
    </SceneSvg>
  ),

  'action:slice': () => (
    <SceneSvg bg="#FAF3E6">
      <path d="M74 84 C74 62 108 62 112 84 Z" fill="#4A9466" />
      <path d="M128 84 C132 62 166 62 166 84 Z" fill="#4A9466" />
      <g style={{ animation: 'hfArrowDown 1.7s ease-in-out infinite' }}>
        <rect x="116" y="22" width="8" height="52" rx="2" fill="#64748B" />
        <line x1="120" y1="76" x2="120" y2="96" stroke="#B83B2A" strokeWidth="2.5" strokeDasharray="4 4" />
      </g>
    </SceneSvg>
  ),

  'action:sew': () => (
    <SceneSvg bg="#F6F1EA">
      <rect x="52" y="34" width="136" height="54" rx="6" fill="#DCE8F2" stroke="#5D8BB0" strokeWidth="2.4" />
      <line x1="68" y1="61" x2="172" y2="61" stroke="#B83B2A" strokeWidth="3.5" strokeDasharray="10 8" strokeLinecap="round" style={{ animation: 'hfFlowDash 1.8s linear infinite' }} />
    </SceneSvg>
  ),

  'action:tear': () => (
    <SceneSvg bg="#F4EFE6">
      <polygon points="62,24 114,24 106,48 116,70 108,96 62,96" fill="#FFFDF9" stroke="#9B9285" strokeWidth="2.4" style={{ animation: 'hfArrowLeft 2s ease-in-out infinite' }} />
      <polygon points="126,24 178,24 178,96 120,96 128,70 118,48" fill="#FFFDF9" stroke="#9B9285" strokeWidth="2.4" style={{ animation: 'hfArrowRight 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:fold': () => (
    <SceneSvg bg="#F5EFE6">
      <polygon points="66,86 120,30 120,86" fill="#FFFDF9" stroke="#264573" strokeWidth="2.6" strokeLinejoin="round" />
      <polygon points="120,30 174,86 120,86" fill="#DCEEF7" stroke="#264573" strokeWidth="2.6" strokeLinejoin="round" style={{ transformOrigin: '120px 58px', animation: 'hfSway 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:wipe': () => (
    <SceneSvg bg="#EEF5F8">
      <rect x="64" y="30" width="112" height="62" rx="6" fill="#DCEEF7" stroke="#5D92BA" strokeWidth="2.4" />
      <rect x="94" y="46" width="44" height="30" rx="8" fill="#F6D87E" stroke="#B47614" strokeWidth="2.4" style={{ animation: 'hfDrift 1.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:pile': () => (
    <SceneSvg bg="#F5EFE5">
      <rect x="66" y="76" width="32" height="22" rx="3" fill="#B67B48" stroke="#6E4424" strokeWidth="2" />
      <rect x="104" y="76" width="32" height="22" rx="3" fill="#B67B48" stroke="#6E4424" strokeWidth="2" />
      <rect x="142" y="76" width="32" height="22" rx="3" fill="#B67B48" stroke="#6E4424" strokeWidth="2" />
      <rect x="85" y="52" width="32" height="22" rx="3" fill="#C99254" stroke="#6E4424" strokeWidth="2" />
      <rect x="123" y="52" width="32" height="22" rx="3" fill="#C99254" stroke="#6E4424" strokeWidth="2" />
      <rect x="104" y="28" width="32" height="22" rx="3" fill="#B83B2A" stroke="#7A2218" strokeWidth="2" style={{ animation: 'hfFloat 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:step': () => (
    <SceneSvg bg="#F5EFE5">
      <line x1="48" y1="92" x2="192" y2="92" stroke="#8C7E6E" strokeWidth="4" strokeLinecap="round" />
      <g style={{ animation: 'hfArrowDown 1.8s ease-in-out infinite' }}>
        <path d="M98 30 L118 30 L118 62 L152 68 C162 70 160 84 148 84 L96 84 Z" fill="#264573" />
      </g>
    </SceneSvg>
  ),

  'action:leap': () => (
    <SceneSvg bg="#F4EFE6">
      <rect x="112" y="64" width="16" height="36" rx="3" fill="#8C5A32" />
      <path d="M58 96 Q120 18 182 96" fill="none" stroke="#B83B2A" strokeWidth="3.5" strokeDasharray="8 6" style={{ animation: 'hfFlowDash 1.5s linear infinite' }} />
      <circle cx="120" cy="36" r="8" fill="#B83B2A" style={{ animation: 'hfHop 1.5s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:aim': () => (
    <SceneSvg bg="#F6F0E6">
      <circle cx="120" cy="60" r="36" fill="#FFFDF9" stroke="#B83B2A" strokeWidth="4" />
      <circle cx="120" cy="60" r="22" fill="none" stroke="#B83B2A" strokeWidth="3.5" />
      <circle cx="120" cy="60" r="8" fill="#B83B2A" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 1.6s ease-in-out infinite' }} />
      <line x1="120" y1="16" x2="120" y2="104" stroke="#264573" strokeWidth="2" opacity="0.6" />
      <line x1="76" y1="60" x2="164" y2="60" stroke="#264573" strokeWidth="2" opacity="0.6" />
    </SceneSvg>
  ),

  'action:stare': () => (
    <SceneSvg bg="#F2F4F7">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2s ease-in-out infinite' }}>
        <circle cx="92" cy="60" r="22" fill="#FFFDF9" stroke="#264573" strokeWidth="3.5" />
        <circle cx="92" cy="60" r="8" fill="#1F1D1A" />
        <circle cx="148" cy="60" r="22" fill="#FFFDF9" stroke="#264573" strokeWidth="3.5" />
        <circle cx="148" cy="60" r="8" fill="#1F1D1A" />
      </g>
    </SceneSvg>
  ),

  'action:peek': () => (
    <SceneSvg bg="#2A2E38">
      <rect x="0" y="0" width="94" height="120" fill="#5A3A24" />
      <rect x="146" y="0" width="94" height="120" fill="#5A3A24" />
      <path d="M98 60 Q120 44 142 60 Q120 76 98 60 Z" fill="#FFFDF9" />
      <circle cx="120" cy="60" r="7" fill="#264573" style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:dance': () => (
    <SceneSvg bg="#FAF2F6">
      <g style={{ transformOrigin: '120px 88px', animation: 'hfSway 1.6s ease-in-out infinite' }}>
        <circle cx="120" cy="28" r="9.5" fill="#C94B64" />
        <path d="M120 38 L120 66 M120 46 L94 34 M120 46 L146 58 M120 66 L102 94 M120 66 L142 84" fill="none" stroke="#C94B64" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'action:tremble': () => (
    <SceneSvg bg="#F4F1EA">
      <g style={{ animation: 'hfShake 0.8s ease-in-out infinite' }}>
        <rect x="92" y="34" width="56" height="52" rx="10" fill="#B83B2A" />
        <path d="M74 42 Q66 60 74 78 M166 42 Q174 60 166 78" fill="none" stroke="#B83B2A" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:shake': () => (
    <SceneSvg bg="#F5F0E6">
      <g style={{ transformOrigin: '120px 96px', animation: 'hfWag 1.4s ease-in-out infinite' }}>
        <line x1="120" y1="96" x2="120" y2="34" stroke="#264573" strokeWidth="7" strokeLinecap="round" />
        <circle cx="120" cy="30" r="14" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'action:break': () => (
    <SceneSvg bg="#F6F0E6">
      <path d="M114 26 A34 34 0 0 0 114 94 L108 66 L118 52 Z" fill="#264573" style={{ animation: 'hfArrowLeft 2.4s ease-in-out infinite' }} />
      <path d="M126 26 A34 34 0 0 1 126 94 L120 66 L130 52 Z" fill="#264573" style={{ animation: 'hfArrowRight 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:wearhat': () => (
    <SceneSvg bg="#F6F0E6">
      <circle cx="120" cy="76" r="20" fill="#FDE0B6" stroke="#C68B59" strokeWidth="2.4" />
      <g style={{ animation: 'hfArrowDown 2s ease-in-out infinite' }}>
        <path d="M92 50 C92 26 148 26 148 50 Z" fill="#2F6F5E" />
        <ellipse cx="120" cy="50" rx="38" ry="7" fill="#3E825B" />
      </g>
    </SceneSvg>
  ),

  'action:press': () => (
    <SceneSvg bg="#F5EFE6">
      <rect x="86" y="76" width="68" height="16" rx="6" fill="#C93326" />
      <rect x="74" y="90" width="92" height="10" rx="3" fill="#64748B" />
      <g style={{ animation: 'hfArrowDown 1.6s ease-in-out infinite' }}>
        <rect x="112" y="22" width="16" height="44" rx="8" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'action:pickup': () => (
    <SceneSvg bg="#F5EFE6">
      <line x1="48" y1="96" x2="192" y2="96" stroke="#A89F91" strokeWidth="3" />
      <g style={{ animation: 'hfArrowUp 2s ease-in-out infinite' }}>
        <circle cx="120" cy="76" r="10" fill="#D9A036" stroke="#9C6B16" strokeWidth="2.2" />
        <path d="M104 68 L112 40 L128 40 L136 68" fill="none" stroke="#8C5A32" strokeWidth="5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:pullout': () => (
    <SceneSvg bg="#F4F1E6">
      <rect y="82" width="240" height="38" fill="#9C7A4C" />
      <g style={{ animation: 'hfArrowUp 2s ease-in-out infinite' }}>
        <path d="M102 68 L138 68 L120 96 Z" fill="#D95B42" />
        <path d="M120 68 L108 42 M120 68 L120 38 M120 68 L132 42" stroke="#3E825B" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:insert': () => (
    <SceneSvg bg="#F5F0E6">
      <rect x="74" y="72" width="92" height="28" rx="6" fill="#C4B8A4" stroke="#8C8275" strokeWidth="2.4" />
      <g style={{ animation: 'hfArrowDown 1.8s ease-in-out infinite' }}>
        <rect x="112" y="20" width="16" height="50" rx="4" fill="#B83B2A" />
        <polygon points="112,68 128,68 120,80" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'action:wavehand': () => (
    <SceneSvg bg="#FAF3E8">
      <g style={{ transformOrigin: '120px 88px', animation: 'hfWag 1.3s ease-in-out infinite' }}>
        <path d="M102 90 L102 52 C102 46 110 46 110 52 L110 34 C110 28 118 28 118 34 L118 30 C118 24 126 24 126 30 L126 52 L136 44 C142 40 148 46 142 54 L132 76 L130 90 Z" fill="#E3B58F" stroke="#8A5A32" strokeWidth="2.4" />
      </g>
      <path d="M76 44 Q70 54 76 64 M164 44 Q170 54 164 64" fill="none" stroke="#B83B2A" strokeWidth="2.8" strokeLinecap="round" />
    </SceneSvg>
  ),

  'action:chase': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ animation: 'hfDrift 1.6s ease-in-out infinite' }}>
        <circle cx="88" cy="40" r="8" fill="#B83B2A" />
        <path d="M86 48 L78 72 L66 90 M78 72 L96 88" fill="none" stroke="#B83B2A" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="152" cy="40" r="8" fill="#264573" />
        <path d="M150 48 L142 72 L130 90 M142 72 L160 88" fill="none" stroke="#264573" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:shout': () => (
    <SceneSvg bg="#FAF2EA">
      <circle cx="84" cy="62" r="22" fill="#FDE0B6" stroke="#C68B59" strokeWidth="2.6" />
      <circle cx="96" cy="66" r="7" fill="#B83B2A" />
      <path d="M122 46 Q134 62 122 78 M140 34 Q158 62 140 90 M158 24 Q180 62 158 100" fill="none" stroke="#B83B2A" strokeWidth="3.6" strokeLinecap="round" style={{ animation: 'hfPulse 1.5s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:weave': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfBreathe 2.8s ease-in-out infinite' }}>
        {[78, 106, 134, 162].map((x) => <rect key={x} x={x - 6} y="24" width="12" height="72" rx="3" fill="#2F6F5E" opacity="0.82" />)}
        {[40, 60, 80].map((y) => <rect key={y} x="64" y={y - 6} width="112" height="12" rx="3" fill="#B83B2A" opacity="0.78" />)}
      </g>
    </SceneSvg>
  ),

  'action:bathe': () => (
    <SceneSvg bg="#E8F4FA">
      <path d="M60 66 L180 66 L172 94 C170 98 70 98 68 94 Z" fill="#FFFDF9" stroke="#5D92BA" strokeWidth="3" />
      {[86, 108, 132, 154].map((cx, i) => (
        <circle key={cx} cx={cx} cy={56 - (i % 2) * 8} r={9 + (i % 2) * 3} fill="#FFFFFF" stroke="#8DC4E0" strokeWidth="2" style={{ animation: `hfFloat 2.2s ease-in-out ${i * 0.25}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'action:collide': () => (
    <SceneSvg bg="#FBF2EC">
      <circle cx="88" cy="60" r="18" fill="#264573" style={{ animation: 'hfArrowRight 1.4s ease-in-out infinite' }} />
      <circle cx="152" cy="60" r="18" fill="#B83B2A" style={{ animation: 'hfArrowLeft 1.4s ease-in-out infinite' }} />
      <polygon points="120,30 124,48 136,42 126,60 136,78 124,72 120,90 116,72 104,78 114,60 104,42 116,48" fill="#F2B830" style={{ transformOrigin: '120px 60px', animation: 'hfTwinkle 1.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:paste': () => (
    <SceneSvg bg="#F4EFE6">
      <rect x="64" y="24" width="112" height="76" rx="4" fill="#E6DFD2" stroke="#B8AEA0" strokeWidth="2.4" />
      <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
        <rect x="90" y="38" width="60" height="48" rx="4" fill="#F6D87E" stroke="#B47614" strokeWidth="2.2" />
        <rect x="108" y="30" width="24" height="14" rx="2" fill="#B83B2A" opacity="0.8" />
      </g>
    </SceneSvg>
  ),

  'action:wrap': () => (
    <SceneSvg bg="#FAF3E6">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfBreathe 2.8s ease-in-out infinite' }}>
        <rect x="78" y="36" width="84" height="58" rx="8" fill="#D4A373" stroke="#8C5A32" strokeWidth="2.8" />
        <line x1="120" y1="36" x2="120" y2="94" stroke="#B83B2A" strokeWidth="6" />
        <line x1="78" y1="65" x2="162" y2="65" stroke="#B83B2A" strokeWidth="6" />
        <path d="M120 36 Q102 18 98 30 Q106 38 120 36 Q134 38 142 30 Q138 18 120 36 Z" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  // ==================== F. OBJECTS, PLACES, COLORS & SPATIAL MOTIONS (32) ====================
  'obj:carton': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <polygon points="72,44 120,24 168,44 120,64" fill="#E3BE8E" stroke="#8C5A32" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="72,44 120,64 120,98 72,78" fill="#C99B64" stroke="#8C5A32" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="168,44 120,64 120,98 168,78" fill="#B6854C" stroke="#8C5A32" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'obj:spoon': () => (
    <SceneSvg bg="#F5F0E6">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfSway 2.8s ease-in-out infinite' }}>
        <ellipse cx="92" cy="70" rx="22" ry="15" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.8" />
        <line x1="112" y1="64" x2="174" y2="42" stroke="#64748B" strokeWidth="6.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:painting': () => (
    <SceneSvg bg="#F4EFE6">
      <rect x="64" y="20" width="112" height="80" rx="4" fill="#FFFDF9" stroke="#7A5233" strokeWidth="5" />
      <circle cx="146" cy="40" r="9" fill="#D95338" style={{ transformOrigin: '146px 40px', animation: 'hfPulse 3s ease-in-out infinite' }} />
      <polygon points="72,94 106,50 140,94" fill="#3E7C59" />
      <polygon points="114,94 144,62 170,94" fill="#5D9674" />
    </SceneSvg>
  ),

  'obj:card': () => (
    <SceneSvg bg="#F3EFE6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="64" y="30" width="112" height="64" rx="8" fill="#264573" stroke="#182E4F" strokeWidth="2.5" />
        <rect x="78" y="46" width="22" height="16" rx="3" fill="#E5AE24" />
        <line x1="78" y1="76" x2="152" y2="76" stroke="#DCEEF7" strokeWidth="4" strokeLinecap="round" strokeDasharray="16 8" />
      </g>
    </SceneSvg>
  ),

  'obj:trash': () => (
    <SceneSvg bg="#F3F2EE">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="86" y="32" width="68" height="9" rx="3" fill="#475569" />
        <rect x="110" y="24" width="20" height="8" rx="3" fill="#475569" />
      </g>
      <path d="M92 42 L148 42 L142 96 L98 96 Z" fill="#64748B" />
      <line x1="110" y1="54" x2="112" y2="86" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
      <line x1="130" y1="54" x2="128" y2="86" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
    </SceneSvg>
  ),

  'obj:robe': () => (
    <SceneSvg bg="#FAF1EE">
      <g style={{ transformOrigin: '120px 22px', animation: 'hfSway 3.2s ease-in-out infinite' }}>
        <path d="M98 22 L142 22 L154 44 L142 52 L148 100 L92 100 L98 52 L86 44 Z" fill="#B83B2A" stroke="#7A2218" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M112 22 L128 22 L128 36 Q134 46 134 98" fill="none" stroke="#F6D87E" strokeWidth="2.4" />
      </g>
    </SceneSvg>
  ),

  'obj:kite': () => (
    <SceneSvg bg="#E8F3FA">
      <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
        <polygon points="120,18 154,50 120,82 86,50" fill="#D95338" stroke="#264573" strokeWidth="2.5" />
        <line x1="120" y1="18" x2="120" y2="82" stroke="#F6D87E" strokeWidth="2.2" />
        <line x1="86" y1="50" x2="154" y2="50" stroke="#F6D87E" strokeWidth="2.2" />
        <path d="M120 82 Q132 98 148 108" fill="none" stroke="#64748B" strokeWidth="2.4" />
      </g>
    </SceneSvg>
  ),

  'obj:firecracker': () => (
    <SceneSvg bg="#FBF1EC">
      <g style={{ transformOrigin: '120px 24px', animation: 'hfSway 1.8s ease-in-out infinite' }}>
        <line x1="120" y1="18" x2="120" y2="96" stroke="#D9A036" strokeWidth="3" />
        {[34, 52, 70].map((y) => (
          <g key={y}>
            <rect x="92" y={y} width="24" height="10" rx="3" transform={`rotate(-18 104 ${y + 5})`} fill="#C93326" />
            <rect x="124" y={y + 4} width="24" height="10" rx="3" transform={`rotate(18 136 ${y + 9})`} fill="#C93326" />
          </g>
        ))}
      </g>
      <circle cx="120" cy="100" r="6" fill="#F8D258" style={{ transformOrigin: '120px 100px', animation: 'hfTwinkle 0.9s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:stele': () => (
    <SceneSvg bg="#F2EFE8">
      <rect x="86" y="88" width="68" height="14" rx="3" fill="#64707C" />
      <path d="M96 88 L96 34 C96 22 144 22 144 34 L144 88 Z" fill="#8B939C" stroke="#475569" strokeWidth="2.5" />
      <line x1="112" y1="42" x2="112" y2="76" stroke="#E2E8F0" strokeWidth="2.4" strokeDasharray="4 4" style={{ animation: 'hfPulse 3s ease-in-out infinite' }} />
      <line x1="128" y1="42" x2="128" y2="76" stroke="#E2E8F0" strokeWidth="2.4" strokeDasharray="4 4" style={{ animation: 'hfPulse 3s ease-in-out 0.4s infinite' }} />
    </SceneSvg>
  ),

  'obj:tomb': () => (
    <SceneSvg bg="#EEF0EC">
      <rect y="92" width="240" height="28" fill="#8EAD88" />
      <path d="M74 94 C74 44 166 44 166 94 Z" fill="#7D8580" stroke="#4F5752" strokeWidth="2.5" />
      <rect x="112" y="54" width="16" height="38" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" style={{ animation: 'hfPulse 3.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:tire': () => (
    <SceneSvg bg="#F3F1EC">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSpinSlow 6s linear infinite' }}>
        <circle cx="120" cy="60" r="34" fill="none" stroke="#26282A" strokeWidth="14" />
        <circle cx="120" cy="60" r="14" fill="#CBD5E1" stroke="#64748B" strokeWidth="3" />
        <line x1="120" y1="46" x2="120" y2="74" stroke="#475569" strokeWidth="3" />
        <line x1="106" y1="60" x2="134" y2="60" stroke="#475569" strokeWidth="3" />
      </g>
    </SceneSvg>
  ),

  'obj:gold': () => (
    <SceneSvg bg="#FBF4E0">
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <ellipse cx="120" cy="54" rx="22" ry="14" fill="#F2C84B" stroke="#B47A12" strokeWidth="2.4" />
        <path d="M68 58 Q120 72 172 58 L156 88 Q120 96 84 88 Z" fill="#E5AE24" stroke="#9C6B16" strokeWidth="2.6" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'obj:treasure': () => (
    <SceneSvg bg="#FAF3E4">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
        <polygon points="94,34 146,34 166,58 120,96 74,58" fill="#3B82A6" stroke="#1E4A66" strokeWidth="2.8" strokeLinejoin="round" />
        <polygon points="94,34 146,34 134,58 106,58" fill="#8DC8E8" />
        <line x1="74" y1="58" x2="166" y2="58" stroke="#DDF4FF" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'obj:lid': () => (
    <SceneSvg bg="#F6F0E6">
      <rect x="80" y="66" width="80" height="30" rx="6" fill="#94A3B8" />
      <g style={{ animation: 'hfFloat 2s ease-in-out infinite' }}>
        <path d="M74 56 Q120 32 166 56 Z" fill="#B83B2A" stroke="#7A2218" strokeWidth="2.4" />
        <circle cx="120" cy="38" r="6" fill="#7A2218" />
      </g>
    </SceneSvg>
  ),

  'obj:bat': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ transformOrigin: '80px 84px', animation: 'hfSway 2s ease-in-out infinite' }}>
        <path d="M74 86 L158 30 C166 24 176 34 168 42 L84 94 Z" fill="#C99254" stroke="#7A4C2E" strokeWidth="2.6" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'obj:garden': () => (
    <SceneSvg bg="#EFF5EC">
      <rect x="54" y="20" width="132" height="84" rx="4" fill="#FAF6EE" stroke="#8C7E6E" strokeWidth="3" />
      <circle cx="120" cy="64" r="34" fill="#E8F4EC" stroke="#7A5233" strokeWidth="3.5" />
      <g style={{ transformOrigin: '120px 88px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <rect x="117" y="64" width="6" height="26" fill="#7A5233" />
        <circle cx="120" cy="56" r="14" fill="#4A8A5F" />
        <circle cx="128" cy="52" r="5" fill="#E07388" />
      </g>
    </SceneSvg>
  ),

  'obj:village': () => (
    <SceneSvg bg="#F4F1E6">
      <rect y="94" width="240" height="26" fill="#BDD2A8" />
      {[[66, 62, 44], [128, 54, 52]].map(([x, y, w]) => (
        <g key={x}>
          <polygon points={`${x - 6},${y} ${x + w / 2},${y - 22} ${x + w + 6},${y}`} fill="#B83B2A" />
          <rect x={x} y={y} width={w} height={94 - y} fill="#FFFDF9" stroke="#7A5233" strokeWidth="2.2" />
          <rect x={x + w / 2 - 6} y={76} width="12" height="18" fill="#8C5A32" />
        </g>
      ))}
      <path d="M168 38 Q174 26 168 16" fill="none" stroke="#9B9285" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'hfSteam 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:shop': () => (
    <SceneSvg bg="#FAF3EA">
      <rect x="64" y="48" width="112" height="54" fill="#FFFDF9" stroke="#7A5233" strokeWidth="2.6" />
      <path d="M56 48 L72 26 L168 26 L184 48 Z" fill="#B83B2A" />
      {[78, 106, 134, 162].map((x) => <rect key={x} x={x - 6} y="28" width="12" height="20" fill="#FFFDF9" opacity="0.85" />)}
      <rect x="82" y="62" width="38" height="24" rx="2" fill="#DCEEF7" stroke="#264573" strokeWidth="2" style={{ animation: 'hfPulse 3s ease-in-out infinite' }} />
      <rect x="134" y="64" width="24" height="38" fill="#8C5A32" />
    </SceneSvg>
  ),

  'obj:pavilion': () => (
    <SceneSvg bg="#F5EFE4">
      <path d="M62 52 Q120 18 178 52 L166 56 Q120 32 74 56 Z" fill="#2F6F5E" />
      <line x1="88" y1="54" x2="88" y2="96" stroke="#B83B2A" strokeWidth="5" />
      <line x1="152" y1="54" x2="152" y2="96" stroke="#B83B2A" strokeWidth="5" />
      <rect x="74" y="94" width="92" height="8" rx="2" fill="#8C7E6E" />
      <circle cx="120" cy="64" r="6" fill="#E5AE24" style={{ transformOrigin: '120px 54px', animation: 'hfSway 2.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'color:cyan': makeColorScene('#2A8C82', '#ECF7F6', '#84CFC7'),

  'color:colorful': () => (
    <SceneSvg bg="#FAF6EE">
      {[['#C2382B', 64], ['#E5AE24', 92], ['#2F7D57', 120], ['#2B5B9A', 148], ['#773A8C', 176]].map(([c, cx], i) => (
        <circle key={String(cx)} cx={Number(cx)} cy="60" r="18" fill={String(c)} opacity="0.88" style={{ animation: `hfFloat 2.4s ease-in-out ${i * 0.2}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'contrast:fat': () => (
    <SceneSvg bg="#F6F0E4">
      <ellipse cx="86" cy="66" rx="34" ry="26" fill="#B83B2A" style={{ transformOrigin: '86px 66px', animation: 'hfBreathe 2.4s ease-in-out infinite' }} />
      <ellipse cx="168" cy="66" rx="11" ry="26" fill="#C4BBB0" />
      <PointerDown x={86} y={32} />
    </SceneSvg>
  ),

  'contrast:thinbody': () => (
    <SceneSvg bg="#F6F0E4">
      <ellipse cx="86" cy="66" rx="34" ry="26" fill="#C4BBB0" />
      <ellipse cx="168" cy="66" rx="11" ry="26" fill="#2F6F5E" style={{ transformOrigin: '168px 66px', animation: 'hfBreathe 2.4s ease-in-out infinite' }} />
      <PointerDown x={168} y={32} />
    </SceneSvg>
  ),

  'contrast:flatshape': () => (
    <SceneSvg bg="#F6F0E4">
      <ellipse cx="120" cy="70" rx="54" ry="14" fill="#264573" style={{ transformOrigin: '120px 70px', animation: 'hfBreathe 2.4s ease-in-out infinite' }} />
      <PointerDown x={120} y={48} />
    </SceneSvg>
  ),

  'math:pair': () => (
    <SceneSvg bg="#F7F1E5">
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <circle cx="92" cy="60" r="24" fill="#B83B2A" />
        <circle cx="148" cy="60" r="24" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'dir:enter': () => (
    <SceneSvg bg="#F4EFE6">
      <path d="M126 26 L176 26 L176 94 L126 94" fill="none" stroke="#264573" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g style={{ animation: 'hfArrowRight 1.6s ease-in-out infinite' }}>
        <line x1="66" y1="60" x2="132" y2="60" stroke="#2F6F5E" strokeWidth="8" strokeLinecap="round" />
        <polygon points="150,60 126,44 126,76" fill="#2F6F5E" />
      </g>
    </SceneSvg>
  ),

  'dir:exit': () => (
    <SceneSvg bg="#F4EFE6">
      <path d="M114 26 L64 26 L64 94 L114 94" fill="none" stroke="#264573" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <g style={{ animation: 'hfArrowRight 1.6s ease-in-out infinite' }}>
        <line x1="94" y1="60" x2="156" y2="60" stroke="#B83B2A" strokeWidth="8" strokeLinecap="round" />
        <polygon points="174,60 150,44 150,76" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'dir:return': () => (
    <SceneSvg bg="#F4EFE6">
      <path d="M74 44 L152 44 C172 44 172 78 152 78 L92 78" fill="none" stroke="#264573" strokeWidth="7" strokeLinecap="round" strokeDasharray="190" style={{ animation: 'hfFlowDash 2.2s linear infinite' }} />
      <polygon points="74,78 98,64 98,92" fill="#B83B2A" />
    </SceneSvg>
  ),

  'sign:stop': () => (
    <SceneSvg bg="#FBF1EE">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.2s ease-in-out infinite' }}>
        <polygon points="102,22 138,22 158,42 158,78 138,98 102,98 82,78 82,42" fill="#C2382B" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="96" y="55" width="48" height="10" rx="3" fill="#FFFFFF" />
      </g>
    </SceneSvg>
  ),

  'sign:forbid': () => (
    <SceneSvg bg="#FBF1EE">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
        <circle cx="120" cy="60" r="36" fill="none" stroke="#C2382B" strokeWidth="8" />
        <line x1="95" y1="35" x2="145" y2="85" stroke="#C2382B" strokeWidth="8" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'sign:open': () => (
    <SceneSvg bg="#F4ECE0">
      <rect x="66" y="20" width="108" height="84" fill="#FCF5E6" stroke="#5A3A24" strokeWidth="4" />
      <polygon points="66,20 96,30 96,94 66,104" fill="#B83B2A" style={{ animation: 'hfArrowLeft 2.4s ease-in-out infinite' }} />
      <polygon points="174,20 144,30 144,94 174,104" fill="#B83B2A" style={{ animation: 'hfArrowRight 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'sign:close': () => (
    <SceneSvg bg="#F4ECE0">
      <rect x="66" y="20" width="108" height="84" fill="#5A3A24" />
      <rect x="70" y="24" width="48" height="76" fill="#A83223" stroke="#E5B75B" strokeWidth="2" style={{ animation: 'hfArrowRight 2.4s ease-in-out infinite' }} />
      <rect x="122" y="24" width="48" height="76" fill="#A83223" stroke="#E5B75B" strokeWidth="2" style={{ animation: 'hfArrowLeft 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),
};
