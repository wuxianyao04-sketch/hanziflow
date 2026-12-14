import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  GitBranch,
  History,
  Landmark,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type {
  CultureGallery,
  CultureGalleryEntry,
  CultureRealm,
  EtymologyCategory,
  EtymologyFamily,
  EtymologyNode,
  HanziEntry,
  HanziFormationType,
  LangCode,
  SearchIndexRow,
} from '../types/hanzi';
import type { UiDictionary } from '../i18n/translations';
import { speakChinese } from '../services/speech';
import { findCharacterEntry } from '../services/dataLoader';
import { VisualSceneCanvas } from './VisualSceneCanvas';
import { EvolutionTheater } from './EvolutionTheater';

interface EtymologyTarget {
  galleryId: string | null;
  familyId: string | null;
  char: string | null;
  token: number;
}

interface EtymologyModuleProps {
  families: EtymologyFamily[];
  galleries: CultureGallery[];
  searchIndex: SearchIndexRow[];
  target: EtymologyTarget;
  language: LangCode;
  uiLang: LangCode;
  onJumpToStudy: (char: string) => void;
  t: UiDictionary;
}

type EtymologySubTab = 'galleries' | 'graph';

// Maps common side/top radical variants to clickable canonical HSK characters for seamless roaming
const COMPONENT_ROOT_FALLBACK: Record<string, string> = {
  '氵': '水',
  '亻': '人',
  '扌': '手',
  '忄': '心',
  '讠': '言',
  '礻': '礼',
  '艹': '草',
  '纟': '丝',
  '糸': '丝',
  '饣': '食',
  '⺮': '竹',
  '衤': '衣',
  '辶': '行',
  '彳': '行',
  '灬': '火',
  '刂': '剑',
  '钅': '钟',
  '宀': '家',
  '广': '庭',
  '穴': '室',
  '犭': '狗',
  '⺼': '心',
  '⻊': '足',
  '牜': '牛',
  '冫': '雪',
  '王': '玉',
  '阝': '城',
  '虍': '虎',
  '耂': '寿',
  '壴': '鼓',
  '酉': '酒',
};

const REALM_LABELS: Record<'all' | CultureRealm, { zh: string; en: string }> = {
  all: { zh: '全部展厅', en: 'All Galleries' },
  nature: { zh: '天地与自然', en: 'Nature & Seasons' },
  living: { zh: '衣食与器物', en: 'Living & Craft' },
  society: { zh: '人伦与社会', en: 'People & Trade' },
  spirit: { zh: '哲思与雅意', en: 'Philosophy & Arts' },
};

