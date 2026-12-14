import {
  PointerDown,
  SceneSvg,
  makeArrowScene,
  makeColorScene,
  makeCompassScene,
  makeNumberScene,
  makePositionScene,
  type SceneRenderer,
} from './primitives';

/**
 * Category 5 & 6: Architecture, Everyday Objects, Tools, Instruments, Clothing, Transport,
 * Numbers, Colors, Directions, Spatial Positions, Contrasts & Cultural Icons (179 distinct scenes)
 */
export const OBJECTS_AND_ICON_SCENES: Record<string, SceneRenderer> = {
  // ==================== 5. ARCHITECTURE, OBJECTS, TOOLS, CLOTHING & TRANSPORT ====================
  house: () => (
    <SceneSvg bg="#F5EFE3">
      <rect y="98" width="240" height="22" fill="#DDD0B8" />
      <path d="M54 56 Q120 20 186 56 L176 62 Q120 34 64 62 Z" fill="#B83B2A" />
      <rect x="74" y="56" width="92" height="44" fill="#FFFDF9" stroke="#7A5438" strokeWidth="2.5" />
      <rect x="108" y="70" width="24" height="30" rx="2" fill="#8A5A32" />
      <rect x="82" y="68" width="16" height="16" rx="2" fill="#F4C768" style={{ animation: 'hfPulse 3s ease-in-out infinite' }} />
      <rect x="142" y="68" width="16" height="16" rx="2" fill="#F4C768" style={{ animation: 'hfPulse 3s ease-in-out 0.5s infinite' }} />
    </SceneSvg>
  ),

  door: () => (
    <SceneSvg bg="#F4ECE0">
      <rect x="66" y="18" width="108" height="88" rx="4" fill="#5A3A24" />
      <rect x="74" y="24" width="44" height="78" fill="#B83B2A" stroke="#E5B75B" strokeWidth="2" />
      <rect x="122" y="24" width="44" height="78" fill="#A83223" stroke="#E5B75B" strokeWidth="2" />
      <circle cx="110" cy="64" r="4.5" fill="#F6D87E" style={{ transformOrigin: '110px 64px', animation: 'hfPulse 2.6s ease-in-out infinite' }} />
      <circle cx="130" cy="64" r="4.5" fill="#F6D87E" style={{ transformOrigin: '130px 64px', animation: 'hfPulse 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:window': () => (
    <SceneSvg bg="#F4EEE3">
      <rect x="74" y="20" width="92" height="80" rx="4" fill="#DCEEF7" stroke="#7A5233" strokeWidth="6" />
      <line x1="120" y1="20" x2="120" y2="100" stroke="#7A5233" strokeWidth="4" />
      <line x1="74" y1="60" x2="166" y2="60" stroke="#7A5233" strokeWidth="4" />
      <polygon points="82,28 112,28 96,92 82,92" fill="#FFFDF9" opacity="0.45" style={{ animation: 'hfGlint 3.2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  city: () => (
    <SceneSvg bg="#EFEAE0">
      <path d="M36 28 Q52 22 68 28" fill="none" stroke="#FFFDF9" strokeWidth="6" strokeLinecap="round" opacity="0.8" style={{ animation: 'hfDrift 4s ease-in-out infinite' }} />
      <rect x="38" y="54" width="32" height="52" fill="#7D8C96" />
      <rect x="80" y="34" width="38" height="72" fill="#3B536E" />
      <path d="M126 52 L156 30 L186 52 Z" fill="#B83B2A" />
      <rect x="134" y="52" width="44" height="54" fill="#5E6E78" />
      <rect x="184" y="64" width="24" height="42" fill="#8B9AA3" />
      <rect y="104" width="240" height="16" fill="#C9BEA8" />
    </SceneSvg>
  ),

  'obj:building': () => (
    <SceneSvg bg="#F2EDE4">
      <rect x="82" y="20" width="76" height="84" rx="4" fill="#36506B" />
      {[32, 50, 68].map((y, r) =>
        [96, 116, 136].map((x, c) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" rx="1.5" fill="#F6D87E" style={{ animation: `hfTwinkle ${2.8 + (r + c) * 0.3}s ease-in-out ${(r + c) * 0.2}s infinite` }} />
        )),
      )}
    </SceneSvg>
  ),

  'obj:bridge': () => (
    <SceneSvg bg="#EEF3F5">
      <rect y="82" width="240" height="38" fill="#4B8FB3" />
      <path d="M32 82 Q120 32 208 82" fill="none" stroke="#8C5A32" strokeWidth="10" strokeLinecap="round" />
      <path d="M56 66 L56 82 M184 66 L184 82" stroke="#6E4424" strokeWidth="5" />
      <g style={{ animation: 'hfWave 2.8s linear infinite' }}>
        <path d="M-24 96 Q0 90 24 96 T72 96 T120 96 T168 96 T216 96 T264 96" fill="none" stroke="#D8F0FC" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:road': () => (
    <SceneSvg bg="#F3EFE6">
      <polygon points="94,20 146,20 192,106 48,106" fill="#64707C" />
      <line x1="120" y1="24" x2="120" y2="104" stroke="#F4D35E" strokeWidth="4" strokeDasharray="10 8" style={{ animation: 'hfFlowDash 1.4s linear infinite' }} />
    </SceneSvg>
  ),

  'obj:stairs': () => (
    <SceneSvg bg="#F5EFE5">
      <path d="M54 96 L86 96 L86 74 L118 74 L118 52 L150 52 L150 30 L186 30 L186 96 Z" fill="#C9B496" stroke="#7A5438" strokeWidth="3.2" strokeLinejoin="round" />
      <circle cx="168" cy="20" r="6" fill="#B83B2A" style={{ animation: 'hfHop 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:brick': () => (
    <SceneSvg bg="#F4EEE5">
      <g style={{ animation: 'hfFloat 3.4s ease-in-out infinite' }}>
        <rect x="64" y="34" width="52" height="24" rx="2" fill="#B84A39" stroke="#FAF6EE" strokeWidth="2.5" />
        <rect x="118" y="34" width="52" height="24" rx="2" fill="#B84A39" stroke="#FAF6EE" strokeWidth="2.5" />
        <rect x="48" y="60" width="52" height="24" rx="2" fill="#A03A2B" stroke="#FAF6EE" strokeWidth="2.5" />
        <rect x="102" y="60" width="52" height="24" rx="2" fill="#A03A2B" stroke="#FAF6EE" strokeWidth="2.5" />
        <rect x="156" y="60" width="36" height="24" rx="2" fill="#A03A2B" stroke="#FAF6EE" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'obj:tent': () => (
    <SceneSvg bg="#F2F1E6">
      <rect y="94" width="240" height="26" fill="#C6D1B0" />
      <polygon points="120,24 58,96 182,96" fill="#2F6F5E" stroke="#1E4D40" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="120,54 104,96 136,96" fill="#1C3F35" />
      <path d="M120 24 L138 18 L120 14 Z" fill="#B83B2A" style={{ transformOrigin: '120px 20px', animation: 'hfSway 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:book': () => (
    <SceneSvg bg="#F4EFE6">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <path d="M62 88 L62 34 Q92 26 120 38 Q148 26 178 34 L178 88 Q148 80 120 92 Q92 80 62 88 Z" fill="#FFFDF9" stroke="#264573" strokeWidth="3" />
        <line x1="120" y1="38" x2="120" y2="92" stroke="#264573" strokeWidth="2.5" />
        <line x1="76" y1="50" x2="108" y2="52" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="76" y1="62" x2="108" y2="64" stroke="#8C8275" strokeWidth="2" strokeLinecap="round" />
        <line x1="132" y1="52" x2="164" y2="50" stroke="#2F6F5E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="132" y1="64" x2="164" y2="62" stroke="#8C8275" strokeWidth="2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:pen': () => (
    <SceneSvg bg="#F6F0E4">
      <path d="M68 92 Q118 88 172 92" fill="none" stroke="#262420" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="110" style={{ animation: 'hfFlowDash 2.2s linear infinite' }} />
      <g style={{ animation: 'hfDrift 2.2s ease-in-out infinite' }}>
        <polygon points="104,84 152,28 164,38 116,92 98,92" fill="#264573" />
        <polygon points="98,92 104,84 116,92" fill="#E5A23C" />
      </g>
    </SceneSvg>
  ),

  'obj:desk': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfFloat 3.4s ease-in-out infinite' }}>
        <rect x="54" y="46" width="132" height="13" rx="3" fill="#8C5A32" />
        <rect x="68" y="59" width="11" height="40" rx="2" fill="#6E4424" />
        <rect x="161" y="59" width="11" height="40" rx="2" fill="#6E4424" />
        <rect x="79" y="64" width="82" height="8" fill="#A46D42" />
      </g>
    </SceneSvg>
  ),

  'obj:chair': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ transformOrigin: '120px 96px', animation: 'hfSway 3.4s ease-in-out infinite' }}>
        <rect x="94" y="24" width="10" height="74" rx="3" fill="#8C5A32" />
        <rect x="94" y="58" width="52" height="10" rx="3" fill="#A46D42" />
        <rect x="136" y="66" width="10" height="32" rx="3" fill="#8C5A32" />
        <line x1="104" y1="80" x2="136" y2="80" stroke="#6E4424" strokeWidth="4" />
      </g>
    </SceneSvg>
  ),

  'obj:bed': () => (
    <SceneSvg bg="#F5EFE5">
      <rect x="52" y="68" width="136" height="18" rx="4" fill="#8C5A32" />
      <rect x="52" y="42" width="10" height="56" rx="3" fill="#6E4424" />
      <rect x="178" y="56" width="10" height="42" rx="3" fill="#6E4424" />
      <rect x="64" y="56" width="32" height="12" rx="5" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="2" />
      <rect x="96" y="54" width="80" height="16" rx="5" fill="#3B6D96" style={{ transformOrigin: '136px 68px', animation: 'hfBreathe 3s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:bowl': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <path d="M68 54 L172 54 C168 84 148 98 120 98 C92 98 72 84 68 54 Z" fill="#264573" stroke="#1A3254" strokeWidth="2.8" />
        <ellipse cx="120" cy="54" rx="52" ry="7" fill="#EAE4D9" stroke="#264573" strokeWidth="2.5" />
        <rect x="98" y="96" width="44" height="6" rx="2" fill="#1A3254" />
      </g>
    </SceneSvg>
  ),

  'obj:cup': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="86" y="42" width="54" height="54" rx="8" fill="#FFFDF9" stroke="#8C5A32" strokeWidth="3" />
        <path d="M140 52 C158 52 158 80 140 80" fill="none" stroke="#8C5A32" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="94" y1="62" x2="132" y2="62" stroke="#B83B2A" strokeWidth="3" opacity="0.7" />
      </g>
    </SceneSvg>
  ),

  'obj:chopsticks': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ transformOrigin: '164px 86px', animation: 'hfSnipA 2s ease-in-out infinite' }}>
        <line x1="70" y1="30" x2="164" y2="88" stroke="#8C5A32" strokeWidth="5.2" strokeLinecap="round" />
      </g>
      <g style={{ transformOrigin: '166px 86px', animation: 'hfSnipB 2s ease-in-out infinite' }}>
        <line x1="86" y1="22" x2="166" y2="86" stroke="#A66F42" strokeWidth="5.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:pot': () => (
    <SceneSvg bg="#F6F0E6">
      <path d="M106 32 Q102 22 108 14 M132 32 Q136 22 130 14" fill="none" stroke="#A69986" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2s ease-in-out infinite' }} />
      <rect x="76" y="50" width="88" height="44" rx="10" fill="#3B424A" />
      <line x1="60" y1="60" x2="76" y2="60" stroke="#262B30" strokeWidth="6" strokeLinecap="round" />
      <line x1="164" y1="60" x2="180" y2="60" stroke="#262B30" strokeWidth="6" strokeLinecap="round" />
      <g style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }}>
        <path d="M80 48 Q120 30 160 48 Z" fill="#64707C" />
        <circle cx="120" cy="35" r="4.5" fill="#262B30" />
      </g>
    </SceneSvg>
  ),

  'obj:knife': () => (
    <SceneSvg bg="#F5F0E6">
      <g style={{ transformOrigin: '166px 46px', animation: 'hfSway 2.8s ease-in-out infinite' }}>
        <path d="M62 84 L144 42 L158 64 L78 96 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.6" strokeLinejoin="round" />
        <line x1="80" y1="86" x2="144" y2="56" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" style={{ animation: 'hfGlint 2.4s ease-in-out infinite' }} />
        <rect x="148" y="34" width="32" height="14" rx="5" transform="rotate(-26 164 41)" fill="#7A4C2E" />
      </g>
    </SceneSvg>
  ),

  'obj:scissors': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ transformOrigin: '120px 54px', animation: 'hfSnipA 1.8s ease-in-out infinite' }}>
        <line x1="96" y1="76" x2="146" y2="26" stroke="#64748B" strokeWidth="5.2" strokeLinecap="round" />
        <circle cx="88" cy="84" r="12" fill="none" stroke="#B83B2A" strokeWidth="4.2" />
      </g>
      <g style={{ transformOrigin: '120px 54px', animation: 'hfSnipB 1.8s ease-in-out infinite' }}>
        <line x1="144" y1="76" x2="94" y2="26" stroke="#475569" strokeWidth="5.2" strokeLinecap="round" />
        <circle cx="152" cy="84" r="12" fill="none" stroke="#B83B2A" strokeWidth="4.2" />
      </g>
      <circle cx="120" cy="52" r="3.5" fill="#1F1D1A" />
    </SceneSvg>
  ),

  'obj:ruler': () => (
    <SceneSvg bg="#F6F0E4">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <rect x="52" y="46" width="136" height="30" rx="4" fill="#F0CA50" stroke="#A67614" strokeWidth="2.5" />
        {[70, 88, 106, 124, 142, 160, 174].map((x, idx) => (
          <line key={x} x1={x} y1="46" x2={x} y2={idx % 2 === 0 ? 62 : 55} stroke="#6E4412" strokeWidth="2.2" />
        ))}
      </g>
    </SceneSvg>
  ),

  'obj:mirror': () => (
    <SceneSvg bg="#F5EFE5">
      <ellipse cx="120" cy="54" rx="28" ry="34" fill="#DCEEF7" stroke="#8C5A32" strokeWidth="5" />
      <rect x="115" y="88" width="10" height="18" rx="4" fill="#8C5A32" />
      <line x1="104" y1="48" x2="128" y2="30" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" style={{ animation: 'hfGlint 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:umbrella': () => (
    <SceneSvg bg="#EBF2F6">
      {[72, 168].map((x, i) => (
        <line key={x} x1={x} y1="16" x2={x - 3} y2="28" stroke="#4B8FB3" strokeWidth="2.4" strokeLinecap="round" style={{ animation: `hfFall 1.5s linear ${i * 0.5}s infinite` }} />
      ))}
      <g style={{ transformOrigin: '120px 64px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M64 64 C64 26 176 26 176 64 Z" fill="#264573" />
        <path d="M120 64 L120 94 C120 102 110 102 110 94" fill="none" stroke="#6E4424" strokeWidth="4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:lamp': () => (
    <SceneSvg bg="#FBF5E6">
      <circle cx="120" cy="48" r="34" fill="#F7DC6F" opacity="0.28" style={{ transformOrigin: '120px 48px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
      <circle cx="120" cy="48" r="22" fill="#F5CE42" stroke="#B68B12" strokeWidth="3" />
      <rect x="110" y="70" width="20" height="14" rx="3" fill="#64748B" />
    </SceneSvg>
  ),

  'obj:candle': () => (
    <SceneSvg bg="#2B2320">
      <rect x="108" y="54" width="24" height="46" rx="4" fill="#FFFDF9" stroke="#D8CEBE" strokeWidth="2.2" />
      <path d="M120 22 C130 36 128 48 120 51 C112 48 110 36 120 22 Z" fill="#F29F3D" style={{ transformOrigin: '120px 51px', animation: 'hfFlame 1.4s ease-in-out infinite' }} />
      <path d="M120 34 C124 41 124 48 120 50 C116 48 116 41 120 34 Z" fill="#FCE28B" style={{ transformOrigin: '120px 50px', animation: 'hfFlame 1.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:ball': () => (
    <SceneSvg bg="#F6F0E4">
      <ellipse cx="120" cy="98" rx="26" ry="5" fill="#C9BEA8" opacity="0.6" />
      <g style={{ animation: 'hfHop 1.7s ease-in-out infinite' }}>
        <circle cx="120" cy="60" r="28" fill="#D95B2B" stroke="#7C2D12" strokeWidth="3" />
        <path d="M92 60 L148 60 M120 32 L120 88 M99 40 Q120 60 99 80 M141 40 Q120 60 141 80" fill="none" stroke="#7C2D12" strokeWidth="2.2" />
      </g>
    </SceneSvg>
  ),

  clothes: () => (
    <SceneSvg bg="#F7F1E9">
      <g style={{ transformOrigin: '120px 24px', animation: 'hfSway 3.4s ease-in-out infinite' }}>
        <path d="M96 24 L144 24 L172 48 L156 62 L146 52 L146 98 L94 98 L94 52 L84 62 L68 48 Z" fill="#2F6F5E" stroke="#1E4D40" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M106 24 L120 42 L134 24" fill="none" stroke="#F6D87E" strokeWidth="2.8" />
        <line x1="120" y1="42" x2="120" y2="98" stroke="#F6D87E" strokeWidth="2" strokeDasharray="4 4" />
      </g>
    </SceneSvg>
  ),

  'obj:hat': () => (
    <SceneSvg bg="#F6F0E4">
      <g style={{ transformOrigin: '120px 68px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M84 68 C84 34 156 34 156 68 Z" fill="#C97E2C" />
        <path d="M85 60 L155 60" stroke="#B83B2A" strokeWidth="5" />
        <ellipse cx="120" cy="70" rx="58" ry="10" fill="#E3A446" stroke="#9C6018" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'obj:shoe': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M72 50 L110 50 L134 72 L166 76 C176 78 176 94 164 94 L72 94 Z" fill="#264573" stroke="#182E4F" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="72" y1="88" x2="170" y2="88" stroke="#FFFDF9" strokeWidth="4" />
      </g>
    </SceneSvg>
  ),

  'obj:sock': () => (
    <SceneSvg bg="#F8F1ED">
      <g style={{ transformOrigin: '118px 26px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M104 26 L132 26 L132 68 L154 80 C162 86 154 98 142 94 L104 80 Z" fill="#C95872" stroke="#8C2F46" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="106" y1="36" x2="130" y2="36" stroke="#FFFDF9" strokeWidth="3.5" />
      </g>
    </SceneSvg>
  ),

  'obj:towel': () => (
    <SceneSvg bg="#F4F1E8">
      <line x1="66" y1="28" x2="174" y2="28" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" />
      <g style={{ transformOrigin: '120px 28px', animation: 'hfSway 3.2s ease-in-out infinite' }}>
        <rect x="86" y="28" width="68" height="68" rx="4" fill="#5D92BA" stroke="#2F5F85" strokeWidth="2.5" />
        <line x1="92" y1="82" x2="148" y2="82" stroke="#DCEFF9" strokeWidth="3" />
      </g>
    </SceneSvg>
  ),

  transport: () => (
    <SceneSvg bg="#EBF2F6">
      <line x1="12" y1="88" x2="228" y2="88" stroke="#8A96A3" strokeWidth="4" />
      <g style={{ animation: 'hfTrain 2.6s ease-in-out infinite alternate' }}>
        <path d="M52 54 L164 54 Q188 54 196 76 L196 84 L52 84 Z" fill="#FFFDF9" stroke="#264573" strokeWidth="3" />
        <rect x="64" y="62" width="22" height="11" rx="2" fill="#5D8BB0" />
        <rect x="94" y="62" width="22" height="11" rx="2" fill="#5D8BB0" />
        <rect x="124" y="62" width="22" height="11" rx="2" fill="#5D8BB0" />
        <line x1="54" y1="78" x2="192" y2="78" stroke="#B83B2A" strokeWidth="3" />
      </g>
    </SceneSvg>
  ),

  boat: () => (
    <SceneSvg bg="#E1EFF6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <line x1="120" y1="24" x2="120" y2="76" stroke="#6E4A2F" strokeWidth="3" />
        <polygon points="122,26 164,66 122,66" fill="#FFFDF9" stroke="#B83B2A" strokeWidth="2" />
        <polygon points="118,34 86,66 118,66" fill="#F5E4C8" stroke="#8C6A4A" strokeWidth="1.5" />
        <path d="M72 74 L168 74 L154 90 L86 90 Z" fill="#7A4C2E" />
      </g>
      <path d="M0 90 Q30 84 60 90 T120 90 T180 90 T240 90 L240 120 L0 120 Z" fill="#3B7DA0" />
    </SceneSvg>
  ),

  flight: () => (
    <SceneSvg bg="#DDEEF9">
      <path d="M36 92 C28 92 26 84 32 80 C38 74 54 74 60 82 C68 80 76 86 72 92 Z" fill="#FFFFFF" opacity="0.85" />
      <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
        <path d="M68 62 L176 46 Q190 44 186 52 L168 62 L134 68 L112 92 L102 92 L114 68 L82 70 L66 80 L60 76 L72 64 L58 54 L66 52 Z" fill="#264573" />
        <line x1="88" y1="62" x2="164" y2="52" stroke="#F8D258" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:sword': () => (
    <SceneSvg bg="#F3EFE6">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <polygon points="168,24 162,38 92,86 84,78 154,30" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
        <line x1="80" y1="70" x2="100" y2="90" stroke="#D9A036" strokeWidth="5" strokeLinecap="round" />
        <line x1="72" y1="92" x2="88" y2="80" stroke="#7A4C2E" strokeWidth="7" strokeLinecap="round" />
        <path d="M72 92 Q62 100 58 106" fill="none" stroke="#B83B2A" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:axe': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ transformOrigin: '132px 92px', animation: 'hfSway 2.4s ease-in-out infinite' }}>
        <line x1="132" y1="96" x2="112" y2="26" stroke="#8C5A32" strokeWidth="7" strokeLinecap="round" />
        <path d="M114 34 L76 28 C70 46 72 58 84 68 L120 50 Z" fill="#64748B" stroke="#334155" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'obj:hammer': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ transformOrigin: '132px 94px', animation: 'hfSway 1.8s ease-in-out infinite' }}>
        <line x1="132" y1="94" x2="108" y2="38" stroke="#8C5A32" strokeWidth="7" strokeLinecap="round" />
        <rect x="82" y="24" width="54" height="20" rx="4" transform="rotate(-22 109 34)" fill="#475569" />
      </g>
    </SceneSvg>
  ),

  'obj:nail': () => (
    <SceneSvg bg="#F4F0E8">
      <rect y="88" width="240" height="32" fill="#D4B894" />
      <g style={{ animation: 'hfArrowDown 2s ease-in-out infinite' }}>
        <rect x="102" y="28" width="36" height="8" rx="3" fill="#475569" />
        <polygon points="116,36 124,36 124,78 120,92 116,78" fill="#64748B" />
      </g>
    </SceneSvg>
  ),

  'obj:saw': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfDrift 1.6s ease-in-out infinite' }}>
        <path d="M64 56 L154 44 L154 68 L142 62 L130 70 L118 62 L106 70 L94 62 L82 70 L70 64 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="152" y="42" width="26" height="28" rx="6" fill="#B8532A" stroke="#7A3216" strokeWidth="2.2" />
        <rect x="160" y="49" width="10" height="14" rx="2" fill="#F5EFE5" />
      </g>
    </SceneSvg>
  ),

  'obj:needle': () => (
    <SceneSvg bg="#F6F1EA">
      <path d="M54 88 C68 62 96 98 118 66" fill="none" stroke="#B83B2A" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="80" style={{ animation: 'hfFlowDash 2.2s linear infinite' }} />
      <g style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }}>
        <polygon points="108,74 176,28 114,78" fill="#64748B" stroke="#334155" strokeWidth="1.6" />
        <circle cx="115" cy="72" r="2.2" fill="#F6F1EA" />
      </g>
    </SceneSvg>
  ),

  'obj:thread': () => (
    <SceneSvg bg="#F6F1E8">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="92" y="28" width="56" height="10" rx="3" fill="#8C5A32" />
        <rect x="92" y="82" width="56" height="10" rx="3" fill="#8C5A32" />
        <rect x="100" y="38" width="40" height="44" fill="#B83B2A" />
        {[46, 56, 66, 74].map((y) => <line key={y} x1="100" y1={y} x2="140" y2={y} stroke="#E88A7E" strokeWidth="2.2" />)}
        <path d="M140 72 Q170 76 178 92" fill="none" stroke="#B83B2A" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:net': () => (
    <SceneSvg bg="#EDF3F6">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfBreathe 3.2s ease-in-out infinite' }}>
        <rect x="56" y="24" width="128" height="72" rx="6" fill="none" stroke="#264573" strokeWidth="3.5" />
        {[82, 108, 134, 160].map((x) => <line key={x} x1={x} y1="24" x2={x} y2="96" stroke="#5D8BB0" strokeWidth="2" />)}
        {[42, 60, 78].map((y) => <line key={y} x1="56" y1={y} x2="184" y2={y} stroke="#5D8BB0" strokeWidth="2" />)}
      </g>
    </SceneSvg>
  ),

  'obj:hook': () => (
    <SceneSvg bg="#F4F0E8">
      <g style={{ transformOrigin: '120px 22px', animation: 'hfSway 2.6s ease-in-out infinite' }}>
        <path d="M120 20 L120 68 C120 92 92 92 92 72 C92 64 98 62 102 66" fill="none" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="120" cy="20" r="6" fill="none" stroke="#475569" strokeWidth="3.5" />
      </g>
    </SceneSvg>
  ),

  'obj:lock': () => (
    <SceneSvg bg="#F6F0E4">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M98 54 L98 40 C98 22 142 22 142 40 L142 54" fill="none" stroke="#64748B" strokeWidth="7" strokeLinecap="round" />
        <rect x="86" y="52" width="68" height="48" rx="8" fill="#D9A036" stroke="#9C6B16" strokeWidth="2.8" />
        <circle cx="120" cy="72" r="6" fill="#4A3210" />
        <rect x="117" y="74" width="6" height="12" rx="2" fill="#4A3210" />
      </g>
    </SceneSvg>
  ),

  'obj:key': () => (
    <SceneSvg bg="#F6F0E4">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSway 2.8s ease-in-out infinite' }}>
        <circle cx="84" cy="60" r="18" fill="none" stroke="#D9A036" strokeWidth="7" />
        <line x1="102" y1="60" x2="174" y2="60" stroke="#D9A036" strokeWidth="7" strokeLinecap="round" />
        <line x1="152" y1="60" x2="152" y2="76" stroke="#D9A036" strokeWidth="6" strokeLinecap="round" />
        <line x1="168" y1="60" x2="168" y2="74" stroke="#D9A036" strokeWidth="6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:bell': () => (
    <SceneSvg bg="#FAF3E2">
      <g style={{ transformOrigin: '120px 24px', animation: 'hfWag 1.8s ease-in-out infinite' }}>
        <path d="M120 26 C98 26 90 48 86 78 L154 78 C150 48 142 26 120 26 Z" fill="#E5AE24" stroke="#9C6B16" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="120" cy="84" r="7" fill="#9C6B16" />
      </g>
    </SceneSvg>
  ),

  'obj:drum': () => (
    <SceneSvg bg="#FBF1EC">
      <g style={{ transformOrigin: '120px 68px', animation: 'hfPulse 1.4s ease-in-out infinite' }}>
        <ellipse cx="120" cy="68" rx="44" ry="26" fill="#B83B2A" stroke="#7A2218" strokeWidth="2.8" />
        <ellipse cx="120" cy="52" rx="38" ry="12" fill="#F8E7CE" stroke="#8C5A32" strokeWidth="2.4" />
      </g>
      <line x1="74" y1="24" x2="110" y2="48" stroke="#7A5233" strokeWidth="4" strokeLinecap="round" />
      <line x1="166" y1="24" x2="130" y2="48" stroke="#7A5233" strokeWidth="4" strokeLinecap="round" />
    </SceneSvg>
  ),

  'obj:qin': () => (
    <SceneSvg bg="#F5EFE6">
      <rect x="44" y="42" width="152" height="36" rx="14" fill="#7A4C2E" stroke="#4D2E1A" strokeWidth="2.5" />
      {[50, 56, 62, 68].map((y, i) => (
        <line key={y} x1="56" y1={y} x2="184" y2={y} stroke="#F6D87E" strokeWidth="1.8" style={{ animation: `hfPulse 1.8s ease-in-out ${i * 0.2}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'obj:flute': () => (
    <SceneSvg bg="#F2F4EC">
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <rect x="46" y="54" width="148" height="14" rx="6" fill="#C9A254" stroke="#8C6420" strokeWidth="2.2" />
        {[82, 102, 118, 134, 150, 166].map((x) => <circle key={x} cx={x} cy="61" r="2.8" fill="#4D3612" />)}
      </g>
      <circle cx="170" cy="34" r="4" fill="#7A3E8A" style={{ animation: 'hfSteam 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:fan': () => (
    <SceneSvg bg="#FBF3EC">
      <g style={{ transformOrigin: '120px 92px', animation: 'hfSway 2.4s ease-in-out infinite' }}>
        <path d="M120 92 L58 46 A76 76 0 0 1 182 46 Z" fill="#F2D7B0" stroke="#B83B2A" strokeWidth="2.8" strokeLinejoin="round" />
        <line x1="120" y1="92" x2="88" y2="38" stroke="#8C5A32" strokeWidth="1.8" />
        <line x1="120" y1="92" x2="120" y2="30" stroke="#8C5A32" strokeWidth="1.8" />
        <line x1="120" y1="92" x2="152" y2="38" stroke="#8C5A32" strokeWidth="1.8" />
      </g>
    </SceneSvg>
  ),

  'obj:arrow': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ animation: 'hfArrowRight 1.6s ease-in-out infinite' }}>
        <line x1="56" y1="60" x2="168" y2="60" stroke="#7A5233" strokeWidth="5" strokeLinecap="round" />
        <polygon points="186,60 162,48 162,72" fill="#475569" />
        <polygon points="56,60 44,48 64,48 72,60 64,72 44,72" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'obj:shield': () => (
    <SceneSvg bg="#EEF2F6">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.8s ease-in-out infinite' }}>
        <path d="M120 20 L164 34 L158 72 C154 88 136 98 120 104 C104 98 86 88 82 72 L76 34 Z" fill="#264573" stroke="#D9A036" strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M120 34 L120 88 M94 56 L146 56" stroke="#D9A036" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:flag': () => (
    <SceneSvg bg="#F4F0E8">
      <line x1="80" y1="20" x2="80" y2="104" stroke="#6E4A2F" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M82 26 Q116 18 140 28 T176 26 L176 64 Q152 72 128 62 T82 64 Z" fill="#C2382B" style={{ transformOrigin: '82px 44px', animation: 'hfSway 2.2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:bottle': () => (
    <SceneSvg bg="#EEF4F6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="110" y="18" width="20" height="22" rx="3" fill="#4B8FB3" />
        <path d="M108 38 L132 38 C144 48 148 70 142 96 L98 96 C92 70 96 48 108 38 Z" fill="#5DA3C7" stroke="#2B5B7A" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'obj:can': () => (
    <SceneSvg bg="#F4F1EA">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="92" y="30" width="56" height="66" rx="8" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.8" />
        <ellipse cx="120" cy="30" rx="28" ry="6" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.4" />
        <rect x="94" y="52" width="52" height="22" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'obj:kettle': () => (
    <SceneSvg bg="#F6F0E6">
      <path d="M158 46 Q164 34 158 24" fill="none" stroke="#9B9285" strokeWidth="2.4" strokeLinecap="round" style={{ animation: 'hfSteam 2s ease-in-out infinite' }} />
      <circle cx="116" cy="70" r="28" fill="#8C5A32" stroke="#5A371C" strokeWidth="2.6" />
      <path d="M142 64 L162 48" stroke="#8C5A32" strokeWidth="7" strokeLinecap="round" />
      <path d="M90 58 C72 58 72 82 90 82" fill="none" stroke="#5A371C" strokeWidth="5" />
      <circle cx="116" cy="39" r="5" fill="#5A371C" />
    </SceneSvg>
  ),

  'obj:plate': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfBreathe 3s ease-in-out infinite' }}>
        <ellipse cx="120" cy="64" rx="58" ry="26" fill="#FFFDF9" stroke="#264573" strokeWidth="3" />
        <ellipse cx="120" cy="64" rx="38" ry="15" fill="none" stroke="#9BB8CE" strokeWidth="2.2" />
      </g>
    </SceneSvg>
  ),

  'obj:basin': () => (
    <SceneSvg bg="#EEF4F6">
      <path d="M62 56 L178 56 L166 90 C164 96 76 96 74 90 Z" fill="#4B8FB3" stroke="#265473" strokeWidth="2.6" />
      <ellipse cx="120" cy="56" rx="58" ry="10" fill="#A6D4EB" stroke="#265473" strokeWidth="2.4" />
      <ellipse cx="120" cy="56" rx="28" ry="4" fill="none" stroke="#FFFFFF" strokeWidth="2" style={{ transformOrigin: '120px 56px', animation: 'hfRipple 2.4s ease-out infinite' }} />
    </SceneSvg>
  ),

  'obj:bucket': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ transformOrigin: '120px 30px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M90 44 C90 20 150 20 150 44" fill="none" stroke="#64748B" strokeWidth="3.5" />
        <polygon points="84,44 156,44 146,96 94,96" fill="#B67B48" stroke="#6E4424" strokeWidth="2.6" strokeLinejoin="round" />
        <line x1="88" y1="62" x2="152" y2="62" stroke="#57534E" strokeWidth="3" />
        <line x1="92" y1="80" x2="148" y2="80" stroke="#57534E" strokeWidth="3" />
      </g>
    </SceneSvg>
  ),

  'obj:basket': () => (
    <SceneSvg bg="#F6F0E4">
      <g style={{ transformOrigin: '120px 32px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M90 52 C90 24 150 24 150 52" fill="none" stroke="#8C5A32" strokeWidth="4" />
        <path d="M74 52 L166 52 L154 94 L86 94 Z" fill="#D4A373" stroke="#8C5A32" strokeWidth="3" />
        <line x1="80" y1="68" x2="160" y2="68" stroke="#8C5A32" strokeWidth="2" />
        <line x1="84" y1="82" x2="156" y2="82" stroke="#8C5A32" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'obj:box': () => (
    <SceneSvg bg="#F4EFE6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M104 36 L104 24 L136 24 L136 36" fill="none" stroke="#475569" strokeWidth="4" />
        <rect x="80" y="36" width="80" height="62" rx="8" fill="#264573" stroke="#182E4F" strokeWidth="2.6" />
        <line x1="100" y1="38" x2="100" y2="96" stroke="#D9A036" strokeWidth="3" />
        <line x1="140" y1="38" x2="140" y2="96" stroke="#D9A036" strokeWidth="3" />
      </g>
    </SceneSvg>
  ),

  'obj:cabinet': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfFloat 3.4s ease-in-out infinite' }}>
        <rect x="78" y="22" width="84" height="78" rx="4" fill="#A46D42" stroke="#6E4424" strokeWidth="2.8" />
        <line x1="120" y1="22" x2="120" y2="100" stroke="#6E4424" strokeWidth="2.6" />
        <circle cx="112" cy="60" r="3" fill="#F6D87E" />
        <circle cx="128" cy="60" r="3" fill="#F6D87E" />
      </g>
    </SceneSvg>
  ),

  'obj:stool': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }}>
        <rect x="78" y="48" width="84" height="12" rx="4" fill="#8C5A32" />
        <line x1="92" y1="60" x2="84" y2="96" stroke="#6E4424" strokeWidth="7" strokeLinecap="round" />
        <line x1="148" y1="60" x2="156" y2="96" stroke="#6E4424" strokeWidth="7" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:pillow': () => (
    <SceneSvg bg="#F5F0E8">
      <path d="M68 42 Q120 34 172 42 Q180 62 172 82 Q120 90 68 82 Q60 62 68 42 Z" fill="#FFFDF9" stroke="#9BB8CE" strokeWidth="3" style={{ transformOrigin: '120px 62px', animation: 'hfBreathe 2.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:quilt': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <rect x="66" y="34" width="108" height="58" rx="8" fill="#C95866" stroke="#8C2F3E" strokeWidth="2.6" />
        <path d="M66 56 L174 56 M66 74 L174 74" stroke="#F8D8DC" strokeWidth="3" strokeDasharray="8 6" />
      </g>
    </SceneSvg>
  ),

  'obj:curtain': () => (
    <SceneSvg bg="#EDF3F6">
      <line x1="56" y1="22" x2="184" y2="22" stroke="#7A5233" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M64 24 L106 24 Q100 62 74 96 L64 96 Z" fill="#B83B2A" style={{ transformOrigin: '64px 24px', animation: 'hfSway 3s ease-in-out infinite' }} />
      <path d="M176 24 L134 24 Q140 62 166 96 L176 96 Z" fill="#B83B2A" style={{ transformOrigin: '176px 24px', animation: 'hfSway 3s ease-in-out infinite reverse' }} />
    </SceneSvg>
  ),

  'obj:paper': () => (
    <SceneSvg bg="#EFEAE0">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M80 22 L144 22 L162 40 L162 98 L80 98 Z" fill="#FFFDF9" stroke="#B8AEA0" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="144,22 144,40 162,40" fill="#E6DFD2" stroke="#B8AEA0" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'obj:ink': () => (
    <SceneSvg bg="#F3EFE6">
      <ellipse cx="120" cy="70" rx="52" ry="24" fill="#3B3A38" stroke="#1F1E1C" strokeWidth="3" />
      <ellipse cx="120" cy="70" rx="34" ry="14" fill="#1A1918" />
      <ellipse cx="120" cy="70" rx="18" ry="7" fill="none" stroke="#6B6862" strokeWidth="2" style={{ transformOrigin: '120px 70px', animation: 'hfRipple 2.4s ease-out infinite' }} />
    </SceneSvg>
  ),

  'obj:stamp': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ animation: 'hfArrowDown 2.2s ease-in-out infinite' }}>
        <rect x="104" y="20" width="32" height="44" rx="6" fill="#8C5A32" />
        <rect x="92" y="64" width="56" height="16" rx="3" fill="#B83B2A" />
      </g>
      <rect x="96" y="88" width="48" height="10" rx="2" fill="#B83B2A" opacity="0.35" />
    </SceneSvg>
  ),

  'obj:ticket': () => (
    <SceneSvg bg="#F6F0E4">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <rect x="66" y="36" width="108" height="48" rx="8" fill="#F6D87E" stroke="#B47614" strokeWidth="2.5" />
        <line x1="142" y1="38" x2="142" y2="82" stroke="#B47614" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="82" cy="60" r="5" fill="#F6F0E4" stroke="#B47614" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'obj:pill': () => (
    <SceneSvg bg="#F2F6F4">
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <g transform="rotate(-28 120 60)">
          <rect x="82" y="46" width="38" height="28" rx="14" fill="#C93B2B" />
          <rect x="114" y="46" width="44" height="28" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
        </g>
      </g>
    </SceneSvg>
  ),

  'obj:mask': () => (
    <SceneSvg bg="#EFF5F8">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfBreathe 2.8s ease-in-out infinite' }}>
        <rect x="78" y="42" width="84" height="42" rx="10" fill="#BEE3F8" stroke="#2B6CB0" strokeWidth="2.5" />
        <path d="M78 50 Q58 50 58 62 T78 74 M162 50 Q182 50 182 62 T162 74" fill="none" stroke="#2B6CB0" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'obj:necklace': () => (
    <SceneSvg bg="#F8F2EC">
      <g style={{ transformOrigin: '120px 24px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M74 30 Q120 102 166 30" fill="none" stroke="#D9A036" strokeWidth="3.5" />
        <circle cx="120" cy="70" r="10" fill="#2F6F5E" stroke="#D9A036" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'obj:pearl': () => (
    <SceneSvg bg="#F2EFE8">
      <circle cx="120" cy="60" r="28" fill="#FFFDF9" stroke="#C8C0B4" strokeWidth="2.5" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.8s ease-in-out infinite' }} />
      <circle cx="109" cy="49" r="7" fill="#FFFFFF" opacity="0.9" />
    </SceneSvg>
  ),

  'obj:jade': () => (
    <SceneSvg bg="#EFF5F0">
      <g style={{ transformOrigin: '120px 20px', animation: 'hfSway 3.2s ease-in-out infinite' }}>
        <line x1="120" y1="14" x2="120" y2="30" stroke="#B83B2A" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="120" cy="64" r="32" fill="#4A9472" stroke="#235741" strokeWidth="3" />
        <circle cx="120" cy="64" r="12" fill="#EFF5F0" stroke="#235741" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'obj:pants': () => (
    <SceneSvg bg="#F4F1EA">
      <g style={{ transformOrigin: '120px 24px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <path d="M90 24 L150 24 L156 98 L130 98 L120 56 L110 98 L84 98 Z" fill="#3B5B82" stroke="#1E3552" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'obj:skirt': () => (
    <SceneSvg bg="#FAF1F2">
      <g style={{ transformOrigin: '120px 26px', animation: 'hfSway 2.8s ease-in-out infinite' }}>
        <path d="M98 26 L142 26 L166 94 Q120 102 74 94 Z" fill="#C95872" stroke="#8C2F46" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="112" y1="30" x2="104" y2="94" stroke="#8C2F46" strokeWidth="2" opacity="0.5" />
        <line x1="128" y1="30" x2="136" y2="94" stroke="#8C2F46" strokeWidth="2" opacity="0.5" />
      </g>
    </SceneSvg>
  ),

  'obj:boot': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M92 22 L126 22 L126 68 L162 74 C172 76 172 94 158 94 L92 94 Z" fill="#7A4C2E" stroke="#4D2E1A" strokeWidth="2.6" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'obj:button': () => (
    <SceneSvg bg="#F5F0E6">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="60" r="32" fill="#E3C394" stroke="#8C5A32" strokeWidth="3.5" />
        <circle cx="111" cy="52" r="4" fill="#6E4424" />
        <circle cx="129" cy="52" r="4" fill="#6E4424" />
        <circle cx="111" cy="68" r="4" fill="#6E4424" />
        <circle cx="129" cy="68" r="4" fill="#6E4424" />
      </g>
    </SceneSvg>
  ),

  'obj:pagoda': () => (
    <SceneSvg bg="#F4EFE4">
      <g style={{ animation: 'hfFloat 3.6s ease-in-out infinite' }}>
        <line x1="120" y1="12" x2="120" y2="24" stroke="#B83B2A" strokeWidth="3" />
        <polygon points="120,22 92,42 148,42" fill="#B83B2A" />
        <rect x="102" y="42" width="36" height="14" fill="#FFFDF9" stroke="#7A5233" strokeWidth="2" />
        <polygon points="120,46 84,68 156,68" fill="#B83B2A" />
        <rect x="96" y="68" width="48" height="16" fill="#FFFDF9" stroke="#7A5233" strokeWidth="2" />
        <polygon points="120,72 74,96 166,96" fill="#B83B2A" />
        <rect x="90" y="96" width="60" height="12" fill="#8C5A32" />
      </g>
    </SceneSvg>
  ),

  'obj:temple': () => (
    <SceneSvg bg="#F6EFE3">
      <path d="M46 52 Q120 14 194 52 L182 58 Q120 30 58 58 Z" fill="#D99B26" stroke="#8C5A14" strokeWidth="2" />
      <rect x="74" y="54" width="92" height="44" fill="#FAF6EE" stroke="#8C5A32" strokeWidth="2.2" />
      {[84, 108, 132, 156].map((x) => <rect key={x} x={x - 3} y="54" width="6" height="44" fill="#B83B2A" />)}
      <rect x="64" y="96" width="112" height="8" rx="2" fill="#C4B8A4" style={{ animation: 'hfPulse 3.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:tile': () => (
    <SceneSvg bg="#F2EEE6">
      <g style={{ animation: 'hfFloat 3.4s ease-in-out infinite' }}>
        <path d="M52 52 Q74 36 96 52 T140 52 T184 52" fill="none" stroke="#5D6B76" strokeWidth="8" strokeLinecap="round" />
        <path d="M52 74 Q74 58 96 74 T140 74 T184 74" fill="none" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'obj:pillar': () => (
    <SceneSvg bg="#F5EFE5">
      <rect x="96" y="20" width="48" height="10" rx="3" fill="#C9B496" stroke="#7A5438" strokeWidth="2" />
      <rect x="106" y="30" width="28" height="62" fill="#B83B2A" stroke="#7A2218" strokeWidth="2" />
      <line x1="114" y1="32" x2="114" y2="90" stroke="#E88A7E" strokeWidth="2.5" opacity="0.6" style={{ animation: 'hfGlint 2.8s ease-in-out infinite' }} />
      <rect x="92" y="92" width="56" height="12" rx="3" fill="#C9B496" stroke="#7A5438" strokeWidth="2" />
    </SceneSvg>
  ),

  'obj:well': () => (
    <SceneSvg bg="#F2EFE6">
      <line x1="78" y1="26" x2="162" y2="26" stroke="#7A5233" strokeWidth="5" strokeLinecap="round" />
      <line x1="120" y1="26" x2="120" y2="56" stroke="#8C7E6E" strokeWidth="2.5" />
      <rect x="111" y="46" width="18" height="14" rx="2" fill="#B67B48" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }} />
      <rect x="74" y="64" width="92" height="36" rx="4" fill="#7D8790" stroke="#475569" strokeWidth="2.5" />
    </SceneSvg>
  ),

  'obj:street': () => (
    <SceneSvg bg="#EFEBE2">
      <polygon points="94,28 146,28 188,108 52,108" fill="#8C8984" />
      <rect x="44" y="32" width="42" height="66" fill="#C9B496" />
      <rect x="154" y="32" width="42" height="66" fill="#B8A284" />
      <circle cx="88" cy="48" r="6" fill="#B83B2A" style={{ animation: 'hfSway 2.4s ease-in-out infinite' }} />
      <circle cx="152" cy="48" r="6" fill="#B83B2A" style={{ animation: 'hfSway 2.4s ease-in-out 0.4s infinite' }} />
    </SceneSvg>
  ),

  'obj:shed': () => (
    <SceneSvg bg="#F4EFE6">
      <polygon points="56,48 184,32 184,44 56,60" fill="#2F6F5E" />
      <line x1="74" y1="58" x2="74" y2="98" stroke="#7A5233" strokeWidth="6" strokeLinecap="round" />
      <line x1="166" y1="46" x2="166" y2="98" stroke="#7A5233" strokeWidth="6" strokeLinecap="round" />
      <line x1="48" y1="98" x2="192" y2="98" stroke="#B8AEA0" strokeWidth="3" style={{ animation: 'hfPulse 3.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:wheel': () => (
    <SceneSvg bg="#F5EFE5">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSpinSlow 8s linear infinite' }}>
        <circle cx="120" cy="60" r="36" fill="none" stroke="#7A5233" strokeWidth="7" />
        <circle cx="120" cy="60" r="7" fill="#B83B2A" />
        {[0, 45, 90, 135].map((deg) => (
          <line key={deg} x1="120" y1="26" x2="120" y2="94" stroke="#8C5A32" strokeWidth="3.2" transform={`rotate(${deg} 120 60)`} />
        ))}
      </g>
    </SceneSvg>
  ),

  'obj:track': () => (
    <SceneSvg bg="#F2EFE8">
      <line x1="94" y1="18" x2="62" y2="106" stroke="#475569" strokeWidth="5" />
      <line x1="146" y1="18" x2="178" y2="106" stroke="#475569" strokeWidth="5" />
      {[32, 50, 70, 92].map((y, i) => (
        <line key={y} x1={88 - i * 8} y1={y} x2={152 + i * 8} y2={y} stroke="#8C5A32" strokeWidth="5" strokeLinecap="round" style={{ animation: `hfPulse 2s ease-in-out ${i * 0.2}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'obj:sail': () => (
    <SceneSvg bg="#E4F1F8">
      <line x1="102" y1="20" x2="102" y2="98" stroke="#7A5233" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M104 24 Q166 48 154 88 L104 88 Z" fill="#FFFDF9" stroke="#B83B2A" strokeWidth="2.8" style={{ transformOrigin: '104px 56px', animation: 'hfBreathe 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'obj:oar': () => (
    <SceneSvg bg="#E6F2F8">
      <rect y="84" width="240" height="36" fill="#4B8FB3" />
      <g style={{ transformOrigin: '148px 34px', animation: 'hfSway 2.4s ease-in-out infinite' }}>
        <line x1="156" y1="24" x2="102" y2="78" stroke="#8C5A32" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="90" cy="88" rx="18" ry="8" transform="rotate(-45 90 88)" fill="#B67B48" stroke="#6E4424" strokeWidth="2.4" />
      </g>
    </SceneSvg>
  ),

  'obj:warship': () => (
    <SceneSvg bg="#E4EFF6">
      <g style={{ animation: 'hfDrift 3.2s ease-in-out infinite' }}>
        <rect x="96" y="42" width="38" height="24" fill="#64748B" />
        <rect x="108" y="28" width="10" height="16" fill="#475569" />
        <polygon points="50,66 190,66 172,88 68,88" fill="#475569" />
      </g>
      <rect y="88" width="240" height="32" fill="#2B6A94" />
    </SceneSvg>
  ),

  'obj:sedan': () => (
    <SceneSvg bg="#EEF3F6">
      <line x1="20" y1="92" x2="220" y2="92" stroke="#94A3B8" strokeWidth="3.5" />
      <g style={{ animation: 'hfDrift 2.4s ease-in-out infinite' }}>
        <path d="M64 78 L72 58 L100 44 L148 44 L172 60 L182 78 Z" fill="#264573" />
        <rect x="96" y="50" width="24" height="12" rx="2" fill="#DCEEF7" />
        <rect x="126" y="50" width="24" height="12" rx="2" fill="#DCEEF7" />
        <circle cx="88" cy="82" r="11" fill="#1F1D1A" stroke="#CBD5E1" strokeWidth="3" />
        <circle cx="154" cy="82" r="11" fill="#1F1D1A" stroke="#CBD5E1" strokeWidth="3" />
      </g>
    </SceneSvg>
  ),

  'obj:fork': () => (
    <SceneSvg bg="#F5F0E6">
      <g style={{ transformOrigin: '120px 88px', animation: 'hfSway 2.8s ease-in-out infinite' }}>
        <line x1="120" y1="54" x2="120" y2="98" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
        <path d="M104 24 L104 46 C104 54 136 54 136 46 L136 24 M114 24 L114 48 M126 24 L126 48" fill="none" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  // ==================== 6. NUMBERS, COLORS, DIRECTIONS, POSITIONS & CONTRASTS ====================
  'num:0': makeNumberScene('0'),
  'num:1': makeNumberScene('1', 1),
  'num:2': makeNumberScene('2', 2),
  'num:3': makeNumberScene('3', 3),
  'num:4': makeNumberScene('4', 4),
  'num:5': makeNumberScene('5', 5),
  'num:6': makeNumberScene('6', 6),
  'num:7': makeNumberScene('7', 7),
  'num:8': makeNumberScene('8', 8),
  'num:9': makeNumberScene('9', 9),
  'num:10': makeNumberScene('10', 10),
  'num:100': makeNumberScene('100'),
  'num:1000': makeNumberScene('1,000'),
  'num:10000': makeNumberScene('10,000'),

  'color:red': makeColorScene('#C2382B', '#FBF1EE', '#E59A8F'),
  'color:yellow': makeColorScene('#E5AE24', '#FCF7E6', '#F3D278'),
  'color:blue': makeColorScene('#2B5B9A', '#EEF4FA', '#95B8E0'),
  'color:green': makeColorScene('#2F7D57', '#EDF6F0', '#8DC8A8'),
  'color:black': makeColorScene('#1F1E1C', '#EFECE6', '#6A655E'),
  'color:white': makeColorScene('#FFFFFF', '#E6DFD2', '#AFA595', '#B8AEA0'),
  'color:gray': makeColorScene('#7B7770', '#F3F1ED', '#B5B0A8'),
  'color:purple': makeColorScene('#773A8C', '#F7F0FA', '#C99ED8'),

  'dir:up': makeArrowScene('up'),
  'dir:down': makeArrowScene('down'),
  'dir:left': makeArrowScene('left'),
  'dir:right': makeArrowScene('right'),

  'dir:north': makeCompassScene('N', 0),
  'dir:south': makeCompassScene('S', 180),
  'dir:east': makeCompassScene('E', 90),
  'dir:west': makeCompassScene('W', -90),

  'dir:turn': () => (
    <SceneSvg bg="#F3EFE6">
      <path d="M66 96 L66 64 Q66 36 98 36 L166 36" fill="none" stroke="#B83B2A" strokeWidth="9" strokeLinecap="round" strokeDasharray="160" style={{ animation: 'hfFlowDash 2.2s linear infinite' }} />
      <polygon points="184,36 160,22 160,50" fill="#B83B2A" />
    </SceneSvg>
  ),

  'pos:in': makePositionScene('in'),
  'pos:out': makePositionScene('out'),
  'pos:center': makePositionScene('center'),
  'pos:front': makePositionScene('front'),
  'pos:back': makePositionScene('back'),

  'contrast:big': () => (
    <SceneSvg bg="#F6F0E4">
      <circle cx="88" cy="64" r="34" fill="#B83B2A" style={{ transformOrigin: '88px 64px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
      <circle cx="170" cy="76" r="13" fill="#C8BFB0" />
      <PointerDown x={88} y={22} />
    </SceneSvg>
  ),

  'contrast:small': () => (
    <SceneSvg bg="#F6F0E4">
      <circle cx="88" cy="64" r="34" fill="#C8BFB0" />
      <circle cx="170" cy="76" r="13" fill="#B83B2A" style={{ transformOrigin: '170px 76px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
      <PointerDown x={170} y={54} />
    </SceneSvg>
  ),

  'contrast:tall': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="36" y1="102" x2="204" y2="102" stroke="#A89F91" strokeWidth="3" />
      <rect x="70" y="30" width="28" height="72" rx="6" fill="#B83B2A" />
      <rect x="142" y="66" width="28" height="36" rx="6" fill="#C4BBB0" />
      <PointerDown x={84} y={24} />
    </SceneSvg>
  ),

  'contrast:short': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="36" y1="102" x2="204" y2="102" stroke="#A89F91" strokeWidth="3" />
      <rect x="70" y="30" width="28" height="72" rx="6" fill="#C4BBB0" />
      <rect x="142" y="66" width="28" height="36" rx="6" fill="#B83B2A" />
      <PointerDown x={156} y={58} />
    </SceneSvg>
  ),

  'contrast:long': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="34" y="38" width="172" height="16" rx="8" fill="#2F6F5E" />
      <rect x="34" y="74" width="64" height="16" rx="8" fill="#C4BBB0" />
      <PointerDown x={120} y={30} />
    </SceneSvg>
  ),

  'contrast:shortlen': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="34" y="38" width="172" height="16" rx="8" fill="#C4BBB0" />
      <rect x="34" y="74" width="64" height="16" rx="8" fill="#2F6F5E" />
      <PointerDown x={66} y={66} />
    </SceneSvg>
  ),

  'contrast:wide': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="34" y="38" width="102" height="52" rx="8" fill="#2F6F5E" />
      <rect x="164" y="38" width="32" height="52" rx="6" fill="#C8BFB0" />
      <PointerDown x={85} y={30} />
    </SceneSvg>
  ),

  'contrast:narrow': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="34" y="38" width="102" height="52" rx="8" fill="#C8BFB0" />
      <rect x="164" y="38" width="32" height="52" rx="6" fill="#2F6F5E" />
      <PointerDown x={180} y={30} />
    </SceneSvg>
  ),

  'contrast:thick': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="44" y="36" width="66" height="54" rx="6" fill="#B83B2A" />
      <rect x="138" y="56" width="62" height="12" rx="4" fill="#C8BFB0" />
      <PointerDown x={77} y={28} />
    </SceneSvg>
  ),

  'contrast:thin': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="44" y="36" width="66" height="54" rx="6" fill="#C8BFB0" />
      <rect x="138" y="56" width="62" height="12" rx="4" fill="#B83B2A" />
      <PointerDown x={169} y={48} />
    </SceneSvg>
  ),

  'contrast:coarse': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="46" y1="44" x2="140" y2="44" stroke="#B83B2A" strokeWidth="16" strokeLinecap="round" />
      <line x1="46" y1="82" x2="140" y2="82" stroke="#9B9285" strokeWidth="3" strokeLinecap="round" />
      <polygon points="158,44 174,36 174,52" fill="#B83B2A" style={{ animation: 'hfArrowLeft 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'contrast:fine': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="46" y1="44" x2="140" y2="44" stroke="#C2B9AA" strokeWidth="16" strokeLinecap="round" />
      <line x1="46" y1="82" x2="140" y2="82" stroke="#B83B2A" strokeWidth="3" strokeLinecap="round" />
      <polygon points="158,82 174,74 174,90" fill="#B83B2A" style={{ animation: 'hfArrowLeft 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'contrast:deep': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="42" y="28" width="62" height="72" rx="4" fill="#FFFDF9" stroke="#64748B" strokeWidth="2.5" />
      <rect x="44" y="38" width="58" height="60" fill="#2B5B9A" />
      <rect x="136" y="28" width="62" height="72" rx="4" fill="#FFFDF9" stroke="#64748B" strokeWidth="2.5" />
      <rect x="138" y="80" width="58" height="18" fill="#A6C8E8" />
      <PointerDown x={73} y={22} />
    </SceneSvg>
  ),

  'contrast:shallow': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="42" y="28" width="62" height="72" rx="4" fill="#FFFDF9" stroke="#64748B" strokeWidth="2.5" />
      <rect x="44" y="38" width="58" height="60" fill="#A6C8E8" />
      <rect x="136" y="28" width="62" height="72" rx="4" fill="#FFFDF9" stroke="#64748B" strokeWidth="2.5" />
      <rect x="138" y="80" width="58" height="18" fill="#2B5B9A" />
      <PointerDown x={167} y={22} />
    </SceneSvg>
  ),

  'contrast:fast': () => (
    <SceneSvg bg="#F6F0E4">
      <g>
        <line x1="34" y1="42" x2="72" y2="42" stroke="#B83B2A" strokeWidth="3" strokeDasharray="8 5" style={{ animation: 'hfFlowDash 0.9s linear infinite' }} />
        <circle cx="96" cy="34" r="7" fill="#B83B2A" />
        <path d="M94 42 L86 58 L74 68 M86 58 L102 68" stroke="#B83B2A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
      <g opacity="0.4">
        <ellipse cx="166" cy="84" rx="18" ry="11" fill="#2F6F5E" />
        <circle cx="188" cy="82" r="5.5" fill="#4D8F6B" />
      </g>
      <PointerDown x={96} y={20} />
    </SceneSvg>
  ),

  'contrast:slow': () => (
    <SceneSvg bg="#F6F0E4">
      <g opacity="0.38">
        <line x1="34" y1="42" x2="72" y2="42" stroke="#B83B2A" strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="96" cy="34" r="7" fill="#B83B2A" />
        <path d="M94 42 L86 58 L74 68 M86 58 L102 68" stroke="#B83B2A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
      <g style={{ animation: 'hfDrift 5s ease-in-out infinite' }}>
        <ellipse cx="166" cy="84" rx="18" ry="11" fill="#2F6F5E" />
        <circle cx="188" cy="82" r="5.5" fill="#4D8F6B" />
      </g>
      <PointerDown x={166} y={64} />
    </SceneSvg>
  ),

  'contrast:dark': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="28" y="22" width="84" height="76" rx="8" fill="#FDF2D6" stroke="#D6C8B2" />
      <circle cx="70" cy="60" r="16" fill="#E59A38" />
      <rect x="128" y="22" width="84" height="76" rx="8" fill="#1E2536" stroke="#B83B2A" strokeWidth="3" />
      <path d="M176 44 C162 48 160 72 176 76 C167 70 167 50 176 44 Z" fill="#CBD5E1" />
      <PointerDown x={170} y={18} />
    </SceneSvg>
  ),

  'contrast:bright': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="28" y="22" width="84" height="76" rx="8" fill="#FDF2D6" stroke="#B83B2A" strokeWidth="3" />
      <circle cx="70" cy="60" r="17" fill="#E59A38" style={{ transformOrigin: '70px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
      <rect x="128" y="22" width="84" height="76" rx="8" fill="#1E2536" stroke="#475569" strokeWidth="2" />
      <PointerDown x={70} y={18} />
    </SceneSvg>
  ),

  'contrast:many': () => (
    <SceneSvg bg="#F6F0E4">
      {[[58, 46], [82, 46], [106, 46], [58, 70], [82, 70], [106, 70], [82, 92]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="7.5" fill="#B83B2A" />
      ))}
      <circle cx="174" cy="68" r="7.5" fill="#C4BBB0" />
      <PointerDown x={82} y={32} />
    </SceneSvg>
  ),

  'contrast:few': () => (
    <SceneSvg bg="#F6F0E4">
      {[[58, 46], [82, 46], [106, 46], [58, 70], [82, 70], [106, 70], [82, 92]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="7.5" fill="#C4BBB0" />
      ))}
      <circle cx="174" cy="68" r="7.5" fill="#B83B2A" />
      <PointerDown x={174} y={52} />
    </SceneSvg>
  ),

  'contrast:heavy': () => (
    <SceneSvg bg="#F6F0E4">
      <polygon points="120,96 106,108 134,108" fill="#6E4A2F" />
      <g transform="rotate(-14 120 74)">
        <line x1="58" y1="74" x2="182" y2="74" stroke="#6E4A2F" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="58" y="46" width="32" height="28" rx="4" fill="#B83B2A" />
        <circle cx="172" cy="66" r="8" fill="#C4BBB0" />
      </g>
      <PointerDown x={70} y={44} />
    </SceneSvg>
  ),

  'contrast:light': () => (
    <SceneSvg bg="#F6F0E4">
      <polygon points="120,96 106,108 134,108" fill="#6E4A2F" />
      <g transform="rotate(-14 120 74)">
        <line x1="58" y1="74" x2="182" y2="74" stroke="#6E4A2F" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="58" y="46" width="32" height="28" rx="4" fill="#C4BBB0" />
        <circle cx="172" cy="66" r="8" fill="#2F6F5E" />
      </g>
      <PointerDown x={170} y={40} />
    </SceneSvg>
  ),

  'contrast:far': () => (
    <SceneSvg bg="#F3EFE6">
      <path d="M56 96 L184 36" stroke="#8C8275" strokeWidth="3" strokeDasharray="6 6" />
      <circle cx="56" cy="96" r="8" fill="#C4BBB0" />
      <circle cx="184" cy="36" r="8" fill="#B83B2A" />
      <PointerDown x={184} y={24} />
    </SceneSvg>
  ),

  'contrast:near': () => (
    <SceneSvg bg="#F3EFE6">
      <circle cx="102" cy="64" r="10" fill="#264573" />
      <circle cx="136" cy="64" r="10" fill="#B83B2A" style={{ animation: 'hfArrowLeft 1.8s ease-in-out infinite' }} />
      <PointerDown x={119} y={44} />
    </SceneSvg>
  ),

  'contrast:full': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="46" y="34" width="52" height="64" rx="5" fill="#FFFDF9" stroke="#264573" strokeWidth="2.8" />
      <rect x="48" y="40" width="48" height="56" fill="#3B82A6" />
      <rect x="142" y="34" width="52" height="64" rx="5" fill="#FFFDF9" stroke="#94A3B8" strokeWidth="2.5" />
      <PointerDown x={72} y={26} />
    </SceneSvg>
  ),

  'contrast:empty': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="46" y="34" width="52" height="64" rx="5" fill="#FFFDF9" stroke="#94A3B8" strokeWidth="2.5" />
      <rect x="48" y="40" width="48" height="56" fill="#A6C8E8" />
      <rect x="142" y="34" width="52" height="64" rx="5" fill="#FFFDF9" stroke="#B83B2A" strokeWidth="2.8" />
      <PointerDown x={168} y={26} />
    </SceneSvg>
  ),

  'contrast:hot': () => (
    <SceneSvg bg="#FBF0E8">
      <rect x="112" y="20" width="16" height="66" rx="8" fill="#FFFDF9" stroke="#8C5A32" strokeWidth="2.5" />
      <rect x="116" y="30" width="8" height="54" rx="4" fill="#C93326" />
      <circle cx="120" cy="86" r="14" fill="#C93326" style={{ transformOrigin: '120px 86px', animation: 'hfPulse 1.8s ease-in-out infinite' }} />
      <path d="M148 56 Q144 44 150 32 M162 56 Q158 44 164 32" fill="none" stroke="#D95338" strokeWidth="2.6" strokeLinecap="round" style={{ animation: 'hfSteam 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'contrast:cold': () => (
    <SceneSvg bg="#E8F2F8">
      <rect x="112" y="20" width="16" height="66" rx="8" fill="#FFFDF9" stroke="#4B7B9E" strokeWidth="2.5" />
      <rect x="116" y="66" width="8" height="20" rx="4" fill="#2B6CB0" />
      <circle cx="120" cy="86" r="14" fill="#2B6CB0" style={{ transformOrigin: '120px 86px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
      <path d="M156 38 L156 54 M148 46 L164 46" stroke="#3B82A6" strokeWidth="2.6" strokeLinecap="round" style={{ animation: 'hfTwinkle 2.2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'contrast:wet': () => (
    <SceneSvg bg="#E9F3F8">
      <rect x="64" y="42" width="112" height="44" rx="8" fill="#5D92BA" stroke="#265473" strokeWidth="2.5" />
      {[88, 120, 152].map((x, i) => (
        <path key={x} d={`M${x} 76 C${x} 76 ${x - 6} 88 ${x - 6} 92 C${x - 6} 96 ${x - 3} 99 ${x} 99 C${x + 3} 99 ${x + 6} 96 ${x + 6} 92 C${x + 6} 88 ${x} 76 ${x} 76 Z`} fill="#2B6CB0" style={{ animation: `hfFall 1.7s ease-in ${i * 0.35}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'contrast:flat': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="44" y1="68" x2="196" y2="68" stroke="#2F6F5E" strokeWidth="7" strokeLinecap="round" />
      <circle cx="120" cy="56" r="9" fill="#B83B2A" style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'contrast:tilt': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="48" y1="88" x2="192" y2="38" stroke="#B83B2A" strokeWidth="7" strokeLinecap="round" style={{ transformOrigin: '120px 63px', animation: 'hfSway 2.8s ease-in-out infinite' }} />
      <line x1="44" y1="92" x2="196" y2="92" stroke="#C4BBB0" strokeWidth="2.5" strokeDasharray="5 5" />
    </SceneSvg>
  ),

  'contrast:straight': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="46" y1="60" x2="180" y2="60" stroke="#264573" strokeWidth="8" strokeLinecap="round" strokeDasharray="150" style={{ animation: 'hfFlowDash 2s linear infinite' }} />
      <polygon points="196,60 174,48 174,72" fill="#264573" />
    </SceneSvg>
  ),

  'contrast:convex': () => (
    <SceneSvg bg="#F6F0E4">
      <path d="M56 90 L56 62 L94 62 L94 34 L146 34 L146 62 L184 62 L184 90 Z" fill="#B83B2A" style={{ transformOrigin: '120px 90px', animation: 'hfBreathe 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'contrast:concave': () => (
    <SceneSvg bg="#F6F0E4">
      <path d="M56 90 L56 36 L94 36 L94 66 L146 66 L146 36 L184 36 L184 90 Z" fill="#264573" style={{ transformOrigin: '120px 90px', animation: 'hfBreathe 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'contrast:sharp': () => (
    <SceneSvg bg="#F6F0E4">
      <polygon points="120,20 82,96 158,96" fill="#264573" />
      <polygon points="120,16 123,24 131,27 123,30 120,38 117,30 109,27 117,24" fill="#E5AE24" style={{ transformOrigin: '120px 27px', animation: 'hfTwinkle 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'contrast:horiz': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="46" y1="60" x2="194" y2="60" stroke="#B83B2A" strokeWidth="10" strokeLinecap="round" strokeDasharray="160" style={{ animation: 'hfFlowDash 1.8s linear infinite' }} />
    </SceneSvg>
  ),

  'contrast:vert': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="120" y1="20" x2="120" y2="100" stroke="#264573" strokeWidth="10" strokeLinecap="round" strokeDasharray="90" style={{ animation: 'hfFlowDash 1.8s linear infinite' }} />
    </SceneSvg>
  ),

  'math:half': () => (
    <SceneSvg bg="#F7F1E5">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M114 26 A34 34 0 0 0 114 94 Z" fill="#D44D32" />
        <path d="M126 26 A34 34 0 0 1 126 94 Z" fill="#F2C894" stroke="#D44D32" strokeWidth="2.5" />
        <line x1="120" y1="16" x2="120" y2="104" stroke="#264573" strokeWidth="2.5" strokeDasharray="5 4" />
      </g>
    </SceneSvg>
  ),

  'math:circle': () => (
    <SceneSvg bg="#F7F1E5">
      <circle cx="120" cy="60" r="34" fill="none" stroke="#B83B2A" strokeWidth="6" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'math:square': () => (
    <SceneSvg bg="#F7F1E5">
      <rect x="86" y="26" width="68" height="68" rx="4" fill="none" stroke="#264573" strokeWidth="6" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'math:plus': () => (
    <SceneSvg bg="#F7F1E5">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
        <circle cx="120" cy="60" r="36" fill="#FFFDF9" stroke="#2F6F5E" strokeWidth="3" />
        <line x1="120" y1="38" x2="120" y2="82" stroke="#2F6F5E" strokeWidth="7" strokeLinecap="round" />
        <line x1="98" y1="60" x2="142" y2="60" stroke="#2F6F5E" strokeWidth="7" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'math:minus': () => (
    <SceneSvg bg="#F7F1E5">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
        <circle cx="120" cy="60" r="36" fill="#FFFDF9" stroke="#B83B2A" strokeWidth="3" />
        <line x1="98" y1="60" x2="142" y2="60" stroke="#B83B2A" strokeWidth="7" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'math:stack': () => (
    <SceneSvg bg="#F7F1E5">
      <rect x="74" y="76" width="92" height="16" rx="4" fill="#8C5A32" />
      <rect x="74" y="54" width="92" height="16" rx="4" fill="#2F6F5E" />
      <rect x="74" y="32" width="92" height="16" rx="4" fill="#B83B2A" style={{ animation: 'hfFloat 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:spin': () => (
    <SceneSvg bg="#F5F0E6">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSpinSlow 4.5s linear infinite' }}>
        <path d="M120 26 A34 34 0 1 1 86 60" fill="none" stroke="#264573" strokeWidth="6" strokeLinecap="round" />
        <polygon points="120,16 134,26 120,36" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  clock: () => (
    <SceneSvg bg="#F4EFE4">
      <circle cx="120" cy="60" r="38" fill="#FFFDF9" stroke="#264573" strokeWidth="4" />
      <circle cx="120" cy="60" r="3" fill="#B83B2A" />
      <line x1="120" y1="60" x2="120" y2="34" stroke="#1F1D1A" strokeWidth="3" strokeLinecap="round" />
      <line x1="120" y1="60" x2="142" y2="66" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" style={{ transformOrigin: '120px 60px', animation: 'hfSpinSlow 14s linear infinite' }} />
    </SceneSvg>
  ),

  music: () => (
    <SceneSvg bg="#F6F0FA">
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
    </SceneSvg>
  ),

  money: () => (
    <SceneSvg bg="#FAF2DE">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="60" r="36" fill="#D9A036" stroke="#9C6B16" strokeWidth="4" />
        <circle cx="120" cy="60" r="28" fill="none" stroke="#F6DC8C" strokeWidth="2" />
        <rect x="109" y="49" width="22" height="22" fill="#FAF2DE" stroke="#9C6B16" strokeWidth="3" />
      </g>
    </SceneSvg>
  ),

  health: () => (
    <SceneSvg bg="#EEF7F2">
      <circle cx="120" cy="60" r="34" fill="#FFFFFF" stroke="#2F6F5E" strokeWidth="3" />
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.2s ease-in-out infinite' }}>
        <rect x="113" y="40" width="14" height="40" rx="3" fill="#2F6F5E" />
        <rect x="100" y="53" width="40" height="14" rx="3" fill="#2F6F5E" />
      </g>
      <path d="M24 64 L64 64 L74 46 L84 78 L92 64" fill="none" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M148 64 L158 64 L168 48 L178 76 L186 64 L216 64" fill="none" stroke="#B83B2A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </SceneSvg>
  ),

  fu: ({ hideChar }) => (
    <SceneSvg bg="#F9EFE3">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 3.2s ease-in-out infinite' }}>
        <rect x="82" y="22" width="76" height="76" rx="6" transform="rotate(45 120 60)" fill="#B83B2A" stroke="#E5B75B" strokeWidth="3" />
        {!hideChar && (
          <text x="120" y="72" textAnchor="middle" fontFamily="'Kaiti SC','STKaiti',serif" fontSize="38" fontWeight="700" fill="#FBE5A2">
            福
          </text>
        )}
        {hideChar && <circle cx="120" cy="60" r="14" fill="none" stroke="#FBE5A2" strokeWidth="2.5" strokeDasharray="4 4" />}
      </g>
    </SceneSvg>
  ),
};
