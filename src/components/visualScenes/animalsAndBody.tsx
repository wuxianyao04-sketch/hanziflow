import { SceneSvg, type SceneRenderer } from './primitives';

/**
 * Category 3 & 4: Distinct Anatomical Animals, Body Close-ups, Human Roles,
 * Expressions & Concrete Actions (127 distinct animated scenes)
 */
export const ANIMALS_AND_BODY_SCENES: Record<string, SceneRenderer> = {
  // ==================== 3. DISTINCT ANATOMICAL ANIMALS (39) ====================
  'animal:horse': () => (
    <SceneSvg bg="#F4F1E6">
      <rect y="96" width="240" height="24" fill="#C9D4B4" />
      <g style={{ animation: 'hfDrift 2.8s ease-in-out infinite' }}>
        <ellipse cx="114" cy="68" rx="32" ry="15" fill="#8C522B" />
        <path d="M138 62 L152 34 L168 40 L164 49 L152 47 L146 68 Z" fill="#8C522B" />
        <polygon points="150,35 154,24 159,35" fill="#6E3E1E" />
        <path d="M140 54 Q134 40 146 33" fill="none" stroke="#3D2414" strokeWidth="5" strokeLinecap="round" />
        <circle cx="157" cy="39" r="2" fill="#FFFDF9" />
        <line x1="92" y1="78" x2="88" y2="98" stroke="#6E3E1E" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="104" y1="80" x2="104" y2="98" stroke="#6E3E1E" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="126" y1="80" x2="128" y2="98" stroke="#6E3E1E" strokeWidth="4.2" strokeLinecap="round" />
        <line x1="138" y1="78" x2="144" y2="98" stroke="#6E3E1E" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M82 64 Q66 68 70 86" fill="none" stroke="#3D2414" strokeWidth="4.5" strokeLinecap="round" style={{ transformOrigin: '82px 64px', animation: 'hfWag 2.2s ease-in-out infinite' }} />
      </g>
    </SceneSvg>
  ),

  'animal:cow': () => (
    <SceneSvg bg="#F3F2E7">
      <rect y="96" width="240" height="24" fill="#C4D4AE" />
      <g style={{ animation: 'hfDrift 3.6s ease-in-out infinite' }}>
        <rect x="80" y="50" width="66" height="34" rx="14" fill="#7D5234" />
        <rect x="136" y="42" width="28" height="26" rx="8" fill="#7D5234" />
        <ellipse cx="160" cy="60" rx="8" ry="6" fill="#E3B398" />
        <path d="M140 42 C134 28 144 24 148 34 M156 42 C164 28 156 24 152 34" fill="none" stroke="#E7DFCE" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="150" cy="50" r="2.2" fill="#1F1D1A" />
        {[90, 104, 126, 138].map((x) => <line key={x} x1={x} y1="82" x2={x} y2="99" stroke="#5A3921" strokeWidth="5" strokeLinecap="round" />)}
      </g>
    </SceneSvg>
  ),

  'animal:sheep': () => (
    <SceneSvg bg="#F2F4EA">
      <rect y="96" width="240" height="24" fill="#BDD2A8" />
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        {[96, 110, 128, 140].map((x) => <line key={x} x1={x} y1="80" x2={x} y2="98" stroke="#4A453F" strokeWidth="4" strokeLinecap="round" />)}
        <circle cx="96" cy="64" r="16" fill="#FFFDF9" stroke="#D1C9BA" strokeWidth="2" />
        <circle cx="116" cy="58" r="19" fill="#FFFDF9" stroke="#D1C9BA" strokeWidth="2" />
        <circle cx="136" cy="64" r="16" fill="#FFFDF9" stroke="#D1C9BA" strokeWidth="2" />
        <circle cx="116" cy="70" r="16" fill="#FFFDF9" />
        <ellipse cx="154" cy="56" rx="12" ry="10" fill="#4A453F" />
        <path d="M148 48 C142 36 154 34 156 44" fill="none" stroke="#C8B696" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="158" cy="54" r="2" fill="#FFFDF9" />
      </g>
    </SceneSvg>
  ),

  'animal:pig': () => (
    <SceneSvg bg="#FAF1EE">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <ellipse cx="116" cy="66" rx="34" ry="22" fill="#F2A7B0" stroke="#C97480" strokeWidth="2.4" />
        <circle cx="148" cy="58" r="16" fill="#F2A7B0" stroke="#C97480" strokeWidth="2.4" />
        <polygon points="140,45 144,34 152,44" fill="#E38A96" />
        <ellipse cx="164" cy="62" rx="7" ry="6" fill="#E38A96" stroke="#B85C68" strokeWidth="1.8" />
        <circle cx="162" cy="62" r="1.4" fill="#6E2E37" />
        <circle cx="166" cy="62" r="1.4" fill="#6E2E37" />
        <circle cx="152" cy="54" r="2.2" fill="#1F1D1A" />
        <path d="M82 64 C72 60 72 50 78 52 C82 54 78 60 74 58" fill="none" stroke="#C97480" strokeWidth="3" strokeLinecap="round" />
        <line x1="96" y1="84" x2="96" y2="98" stroke="#C97480" strokeWidth="5" strokeLinecap="round" />
        <line x1="132" y1="84" x2="132" y2="98" stroke="#C97480" strokeWidth="5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:dog': () => (
    <SceneSvg bg="#F5F0E6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <ellipse cx="114" cy="70" rx="30" ry="16" fill="#B57E4C" />
        <circle cx="146" cy="52" r="15" fill="#B57E4C" />
        <ellipse cx="162" cy="55" rx="9" ry="6" fill="#C99666" />
        <ellipse cx="137" cy="56" rx="5.5" ry="12" fill="#7A4C26" />
        <circle cx="152" cy="49" r="2.4" fill="#1F1D1A" />
        <circle cx="168" cy="53" r="3" fill="#1F1D1A" />
        <rect x="132" y="61" width="16" height="5" rx="2.5" fill="#B83B2A" />
        <path d="M84 64 Q72 48 79 38" fill="none" stroke="#7A4C26" strokeWidth="4.5" strokeLinecap="round" style={{ transformOrigin: '84px 64px', animation: 'hfWag 1.2s ease-in-out infinite' }} />
        <line x1="94" y1="82" x2="94" y2="100" stroke="#7A4C26" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="132" y1="82" x2="132" y2="100" stroke="#7A4C26" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:cat': () => (
    <SceneSvg bg="#F8F2E8">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="64" r="25" fill="#E89D5C" stroke="#B56D34" strokeWidth="2.2" />
        <polygon points="97,49 95,24 114,41" fill="#D97843" />
        <polygon points="143,49 145,24 126,41" fill="#D97843" />
        <circle cx="110" cy="60" r="3.2" fill="#1F1D1A" />
        <circle cx="130" cy="60" r="3.2" fill="#1F1D1A" />
        <polygon points="120,66 116,70 124,70" fill="#B83B2A" />
        <path d="M114 74 Q120 79 126 74" fill="none" stroke="#6B4226" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="80" y1="62" x2="100" y2="65" stroke="#6B4F3A" strokeWidth="2" strokeLinecap="round" />
        <line x1="80" y1="70" x2="100" y2="69" stroke="#6B4F3A" strokeWidth="2" strokeLinecap="round" />
        <line x1="160" y1="62" x2="140" y2="65" stroke="#6B4F3A" strokeWidth="2" strokeLinecap="round" />
        <line x1="160" y1="70" x2="140" y2="69" stroke="#6B4F3A" strokeWidth="2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:rabbit': () => (
    <SceneSvg bg="#F6F1EA">
      <g style={{ animation: 'hfHop 2.2s ease-in-out infinite' }}>
        <ellipse cx="109" cy="34" rx="6.5" ry="19" fill="#FFFDF9" stroke="#C9BEB0" strokeWidth="2.2" />
        <ellipse cx="109" cy="35" rx="3" ry="12" fill="#F2B3BA" />
        <ellipse cx="131" cy="34" rx="6.5" ry="19" fill="#FFFDF9" stroke="#C9BEB0" strokeWidth="2.2" />
        <ellipse cx="131" cy="35" rx="3" ry="12" fill="#F2B3BA" />
        <circle cx="120" cy="70" r="24" fill="#FFFDF9" stroke="#C9BEB0" strokeWidth="2.4" />
        <circle cx="111" cy="66" r="3" fill="#C4382A" />
        <circle cx="129" cy="66" r="3" fill="#C4382A" />
        <polygon points="120,72 117,76 123,76" fill="#E5989B" />
      </g>
    </SceneSvg>
  ),

  'animal:tiger': () => (
    <SceneSvg bg="#F9F1E2">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="96" cy="40" r="9" fill="#E39224" stroke="#241F1B" strokeWidth="2.4" />
        <circle cx="144" cy="40" r="9" fill="#E39224" stroke="#241F1B" strokeWidth="2.4" />
        <circle cx="120" cy="64" r="28" fill="#E39224" stroke="#9A5B10" strokeWidth="2.4" />
        <ellipse cx="120" cy="74" rx="14" ry="10" fill="#FBEBD0" />
        <path d="M110 44 L130 44 M112 50 L128 50 M120 42 L120 53" stroke="#241F1B" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M94 58 L104 60 M94 67 L104 67 M146 58 L136 60 M146 67 L136 67" stroke="#241F1B" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="110" cy="60" r="3" fill="#1F1D1A" />
        <circle cx="130" cy="60" r="3" fill="#1F1D1A" />
        <polygon points="120,68 115,73 125,73" fill="#8C271B" />
      </g>
    </SceneSvg>
  ),

  'animal:deer': () => (
    <SceneSvg bg="#F2F2E6">
      <rect y="96" width="240" height="24" fill="#C4D4AE" />
      <g style={{ animation: 'hfDrift 3.2s ease-in-out infinite' }}>
        <ellipse cx="114" cy="68" rx="28" ry="14" fill="#B67B48" />
        <circle cx="106" cy="64" r="2.6" fill="#F8E7CE" />
        <circle cx="118" cy="62" r="2.6" fill="#F8E7CE" />
        <circle cx="114" cy="70" r="2.2" fill="#F8E7CE" />
        <path d="M136 64 L146 42 L156 44 L148 68 Z" fill="#B67B48" />
        <ellipse cx="156" cy="43" rx="11" ry="8" fill="#B67B48" />
        <path d="M150 36 L146 18 M148 26 L138 22 M156 36 L162 18 M159 26 L169 22" stroke="#6E4424" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="159" cy="42" r="2" fill="#1F1D1A" />
        {[96, 106, 126, 136].map((x) => <line key={x} x1={x} y1="78" x2={x} y2="99" stroke="#8C5A32" strokeWidth="3.2" strokeLinecap="round" />)}
      </g>
    </SceneSvg>
  ),

  'animal:monkey': () => (
    <SceneSvg bg="#F7F1E5">
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <circle cx="92" cy="58" r="10" fill="#8C5A32" />
        <circle cx="92" cy="58" r="5" fill="#F2CDA6" />
        <circle cx="148" cy="58" r="10" fill="#8C5A32" />
        <circle cx="148" cy="58" r="5" fill="#F2CDA6" />
        <circle cx="120" cy="60" r="26" fill="#8C5A32" />
        <circle cx="111" cy="55" r="11" fill="#F2CDA6" />
        <circle cx="129" cy="55" r="11" fill="#F2CDA6" />
        <ellipse cx="120" cy="70" rx="18" ry="12" fill="#F2CDA6" />
        <circle cx="112" cy="54" r="2.8" fill="#1F1D1A" />
        <circle cx="128" cy="54" r="2.8" fill="#1F1D1A" />
        <path d="M110 70 Q120 78 130 70" fill="none" stroke="#6E4424" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:wolf': () => (
    <SceneSvg bg="#ECEFE9">
      <g style={{ animation: 'hfDrift 3s ease-in-out infinite' }}>
        <ellipse cx="112" cy="68" rx="30" ry="14" fill="#6E747A" />
        <path d="M136 58 L152 40 L174 49 L170 57 L148 64 Z" fill="#6E747A" />
        <polygon points="145,44 148,26 156,41" fill="#4C5258" />
        <polygon points="154,43 160,28 164,44" fill="#5D646B" />
        <circle cx="156" cy="48" r="2.2" fill="#F4D35E" />
        <circle cx="173" cy="51" r="2.6" fill="#1F1D1A" />
        <path d="M84 66 Q62 72 68 88" fill="none" stroke="#555C63" strokeWidth="7" strokeLinecap="round" />
        {[94, 106, 126, 138].map((x) => <line key={x} x1={x} y1="78" x2={x} y2="99" stroke="#4C5258" strokeWidth="4" strokeLinecap="round" />)}
      </g>
    </SceneSvg>
  ),

  bird: () => (
    <SceneSvg bg="#E6F1F6">
      <g style={{ transformOrigin: '120px 56px', animation: 'hfFlap 1.6s ease-in-out infinite' }}>
        <path d="M72 64 Q96 36 120 56 Q144 36 168 64 Q142 54 120 66 Q98 54 72 64 Z" fill="#264573" />
      </g>
      <g style={{ transformOrigin: '176px 32px', animation: 'hfFlap 1.9s ease-in-out 0.4s infinite' }}>
        <path d="M148 34 Q162 20 176 32 Q190 20 202 34 Q188 28 176 36 Q164 28 148 34 Z" fill="#5A7C9E" />
      </g>
    </SceneSvg>
  ),

  'animal:chicken': () => (
    <SceneSvg bg="#F8F3E6">
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <path d="M88 62 Q74 44 82 38 Q92 44 96 58" fill="#B83B2A" />
        <ellipse cx="116" cy="68" rx="26" ry="20" fill="#FFFDF9" stroke="#C8B9A2" strokeWidth="2.4" />
        <circle cx="142" cy="48" r="12" fill="#FFFDF9" stroke="#C8B9A2" strokeWidth="2.4" />
        <path d="M134 38 C134 30 142 30 142 36 C144 30 150 32 148 38 Z" fill="#C93326" />
        <polygon points="154,48 164,51 154,54" fill="#E59B2C" />
        <circle cx="146" cy="46" r="2.2" fill="#1F1D1A" />
        <path d="M108 66 Q120 60 128 72 Q114 78 108 66 Z" fill="#E8DFCE" />
        <line x1="110" y1="88" x2="110" y2="100" stroke="#D98A1C" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="124" y1="88" x2="124" y2="100" stroke="#D98A1C" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:duck': () => (
    <SceneSvg bg="#E7F3F8">
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <path d="M84 72 C84 56 144 56 148 74 C146 84 94 86 84 72 Z" fill="#EFC035" stroke="#B68B12" strokeWidth="2.2" />
        <path d="M134 62 L138 42" stroke="#EFC035" strokeWidth="10" strokeLinecap="round" />
        <circle cx="142" cy="38" r="12" fill="#EFC035" stroke="#B68B12" strokeWidth="2" />
        <path d="M153 38 L168 41 C169 44 164 46 153 44 Z" fill="#D96B27" />
        <circle cx="146" cy="36" r="2.2" fill="#1F1D1A" />
      </g>
      <path d="M0 84 Q30 78 60 84 T120 84 T180 84 T240 84 L240 120 L0 120 Z" fill="#4B8FB3" opacity="0.88" />
    </SceneSvg>
  ),

  'animal:fish': () => (
    <SceneSvg bg="#E2F1F8">
      <circle cx="66" cy="46" r="4" fill="#FFFFFF" opacity="0.8" style={{ animation: 'hfSteam 2.2s ease-in-out infinite' }} />
      <circle cx="76" cy="34" r="3" fill="#FFFFFF" opacity="0.8" style={{ animation: 'hfSteam 2.2s ease-in-out 0.6s infinite' }} />
      <g style={{ animation: 'hfDrift 2.8s ease-in-out infinite' }}>
        <ellipse cx="114" cy="62" rx="34" ry="18" fill="#D95B3D" />
        <polygon points="146,62 174,42 170,62 174,82" fill="#C4462B" />
        <path d="M108 44 Q122 32 130 46" fill="#E87D5E" />
        <circle cx="94" cy="58" r="3.4" fill="#1F1D1A" />
        <circle cx="93" cy="57" r="1.2" fill="#FFFFFF" />
      </g>
    </SceneSvg>
  ),

  'animal:frog': () => (
    <SceneSvg bg="#EAF4EC">
      <ellipse cx="120" cy="96" rx="54" ry="10" fill="#5D9E72" opacity="0.45" />
      <g style={{ animation: 'hfHop 2.2s ease-in-out infinite' }}>
        <ellipse cx="120" cy="70" rx="30" ry="20" fill="#469156" />
        <ellipse cx="120" cy="76" rx="18" ry="10" fill="#CBE6B8" />
        <circle cx="102" cy="48" r="10" fill="#469156" />
        <circle cx="138" cy="48" r="10" fill="#469156" />
        <circle cx="102" cy="47" r="5" fill="#FFFDF9" />
        <circle cx="138" cy="47" r="5" fill="#FFFDF9" />
        <circle cx="102" cy="47" r="2.6" fill="#1F1D1A" />
        <circle cx="138" cy="47" r="2.6" fill="#1F1D1A" />
        <path d="M106 66 Q120 74 134 66" fill="none" stroke="#245430" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:bug': () => (
    <SceneSvg bg="#F3F4EA">
      <path d="M40 86 Q120 78 200 86" fill="none" stroke="#8C9C74" strokeWidth="4" strokeLinecap="round" />
      <g style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }}>
        <circle cx="84" cy="74" r="11" fill="#5D9E5C" />
        <circle cx="102" cy="68" r="12" fill="#4A8A4B" />
        <circle cx="122" cy="72" r="12" fill="#5D9E5C" />
        <circle cx="142" cy="68" r="13" fill="#3D7840" />
        <circle cx="148" cy="65" r="2.2" fill="#FFFDF9" />
        <path d="M148 56 Q154 44 160 46 M142 56 Q144 44 138 46" fill="none" stroke="#2D5730" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:bee': () => (
    <SceneSvg bg="#FAF5E6">
      <g style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }}>
        <g style={{ transformOrigin: '120px 54px', animation: 'hfFlap 0.45s ease-in-out infinite' }}>
          <ellipse cx="108" cy="42" rx="14" ry="18" transform="rotate(-24 108 42)" fill="#E3F2FA" stroke="#8FB4C9" strokeWidth="2" opacity="0.88" />
          <ellipse cx="130" cy="42" rx="14" ry="18" transform="rotate(24 130 42)" fill="#E3F2FA" stroke="#8FB4C9" strokeWidth="2" opacity="0.88" />
        </g>
        <ellipse cx="120" cy="66" rx="28" ry="16" fill="#EAB324" stroke="#26231F" strokeWidth="2.5" />
        <line x1="108" y1="51" x2="108" y2="81" stroke="#26231F" strokeWidth="5" />
        <line x1="122" y1="50" x2="122" y2="82" stroke="#26231F" strokeWidth="5" />
        <circle cx="138" cy="63" r="2.6" fill="#26231F" />
        <polygon points="92,66 82,66 92,70" fill="#26231F" />
      </g>
    </SceneSvg>
  ),

  'animal:dragon': () => (
    <SceneSvg bg="#FBF2E8">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M44 76 C68 38 96 40 112 66 C126 90 152 88 168 54" fill="none" stroke="#B83B2A" strokeWidth="12" strokeLinecap="round" />
        <path d="M44 76 C68 38 96 40 112 66 C126 90 152 88 168 54" fill="none" stroke="#EAB742" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" />
        <circle cx="174" cy="48" r="12" fill="#B83B2A" />
        <path d="M168 38 L164 26 M178 38 L184 26" stroke="#EAB742" strokeWidth="3" strokeLinecap="round" />
        <path d="M184 52 Q198 48 202 56 M184 56 Q196 62 200 68" fill="none" stroke="#EAB742" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="178" cy="46" r="2.2" fill="#FFFDF9" />
      </g>
    </SceneSvg>
  ),

  'animal:shell': () => (
    <SceneSvg bg="#F2F0E8">
      <g style={{ transformOrigin: '120px 88px', animation: 'hfBreathe 3s ease-in-out infinite' }}>
        <path d="M74 84 C68 40 172 40 166 84 L138 98 L102 98 Z" fill="#F2C29B" stroke="#A65E3F" strokeWidth="2.8" strokeLinejoin="round" />
        <line x1="120" y1="96" x2="120" y2="48" stroke="#A65E3F" strokeWidth="2.2" />
        <line x1="112" y1="96" x2="96" y2="54" stroke="#A65E3F" strokeWidth="2" />
        <line x1="128" y1="96" x2="144" y2="54" stroke="#A65E3F" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'animal:elephant': () => (
    <SceneSvg bg="#F2F1EA">
      <g style={{ animation: 'hfDrift 3.6s ease-in-out infinite' }}>
        <rect x="78" y="42" width="66" height="44" rx="18" fill="#7D8790" />
        <circle cx="146" cy="52" r="18" fill="#7D8790" />
        <ellipse cx="134" cy="54" rx="12" ry="16" fill="#95A0AA" />
        <path d="M162 56 Q178 66 172 86 Q168 92 162 86" fill="none" stroke="#7D8790" strokeWidth="9" strokeLinecap="round" />
        <path d="M156 64 Q168 68 172 62" fill="none" stroke="#FFFDF9" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="152" cy="48" r="2.2" fill="#1F1D1A" />
        <rect x="86" y="78" width="12" height="22" rx="4" fill="#68727B" />
        <rect x="124" y="78" width="12" height="22" rx="4" fill="#68727B" />
      </g>
    </SceneSvg>
  ),

  'animal:panda': () => (
    <SceneSvg bg="#F1F4EC">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="94" cy="36" r="10" fill="#23211E" />
        <circle cx="146" cy="36" r="10" fill="#23211E" />
        <circle cx="120" cy="62" r="28" fill="#FFFDF9" stroke="#23211E" strokeWidth="2.6" />
        <ellipse cx="108" cy="58" rx="8" ry="10" transform="rotate(-18 108 58)" fill="#23211E" />
        <ellipse cx="132" cy="58" rx="8" ry="10" transform="rotate(18 132 58)" fill="#23211E" />
        <circle cx="109" cy="56" r="2.2" fill="#FFFDF9" />
        <circle cx="131" cy="56" r="2.2" fill="#FFFDF9" />
        <ellipse cx="120" cy="70" rx="5" ry="3.5" fill="#23211E" />
      </g>
    </SceneSvg>
  ),

  'animal:lion': () => (
    <SceneSvg bg="#FAF2E2">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfBreathe 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="60" r="36" fill="#A65E24" stroke="#7A4216" strokeWidth="3" strokeDasharray="10 4" />
        <circle cx="120" cy="62" r="23" fill="#E8AE42" />
        <circle cx="111" cy="58" r="2.8" fill="#1F1D1A" />
        <circle cx="129" cy="58" r="2.8" fill="#1F1D1A" />
        <polygon points="120,66 115,71 125,71" fill="#7A4216" />
      </g>
    </SceneSvg>
  ),

  'animal:leopard': () => (
    <SceneSvg bg="#F9F2E4">
      <g style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }}>
        <ellipse cx="114" cy="68" rx="32" ry="15" fill="#E3A43B" />
        <circle cx="148" cy="54" r="13" fill="#E3A43B" />
        {[[98, 64], [112, 62], [126, 66], [106, 74], [122, 74]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3.2" fill="#3D2A1A" />
        ))}
        <circle cx="153" cy="52" r="2.2" fill="#1F1D1A" />
        <path d="M82 64 Q64 56 68 42" fill="none" stroke="#D18E28" strokeWidth="4.5" strokeLinecap="round" />
        {[94, 108, 128, 140].map((x) => <line key={x} x1={x} y1="78" x2={x} y2="98" stroke="#B67618" strokeWidth="4" strokeLinecap="round" />)}
      </g>
    </SceneSvg>
  ),

  'animal:mouse': () => (
    <SceneSvg bg="#F4F2EC">
      <g style={{ animation: 'hfDrift 2.4s ease-in-out infinite' }}>
        <circle cx="136" cy="48" r="11" fill="#9A9EA4" stroke="#6E737A" strokeWidth="2" />
        <circle cx="136" cy="48" r="6" fill="#F2B8C0" />
        <ellipse cx="116" cy="70" rx="26" ry="16" fill="#9A9EA4" />
        <polygon points="136,62 162,72 136,80" fill="#9A9EA4" />
        <circle cx="162" cy="72" r="3" fill="#E07388" />
        <circle cx="144" cy="66" r="2.2" fill="#1F1D1A" />
        <path d="M90 74 Q64 78 60 62" fill="none" stroke="#D998A2" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:snake': () => (
    <SceneSvg bg="#EEF4EB">
      <g style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }}>
        <path d="M54 84 C68 50 96 50 112 76 C128 100 156 96 168 54" fill="none" stroke="#3E825B" strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="174" cy="48" rx="11" ry="8" fill="#2F6F46" />
        <circle cx="177" cy="46" r="2" fill="#F6D87E" />
        <path d="M185 48 L196 44 M185 48 L196 52" stroke="#C93326" strokeWidth="2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:turtle': () => (
    <SceneSvg bg="#EEF4EE">
      <g style={{ animation: 'hfDrift 4.4s ease-in-out infinite' }}>
        <path d="M80 78 C80 42 152 42 152 78 Z" fill="#2F6F5E" stroke="#1E4D40" strokeWidth="2.8" />
        <path d="M98 76 L108 56 L124 56 L134 76" fill="none" stroke="#8DC8A8" strokeWidth="2" />
        <circle cx="164" cy="70" r="10" fill="#5D9E68" />
        <circle cx="168" cy="68" r="2" fill="#1F1D1A" />
        <rect x="88" y="78" width="12" height="14" rx="4" fill="#4A8A58" />
        <rect x="132" y="78" width="12" height="14" rx="4" fill="#4A8A58" />
      </g>
    </SceneSvg>
  ),

  'animal:shrimp': () => (
    <SceneSvg bg="#EAF4F8">
      <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
        <path d="M156 54 C140 36 104 42 96 68 C90 86 110 96 124 88" fill="none" stroke="#E0644B" strokeWidth="14" strokeLinecap="round" />
        <path d="M158 50 Q180 34 196 42 M158 56 Q182 50 198 60" fill="none" stroke="#C94A34" strokeWidth="2" strokeLinecap="round" />
        <circle cx="152" cy="48" r="2.4" fill="#1F1D1A" />
      </g>
    </SceneSvg>
  ),

  'animal:shark': () => (
    <SceneSvg bg="#E2F0F7">
      <g style={{ animation: 'hfDrift 2.6s ease-in-out infinite' }}>
        <path d="M104 72 C106 40 124 26 138 28 C128 46 134 62 146 72 Z" fill="#5D7080" />
      </g>
      <path d="M0 72 Q30 64 60 72 T120 72 T180 72 T240 72 L240 120 L0 120 Z" fill="#2B6A94" />
    </SceneSvg>
  ),

  'animal:crocodile': () => (
    <SceneSvg bg="#EAF3EC">
      <g style={{ animation: 'hfDrift 3.6s ease-in-out infinite' }}>
        <path d="M52 78 L156 78 L188 68 L184 58 L144 58 L128 50 L82 54 L52 78 Z" fill="#3E7A4B" stroke="#234D2C" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="144" cy="55" r="4" fill="#FFFDF9" />
        <circle cx="145" cy="55" r="2" fill="#1F1D1A" />
        <path d="M158 68 L163 74 L168 68 L173 74 L178 68" fill="none" stroke="#FFFDF9" strokeWidth="2" />
      </g>
      <rect y="82" width="240" height="38" fill="#4B8FB3" opacity="0.6" />
    </SceneSvg>
  ),

  'animal:eagle': () => (
    <SceneSvg bg="#EBF2F7">
      <g style={{ transformOrigin: '120px 58px', animation: 'hfFlap 2s ease-in-out infinite' }}>
        <path d="M36 48 Q78 24 120 52 Q162 24 204 48 Q166 56 136 74 L120 88 L104 74 Q74 56 36 48 Z" fill="#5A3E2B" />
        <circle cx="120" cy="48" r="10" fill="#FFFDF9" />
        <polygon points="120,52 128,58 118,60" fill="#E5AE24" />
      </g>
    </SceneSvg>
  ),

  'animal:pigeon': () => (
    <SceneSvg bg="#EBF4FA">
      <g style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>
        <path d="M74 74 Q94 42 128 52 Q146 58 164 46 Q156 78 124 84 Q96 86 74 74 Z" fill="#FFFDF9" stroke="#B8C4CE" strokeWidth="2.2" />
        <circle cx="142" cy="48" r="10" fill="#FFFDF9" stroke="#B8C4CE" strokeWidth="2" />
        <polygon points="152,48 162,50 152,53" fill="#E5AE24" />
        <path d="M158 52 Q172 48 178 58" fill="none" stroke="#3E825B" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:swallow': () => (
    <SceneSvg bg="#EBF3F8">
      <g style={{ animation: 'hfDrift 2.2s ease-in-out infinite' }}>
        <path d="M78 76 L112 58 L92 30 L128 50 L166 42 L134 62 L152 84 L120 68 L84 88 L100 68 Z" fill="#23314A" />
      </g>
    </SceneSvg>
  ),

  'animal:crane': () => (
    <SceneSvg bg="#F4F1E8">
      <g style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }}>
        <ellipse cx="114" cy="60" rx="26" ry="14" fill="#FFFDF9" stroke="#C8C2B6" strokeWidth="2" />
        <path d="M90 62 L76 68 L94 70 Z" fill="#23211E" />
        <path d="M134 54 Q146 36 140 24" fill="none" stroke="#FFFDF9" strokeWidth="6" strokeLinecap="round" />
        <circle cx="140" cy="22" r="4" fill="#C93326" />
        <line x1="144" y1="24" x2="162" y2="27" stroke="#57534E" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="110" y1="74" x2="110" y2="104" stroke="#57534E" strokeWidth="2.6" />
        <line x1="122" y1="74" x2="128" y2="104" stroke="#57534E" strokeWidth="2.6" />
      </g>
    </SceneSvg>
  ),

  'animal:snail': () => (
    <SceneSvg bg="#F4F2E8">
      <g style={{ animation: 'hfDrift 4.4s ease-in-out infinite' }}>
        <path d="M76 86 L164 86 C172 86 172 74 162 72 L148 72" fill="none" stroke="#C4A478" strokeWidth="10" strokeLinecap="round" />
        <circle cx="112" cy="62" r="22" fill="#9C6432" stroke="#6E4424" strokeWidth="2.6" />
        <path d="M112 62 C112 52 124 52 124 62 C124 72 104 74 102 60" fill="none" stroke="#F4D8B0" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="160" y1="68" x2="168" y2="54" stroke="#9C7A4C" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:mosquito': () => (
    <SceneSvg bg="#F3F2EC">
      <g style={{ animation: 'hfFloat 1.5s ease-in-out infinite' }}>
        <g style={{ transformOrigin: '120px 54px', animation: 'hfFlap 0.35s ease-in-out infinite' }}>
          <ellipse cx="106" cy="42" rx="18" ry="7" transform="rotate(-20 106 42)" fill="#D6E4EC" stroke="#8B99A8" strokeWidth="1.5" />
          <ellipse cx="134" cy="42" rx="18" ry="7" transform="rotate(20 134 42)" fill="#D6E4EC" stroke="#8B99A8" strokeWidth="1.5" />
        </g>
        <line x1="94" y1="62" x2="144" y2="56" stroke="#3B3834" strokeWidth="5" strokeLinecap="round" />
        <line x1="144" y1="56" x2="166" y2="66" stroke="#3B3834" strokeWidth="2" strokeLinecap="round" />
        <path d="M112 62 L100 84 M124 60 L126 86 M134 58 L148 82" stroke="#57534E" strokeWidth="2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:ape': () => (
    <SceneSvg bg="#F2EFE8">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="90" cy="58" r="10" fill="#4A382E" />
        <circle cx="150" cy="58" r="10" fill="#4A382E" />
        <ellipse cx="120" cy="60" rx="28" ry="30" fill="#4A382E" />
        <ellipse cx="120" cy="66" rx="20" ry="16" fill="#C49A7C" />
        <circle cx="110" cy="54" r="3" fill="#1F1D1A" />
        <circle cx="130" cy="54" r="3" fill="#1F1D1A" />
        <path d="M110 72 Q120 77 130 72" fill="none" stroke="#4A382E" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:wing': () => (
    <SceneSvg bg="#EBF3F7">
      <g style={{ transformOrigin: '80px 76px', animation: 'hfFlap 1.8s ease-in-out infinite' }}>
        <path d="M68 82 C76 38 124 24 178 32 C154 50 156 64 134 72 C114 78 96 86 68 82 Z" fill="#FFFDF9" stroke="#264573" strokeWidth="2.8" />
        <path d="M90 66 L154 44 M98 74 L144 58" stroke="#5D8BB0" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'animal:tail': () => (
    <SceneSvg bg="#F6F0E6">
      <path d="M76 84 C96 86 122 68 134 46 C142 32 162 28 168 42 C174 56 156 84 120 92 C98 96 82 92 76 84 Z" fill="#B5733C" stroke="#7A4820" strokeWidth="2.6" style={{ transformOrigin: '78px 86px', animation: 'hfWag 2s ease-in-out infinite' }} />
      <path d="M150 34 C162 32 170 40 166 50 L152 46 Z" fill="#FFFDF9" />
    </SceneSvg>
  ),

  // ==================== 4. HUMAN, BODY, EXPRESSIONS & ACTIONS (88) ====================
  'person:one': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="32" r="12" fill="#264573" />
        <path d="M120 46 L120 74 M120 52 L98 68 M120 52 L142 68 M120 74 L102 100 M120 74 L138 100" fill="none" stroke="#264573" strokeWidth="6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  people: () => (
    <SceneSvg bg="#F6F0E6">
      {[[74, 52, '#264573', 0], [120, 42, '#B83B2A', 0.25], [166, 52, '#2F6F5E', 0.5]].map(([cx, cy, color, delay]) => (
        <g key={String(cx)} style={{ animation: `hfFloat 2.8s ease-in-out ${delay}s infinite` }}>
          <circle cx={Number(cx)} cy={Number(cy)} r="11" fill={String(color)} />
          <path d={`M${Number(cx) - 20} 98 C${Number(cx) - 20} ${Number(cy) + 26} ${Number(cx) - 10} ${Number(cy) + 18} ${cx} ${Number(cy) + 18} C${Number(cx) + 10} ${Number(cy) + 18} ${Number(cx) + 20} ${Number(cy) + 26} ${Number(cx) + 20} 98 Z`} fill={String(color)} />
        </g>
      ))}
    </SceneSvg>
  ),

  'person:king': () => (
    <SceneSvg bg="#FAF3E2">
      <g style={{ transformOrigin: '120px 66px', animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <polygon points="74,84 68,40 98,58 120,30 142,58 172,40 166,84" fill="#E5AE24" stroke="#9C6B16" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="120" cy="28" r="5" fill="#B83B2A" />
        <circle cx="68" cy="38" r="4" fill="#2F6F5E" />
        <circle cx="172" cy="38" r="4" fill="#2F6F5E" />
      </g>
    </SceneSvg>
  ),

  'person:baby': () => (
    <SceneSvg bg="#FAF2EE">
      <g style={{ transformOrigin: '120px 84px', animation: 'hfSway 2.4s ease-in-out infinite' }}>
        <ellipse cx="120" cy="76" rx="28" ry="20" fill="#8DC8D8" stroke="#4D8CA0" strokeWidth="2.4" />
        <circle cx="120" cy="48" r="18" fill="#FDE0B6" stroke="#C68B59" strokeWidth="2.4" />
        <path d="M116 28 Q122 20 128 28" fill="none" stroke="#3C2F23" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="114" cy="48" r="2.2" fill="#1F1D1A" />
        <circle cx="126" cy="48" r="2.2" fill="#1F1D1A" />
        <path d="M115 56 Q120 60 125 56" fill="none" stroke="#B83B2A" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'person:police': () => (
    <SceneSvg bg="#EEF2F7">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M76 58 L164 58 L152 34 L88 34 Z" fill="#1E3A6E" stroke="#13264A" strokeWidth="2.4" />
        <rect x="78" y="58" width="84" height="12" rx="4" fill="#13264A" />
        <polygon points="120,40 124,49 120,54 116,49" fill="#F4C753" style={{ transformOrigin: '120px 47px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
      </g>
    </SceneSvg>
  ),

  'person:soldier': () => (
    <SceneSvg bg="#EFF2EA">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <path d="M84 68 C84 32 156 32 156 68 Z" fill="#4A6B46" stroke="#2D472A" strokeWidth="2.6" />
        <rect x="80" y="66" width="80" height="8" rx="3" fill="#365233" />
        <polygon points="120,42 123,50 131,50 125,55 127,63 120,58 113,63 115,55 109,50 117,50" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'person:teacher': () => (
    <SceneSvg bg="#F5F0E6">
      <rect x="116" y="24" width="76" height="48" rx="4" fill="#235444" stroke="#8C6239" strokeWidth="3.2" />
      <line x1="128" y1="40" x2="176" y2="40" stroke="#FFFDF9" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      <line x1="128" y1="54" x2="162" y2="54" stroke="#F6D87E" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <circle cx="80" cy="44" r="14" fill="#F5CBA7" stroke="#A6744C" strokeWidth="2" />
        <path d="M56 102 C56 76 66 64 80 64 C94 64 104 76 104 102 Z" fill="#264573" />
        <line x1="94" y1="72" x2="132" y2="48" stroke="#8C5A32" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'person:dad': () => (
    <SceneSvg bg="#F4EFE6">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <circle cx="120" cy="44" r="17" fill="#F5CBA7" stroke="#A6744C" strokeWidth="2" />
        <rect x="108" y="40" width="9" height="6" rx="2" fill="none" stroke="#262420" strokeWidth="1.8" />
        <rect x="123" y="40" width="9" height="6" rx="2" fill="none" stroke="#262420" strokeWidth="1.8" />
        <path d="M92 102 C92 74 104 64 120 64 C136 64 148 74 148 102 Z" fill="#264573" />
        <polygon points="120,66 116,86 120,92 124,86" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'person:mom': () => (
    <SceneSvg bg="#FAF2EE">
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <circle cx="120" cy="24" r="8" fill="#3B281E" />
        <path d="M100 44 Q98 68 106 74 M140 44 Q142 68 134 74" stroke="#3B281E" strokeWidth="6" strokeLinecap="round" fill="none" />
        <circle cx="120" cy="44" r="16" fill="#F5CBA7" stroke="#A6744C" strokeWidth="2" />
        <path d="M94 102 C94 74 106 64 120 64 C134 64 146 74 146 102 Z" fill="#C44B5A" />
      </g>
    </SceneSvg>
  ),

  'person:grandpa': () => (
    <SceneSvg bg="#F4F0E6">
      <g style={{ animation: 'hfFloat 3.2s ease-in-out infinite' }}>
        <path d="M102 42 Q120 18 138 42" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2" />
        <circle cx="120" cy="46" r="16" fill="#F5CBA7" stroke="#A6744C" strokeWidth="2" />
        <path d="M110 56 Q120 72 130 56 Z" fill="#E5E7EB" />
        <path d="M94 102 C94 76 106 66 120 66 C134 66 146 76 146 102 Z" fill="#5D737E" />
      </g>
    </SceneSvg>
  ),

  eye: () => (
    <SceneSvg bg="#F2F4F7">
      <path d="M46 60 Q120 18 194 60 Q120 102 46 60 Z" fill="#FFFDF9" stroke="#264573" strokeWidth="3.5" />
      <g style={{ animation: 'hfDrift 3.6s ease-in-out infinite' }}>
        <circle cx="120" cy="60" r="20" fill="#2F6F5E" />
        <circle cx="120" cy="60" r="9" fill="#1F1D1A" />
        <circle cx="114" cy="54" r="3.5" fill="#FFFFFF" />
      </g>
    </SceneSvg>
  ),

  'body:blink': () => (
    <SceneSvg bg="#F2F4F7">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfBlink 2.2s ease-in-out infinite' }}>
        <path d="M52 60 Q120 20 188 60 Q120 100 52 60 Z" fill="#FFFDF9" stroke="#264573" strokeWidth="3.5" />
        <circle cx="120" cy="60" r="17" fill="#2F6F5E" />
        <circle cx="120" cy="60" r="7.5" fill="#1F1D1A" />
      </g>
    </SceneSvg>
  ),

  'body:brow': () => (
    <SceneSvg bg="#F6F1E8">
      <path d="M66 44 Q118 22 174 44" fill="none" stroke="#2B241E" strokeWidth="9" strokeLinecap="round" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }} />
      <path d="M74 74 Q120 52 166 74 Q120 94 74 74 Z" fill="#FFFDF9" stroke="#9B9285" strokeWidth="2.5" opacity="0.72" />
      <circle cx="120" cy="74" r="10" fill="#8C8378" opacity="0.65" />
    </SceneSvg>
  ),

  'body:ear': () => (
    <SceneSvg bg="#F5EFE5">
      <path d="M120 28 C146 22 156 54 140 78 C132 90 116 94 112 82" fill="none" stroke="#8C5A38" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M124 46 C135 46 137 64 126 70" fill="none" stroke="#B87A52" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M84 48 Q74 60 84 72 M70 38 Q56 60 70 82" fill="none" stroke="#2F6F5E" strokeWidth="3.2" strokeLinecap="round" style={{ animation: 'hfPulse 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:nose': () => (
    <SceneSvg bg="#F6EFE6">
      <path d="M114 24 L138 72 C142 82 132 88 118 86 L104 82" fill="none" stroke="#8C5A38" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="118" cy="79" rx="5" ry="3.2" fill="#6E4424" />
      <path d="M148 82 Q166 78 176 86 M146 92 Q164 94 174 100" fill="none" stroke="#4D8099" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="36" style={{ animation: 'hfFlowDash 2s linear infinite' }} />
    </SceneSvg>
  ),

  'body:mouth': () => (
    <SceneSvg bg="#FAF1EC">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfBreathe 2.4s ease-in-out infinite' }}>
        <path d="M72 60 Q98 38 120 48 Q142 38 168 60 Q144 86 120 86 Q96 86 72 60 Z" fill="#C94B42" stroke="#8C271B" strokeWidth="2.5" />
        <path d="M84 60 Q120 68 156 60" fill="none" stroke="#FFFDF9" strokeWidth="5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'body:tongue': () => (
    <SceneSvg bg="#FAF1EE">
      <path d="M80 48 Q120 34 160 48 Q154 74 120 74 Q86 74 80 48 Z" fill="#7A2626" />
      <g style={{ transformOrigin: '120px 56px', animation: 'hfFloat 2s ease-in-out infinite' }}>
        <path d="M100 58 C100 84 110 96 120 96 C130 96 140 84 140 58 Z" fill="#E87A88" stroke="#B84B5A" strokeWidth="2.5" />
        <line x1="120" y1="60" x2="120" y2="86" stroke="#B84B5A" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'body:tooth': () => (
    <SceneSvg bg="#F2F4F6">
      <path d="M96 32 C96 20 144 20 144 32 C148 54 138 74 134 94 C130 100 124 80 120 74 C116 80 110 100 106 94 C102 74 92 54 96 32 Z" fill="#FFFFFF" stroke="#8B99A8" strokeWidth="3" />
      <polygon points="154,28 157,36 165,39 157,42 154,50 151,42 143,39 151,36" fill="#E5AE24" style={{ transformOrigin: '154px 39px', animation: 'hfTwinkle 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  hand: () => (
    <SceneSvg bg="#F6F0E4">
      <g style={{ transformOrigin: '120px 84px', animation: 'hfSway 2.4s ease-in-out infinite' }}>
        <path d="M98 96 L98 56 C98 50 106 50 106 56 L106 36 C106 30 114 30 114 36 L114 30 C114 24 122 24 122 30 L122 36 C122 30 130 30 130 36 L130 58 L138 48 C144 42 152 48 146 56 L134 80 L132 96 Z" fill="#E3B58F" stroke="#8A5A32" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'body:foot': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ transformOrigin: '120px 66px', animation: 'hfSway 2.6s ease-in-out infinite' }}>
        <path d="M92 38 L112 38 L114 68 L156 76 C166 78 166 94 152 94 L92 94 C82 94 82 78 90 70 Z" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="164" cy="84" r="5" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  heart: () => (
    <SceneSvg bg="#FDF2EE">
      <circle cx="120" cy="60" r="34" fill="none" stroke="#E89A8C" strokeWidth="2" style={{ transformOrigin: '120px 60px', animation: 'hfRipple 2.4s ease-out infinite' }} />
      <path d="M120 92 C120 92 80 68 80 46 C80 34 90 26 102 26 C110 26 116 31 120 38 C124 31 130 26 138 26 C150 26 160 34 160 46 C160 68 120 92 120 92 Z" fill="#C94436" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:brain': () => (
    <SceneSvg bg="#F8F1F0">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.4s ease-in-out infinite' }}>
        <path d="M92 74 C76 72 74 50 88 44 C88 30 108 26 118 36 C128 26 148 30 150 44 C164 50 162 72 146 74 C140 86 100 86 92 74 Z" fill="#F2A4AC" stroke="#B83B2A" strokeWidth="2.8" />
        <line x1="120" y1="36" x2="120" y2="82" stroke="#B83B2A" strokeWidth="2.5" />
        <path d="M96 52 Q106 46 112 54 M128 54 Q134 46 144 52" fill="none" stroke="#B83B2A" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'body:muscle': () => (
    <SceneSvg bg="#F7F0E6">
      <g style={{ transformOrigin: '114px 76px', animation: 'hfBreathe 2.2s ease-in-out infinite' }}>
        <path d="M78 82 L106 82 C116 82 126 66 122 54 C138 50 154 60 154 76 C154 92 134 98 104 98 L78 98 Z M78 82 L84 44 C86 36 98 38 96 48 L92 74" fill="#E5A97E" stroke="#8C522B" strokeWidth="3" strokeLinejoin="round" />
        <path d="M128 42 Q138 36 146 42" fill="none" stroke="#B83B2A" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'body:head': () => (
    <SceneSvg bg="#F5F0E6">
      <path d="M84 108 C84 88 98 80 120 80 C142 80 156 88 156 108" fill="#C4BBB0" />
      <circle cx="120" cy="48" r="24" fill="#F2C89E" stroke="#B83B2A" strokeWidth="3.5" style={{ transformOrigin: '120px 48px', animation: 'hfPulse 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:face': () => (
    <SceneSvg bg="#FAF3E8">
      <g style={{ animation: 'hfFloat 2.8s ease-in-out infinite' }}>
        <ellipse cx="120" cy="60" rx="28" ry="34" fill="#FDE0B6" stroke="#A6744C" strokeWidth="2.8" />
        <circle cx="102" cy="64" r="6" fill="#F2948E" opacity="0.6" />
        <circle cx="138" cy="64" r="6" fill="#F2948E" opacity="0.6" />
        <circle cx="110" cy="54" r="2.6" fill="#3C2F23" />
        <circle cx="130" cy="54" r="2.6" fill="#3C2F23" />
        <path d="M112 72 Q120 78 128 72" fill="none" stroke="#8C5A32" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'body:neck': () => (
    <SceneSvg bg="#F5F0E6">
      <circle cx="120" cy="34" r="18" fill="#C4BBB0" />
      <path d="M82 104 C82 84 98 76 120 76 C142 76 158 84 158 104" fill="#C4BBB0" />
      <rect x="110" y="50" width="20" height="28" rx="6" fill="#E3B58F" stroke="#B83B2A" strokeWidth="3" style={{ transformOrigin: '120px 64px', animation: 'hfPulse 2.2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:shoulder': () => (
    <SceneSvg bg="#F5F0E6">
      <circle cx="120" cy="34" r="14" fill="#C4BBB0" />
      <path d="M74 104 L74 68 C74 56 90 52 120 52 C150 52 166 56 166 68 L166 104 Z" fill="#C4BBB0" />
      <circle cx="84" cy="60" r="11" fill="none" stroke="#B83B2A" strokeWidth="3.5" style={{ transformOrigin: '84px 60px', animation: 'hfPulse 2s ease-in-out infinite' }} />
      <circle cx="156" cy="60" r="11" fill="none" stroke="#B83B2A" strokeWidth="3.5" style={{ transformOrigin: '156px 60px', animation: 'hfPulse 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:arm': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ transformOrigin: '76px 76px', animation: 'hfSway 2.4s ease-in-out infinite' }}>
        <path d="M68 78 L120 78 L156 42" fill="none" stroke="#E3B58F" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M68 78 L120 78 L156 42" fill="none" stroke="#B83B2A" strokeWidth="3" strokeDasharray="8 6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'body:fist': () => (
    <SceneSvg bg="#F7F0E6">
      <g style={{ transformOrigin: '120px 64px', animation: 'hfPulse 2s ease-in-out infinite' }}>
        <rect x="86" y="42" width="68" height="46" rx="14" fill="#E3B58F" stroke="#8C5A32" strokeWidth="3" />
        <line x1="103" y1="44" x2="103" y2="66" stroke="#8C5A32" strokeWidth="2.5" />
        <line x1="120" y1="44" x2="120" y2="66" stroke="#8C5A32" strokeWidth="2.5" />
        <line x1="137" y1="44" x2="137" y2="66" stroke="#8C5A32" strokeWidth="2.5" />
        <path d="M88 68 L124 68 C130 68 130 82 122 82 L88 82" fill="#D9A378" stroke="#8C5A32" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'body:finger': () => (
    <SceneSvg bg="#F6F0E6">
      <g style={{ animation: 'hfArrowRight 1.8s ease-in-out infinite' }}>
        <rect x="74" y="48" width="54" height="34" rx="12" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2.6" />
        <rect x="114" y="48" width="56" height="14" rx="7" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2.6" />
      </g>
    </SceneSvg>
  ),

  'body:chest': () => (
    <SceneSvg bg="#F5F0E6">
      <path d="M84 32 L156 32 L148 98 L92 98 Z" fill="#C9C0B1" strokeLinejoin="round" />
      <rect x="94" y="40" width="52" height="30" rx="8" fill="#B83B2A" opacity="0.22" stroke="#B83B2A" strokeWidth="3" style={{ transformOrigin: '120px 55px', animation: 'hfBreathe 2.2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:belly': () => (
    <SceneSvg bg="#F5F0E6">
      <path d="M100 22 L100 98 M100 32 C142 38 148 76 116 94" fill="none" stroke="#8C8378" strokeWidth="5" strokeLinecap="round" />
      <circle cx="122" cy="66" r="18" fill="#B83B2A" opacity="0.24" stroke="#B83B2A" strokeWidth="3" style={{ transformOrigin: '122px 66px', animation: 'hfBreathe 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:waist': () => (
    <SceneSvg bg="#F5F0E6">
      <path d="M88 24 L152 24 L136 60 L152 98 L88 98 L104 60 Z" fill="#C9C0B1" />
      <rect x="96" y="53" width="48" height="14" rx="5" fill="#B83B2A" style={{ transformOrigin: '120px 60px', animation: 'hfPulse 2.2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:leg': () => (
    <SceneSvg bg="#F5F0E6">
      <g style={{ transformOrigin: '112px 24px', animation: 'hfSway 2.4s ease-in-out infinite' }}>
        <path d="M112 24 L120 62 L114 96 L138 96" fill="none" stroke="#264573" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'body:knee': () => (
    <SceneSvg bg="#F5F0E6">
      <path d="M96 24 L132 58 L108 98" fill="none" stroke="#8C8378" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="132" cy="58" r="13" fill="none" stroke="#B83B2A" strokeWidth="3.5" style={{ transformOrigin: '132px 58px', animation: 'hfPulse 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'body:bone': () => (
    <SceneSvg bg="#F3EFE8">
      <g style={{ transformOrigin: '120px 60px', animation: 'hfSway 3s ease-in-out infinite' }}>
        <rect x="82" y="52" width="76" height="16" fill="#FFFFFF" stroke="#9B9285" strokeWidth="2.4" />
        <circle cx="78" cy="50" r="10" fill="#FFFFFF" stroke="#9B9285" strokeWidth="2.4" />
        <circle cx="78" cy="70" r="10" fill="#FFFFFF" stroke="#9B9285" strokeWidth="2.4" />
        <circle cx="162" cy="50" r="10" fill="#FFFFFF" stroke="#9B9285" strokeWidth="2.4" />
        <circle cx="162" cy="70" r="10" fill="#FFFFFF" stroke="#9B9285" strokeWidth="2.4" />
        <rect x="80" y="54" width="80" height="12" fill="#FFFFFF" />
      </g>
    </SceneSvg>
  ),

  'body:blood': () => (
    <SceneSvg bg="#FBF0EE">
      <path d="M120 20 C120 20 92 56 92 76 C92 92 104 102 120 102 C136 102 148 92 148 76 C148 56 120 20 120 20 Z" fill="#B82924" style={{ transformOrigin: '120px 72px', animation: 'hfPulse 1.8s ease-in-out infinite' }} />
      <path d="M108 72 C108 82 114 88 120 90" fill="none" stroke="#F8C4C0" strokeWidth="3" strokeLinecap="round" />
    </SceneSvg>
  ),

  'body:sweat': () => (
    <SceneSvg bg="#EEF4F8">
      {[[92, 42, 0], [120, 28, 0.3], [148, 44, 0.6]].map(([x, y, d], i) => (
        <path key={i} d={`M${x} ${y} C${x} ${y} ${x - 10} ${y + 18} ${x - 10} ${y + 24} C${x - 10} ${y + 30} ${x - 5} ${y + 34} ${x} ${y + 34} C${x + 5} ${y + 34} ${x + 10} ${y + 30} ${x + 10} ${y + 24} C${x + 10} ${y + 18} ${x} ${y} ${x} ${y} Z`} fill="#4B92B8" style={{ animation: `hfFall 1.8s ease-in ${d}s infinite` }} />
      ))}
    </SceneSvg>
  ),

  'body:lung': () => (
    <SceneSvg bg="#FAF2F2">
      <line x1="120" y1="22" x2="120" y2="50" stroke="#A65E66" strokeWidth="6" strokeLinecap="round" />
      <g style={{ transformOrigin: '120px 64px', animation: 'hfBreathe 2.6s ease-in-out infinite' }}>
        <path d="M112 44 C86 44 74 68 80 90 C84 98 106 96 112 86 Z" fill="#E8949E" stroke="#B84B5A" strokeWidth="2.5" />
        <path d="M128 44 C154 44 166 68 160 90 C156 98 134 96 128 86 Z" fill="#E8949E" stroke="#B84B5A" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'body:stomach': () => (
    <SceneSvg bg="#FAF2EA">
      <path d="M114 24 L114 44 C94 48 86 72 96 86 C108 100 144 96 148 76 C152 56 134 56 126 66" fill="#E8A28A" stroke="#A64E38" strokeWidth="3.5" strokeLinecap="round" style={{ transformOrigin: '120px 66px', animation: 'hfBreathe 2.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'face:smile': () => (
    <SceneSvg bg="#FAF2E4">
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="36" fill="#FDE0B6" stroke="#C68B59" strokeWidth="3" />
        <path d="M102 52 Q107 46 112 52 M128 52 Q133 46 138 52" fill="none" stroke="#3C2F23" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M102 70 Q120 86 138 70" fill="none" stroke="#B83B2A" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="96" cy="64" r="5" fill="#F4978E" opacity="0.68" />
        <circle cx="144" cy="64" r="5" fill="#F4978E" opacity="0.68" />
      </g>
    </SceneSvg>
  ),

  'face:cry': () => (
    <SceneSvg bg="#F3F2EC">
      <circle cx="120" cy="62" r="36" fill="#FDE0B6" stroke="#C68B59" strokeWidth="3" />
      <path d="M101 52 Q107 56 113 52 M127 52 Q133 56 139 52" fill="none" stroke="#3C2F23" strokeWidth="3" strokeLinecap="round" />
      <path d="M106 78 Q120 68 134 78" fill="none" stroke="#7A4C2E" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M105 60 L103 76 M135 60 L137 76" stroke="#3B82A6" strokeWidth="3.5" strokeLinecap="round" style={{ animation: 'hfFall 1.5s linear infinite' }} />
    </SceneSvg>
  ),

  'face:angry': () => (
    <SceneSvg bg="#FBF0EC">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfShake 2s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="36" fill="#FAD2B0" stroke="#B83B2A" strokeWidth="3" />
        <line x1="98" y1="45" x2="113" y2="51" stroke="#B83B2A" strokeWidth="3.8" strokeLinecap="round" />
        <line x1="142" y1="45" x2="127" y2="51" stroke="#B83B2A" strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="107" cy="56" r="3.6" fill="#1F1D1A" />
        <circle cx="133" cy="56" r="3.6" fill="#1F1D1A" />
        <path d="M106 78 Q120 68 134 78" fill="none" stroke="#B83B2A" strokeWidth="3.6" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'face:shock': () => (
    <SceneSvg bg="#FAF2E6">
      <g style={{ transformOrigin: '120px 62px', animation: 'hfPulse 2.2s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="36" fill="#FDE0B6" stroke="#C68B59" strokeWidth="3" />
        <circle cx="107" cy="53" r="5" fill="#1F1D1A" />
        <circle cx="133" cy="53" r="5" fill="#1F1D1A" />
        <ellipse cx="120" cy="76" rx="8" ry="10" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'face:fear': () => (
    <SceneSvg bg="#F2F2EE">
      <g style={{ animation: 'hfShake 1.8s ease-in-out infinite' }}>
        <circle cx="120" cy="62" r="36" fill="#FBE2BC" stroke="#9B8A72" strokeWidth="3" />
        <line x1="98" y1="50" x2="112" y2="46" stroke="#574B3E" strokeWidth="3" strokeLinecap="round" />
        <line x1="142" y1="50" x2="128" y2="46" stroke="#574B3E" strokeWidth="3" strokeLinecap="round" />
        <circle cx="107" cy="56" r="3.8" fill="#1F1D1A" />
        <circle cx="133" cy="56" r="3.8" fill="#1F1D1A" />
        <path d="M106 78 Q113 72 120 78 T134 78" fill="none" stroke="#574B3E" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M150 38 C150 38 145 48 150 51 C155 48 150 38 150 38 Z" fill="#3B82A6" style={{ animation: 'hfFall 1.8s ease-in infinite' }} />
    </SceneSvg>
  ),

  'face:sleepy': () => (
    <SceneSvg bg="#F3F0EA">
      <circle cx="120" cy="62" r="36" fill="#FDE0B6" stroke="#C68B59" strokeWidth="3" />
      <path d="M100 56 Q107 61 114 56 M126 56 Q133 61 140 56" fill="none" stroke="#4A3E31" strokeWidth="3" strokeLinecap="round" />
      <circle cx="120" cy="74" r="4" fill="#B86B52" />
      <text x="164" y="36" fontSize="18" fontWeight="800" fill="#264573" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }}>Zzz</text>
    </SceneSvg>
  ),

  walk: () => (
    <SceneSvg bg="#F2EFE5">
      <path d="M20 96 Q84 74 126 80 T224 52" fill="none" stroke="#8C7E6E" strokeWidth="3.5" strokeDasharray="8 6" strokeLinecap="round" />
      <g style={{ animation: 'hfDrift 2.8s ease-in-out infinite' }}>
        <circle cx="118" cy="36" r="9" fill="#1F1D1A" />
        <path d="M118 46 L114 68 L100 88 M114 68 L130 86 M116 54 L100 64 M116 54 L132 62" fill="none" stroke="#B83B2A" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'action:run': () => (
    <SceneSvg bg="#F6F0E4">
      <line x1="48" y1="48" x2="86" y2="48" stroke="#B83B2A" strokeWidth="2.8" strokeDasharray="10 6" strokeLinecap="round" style={{ animation: 'hfFlowDash 1.1s linear infinite' }} />
      <line x1="38" y1="64" x2="78" y2="64" stroke="#B83B2A" strokeWidth="2.8" strokeDasharray="10 6" strokeLinecap="round" style={{ animation: 'hfFlowDash 1.1s linear 0.25s infinite' }} />
      <g style={{ animation: 'hfDrift 1.4s ease-in-out infinite' }}>
        <circle cx="136" cy="34" r="9.5" fill="#B83B2A" />
        <path d="M130 44 L116 66 L94 86 M116 66 L142 86 M124 52 L102 58 M124 52 L148 44" fill="none" stroke="#B83B2A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'action:jump': () => (
    <SceneSvg bg="#F5EFE5">
      <line x1="46" y1="98" x2="194" y2="98" stroke="#B8AEA0" strokeWidth="3" strokeLinecap="round" />
      <path d="M74 94 Q120 40 166 94" fill="none" stroke="#2F6F5E" strokeWidth="2.4" strokeDasharray="5 5" opacity="0.7" />
      <g style={{ animation: 'hfHop 1.8s ease-in-out infinite' }}>
        <circle cx="120" cy="34" r="9" fill="#B83B2A" />
        <path d="M120 44 L120 64 M120 50 L100 38 M120 50 L140 38 M120 64 L106 80 M120 64 L134 80" fill="none" stroke="#B83B2A" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:swim': () => (
    <SceneSvg bg="#E3F2FA">
      <g style={{ animation: 'hfDrift 2.4s ease-in-out infinite' }}>
        <circle cx="144" cy="54" r="10" fill="#264573" />
        <path d="M92 66 L134 62 M114 63 Q126 40 144 42" fill="none" stroke="#264573" strokeWidth="5.5" strokeLinecap="round" />
      </g>
      <path d="M0 74 Q30 66 60 74 T120 74 T180 74 T240 74 L240 120 L0 120 Z" fill="#3B89B5" />
      <g style={{ animation: 'hfWave 2.4s linear infinite' }}>
        <path d="M-24 88 Q0 82 24 88 T72 88 T120 88 T168 88 T216 88 T264 88" fill="none" stroke="#D8F0FC" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:wash': () => (
    <SceneSvg bg="#EBF4F8">
      <path d="M172 22 L134 22 C124 22 120 28 120 38" fill="none" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
      <line x1="120" y1="40" x2="120" y2="82" stroke="#4FA0CC" strokeWidth="6" strokeDasharray="10 6" strokeLinecap="round" style={{ animation: 'hfFlowDash 1s linear infinite' }} />
      <path d="M84 82 Q120 96 156 82" fill="none" stroke="#E3B58F" strokeWidth="10" strokeLinecap="round" />
      <circle cx="96" cy="68" r="7" fill="#FFFFFF" stroke="#7CBAD9" strokeWidth="1.8" style={{ animation: 'hfSteam 2s ease-in-out infinite' }} />
      <circle cx="142" cy="64" r="5.5" fill="#FFFFFF" stroke="#7CBAD9" strokeWidth="1.8" style={{ animation: 'hfSteam 2.2s ease-in-out 0.5s infinite' }} />
    </SceneSvg>
  ),

  'action:clap': () => (
    <SceneSvg bg="#FAF2E8">
      <g style={{ transformOrigin: '104px 86px', animation: 'hfSnipA 1.1s ease-in-out infinite' }}>
        <path d="M86 90 L76 48 C75 42 84 40 86 46 L94 64 L106 84 Z" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
      <g style={{ transformOrigin: '136px 86px', animation: 'hfSnipB 1.1s ease-in-out infinite' }}>
        <path d="M154 90 L164 48 C165 42 156 40 154 46 L146 64 L134 84 Z" fill="#E3B58F" stroke="#8C5A32" strokeWidth="2.4" strokeLinejoin="round" />
      </g>
      <g style={{ transformOrigin: '120px 34px', animation: 'hfTwinkle 1.1s ease-in-out infinite' }}>
        <line x1="120" y1="22" x2="120" y2="34" stroke="#B83B2A" strokeWidth="3" strokeLinecap="round" />
        <line x1="104" y1="28" x2="112" y2="36" stroke="#B83B2A" strokeWidth="3" strokeLinecap="round" />
        <line x1="136" y1="28" x2="128" y2="36" stroke="#B83B2A" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:blow': () => (
    <SceneSvg bg="#EEF4F6">
      <path d="M58 28 Q84 36 82 54 L90 60 L82 66 Q82 84 58 92" fill="none" stroke="#8C5A32" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M104 54 L164 46 C176 44 178 32 166 32" fill="none" stroke="#3B7DA0" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="90" style={{ animation: 'hfFlowDash 1.8s linear infinite' }} />
      <path d="M104 64 L176 64 C188 64 190 76 178 76" fill="none" stroke="#2F6F5E" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="100" style={{ animation: 'hfFlowDash 1.8s linear 0.35s infinite' }} />
    </SceneSvg>
  ),

  'action:sit': () => (
    <SceneSvg bg="#F5EFE6">
      <path d="M84 44 L84 96 M84 72 L126 72 L126 96" fill="none" stroke="#8C5A32" strokeWidth="5.5" strokeLinecap="round" />
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <circle cx="106" cy="34" r="9" fill="#264573" />
        <path d="M106 44 L106 68 L138 68 L142 94" fill="none" stroke="#264573" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'action:stand': () => (
    <SceneSvg bg="#F5EFE6">
      <line x1="56" y1="100" x2="184" y2="100" stroke="#A89F91" strokeWidth="3" strokeLinecap="round" />
      <g style={{ animation: 'hfBreathe 3s ease-in-out infinite', transformOrigin: '120px 100px' }}>
        <circle cx="120" cy="28" r="10" fill="#2F6F5E" />
        <path d="M120 40 L120 74 M120 48 L104 68 M120 48 L136 68 M120 74 L112 98 M120 74 L128 98" fill="none" stroke="#2F6F5E" strokeWidth="5.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:lie': () => (
    <SceneSvg bg="#F5EFE6">
      <line x1="48" y1="86" x2="192" y2="86" stroke="#8C5A32" strokeWidth="6" strokeLinecap="round" />
      <g style={{ animation: 'hfBreathe 3s ease-in-out infinite', transformOrigin: '120px 76px' }}>
        <circle cx="76" cy="68" r="10" fill="#264573" />
        <path d="M90 74 L172 74" stroke="#264573" strokeWidth="9" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:squat': () => (
    <SceneSvg bg="#F5EFE6">
      <line x1="60" y1="98" x2="180" y2="98" stroke="#A89F91" strokeWidth="3" />
      <g style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }}>
        <circle cx="116" cy="44" r="9" fill="#B83B2A" />
        <path d="M116 54 L106 74 L132 76 L122 96" fill="none" stroke="#B83B2A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'action:kneel': () => (
    <SceneSvg bg="#F5EFE6">
      <rect x="70" y="92" width="100" height="8" rx="3" fill="#C9B496" />
      <g style={{ animation: 'hfBreathe 3s ease-in-out infinite', transformOrigin: '120px 92px' }}>
        <circle cx="118" cy="36" r="9" fill="#264573" />
        <path d="M118 46 L118 72 L118 90 L94 90" fill="none" stroke="#264573" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'action:bow': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ transformOrigin: '104px 72px', animation: 'hfSway 2.8s ease-in-out infinite' }}>
        <circle cx="144" cy="48" r="10" fill="#2F6F5E" />
        <path d="M134 54 L104 66 L104 98 M124 58 L128 78" fill="none" stroke="#2F6F5E" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),

  'action:raise': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ animation: 'hfArrowUp 2s ease-in-out infinite' }}>
        <circle cx="120" cy="44" r="9" fill="#B83B2A" />
        <path d="M120 54 L120 82 M120 62 L94 34 M120 62 L146 34 M120 82 L106 102 M120 82 L134 102" fill="none" stroke="#B83B2A" strokeWidth="5" strokeLinecap="round" />
        <line x1="84" y1="28" x2="156" y2="28" stroke="#264573" strokeWidth="5" strokeLinecap="round" />
        <circle cx="84" cy="28" r="7" fill="#264573" />
        <circle cx="156" cy="28" r="7" fill="#264573" />
      </g>
    </SceneSvg>
  ),

  'action:carry': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ animation: 'hfDrift 2.8s ease-in-out infinite' }}>
        <circle cx="120" cy="40" r="9" fill="#264573" />
        <path d="M120 50 L120 80 M120 80 L106 102 M120 80 L134 102" fill="none" stroke="#264573" strokeWidth="5" strokeLinecap="round" />
        <rect x="68" y="42" width="104" height="10" rx="4" transform="rotate(-10 120 47)" fill="#8C5A32" />
      </g>
    </SceneSvg>
  ),

  'action:hug': () => (
    <SceneSvg bg="#FAF2EE">
      <g style={{ transformOrigin: '120px 70px', animation: 'hfBreathe 2.6s ease-in-out infinite' }}>
        <circle cx="104" cy="42" r="11" fill="#264573" />
        <circle cx="136" cy="42" r="11" fill="#B83B2A" />
        <path d="M84 96 C84 68 96 60 116 66 L132 70" fill="#264573" />
        <path d="M156 96 C156 68 144 60 124 66 L108 70" fill="#B83B2A" />
        <path d="M120 22 C115 17 109 21 112 27 L120 34 L128 27 C131 21 125 17 120 22 Z" fill="#D94E3A" />
      </g>
    </SceneSvg>
  ),

  'action:push': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ animation: 'hfArrowRight 2.2s ease-in-out infinite' }}>
        <circle cx="88" cy="40" r="9" fill="#264573" />
        <path d="M88 50 L82 76 L68 98 M82 76 L98 98 M86 58 L118 58" fill="none" stroke="#264573" strokeWidth="5" strokeLinecap="round" />
        <rect x="120" y="48" width="46" height="50" rx="4" fill="#B67B48" stroke="#7A4C2E" strokeWidth="2.5" />
      </g>
    </SceneSvg>
  ),

  'action:pull': () => (
    <SceneSvg bg="#F5EFE6">
      <g style={{ animation: 'hfArrowLeft 2.2s ease-in-out infinite' }}>
        <circle cx="96" cy="40" r="9" fill="#B83B2A" />
        <path d="M96 50 L104 76 L92 98 M104 76 L118 98 M100 60 L124 60" fill="none" stroke="#B83B2A" strokeWidth="5" strokeLinecap="round" />
        <line x1="124" y1="60" x2="176" y2="60" stroke="#8C5A32" strokeWidth="4" strokeDasharray="6 3" />
      </g>
    </SceneSvg>
  ),

  'action:climb': () => (
    <SceneSvg bg="#F3F2E8">
      <polygon points="96,104 184,26 184,104" fill="#6D877D" />
      <g style={{ animation: 'hfArrowUp 2.2s ease-in-out infinite' }}>
        <circle cx="118" cy="54" r="8" fill="#B83B2A" />
        <path d="M116 62 L106 80 L94 94 M114 66 L132 58" fill="none" stroke="#B83B2A" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:kick': () => (
    <SceneSvg bg="#F5EFE6">
      <circle cx="92" cy="36" r="9" fill="#264573" />
      <path d="M92 46 L92 74 L84 98 M92 74 L120 82" fill="none" stroke="#264573" strokeWidth="5" strokeLinecap="round" />
      <circle cx="152" cy="68" r="14" fill="#D95B2B" stroke="#7C2D12" strokeWidth="2.4" style={{ animation: 'hfArrowRight 1.6s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:shoot': () => (
    <SceneSvg bg="#F5EFE6">
      <path d="M84 26 Q116 60 84 94" fill="none" stroke="#8C5A32" strokeWidth="5" strokeLinecap="round" />
      <line x1="84" y1="26" x2="84" y2="94" stroke="#A69986" strokeWidth="2" />
      <g style={{ animation: 'hfArrowRight 1.6s ease-in-out infinite' }}>
        <line x1="86" y1="60" x2="162" y2="60" stroke="#B83B2A" strokeWidth="4" strokeLinecap="round" />
        <polygon points="176,60 156,50 156,70" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'action:fish': () => (
    <SceneSvg bg="#EBF4F8">
      <rect y="82" width="240" height="38" fill="#4B8FB3" />
      <path d="M56 76 Q104 20 156 30" fill="none" stroke="#7A5233" strokeWidth="4" strokeLinecap="round" />
      <line x1="156" y1="30" x2="156" y2="86" stroke="#64748B" strokeWidth="1.8" />
      <circle cx="156" cy="82" r="5" fill="#B83B2A" style={{ animation: 'hfFloat 1.8s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:dig': () => (
    <SceneSvg bg="#F5EFE6">
      <rect y="82" width="240" height="38" fill="#9C7A4C" />
      <g style={{ transformOrigin: '146px 34px', animation: 'hfSway 2.2s ease-in-out infinite' }}>
        <line x1="146" y1="24" x2="110" y2="74" stroke="#7A5233" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M96 72 L120 78 L104 98 Z" fill="#64748B" stroke="#334155" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'action:sweep': () => (
    <SceneSvg bg="#F6F0E6">
      <line x1="48" y1="96" x2="192" y2="96" stroke="#B8AEA0" strokeWidth="3" />
      <g style={{ transformOrigin: '132px 24px', animation: 'hfSway 1.8s ease-in-out infinite' }}>
        <line x1="132" y1="22" x2="114" y2="70" stroke="#8C5A32" strokeWidth="5" strokeLinecap="round" />
        <polygon points="94,94 130,94 122,68 106,68" fill="#DDA04B" stroke="#9C6B16" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'action:brush': () => (
    <SceneSvg bg="#F6F0E6">
      <line x1="56" y1="92" x2="184" y2="92" stroke="#5D92BA" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
      <g style={{ animation: 'hfDrift 1.8s ease-in-out infinite' }}>
        <rect x="86" y="42" width="68" height="16" rx="4" fill="#8C5A32" />
        <rect x="86" y="58" width="68" height="26" fill="#E5CE9E" stroke="#A68246" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'action:drip': () => (
    <SceneSvg bg="#EAF3F8">
      <path d="M60 28 L120 28 C126 28 128 36 120 40" fill="none" stroke="#64748B" strokeWidth="7" strokeLinecap="round" />
      <path d="M120 48 C120 48 108 66 108 74 C108 82 113 86 120 86 C127 86 132 82 132 74 C132 66 120 48 120 48 Z" fill="#3B82A6" style={{ animation: 'hfFall 1.8s ease-in infinite' }} />
    </SceneSvg>
  ),

  'action:spray': () => (
    <SceneSvg bg="#EAF4F8">
      <rect x="108" y="84" width="24" height="22" rx="3" fill="#64748B" />
      <path d="M120 84 Q90 36 66 64 M120 84 L120 26 M120 84 Q150 36 174 64" fill="none" stroke="#3B89B5" strokeWidth="4" strokeLinecap="round" strokeDasharray="70" style={{ animation: 'hfFlowDash 1.4s linear infinite' }} />
    </SceneSvg>
  ),

  'action:float': () => (
    <SceneSvg bg="#E4F2FA">
      <rect y="64" width="240" height="56" fill="#3B82A6" />
      <ellipse cx="120" cy="60" rx="28" ry="12" fill="#D98A42" stroke="#8C5220" strokeWidth="2.5" style={{ animation: 'hfFloat 2.4s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:rise': () => (
    <SceneSvg bg="#EEF5FA">
      <g style={{ animation: 'hfArrowUp 2.4s ease-in-out infinite' }}>
        <ellipse cx="120" cy="52" rx="22" ry="26" fill="#B83B2A" />
        <line x1="120" y1="78" x2="120" y2="100" stroke="#8C5A32" strokeWidth="2.2" />
      </g>
    </SceneSvg>
  ),

  'action:fall': () => (
    <SceneSvg bg="#EEF4F8">
      <g style={{ animation: 'hfArrowDown 2.6s ease-in-out infinite' }}>
        <path d="M84 48 C84 22 156 22 156 48 Z" fill="#2F6F5E" />
        <line x1="90" y1="48" x2="120" y2="78" stroke="#64748B" strokeWidth="2" />
        <line x1="150" y1="48" x2="120" y2="78" stroke="#64748B" strokeWidth="2" />
        <rect x="112" y="78" width="16" height="14" rx="3" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'action:eat': () => (
    <SceneSvg bg="#FAF3E6">
      <circle cx="92" cy="60" r="24" fill="#FDE0B6" stroke="#C68B59" strokeWidth="2.5" />
      <path d="M116 54 L100 62 L116 70 Z" fill="#B83B2A" />
      <g style={{ animation: 'hfArrowLeft 1.8s ease-in-out infinite' }}>
        <line x1="130" y1="54" x2="184" y2="44" stroke="#8C5A32" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="130" y1="64" x2="184" y2="62" stroke="#8C5A32" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="128" cy="59" r="7" fill="#FFFDF9" stroke="#C8B9A2" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'action:drink': () => (
    <SceneSvg bg="#EEF5FA">
      <g transform="rotate(-28 118 46)">
        <rect x="100" y="26" width="32" height="40" rx="5" fill="#FFFDF9" stroke="#264573" strokeWidth="2.6" />
      </g>
      <path d="M132 52 Q146 72 146 96" fill="none" stroke="#3B89B5" strokeWidth="5" strokeLinecap="round" strokeDasharray="60" style={{ animation: 'hfFlowDash 1.3s linear infinite' }} />
    </SceneSvg>
  ),

  'action:sing': () => (
    <SceneSvg bg="#F8F1F8">
      <circle cx="94" cy="64" r="24" fill="#FDE0B6" stroke="#C68B59" strokeWidth="2.5" />
      <circle cx="104" cy="68" r="6" fill="#B83B2A" />
      <g style={{ animation: 'hfFloat 2s ease-in-out infinite' }}>
        <line x1="146" y1="34" x2="146" y2="68" stroke="#7A3E8A" strokeWidth="3.5" />
        <line x1="176" y1="26" x2="176" y2="60" stroke="#7A3E8A" strokeWidth="3.5" />
        <line x1="146" y1="34" x2="176" y2="26" stroke="#B83B2A" strokeWidth="4.5" />
        <ellipse cx="140" cy="70" rx="7" ry="5" fill="#7A3E8A" />
        <ellipse cx="170" cy="62" rx="7" ry="5" fill="#B83B2A" />
      </g>
    </SceneSvg>
  ),

  'action:dream': () => (
    <SceneSvg bg="#242F47">
      <circle cx="72" cy="92" r="5" fill="#DCE8F5" />
      <circle cx="86" cy="80" r="8" fill="#DCE8F5" />
      <g style={{ animation: 'hfFloat 3s ease-in-out infinite' }}>
        <path d="M104 72 C90 72 86 58 94 48 C98 34 122 26 138 34 C156 28 176 42 172 58 C178 68 168 74 156 74 Z" fill="#EDF4FC" />
        <polygon points="134,40 137,48 145,51 137,54 134,62 131,54 123,51 131,48" fill="#E5AE24" />
      </g>
    </SceneSvg>
  ),

  'action:write': () => (
    <SceneSvg bg="#F6F0E4">
      <rect x="64" y="24" width="112" height="74" rx="4" fill="#FFFDF9" stroke="#C8B9A2" strokeWidth="2.4" />
      <line x1="82" y1="68" x2="154" y2="68" stroke="#262420" strokeWidth="4" strokeLinecap="round" strokeDasharray="80" style={{ animation: 'hfFlowDash 2s linear infinite' }} />
      <polygon points="132,64 166,24 176,32 142,72" fill="#264573" style={{ animation: 'hfDrift 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:read': () => (
    <SceneSvg bg="#F4EFE6">
      <path d="M68 88 L68 42 Q94 34 120 46 Q146 34 172 42 L172 88 Q146 80 120 92 Q94 80 68 88 Z" fill="#FFFDF9" stroke="#264573" strokeWidth="2.8" />
      <path d="M102 28 Q120 18 138 28 M110 36 Q120 30 130 36" fill="none" stroke="#B83B2A" strokeWidth="2.6" strokeLinecap="round" style={{ animation: 'hfPulse 2s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:listen': () => (
    <SceneSvg bg="#F3F0F6">
      <path d="M132 30 C156 26 164 56 148 78 C140 88 126 92 122 82" fill="none" stroke="#8C5A38" strokeWidth="5" strokeLinecap="round" />
      <g style={{ animation: 'hfFloat 2s ease-in-out infinite' }}>
        <line x1="88" y1="36" x2="88" y2="70" stroke="#7A3E8A" strokeWidth="3.2" />
        <ellipse cx="82" cy="72" rx="7" ry="5" fill="#7A3E8A" />
        <path d="M104 46 Q112 58 104 70" fill="none" stroke="#2F6F5E" strokeWidth="3" strokeLinecap="round" />
      </g>
    </SceneSvg>
  ),

  'action:look': () => (
    <SceneSvg bg="#F2F4F7">
      <path d="M46 60 Q92 26 138 60 Q92 94 46 60 Z" fill="#FFFDF9" stroke="#264573" strokeWidth="3" />
      <circle cx="96" cy="60" r="14" fill="#2F6F5E" />
      <circle cx="98" cy="60" r="6" fill="#1F1D1A" />
      <line x1="146" y1="60" x2="196" y2="44" stroke="#B83B2A" strokeWidth="2.6" strokeDasharray="6 5" style={{ animation: 'hfFlowDash 1.4s linear infinite' }} />
      <line x1="146" y1="60" x2="196" y2="76" stroke="#B83B2A" strokeWidth="2.6" strokeDasharray="6 5" style={{ animation: 'hfFlowDash 1.4s linear infinite' }} />
    </SceneSvg>
  ),

  'action:chop': () => (
    <SceneSvg bg="#F5EFE5">
      <rect x="64" y="78" width="112" height="20" rx="5" fill="#8C5A32" />
      <g style={{ transformOrigin: '148px 34px', animation: 'hfSway 1.6s ease-in-out infinite' }}>
        <line x1="148" y1="24" x2="118" y2="72" stroke="#6E4424" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M104 54 L130 68 L116 82 L96 70 Z" fill="#64748B" stroke="#334155" strokeWidth="2" />
      </g>
    </SceneSvg>
  ),

  'action:bite': () => (
    <SceneSvg bg="#FAF2E6">
      <path d="M90 36 C74 44 74 86 106 94 C132 100 156 86 156 64 C140 66 132 54 140 42 C126 32 104 30 90 36 Z" fill="#C94A34" style={{ animation: 'hfFloat 2.6s ease-in-out infinite' }} />
      <circle cx="152" cy="52" r="9" fill="#FAF2E6" />
      <circle cx="148" cy="66" r="8" fill="#FAF2E6" />
    </SceneSvg>
  ),

  'action:throw': () => (
    <SceneSvg bg="#F5EFE6">
      <path d="M62 82 Q122 20 184 74" fill="none" stroke="#B83B2A" strokeWidth="3" strokeDasharray="6 6" style={{ animation: 'hfFlowDash 1.5s linear infinite' }} />
      <circle cx="184" cy="74" r="10" fill="#B83B2A" style={{ animation: 'hfHop 1.5s ease-in-out infinite' }} />
    </SceneSvg>
  ),

  'action:waterplant': () => (
    <SceneSvg bg="#EFF5EE">
      <g transform="rotate(24 146 42)">
        <rect x="130" y="26" width="38" height="28" rx="5" fill="#4B8FB3" />
        <line x1="130" y1="42" x2="108" y2="54" stroke="#4B8FB3" strokeWidth="6" strokeLinecap="round" />
      </g>
      {[92, 100, 108].map((x, i) => (
        <line key={x} x1={x} y1="54" x2={x - 6} y2="74" stroke="#3B89B5" strokeWidth="2.5" strokeLinecap="round" style={{ animation: `hfFall 1.3s linear ${i * 0.25}s infinite` }} />
      ))}
      <path d="M90 100 L90 76 M90 86 Q76 78 78 68 M90 84 Q104 76 102 66" fill="none" stroke="#2F6F5E" strokeWidth="4" strokeLinecap="round" />
    </SceneSvg>
  ),
};