export function EtymologyModule({
  families,
  galleries,
  searchIndex,
  target,
  language,
  uiLang,
  onJumpToStudy,
  t,
}: EtymologyModuleProps) {
  const isZhUi = uiLang === 'zh';
  const [subTab, setSubTab] = useState<EtymologySubTab>('galleries');
  const [realm, setRealm] = useState<'all' | CultureRealm>('all');
  const [selectedGalleryId, setSelectedGalleryId] = useState<string>(galleries[0]?.id ?? '');
  const [selectedGalleryChar, setSelectedGalleryChar] = useState<string>(
    galleries[0]?.entries[0]?.char ?? '',
  );

  // 5-Stage Evolution Graph state
  const [category, setCategory] = useState<'all' | EtymologyCategory>('all');
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(families[0]?.id ?? '');
  const [selectedFamilyChar, setSelectedFamilyChar] = useState<string>(
    families[0]?.nodes[0]?.char ?? '',
  );

  // Universal 3,000-char Formation Inspector (for HSK chars outside the 192 curated galleries & 73 5-stage families)
  const [inspectedEntry, setInspectedEntry] = useState<HanziEntry | null>(null);
  const [inspectLoading, setInspectLoading] = useState<boolean>(false);

  // Spotlight search state (replaces any bloated 3,000-char table)
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  // Roaming history trail for effortless Wiki-style exploration
  const [roamTrail, setRoamTrail] = useState<string[]>([]);

  // Fast lookup maps across curated galleries, 5-stage evolution families, and all 3,000 HSK chars
  const galleryLookup = useMemo(() => {
    const map = new Map<string, { gallery: CultureGallery; entry: CultureGalleryEntry }>();
    for (const gal of galleries) {
      for (const item of gal.entries) {
        map.set(item.char, { gallery: gal, entry: item });
      }
    }
    return map;
  }, [galleries]);

  const familyNodeLookup = useMemo(() => {
    const map = new Map<string, { family: EtymologyFamily; node: EtymologyNode }>();
    for (const fam of families) {
      for (const node of fam.nodes) {
        if (!map.has(node.char)) map.set(node.char, { family: fam, node });
      }
    }
    return map;
  }, [families]);

  const hskCharSet = useMemo(() => new Set(searchIndex.map((r) => r[0])), [searchIndex]);

  // Same-radical cultural back-linking index across all 320 curated gallery characters (zero extra JSON payload)
  const radicalToGalleryItems = useMemo(() => {
    const map = new Map<string, { gallery: CultureGallery; entry: CultureGalleryEntry }[]>();
    const addKey = (key: string | undefined, item: { gallery: CultureGallery; entry: CultureGalleryEntry }) => {
      if (!key) return;
      const list = map.get(key) ?? [];
      if (!list.some((x) => x.entry.char === item.entry.char)) {
        list.push(item);
        map.set(key, list);
      }
    };
    for (const gal of galleries) {
      for (const entry of gal.entries) {
        const pair = { gallery: gal, entry };
        addKey(entry.char, pair);
        for (const comp of entry.components) {
          addKey(comp, pair);
          const root = COMPONENT_ROOT_FALLBACK[comp];
          if (root) addKey(root, pair);
        }
      }
    }
    return map;
  }, [galleries]);

  const sameRadicalCultureMatches = useMemo(() => {
    if (!inspectedEntry) return [];
    const fp = inspectedEntry.formationProfile;
    const candidateKeys: string[] = [];
    if (fp?.semantic?.component) candidateKeys.push(fp.semantic.component);
    if (fp?.semantic?.rootChar) candidateKeys.push(fp.semantic.rootChar);
    if (inspectedEntry.radical) {
      candidateKeys.push(inspectedEntry.radical);
      if (COMPONENT_ROOT_FALLBACK[inspectedEntry.radical]) {
        candidateKeys.push(COMPONENT_ROOT_FALLBACK[inspectedEntry.radical]);
      }
    }
    for (const c of fp?.components ?? []) {
      candidateKeys.push(c);
      if (COMPONENT_ROOT_FALLBACK[c]) candidateKeys.push(COMPONENT_ROOT_FALLBACK[c]);
    }

    const seen = new Set<string>([inspectedEntry.char]);
    const matches: { gallery: CultureGallery; entry: CultureGalleryEntry }[] = [];
    // Prioritize exact root char first, then same-radical gallery characters
    const rootFirst = fp?.semantic?.rootChar;
    if (rootFirst && !seen.has(rootFirst) && galleryLookup.has(rootFirst)) {
      seen.add(rootFirst);
      matches.push(galleryLookup.get(rootFirst)!);
    }
    for (const key of candidateKeys) {
      for (const item of radicalToGalleryItems.get(key) ?? []) {
        if (seen.has(item.entry.char)) continue;
        seen.add(item.entry.char);
        matches.push(item);
        if (matches.length >= 8) return matches;
      }
    }
    return matches;
  }, [inspectedEntry, radicalToGalleryItems, galleryLookup]);

  const totalGalleryChars = useMemo(
    () => galleries.reduce((sum, g) => sum + g.entries.length, 0),
    [galleries],
  );
  const totalFamilyNodes = useMemo(
    () => families.reduce((sum, f) => sum + f.nodes.length, 0),
    [families],
  );

  const pushToTrail = useCallback((ch: string, originChar?: string | null) => {
    setRoamTrail((prev) => {
      let base = prev;
      if (originChar && originChar !== ch && base[base.length - 1] !== originChar) {
        base = [...base.filter((x) => x !== originChar), originChar];
      }
      if (base[base.length - 1] === ch) return base;
      return [...base.filter((x) => x !== ch), ch].slice(-8);
    });
  }, []);

  const activeOriginCharRef = useRef<string | null>(null);
  activeOriginCharRef.current =
    inspectedEntry?.char ??
    (subTab === 'graph' ? selectedFamilyChar : selectedGalleryChar) ??
    null;

  /**
   * Unified intelligent navigation to ANY of the 3,000 HSK characters:
   * 1) If in one of the 12 Culture Galleries -> open that gallery & character
   * 2) Else if in one of the 16 5-Stage Evolution Families -> open the 5-stage Evolution Theater
   * 3) Else -> load its HSK shard & present the truthful 6-script Formation Inspector
   */
  const exploreCharacter = useCallback(
    (
      rawChar: string,
      opts?: { preferGraph?: boolean; recordTrail?: boolean; galleryId?: string; familyId?: string },
    ) => {
      const ch = rawChar.trim();
      if (!ch) return;
      const shouldRecord = opts?.recordTrail !== false;
      const originChar = activeOriginCharRef.current;

      // Resolve component radical variants (e.g. 氵 -> 水) if the raw glyph itself isn't in HSK 3.0
      const resolvedChar =
        galleryLookup.has(ch) || familyNodeLookup.has(ch) || hskCharSet.has(ch)
          ? ch
          : COMPONENT_ROOT_FALLBACK[ch] ?? ch;

      setSearchOpen(false);
      setSearchQuery('');

      if (opts?.preferGraph && familyNodeLookup.has(resolvedChar)) {
        const hit = familyNodeLookup.get(resolvedChar)!;
        setInspectedEntry(null);
        setSubTab('graph');
        setCategory('all');
        setSelectedFamilyId(opts.familyId ?? hit.family.id);
        setSelectedFamilyChar(resolvedChar);
        if (shouldRecord) pushToTrail(resolvedChar, originChar);
        return;
      }

      if (galleryLookup.has(resolvedChar)) {
        const hit = galleryLookup.get(resolvedChar)!;
        setInspectedEntry(null);
        setSubTab('galleries');
        setRealm('all');
        setSelectedGalleryId(opts?.galleryId ?? hit.gallery.id);
        setSelectedGalleryChar(resolvedChar);
        if (shouldRecord) pushToTrail(resolvedChar, originChar);
        return;
      }

      if (familyNodeLookup.has(resolvedChar)) {
        const hit = familyNodeLookup.get(resolvedChar)!;
        setInspectedEntry(null);
        setSubTab('graph');
        setCategory('all');
        setSelectedFamilyId(opts?.familyId ?? hit.family.id);
        setSelectedFamilyChar(resolvedChar);
        if (shouldRecord) pushToTrail(resolvedChar, originChar);
        return;
      }

      // Otherwise: load truthful formation profile from HSK 3.0 shard
      setSubTab('galleries');
      setInspectLoading(true);
      if (shouldRecord) pushToTrail(resolvedChar, originChar);
      findCharacterEntry(resolvedChar)
        .then((found) => {
          if (found) setInspectedEntry(found);
        })
        .finally(() => setInspectLoading(false));
    },
    [galleryLookup, familyNodeLookup, hskCharSet, pushToTrail],
  );

  // Sync incoming cross-tab navigation from StudyModule
  useEffect(() => {
    if (!target.token || !target.char) return;
    const preferGraph = Boolean(target.familyId && !target.galleryId);
    exploreCharacter(target.char, {
      preferGraph,
      galleryId: target.galleryId ?? undefined,
      familyId: target.familyId ?? undefined,
    });
  }, [target.token, target.char, target.galleryId, target.familyId, exploreCharacter]);

  // Close spotlight search dropdown on outside click
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: SearchIndexRow[] = [];
    for (const row of searchIndex) {
      const [ch, py, pyPlain, , enShort, zhShort] = row;
      if (
        ch === q ||
        ch.includes(q) ||
        py.toLowerCase().includes(q) ||
        pyPlain.includes(q) ||
        enShort.toLowerCase().includes(q) ||
        zhShort.toLowerCase().includes(q)
      ) {
        results.push(row);
        if (results.length >= 16) break;
      }
    }
    // Sort: exact char match first, then Culture Gallery, then 5-Stage Family, then HSK level
    return results.sort((a, b) => {
      if (a[0] === q) return -1;
      if (b[0] === q) return 1;
      const score = (c: string) => (galleryLookup.has(c) ? 2 : familyNodeLookup.has(c) ? 1 : 0);
      const diff = score(b[0]) - score(a[0]);
      return diff !== 0 ? diff : a[3] - b[3];
    });
  }, [searchQuery, searchIndex, galleryLookup, familyNodeLookup]);

  const filteredGalleries = useMemo(
    () => (realm === 'all' ? galleries : galleries.filter((g) => g.realm === realm)),
    [realm, galleries],
  );

  const activeGallery = useMemo(
    () =>
      filteredGalleries.find((g) => g.id === selectedGalleryId) ??
      filteredGalleries[0] ??
      galleries[0],
    [filteredGalleries, selectedGalleryId, galleries],
  );

  const activeGalleryEntry = useMemo(
    () =>
      activeGallery?.entries.find((e) => e.char === selectedGalleryChar) ??
      activeGallery?.entries[0] ??
      null,
    [activeGallery, selectedGalleryChar],
  );

  const activeGalleryEtyNode = activeGalleryEntry
    ? familyNodeLookup.get(activeGalleryEntry.char)?.node ?? null
    : null;

  // 5-Stage Evolution Graph derived selection
  const filteredFamilies = useMemo(
    () => (category === 'all' ? families : families.filter((f) => f.category === category)),
    [category, families],
  );

  const activeFamily = useMemo(
    () =>
      filteredFamilies.find((f) => f.id === selectedFamilyId) ??
      filteredFamilies[0] ??
      families[0],
    [filteredFamilies, selectedFamilyId, families],
  );

  const activeFamilyNode = useMemo(
    () =>
      activeFamily?.nodes.find((n) => n.char === selectedFamilyChar) ??
      activeFamily?.nodes[0] ??
      null,
    [activeFamily, selectedFamilyChar],
  );

  const formatFormationLabel = (type: HanziFormationType) => {
    if (type === 'structural') {
      return isZhUi ? '现代构字' : 'Structural';
    }
    return t.etymology.formations[type];
  };

  const canRoamComponent = (comp: string, currentChar: string): string | null => {
    const resolved =
      galleryLookup.has(comp) || familyNodeLookup.has(comp) || hskCharSet.has(comp)
        ? comp
        : COMPONENT_ROOT_FALLBACK[comp] ?? null;
    if (!resolved || resolved === currentChar) return null;
    if (galleryLookup.has(resolved) || familyNodeLookup.has(resolved) || hskCharSet.has(resolved)) {
      return resolved;
    }
    return null;
  };

  const handleStepBackTrail = () => {
    if (roamTrail.length < 2) return;
    const prevTrail = roamTrail.slice(0, -1);
    const prevChar = prevTrail[prevTrail.length - 1];
    setRoamTrail(prevTrail);
    exploreCharacter(prevChar, { recordTrail: false });
  };

  const categories: { id: 'all' | EtymologyCategory; label: string }[] = [
    { id: 'all', label: `${t.etymology.allCategories} (${families.length}组·${totalFamilyNodes}字)` },
    { id: 'plant', label: t.etymology.catPlant },
    { id: 'nature', label: t.etymology.catNature },
    { id: 'human', label: t.etymology.catHuman },
    { id: 'object', label: t.etymology.catObject },
    { id: 'life', label: t.etymology.catLife },
  ];

  return (
    <div className="space-y-6 pb-14">
      {/* Archival Masthead: Title + Sub-view Switch + Compact Spotlight Search */}
      <div className="archival-masthead flex flex-col gap-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <h1 className="font-serif-cn text-2xl font-bold tracking-tight text-[#1A1D1B] sm:text-3xl">
              {t.etymology.title}
            </h1>
            <p className="mt-1 max-w-[65ch] text-sm text-[#4F5752]">
              {isZhUi
                ? `以 ${galleries.length} 大传统文化微展厅漫游 ${totalGalleryChars} 个经典汉字，结合 ${totalFamilyNodes} 字古文字断代演变与全库 3,000 字六书部件溯源。`
                : `Explore ${galleries.length} curated Chinese culture galleries (${totalGalleryChars} icons), ${totalFamilyNodes} rigorously dated ancient script evolutions, and truthful structural decoding for all 3,000 HSK characters.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Compact Spotlight Search — zero bloated dictionary table */}
            <div ref={searchBoxRef} className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4F5752]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchMatches.length > 0) {
                    exploreCharacter(searchMatches[0][0]);
                  } else if (e.key === 'Escape') {
                    setSearchOpen(false);
                  }
                }}
                placeholder={
                  isZhUi ? '探一字之源（字 / 拼音 / 释义）' : 'Trace any char (hanzi / pinyin)…'
                }
                aria-label="搜索任意 HSK 汉字探索字源与构字"
                className="w-full rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] py-2 pl-8 pr-7 text-xs text-[#1A1D1B] placeholder:text-[#6E746F] focus:border-[#1F4E43] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  aria-label="清空搜索"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#4F5752] hover:text-[#1A1D1B]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}

              {searchOpen && searchQuery.trim().length > 0 && (
                <div
                  role="listbox"
                  className="absolute right-0 z-30 mt-1.5 max-h-80 w-full overflow-y-auto rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] py-1 shadow-lg sm:w-80"
                >
                  {searchMatches.length === 0 ? (
                    <div className="px-3.5 py-4 text-center text-xs text-[#4F5752]">
                      {isZhUi
                        ? '未在 HSK 3.0（3,000 字）中找到匹配汉字'
                        : 'No matching character in HSK 3.0 (3,000 chars)'}
                    </div>
                  ) : (
                    searchMatches.map(([ch, py, , hskLvl, enShort, zhShort]) => {
                      const inGal = galleryLookup.get(ch);
                      const inFam = familyNodeLookup.get(ch);
                      return (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => exploreCharacter(ch)}
                          className="flex w-full items-center justify-between gap-2.5 border-b border-[#EAE4D9] px-3 py-2 text-left last:border-b-0 hover:bg-[#F3EFE8]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="font-hanzi text-2xl font-bold text-[#1A1D1B]">
                              {ch}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span translate="no" className="text-xs font-semibold text-[#A83324]">
                                  {py}
                                </span>
                                <span className="tabular-nums text-[10px] text-[#4F5752]">
                                  HSK {hskLvl === 7 ? '7–9' : hskLvl}
                                </span>
                              </div>
                              <p className="truncate text-[11px] text-[#4F5752]">
                                {language === 'zh' ? zhShort || enShort : enShort}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 rounded-[4px] px-1.5 py-0.5 text-[10px] font-semibold ${
                              inGal
                                ? 'bg-[#A83324]/10 text-[#87261A]'
                                : inFam
                                  ? 'bg-[#1F4E43]/12 text-[#163A32]'
                                  : 'bg-[#EAE4D9] text-[#4F5752]'
                            }`}
                          >
                            {inGal
                              ? isZhUi
                                ? '文化展厅'
                                : 'Gallery'
                              : inFam
                                ? isZhUi
                                  ? '古文字演变'
                                  : 'Evolution'
                                : isZhUi
                                  ? '六书溯源'
                                  : 'Formation'}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* Mode Switch */}
            <div className="inline-flex rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] p-1">
              <button
                type="button"
                aria-pressed={subTab === 'galleries'}
                onClick={() => {
                  setSubTab('galleries');
                  setInspectedEntry(null);
                }}
                className={`hf-btn inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-1.5 text-xs font-semibold ${
                  subTab === 'galleries'
                    ? 'bg-[#1F4E43] text-[#FAF8F3]'
                    : 'text-[#4F5752] hover:text-[#1A1D1B]'
                }`}
              >
                <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">
                  {isZhUi
                    ? `文化微展厅 (${galleries.length}卷·${totalGalleryChars}字)`
                    : `Culture Galleries (${totalGalleryChars})`}
                </span>
              </button>
              <button
                type="button"
                aria-pressed={subTab === 'graph'}
                onClick={() => {
                  setSubTab('graph');
                  setInspectedEntry(null);
                }}
                className={`hf-btn inline-flex items-center gap-1.5 rounded-[5px] px-3.5 py-1.5 text-xs font-semibold ${
                  subTab === 'graph'
                    ? 'bg-[#1F4E43] text-[#FAF8F3]'
                    : 'text-[#4F5752] hover:text-[#1A1D1B]'
                }`}
              >
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">
                  {isZhUi
                    ? `古文字演变图谱 (${totalFamilyNodes}字)`
                    : `Script Graph (${totalFamilyNodes})`}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Roaming Breadcrumb Trail — appears cleanly once the user explores across >=2 characters */}
        {roamTrail.length >= 2 && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD6C8] pt-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <History className="h-3.5 w-3.5 text-[#4F5752]" aria-hidden="true" />
              <span className="font-semibold text-[#4F5752]">
                {isZhUi ? '漫游足迹' : 'Trail'}
              </span>
              {roamTrail.map((ch, idx) => {
                const isLast = idx === roamTrail.length - 1;
                return (
                  <span key={`${ch}-${idx}`} className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => exploreCharacter(ch, { recordTrail: false })}
                      className={`rounded-[4px] px-1.5 py-0.5 font-hanzi text-sm font-bold ${
                        isLast
                          ? 'bg-[#1F4E43] text-[#FAF8F3]'
                          : 'border border-[#DDD6C8] bg-[#FAF8F3] text-[#1A1D1B] hover:border-[#1F4E43]'
                      }`}
                    >
                      {ch}
                    </button>
                    {!isLast && (
                      <ArrowRight className="h-3 w-3 text-[#8E867A]" aria-hidden="true" />
                    )}
                  </span>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleStepBackTrail}
              className="inline-flex items-center gap-1 font-semibold text-[#1F4E43] hover:text-[#163A32]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isZhUi ? '返回上一字' : 'Back'}</span>
            </button>
          </div>
        )}
      </div>

      {/* UNIVERSAL 3,000-CHAR TRUTHFUL FORMATION INSPECTOR (when exploring a char outside curated galleries/5-stage) */}
      {(inspectedEntry || inspectLoading) && (
        <section className="folio-sheet p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] pb-4">
            <button
              type="button"
              onClick={() => setInspectedEntry(null)}
              className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] px-3 py-1.5 text-xs font-semibold text-[#1A1D1B] hover:border-[#1F4E43]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isZhUi ? '返回传统文化微展厅' : 'Back to Culture Galleries'}</span>
            </button>
            <span className="text-xs text-[#4F5752]">
              {isZhUi
                ? '全库 3,000 字实事求是构字溯源（不强凑文化典故）'
                : 'Truthful six-script structural decoding across HSK 3.0'}
            </span>
          </div>

          {inspectLoading || !inspectedEntry ? (
            <div className="py-12 text-center text-xs text-[#4F5752]">
              {isZhUi ? '正在加载该字六书构字档案…' : 'Loading character formation…'}
            </div>
          ) : (
            <div className="mt-5 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="mizige flex h-20 w-20 shrink-0 items-center justify-center rounded-[6px]">
                    <span
                      key={inspectedEntry.char}
                      className="brush-reveal font-hanzi text-5xl font-bold text-[#1A1D1B]"
                    >
                      {inspectedEntry.char}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span translate="no" className="text-xl font-bold text-[#A83324]">
                        {inspectedEntry.pinyin}
                      </span>
                      <span className="tabular-nums rounded-[4px] border border-[#DDD6C8] bg-[#F3EFE8] px-2 py-0.5 text-xs font-semibold text-[#4F5752]">
                        HSK {inspectedEntry.hskLevel === 7 ? '7–9' : inspectedEntry.hskLevel}
                      </span>
                      {inspectedEntry.formationProfile && (
                        <span className="rounded-[4px] border border-[#1F4E43]/30 bg-[#1F4E43]/8 px-2 py-0.5 text-xs font-semibold text-[#163A32]">
                          {formatFormationLabel(inspectedEntry.formationProfile.type)}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => speakChinese(inspectedEntry.char)}
                        className="hf-btn inline-flex items-center gap-1 rounded-[6px] bg-[#1A1D1B] px-2.5 py-1 text-xs font-semibold text-[#FAF8F3] hover:bg-[#1F4E43]"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.etymology.pronounce}</span>
                      </button>
                    </div>
                    <p className="mt-1.5 text-sm text-[#1A1D1B]">
                      {inspectedEntry.meanings[language]}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToStudy(inspectedEntry.char)}
                  className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] border border-[#A83324]/40 bg-[#A83324]/8 px-3.5 py-2 text-xs font-semibold text-[#87261A] hover:bg-[#A83324] hover:text-[#FAF8F3]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.etymology.goToStudy}</span>
                </button>
              </div>

              {inspectedEntry.formationProfile && (
                <div className="grid gap-6 border-t border-[#DDD6C8] pt-5 md:grid-cols-12">
                  <div className="space-y-4 md:col-span-7">
                    <h2 className="font-serif-cn text-base font-bold text-[#1A1D1B]">
                      {isZhUi ? '造字法与构字解析' : 'Formation & Structural Logic'}
                    </h2>
                    {inspectedEntry.formationProfile.explanation && (
                      <div className="max-w-[65ch] space-y-2 text-sm leading-relaxed text-[#1A1D1B]">
                        <p>{inspectedEntry.formationProfile.explanation.zh}</p>
                        {language !== 'zh' && (
                          <p className="text-xs text-[#4F5752]">
                            {inspectedEntry.formationProfile.explanation[language]}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Semantic & Phonetic Decoding */}
                    {(inspectedEntry.formationProfile.semantic ||
                      inspectedEntry.formationProfile.phonetic) && (
                      <div className="grid gap-3 border-t border-[#DDD6C8] pt-4 sm:grid-cols-2">
                        {inspectedEntry.formationProfile.semantic && (
                          <div className="space-y-1.5">
                            <div className="text-xs font-semibold text-[#1F4E43]">
                              {isZhUi ? '形旁 · 表意线索' : 'Semantic Radical (Meaning)'}
                            </div>
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] font-hanzi text-xl font-bold text-[#1A1D1B]">
                                {inspectedEntry.formationProfile.semantic.component}
                              </span>
                              <div className="min-w-0 text-xs">
                                <div className="font-semibold text-[#1A1D1B]">
                                  {inspectedEntry.formationProfile.semantic.meaning[language]}
                                </div>
                                {inspectedEntry.formationProfile.semantic.rootChar && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      exploreCharacter(
                                        inspectedEntry.formationProfile!.semantic!.rootChar!,
                                      )
                                    }
                                    className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#1F4E43] underline underline-offset-2 hover:text-[#163A32]"
                                  >
                                    <span>
                                      {isZhUi
                                        ? `点击溯源母字「${inspectedEntry.formationProfile.semantic.rootChar}」`
                                        : `Trace root 「${inspectedEntry.formationProfile.semantic.rootChar}」`}
                                    </span>
                                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {inspectedEntry.formationProfile.phonetic && (
                          <div className="space-y-1.5">
                            <div className="text-xs font-semibold text-[#264573]">
                              {isZhUi ? '声旁 · 读音线索' : 'Phonetic Component (Sound)'}
                            </div>
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] font-hanzi text-xl font-bold text-[#1A1D1B]">
                                {inspectedEntry.formationProfile.phonetic.component}
                              </span>
                              <div className="min-w-0 text-xs">
                                <div translate="no" className="font-semibold text-[#264573]">
                                  {inspectedEntry.formationProfile.phonetic.pinyin ??
                                    inspectedEntry.formationProfile.phonetic.component}
                                </div>
                                {canRoamComponent(
                                  inspectedEntry.formationProfile.phonetic.component,
                                  inspectedEntry.char,
                                ) && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      exploreCharacter(
                                        inspectedEntry.formationProfile!.phonetic!.component,
                                      )
                                    }
                                    className="mt-0.5 inline-flex items-center gap-1 font-semibold text-[#264573] underline underline-offset-2 hover:text-[#1A1D1B]"
                                  >
                                    <span>
                                      {isZhUi
                                        ? `查看「${inspectedEntry.formationProfile.phonetic.component}」字源`
                                        : `Explore 「${inspectedEntry.formationProfile.phonetic.component}」`}
                                    </span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Clickable Component Breakdown & Honest Note */}
                  <div className="space-y-4 border-t border-[#DDD6C8] pt-4 md:col-span-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <div>
                      <h3 className="font-serif-cn text-sm font-bold text-[#1A1D1B]">
                        {isZhUi ? '可点击部件拆解' : 'Clickable Components'}
                      </h3>
                      <p className="mt-1 text-xs text-[#4F5752]">
                        {isZhUi
                          ? `结构类型：${inspectedEntry.formationProfile.structure ?? '合体字'} · 点击任意部件继续溯源漫游`
                          : `Layout: ${inspectedEntry.formationProfile.structureEn ?? 'Compound'} · Click any component to roam`}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {inspectedEntry.formationProfile.components.map((comp, idx) => {
                          const targetChar = canRoamComponent(comp, inspectedEntry.char);
                          return (
                            <span key={`${comp}-${idx}`} className="inline-flex items-center gap-1.5">
                              {targetChar ? (
                                <button
                                  type="button"
                                  onClick={() => exploreCharacter(targetChar)}
                                  className="hf-btn flex h-11 min-w-[2.75rem] items-center justify-center gap-1 rounded-[6px] border border-[#1F4E43]/40 bg-[#FAF8F3] px-2.5 font-hanzi text-xl font-bold text-[#1A1D1B] hover:border-[#1F4E43] hover:bg-[#1F4E43] hover:text-[#FAF8F3]"
                                  title={`点击探源「${targetChar}」`}
                                >
                                  <span>{comp}</span>
                                  {targetChar !== comp && (
                                    <span className="font-sans text-[10px] font-medium opacity-75">
                                      →{targetChar}
                                    </span>
                                  )}
                                </button>
                              ) : (
                                <span className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] font-hanzi text-xl font-bold text-[#4F5752]">
                                  {comp}
                                </span>
                              )}
                              {idx < inspectedEntry.formationProfile!.components.length - 1 && (
                                <span className="text-xs font-bold text-[#4F5752]">+</span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {inspectedEntry.visualSceneKey && (
                      <div className="border-t border-[#DDD6C8] pt-3">
                        <VisualSceneCanvas sceneKey={inspectedEntry.visualSceneKey} compact />
                      </div>
                    )}

                    <p className="border-t border-[#DDD6C8] pt-3 text-xs leading-relaxed text-[#4F5752]">
                      {isZhUi
                        ? '本字属常用构字/形声字，此处如实呈现其造字结构与部件关联，不强行编造传统文化典故。点击形旁母字或下方同形旁文化展品，即可继续探索传统文化脉络。'
                        : 'This character is best learned via its genuine structural and phonetic cues rather than forced folklore. Click its semantic root or any same-radical gallery character below to continue exploring Chinese culture.'}
                    </p>
                  </div>
                </div>
              )}

              {/* Same-Radical Cultural Discovery Back-Links across all 3,000 HSK chars */}
              {sameRadicalCultureMatches.length > 0 && (
                <div className="border-t border-[#DDD6C8] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#1F4E43]">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {isZhUi
                          ? `同形旁文化展品推荐（与「${inspectedEntry.formationProfile?.semantic?.component ?? inspectedEntry.radical}」同源）`
                          : `Same-Radical Culture Gallery Picks (${inspectedEntry.formationProfile?.semantic?.component ?? inspectedEntry.radical})`}
                      </span>
                    </h3>
                    <span className="text-[11px] text-[#4F5752]">
                      {isZhUi ? '点击直接漫游至对应文化微展厅' : 'Click to jump straight into its gallery'}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {sameRadicalCultureMatches.map(({ entry: galEntry }) => (
                      <button
                        key={galEntry.char}
                        type="button"
                        onClick={() => exploreCharacter(galEntry.char)}
                        className="hf-btn inline-flex items-center gap-2 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8]/75 px-3 py-1.5 text-left hover:border-[#1F4E43] hover:bg-[#FAF8F3]"
                      >
                        <span className="font-hanzi text-lg font-bold text-[#1A1D1B]">
                          {galEntry.char}
                        </span>
                        <span className="max-w-[7.5rem] truncate text-[11px] text-[#4F5752]">
                          {galEntry.meaning[language].split(/[；;]/)[0]}
                        </span>
                        <ArrowRight className="h-3 w-3 text-[#1F4E43]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* VIEW 1: 12 TRADITIONAL CULTURE MICRO-GALLERIES (Default Flagship View) */}
      {subTab === 'galleries' && !inspectedEntry && !inspectLoading && activeGallery && activeGalleryEntry && (
        <div className="space-y-6">
          {/* 4-Realm Filter + Compact 12-Gallery Archival Scroll Index */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'nature', 'living', 'society', 'spirit'] as const).map((r) => {
                  const active = realm === r;
                  const count =
                    r === 'all'
                      ? galleries.length
                      : galleries.filter((g) => g.realm === r).length;
                  return (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setRealm(r);
                        const nextList =
                          r === 'all' ? galleries : galleries.filter((g) => g.realm === r);
                        if (nextList.length > 0 && !nextList.some((g) => g.id === selectedGalleryId)) {
                          setSelectedGalleryId(nextList[0].id);
                          setSelectedGalleryChar(nextList[0].entries[0].char);
                        }
                      }}
                      className={`hf-btn rounded-[6px] px-3 py-1.5 text-xs font-semibold ${
                        active
                          ? 'bg-[#1F4E43] text-[#FAF8F3]'
                          : 'border border-[#DDD6C8] bg-[#FAF8F3] text-[#4F5752] hover:border-[#1F4E43] hover:text-[#1A1D1B]'
                      }`}
                    >
                      {isZhUi ? REALM_LABELS[r].zh : REALM_LABELS[r].en}{' '}
                      <span className="tabular-nums opacity-80">({count})</span>
                    </button>
                  );
                })}
              </div>

              <span className="tabular-nums text-xs text-[#4F5752]">
                {isZhUi
                  ? `精选 ${totalGalleryChars} 个文化汉字 · 拒绝牵强凑数`
                  : `${totalGalleryChars} curated cultural icons`}
              </span>
            </div>

            {/* Archival Gallery Index: horizontal snap shelf on mobile, symmetric 5-col grid on desktop */}
            <div className="flex snap-x gap-2.5 overflow-x-auto pb-1.5 md:grid md:grid-cols-3 md:overflow-visible md:pb-0 lg:grid-cols-5">
              {filteredGalleries.map((gal) => {
                const active = gal.id === activeGallery.id;
                return (
                  <button
                    key={gal.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedGalleryId(gal.id);
                      setSelectedGalleryChar(gal.entries[0].char);
                    }}
                    className={`hf-card-link flex w-44 shrink-0 snap-start items-center gap-2.5 rounded-[6px] border p-2.5 text-left md:w-auto ${
                      active
                        ? 'border-[#1F4E43] bg-[#FAF8F3] ring-1 ring-[#1F4E43]/35'
                        : 'border-[#DDD6C8] bg-[#FAF8F3]/65 hover:border-[#1F4E43] hover:bg-[#FAF8F3]'
                    }`}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] font-hanzi text-xl font-bold text-[#FAF8F3]"
                      style={{ backgroundColor: gal.accentColor }}
                    >
                      {gal.coverChar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-serif-cn text-xs font-bold text-[#1A1D1B]">
                        {gal.title[uiLang]}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-[#4F5752]">
                        {gal.entries
                          .slice(0, 5)
                          .map((e) => e.char)
                          .join('·')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Exhibition Two-Column Editorial Spread */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Column (5 cols): Curatorial Wall Text + 16-Character Exhibition Grid */}
            <aside className="min-w-0 lg:col-span-5">
              <div className="folio-sheet p-5">
                <div className="flex items-start justify-between gap-3 border-b border-[#DDD6C8] pb-3.5">
                  <div className="min-w-0">
                    <h2 className="font-serif-cn text-lg font-bold text-[#1A1D1B]">
                      {activeGallery.title[language]}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4F5752]">
                      {activeGallery.subtitle[language]}
                    </p>
                  </div>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] font-hanzi text-2xl font-bold text-[#FAF8F3]"
                    style={{ backgroundColor: activeGallery.accentColor }}
                  >
                    {activeGallery.coverChar}
                  </span>
                </div>

                {/* Exhibition Curatorial Introduction */}
                <div className="mt-3.5 space-y-1.5 border-b border-[#DDD6C8] pb-4 text-xs leading-relaxed text-[#1A1D1B]">
                  <p>{activeGallery.curatorialNote.zh}</p>
                  {language !== 'zh' && (
                    <p className="text-[#4F5752]">{activeGallery.curatorialNote[language]}</p>
                  )}
                </div>

                {/* 4x4 Specimen Tile Grid */}
                <div className="mt-4">
                  <div className="mb-2.5 flex items-center justify-between text-[11px] text-[#4F5752]">
                    <span>
                      {isZhUi
                        ? `本卷展品（${activeGallery.entries.length} 字）`
                        : `Exhibit Characters (${activeGallery.entries.length})`}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="inline-block h-2 w-2 rounded-full bg-[#1F4E43]"
                        aria-hidden="true"
                      />
                      <span>{isZhUi ? '含古文字演变' : 'Script Morph'}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {activeGallery.entries.map((item) => {
                      const isSelected = item.char === activeGalleryEntry.char;
                      const has5Stage = Boolean(item.etymologyFamilyId);
                      return (
                        <button
                          key={item.char}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setSelectedGalleryChar(item.char);
                            pushToTrail(item.char);
                          }}
                          className={`hf-btn relative flex flex-col items-center justify-center rounded-[6px] border px-1.5 py-2.5 text-center ${
                            isSelected
                              ? 'border-[#1F4E43] bg-[#1F4E43] text-[#FAF8F3]'
                              : 'border-[#DDD6C8] bg-[#F3EFE8]/60 text-[#1A1D1B] hover:border-[#1F4E43] hover:bg-[#FAF8F3]'
                          }`}
                        >
                          {has5Stage && (
                            <span
                              className={`absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full ${
                                isSelected ? 'bg-[#FAF8F3]' : 'bg-[#1F4E43]'
                              }`}
                              title="含 60fps 古文字断代演变动画"
                            />
                          )}
                          <span className="font-hanzi text-2xl font-bold leading-none">
                            {item.char}
                          </span>
                          <span
                            translate="no"
                            className={`mt-1 truncate text-[10px] font-medium ${
                              isSelected ? 'text-[#FAF8F3]/85' : 'text-[#4F5752]'
                            }`}
                          >
                            {item.pinyin}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Column (7 cols): Specimen Folio Stage */}
            <article className="min-w-0 lg:col-span-7">
              <div className="folio-sheet p-5 sm:p-6">
                {/* Specimen Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD6C8] pb-4">
                  <div className="flex items-center gap-4">
                    <div className="mizige flex h-20 w-20 shrink-0 items-center justify-center rounded-[6px]">
                      <span
                        key={activeGalleryEntry.char}
                        className="brush-reveal font-hanzi text-5xl font-bold text-[#1A1D1B]"
                      >
                        {activeGalleryEntry.char}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span translate="no" className="text-xl font-bold text-[#A83324]">
                          {activeGalleryEntry.pinyin}
                        </span>
                        <span className="rounded-[4px] border border-[#1F4E43]/30 bg-[#1F4E43]/8 px-2 py-0.5 text-xs font-semibold text-[#163A32]">
                          {formatFormationLabel(activeGalleryEntry.formation)}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakChinese(activeGalleryEntry.char)}
                          className="hf-btn inline-flex items-center gap-1 rounded-[6px] bg-[#1A1D1B] px-2.5 py-1 text-xs font-semibold text-[#FAF8F3] hover:bg-[#1F4E43]"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.etymology.pronounce}</span>
                        </button>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-[#1A1D1B]">
                        {activeGalleryEntry.meaning[language]}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToStudy(activeGalleryEntry.char)}
                    className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] border border-[#A83324]/40 bg-[#A83324]/8 px-3.5 py-2 text-xs font-semibold text-[#87261A] hover:bg-[#A83324] hover:text-[#FAF8F3]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.etymology.goToStudy}</span>
                  </button>
                </div>

                {/* Embedded 5-Stage Evolution Theater (when character is in the 73-char 5-stage library) */}
                {activeGalleryEtyNode ? (
                  <div className="mt-5 border-b border-[#DDD6C8] pb-5">
                    <EvolutionTheater node={activeGalleryEtyNode} language={language} uiLang={uiLang}
                      t={t}
                      compact
                    />
                  </div>
                ) : activeGalleryEntry.visualSceneKey ? (
                  <div className="mt-5 border-b border-[#DDD6C8] pb-5">
                    <VisualSceneCanvas sceneKey={activeGalleryEntry.visualSceneKey} compact />
                  </div>
                ) : null}

                {/* Clickable Component Formula Bar */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-[#4F5752]">
                      {isZhUi ? '构字拆解' : 'Components'}
                    </span>
                    {activeGalleryEntry.components.map((comp, idx) => {
                      const roamTarget = canRoamComponent(comp, activeGalleryEntry.char);
                      return (
                        <span key={`${comp}-${idx}`} className="inline-flex items-center gap-1.5">
                          {roamTarget ? (
                            <button
                              type="button"
                              onClick={() => exploreCharacter(roamTarget)}
                              className="hf-btn inline-flex h-9 min-w-[2.25rem] items-center justify-center gap-1 rounded-[5px] border border-[#1F4E43]/40 bg-[#FAF8F3] px-2 font-hanzi text-lg font-bold text-[#1A1D1B] hover:border-[#1F4E43] hover:bg-[#1F4E43] hover:text-[#FAF8F3]"
                              title={`点击漫游至「${roamTarget}」`}
                            >
                              <span>{comp}</span>
                              {roamTarget !== comp && (
                                <span className="font-sans text-[10px] font-medium opacity-75">
                                  →{roamTarget}
                                </span>
                              )}
                            </button>
                          ) : (
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[5px] border border-[#DDD6C8] bg-[#F3EFE8] font-hanzi text-lg font-bold text-[#1A1D1B]">
                              {comp}
                            </span>
                          )}
                          {idx < activeGalleryEntry.components.length - 1 && (
                            <span className="text-xs font-bold text-[#4F5752]">+</span>
                          )}
                        </span>
                      );
                    })}
                    <span className="text-xs font-bold text-[#4F5752]">=</span>
                    <span className="font-hanzi text-lg font-bold text-[#A83324]">
                      {activeGalleryEntry.char}
                    </span>
                  </div>

                  {activeGalleryEntry.etymologyFamilyId && (
                    <button
                      type="button"
                      onClick={() =>
                        exploreCharacter(activeGalleryEntry.char, {
                          preferGraph: true,
                          familyId: activeGalleryEntry.etymologyFamilyId,
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F4E43] underline underline-offset-4 hover:text-[#163A32]"
                    >
                      <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isZhUi ? '查看所属部件家族图谱' : 'View Radical Family'}</span>
                    </button>
                  )}
                </div>

                {/* Editorial Reading Spread: Etymology Brief + Cultural Insight + Idiom */}
                <div className="mt-5 space-y-5">
                  <section className="space-y-1.5">
                    <h3 className="font-serif-cn text-sm font-bold text-[#1A1D1B]">
                      {isZhUi ? '字源演变与造字逻辑' : 'Etymology & Character Logic'}
                    </h3>
                    <div className="max-w-[65ch] space-y-2 text-sm leading-relaxed text-[#1A1D1B]">
                      <p>{activeGalleryEntry.etymologyBrief.zh}</p>
                      {language !== 'zh' && (
                        <p className="text-xs leading-relaxed text-[#4F5752]">
                          {activeGalleryEntry.etymologyBrief[language]}
                        </p>
                      )}
                    </div>
                  </section>

                  <section className="space-y-1.5 border-t border-[#DDD6C8] pt-4">
                    <h3 className="font-serif-cn text-sm font-bold text-[#8A5E14]">
                      {isZhUi
                        ? '传统文化解说 · 跨文化视角'
                        : 'Traditional Culture & Cross-Cultural Insight'}
                    </h3>
                    <div className="max-w-[65ch] space-y-2 text-sm leading-relaxed text-[#1A1D1B]">
                      <p>{activeGalleryEntry.cultureInsight.zh}</p>
                      {language !== 'zh' && (
                        <p className="text-xs leading-relaxed text-[#4F5752]">
                          {activeGalleryEntry.cultureInsight[language]}
                        </p>
                      )}
                    </div>
                  </section>

                  {activeGalleryEntry.idiom && (
                    <section className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDD6C8] pt-4">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-serif-cn text-base font-bold text-[#A83324]">
                            {activeGalleryEntry.idiom.phrase}
                          </span>
                          <span translate="no" className="text-xs text-[#4F5752]">
                            {activeGalleryEntry.idiom.pinyin}
                          </span>
                        </div>
                        <p className="text-xs text-[#4F5752]">
                          {activeGalleryEntry.idiom.meaning.zh}
                          {language !== 'zh'
                            ? ` — ${activeGalleryEntry.idiom.meaning[language]}`
                            : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakChinese(activeGalleryEntry.idiom!.phrase)}
                        aria-label={`朗读成语「${activeGalleryEntry.idiom.phrase}」`}
                        className="hf-btn inline-flex items-center gap-1 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8] px-2.5 py-1.5 text-xs font-semibold text-[#1A1D1B] hover:border-[#1F4E43] hover:text-[#1F4E43]"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isZhUi ? '朗读典故' : 'Listen'}</span>
                      </button>
                    </section>
                  )}

                  {/* Clickable Cultural Roaming Links */}
                  <section className="border-t border-[#DDD6C8] pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[#4F5752]">
                        <Compass className="h-3.5 w-3.5 text-[#1F4E43]" aria-hidden="true" />
                        <span>
                          {isZhUi
                            ? '关联字漫游（点击跳转探索相关文化或字源）'
                            : 'Continue Roaming Related Characters'}
                        </span>
                      </h3>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeGalleryEntry.relatedChars.map((relChar) => {
                        const relGal = galleryLookup.get(relChar);
                        const relFam = familyNodeLookup.get(relChar);
                        return (
                          <button
                            key={relChar}
                            type="button"
                            onClick={() => exploreCharacter(relChar)}
                            className="hf-btn inline-flex items-center gap-2 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8]/75 px-3 py-1.5 text-left hover:border-[#1F4E43] hover:bg-[#FAF8F3]"
                          >
                            <span className="font-hanzi text-lg font-bold text-[#1A1D1B]">
                              {relChar}
                            </span>
                            <span className="max-w-[8.5rem] truncate text-[11px] text-[#4F5752]">
                              {relGal
                                ? relGal.entry.meaning[language].split(/[；;]/)[0]
                                : relFam
                                  ? isZhUi
                                    ? '古文字演变'
                                    : 'Evolution'
                                  : isZhUi
                                    ? '六书溯源'
                                    : 'Formation'}
                            </span>
                            <ArrowRight className="h-3 w-3 text-[#1F4E43]" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  </section>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}

      {/* VIEW 2: 16 RADICAL FAMILIES & 73-CHAR 60FPS 5-STAGE EVOLUTION GRAPH */}
      {subTab === 'graph' && !inspectedEntry && !inspectLoading && activeFamily && activeFamilyNode && (
        <div className="space-y-6">
          <div className="rounded-[8px] border border-[#DDD6C8] bg-[#FAF8F3] p-5">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`hf-btn rounded-[6px] px-3 py-1.5 text-xs font-semibold ${
                    category === cat.id
                      ? 'bg-[#1F4E43] text-[#FAF8F3]'
                      : 'border border-[#DDD6C8] bg-[#F3EFE8] text-[#4F5752] hover:border-[#1F4E43] hover:text-[#1A1D1B]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex snap-x gap-2.5 overflow-x-auto pb-1.5 md:grid md:grid-cols-3 md:overflow-visible md:pb-0 lg:grid-cols-4">
              {filteredFamilies.map((fam) => {
                const active = fam.id === activeFamily.id;
                return (
                  <button
                    key={fam.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedFamilyId(fam.id);
                      setSelectedFamilyChar(fam.nodes[0].char);
                    }}
                    className={`hf-card-link flex w-48 shrink-0 snap-start items-center gap-3 rounded-[6px] border p-2.5 text-left md:w-auto ${
                      active
                        ? 'border-[#1F4E43] bg-[#1F4E43]/8 ring-1 ring-[#1F4E43]/30'
                        : 'border-[#DDD6C8] bg-[#F3EFE8]/60 hover:border-[#1F4E43] hover:bg-[#FAF8F3]'
                    }`}
                  >
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] font-hanzi text-2xl font-bold text-[#FAF8F3]"
                      style={{ backgroundColor: fam.accentColor }}
                    >
                      {fam.rootComponent}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#1A1D1B]">
                        {fam.nodes.map((n) => n.char).join(' · ')}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-[#4F5752]">
                        {fam.title[language]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Interactive Radical Family Graph */}
            <aside className="min-w-0 lg:col-span-5">
              <div className="folio-sheet p-5">
                <div className="flex items-center gap-2 font-serif-cn text-base font-bold text-[#1A1D1B]">
                  <GitBranch className="h-4 w-4 text-[#1F4E43]" aria-hidden="true" />
                  <span>可点击关联图谱 · {activeFamily.rootComponent}</span>
                </div>
                <p className="mt-1 text-xs text-[#4F5752]">{activeFamily.subtitle[language]}</p>

                <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[#4F5752]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F4E43]">
                    <span className="h-2 w-2 rounded-full bg-[#1F4E43]" aria-hidden="true" />
                    字源演变关系
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#264573]">
                    <span className="h-2 w-2 rounded-full bg-[#264573]" aria-hidden="true" />
                    构字部件联系
                  </span>
                </div>

                <div className="mt-4 max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
                  {activeFamily.nodes.map((node, index) => {
                    const isSelected = node.char === activeFamilyNode.char;
                    const isStructural = node.relationType === 'structural';
                    const inGallery = galleryLookup.has(node.char);
                    return (
                      <div key={node.char}>
                        {index > 0 && (
                          <div className="mb-1.5 ml-5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#4F5752]">
                            <span
                              className={`inline-block h-3.5 w-0.5 ${
                                isStructural ? 'bg-[#264573]/50' : 'bg-[#1F4E43]/60'
                              }`}
                            />
                            <span>
                              {node.parentChar ?? activeFamily.rootComponent} → {node.char}
                            </span>
                            <span className="rounded-[4px] bg-[#EAE4D9] px-1.5 py-0.5 text-[10px] font-medium text-[#1A1D1B]">
                              {node.components.join(' + ')}
                            </span>
                            <span
                              className={`text-[10px] font-semibold ${
                                isStructural ? 'text-[#264573]' : 'text-[#1F4E43]'
                              }`}
                            >
                              {isStructural ? '构字联系' : '字源演变'}
                            </span>
                          </div>
                        )}

                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setSelectedFamilyChar(node.char);
                            pushToTrail(node.char);
                          }}
                          className={`hf-card-link flex w-full items-center justify-between gap-3 rounded-[6px] border p-3 text-left ${
                            isSelected
                              ? 'border-[#1F4E43] bg-[#1F4E43]/8'
                              : 'border-[#DDD6C8] bg-[#F3EFE8]/60 hover:border-[#1F4E43] hover:bg-[#FAF8F3]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[5px] font-hanzi text-3xl font-bold ${
                                isSelected
                                  ? 'bg-[#1F4E43] text-[#FAF8F3]'
                                  : 'border border-[#DDD6C8] bg-[#FAF8F3] text-[#1A1D1B]'
                              }`}
                            >
                              {node.char}
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span translate="no" className="text-sm font-bold text-[#A83324]">
                                  {node.pinyin}
                                </span>
                                <span className="rounded-[4px] bg-[#EAE4D9] px-1.5 py-0.5 text-[10px] font-semibold text-[#4F5752]">
                                  {t.etymology.formations[node.formation]}
                                </span>
                                {inGallery && (
                                  <span className="rounded-[4px] bg-[#A83324]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#87261A]">
                                    {isZhUi ? '文化展厅' : 'Gallery'}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 truncate text-xs text-[#4F5752]">
                                {node.meaning[language]}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-4 w-4 shrink-0 ${
                              isSelected ? 'text-[#1F4E43]' : 'text-[#8E867A]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right: 60fps Evolution Theater + Story + Cross-Link to Culture Gallery */}
            <article className="min-w-0 lg:col-span-7">
              <div className="folio-sheet p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6C8] pb-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      key={activeFamilyNode.char}
                      className="brush-reveal font-hanzi text-5xl font-bold text-[#1A1D1B]"
                    >
                      {activeFamilyNode.char}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xl font-bold text-[#A83324]" translate="no">
                          {activeFamilyNode.pinyin}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakChinese(activeFamilyNode.char)}
                          className="hf-btn inline-flex items-center gap-1 rounded-[6px] bg-[#1A1D1B] px-2.5 py-1 text-xs font-semibold text-[#FAF8F3] hover:bg-[#1F4E43]"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.etymology.pronounce}</span>
                        </button>
                      </div>
                      <p className="mt-1 text-sm text-[#4F5752]">
                        {activeFamilyNode.meaning[language]}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {galleryLookup.has(activeFamilyNode.char) && (
                      <button
                        type="button"
                        onClick={() => exploreCharacter(activeFamilyNode.char)}
                        className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] border border-[#1F4E43] bg-[#1F4E43]/8 px-3 py-2 text-xs font-semibold text-[#163A32] hover:bg-[#1F4E43] hover:text-[#FAF8F3]"
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isZhUi ? '看文化展厅解说' : 'Culture Story'}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onJumpToStudy(activeFamilyNode.char)}
                      className="hf-btn inline-flex items-center gap-1.5 rounded-[6px] border border-[#A83324]/40 bg-[#A83324]/8 px-3 py-2 text-xs font-semibold text-[#87261A] hover:bg-[#A83324] hover:text-[#FAF8F3]"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.etymology.goToStudy}</span>
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <EvolutionTheater node={activeFamilyNode} language={language} uiLang={uiLang} t={t} />
                </div>

                {/* Story + Clickable Components (Archival Hairline Split) */}
                <div className="mt-5 grid gap-5 border-t border-[#DDD6C8] pt-5 sm:grid-cols-3">
                  <div className="space-y-2 sm:col-span-2">
                    <h3 className="font-serif-cn text-sm font-bold text-[#1A1D1B]">
                      {t.etymology.storyTitle}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#1A1D1B]">
                      {activeFamilyNode.story.zh}
                    </p>
                    {language !== 'zh' && (
                      <p className="text-xs leading-relaxed text-[#4F5752]">
                        {activeFamilyNode.story[language]}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3 border-t border-[#DDD6C8] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                    <div>
                      <h3 className="font-serif-cn text-sm font-bold text-[#1A1D1B]">
                        {t.etymology.componentsTitle}
                      </h3>
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        {activeFamilyNode.components.map((comp, idx) => {
                          const roamTarget = canRoamComponent(comp, activeFamilyNode.char);
                          return (
                            <span key={`${comp}-${idx}`} className="inline-flex items-center gap-1">
                              {roamTarget ? (
                                <button
                                  type="button"
                                  onClick={() => exploreCharacter(roamTarget)}
                                  className="hf-btn flex h-9 min-w-[2.25rem] items-center justify-center rounded-[5px] border border-[#1F4E43]/40 bg-[#FAF8F3] px-1.5 font-hanzi text-lg font-bold text-[#1A1D1B] hover:border-[#1F4E43] hover:bg-[#1F4E43] hover:text-[#FAF8F3]"
                                  title={`点击漫游至「${roamTarget}」`}
                                >
                                  {comp}
                                </button>
                              ) : (
                                <span className="flex h-9 w-9 items-center justify-center rounded-[5px] border border-[#DDD6C8] bg-[#F3EFE8] font-hanzi text-lg font-bold text-[#1A1D1B]">
                                  {comp}
                                </span>
                              )}
                              {idx < activeFamilyNode.components.length - 1 && (
                                <span className="text-xs font-bold text-[#4F5752]">+</span>
                              )}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-[#DDD6C8] pt-3">
                      <span className="text-xs text-[#4F5752]">{t.etymology.formationTitle}</span>
                      <div className="mt-1 text-xs font-bold text-[#1F4E43]">
                        {t.etymology.formations[activeFamilyNode.formation]}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}
    </div>
  );
}
