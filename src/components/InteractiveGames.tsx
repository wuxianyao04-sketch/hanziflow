import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  Puzzle,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  AssemblyPuzzle,
  EtymologyFamily,
  EtymologyNode,
  EvolutionStage,
  HanziEntry,
  LangCode,
  PictureQuizItem,
} from '../types/hanzi';
import { speakChinese } from '../services/speech';
import { shuffle } from '../utils/array';
import { VisualSceneCanvas } from './VisualSceneCanvas';

interface InteractiveGamesProps {
  characters: HanziEntry[];
  puzzles: AssemblyPuzzle[];
  pictureItems: PictureQuizItem[];
  etymologyFamilies: EtymologyFamily[];
  unlockedCards: string[];
  onUnlockCard: (char: string) => void;
  language: LangCode;
}

type GameTab = 'assembly' | 'picture' | 'timeline';
type TimelineEdition = 'simple' | 'learner' | 'advanced';

const STAGE_LABELS: Record<EvolutionStage['stage'], { zh: string; en: string }> = {
  oracle: { zh: '甲骨文', en: 'Oracle' },
  bronze: { zh: '金文', en: 'Bronze' },
  seal: { zh: '小篆', en: 'Seal' },
  clerical: { zh: '隶书', en: 'Clerical' },
  regular: { zh: '楷书', en: 'Regular' },
};

const STAGE_ORDER: EvolutionStage['stage'][] = ['oracle', 'bronze', 'seal', 'clerical', 'regular'];
const STAGE_COLORS = ['#7A4B2A', '#5C4A28', '#8E261A', '#264573', '#181614'];

export function InteractiveGames({
  characters,
  puzzles,
  pictureItems,
  etymologyFamilies,
  unlockedCards,
  onUnlockCard,
  language,
}: InteractiveGamesProps) {
  const [activeGame, setActiveGame] = useState<GameTab>('assembly');

  const charMap = useMemo(() => {
    const m = new Map<string, HanziEntry>();
    characters.forEach((c) => m.set(c.char, c));
    return m;
  }, [characters]);

  // --- GAME 1: COMPONENT ASSEMBLY (20 puzzles) ---
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [assemblyResult, setAssemblyResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [assemblySolved, setAssemblySolved] = useState<number>(0);

  const currentPuzzle = puzzles[puzzleIdx] ?? puzzles[0];
  const puzzleTiles = useMemo(() => {
    if (!currentPuzzle) return [];
    const combined = [...currentPuzzle.components, ...currentPuzzle.distractors];
    // Deterministic pseudo-shuffle per puzzle id so tiles don't jump on re-render
    return combined
      .map((label, i) => ({ label, sortKey: ((i * 7 + currentPuzzle.id.length * 3) % 11) }))
      .sort((a, b) => a.sortKey - b.sortKey)
      .map((x) => x.label);
  }, [currentPuzzle]);

  const handlePickTile = (tileIdx: number) => {
    if (!currentPuzzle || assemblyResult === 'correct') return;
    if (pickedIndices.includes(tileIdx)) {
      setPickedIndices((prev) => prev.filter((i) => i !== tileIdx));
      setAssemblyResult('idle');
      return;
    }
    if (pickedIndices.length >= currentPuzzle.components.length) return;
    const next = [...pickedIndices, tileIdx];
    setPickedIndices(next);

    if (next.length === currentPuzzle.components.length) {
      const chosen = next.map((i) => puzzleTiles[i]).sort();
      const expected = [...currentPuzzle.components].sort();
      const ok = chosen.every((val, i) => val === expected[i]);
      if (ok) {
        setAssemblyResult('correct');
        setAssemblySolved((s) => s + 1);
        speakChinese(currentPuzzle.targetChar);
      } else {
        setAssemblyResult('wrong');
      }
    }
  };

  const handleNextPuzzle = () => {
    setPuzzleIdx((i) => (i + 1) % puzzles.length);
    setPickedIndices([]);
    setAssemblyResult('idle');
  };

  // --- GAME 2: PICTURE TO CHARACTER (12 scenes) ---
  const [picIdx, setPicIdx] = useState(0);
  const [picChosen, setPicChosen] = useState<string | null>(null);
  const [picScore, setPicScore] = useState(0);

  const currentPic = pictureItems[picIdx] ?? pictureItems[0];
  const currentPicEntry = currentPic ? charMap.get(currentPic.targetChar) : null;

  const handlePicAnswer = (opt: string) => {
    if (picChosen !== null || !currentPic) return;
    setPicChosen(opt);
    if (opt === currentPic.targetChar) {
      setPicScore((s) => s + 1);
    }
    speakChinese(currentPic.targetChar);
  };

  const handleNextPic = () => {
    setPicIdx((i) => (i + 1) % pictureItems.length);
    setPicChosen(null);
  };

  // --- GAME 3: EVOLUTION TIMELINE DRAG & COLLECTIBLE CARDS ---
  const [edition, setEdition] = useState<TimelineEdition>('simple');
  const allEtyNodes = useMemo(() => {
    const list: EtymologyNode[] = [];
    // Timeline card game uses 5 fixed slots (Oracle -> Regular), so only include full 5-stage attested characters
    etymologyFamilies.forEach((f) =>
      f.nodes.forEach((n) => {
        if (n.stages.length === 5) list.push(n);
      }),
    );
    return list;
  }, [etymologyFamilies]);

  const editionNodes = useMemo(() => {
    if (edition === 'advanced') {
      return allEtyNodes.filter((n) => n.difficulty === 'advanced');
    }
    return allEtyNodes.filter((n) => n.difficulty === 'simple');
  }, [allEtyNodes, edition]);

  const [timelineNodeIdx, setTimelineNodeIdx] = useState(0);
  const activeTimelineNode = editionNodes[timelineNodeIdx % Math.max(editionNodes.length, 1)] ?? allEtyNodes[0];

  const [trayStages, setTrayStages] = useState<EvolutionStage[]>(() =>
    activeTimelineNode ? shuffle(activeTimelineNode.stages) : [],
  );
  const [placedSlots, setPlacedSlots] = useState<(EvolutionStage | null)[]>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const [selectedTrayStage, setSelectedTrayStage] = useState<EvolutionStage['stage'] | null>(null);
  const [timelineStatus, setTimelineStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');

  const initTimelineForNode = (node: EtymologyNode) => {
    setTrayStages(shuffle(node.stages));
    setPlacedSlots([null, null, null, null, null]);
    setSelectedTrayStage(null);
    setTimelineStatus('playing');
  };

  const handleChangeEdition = (nextEd: TimelineEdition) => {
    setEdition(nextEd);
    setTimelineNodeIdx(0);
    const pool =
      nextEd === 'advanced'
        ? allEtyNodes.filter((n) => n.difficulty === 'advanced')
        : allEtyNodes.filter((n) => n.difficulty === 'simple');
    if (pool[0]) initTimelineForNode(pool[0]);
  };

  const handlePlaceStage = (stageKey: EvolutionStage['stage'], slotIdx: number) => {
    if (timelineStatus === 'correct') return;
    const found = trayStages.find((s) => s.stage === stageKey);
    if (!found) return;

    const existingInSlot = placedSlots[slotIdx];
    const nextSlots = [...placedSlots];
    nextSlots[slotIdx] = found;

    const nextTray = trayStages.filter((s) => s.stage !== stageKey);
    if (existingInSlot) nextTray.push(existingInSlot);

    setPlacedSlots(nextSlots);
    setTrayStages(nextTray);
    setSelectedTrayStage(null);
    setTimelineStatus('playing');
  };

  const handleRemoveSlot = (slotIdx: number) => {
    if (timelineStatus === 'correct') return;
    const existing = placedSlots[slotIdx];
    if (!existing) return;
    const nextSlots = [...placedSlots];
    nextSlots[slotIdx] = null;
    setPlacedSlots(nextSlots);
    setTrayStages((prev) => [...prev, existing]);
    setTimelineStatus('playing');
  };

  const handleCheckTimeline = () => {
    if (placedSlots.some((s) => s === null) || !activeTimelineNode) return;
    const ok = placedSlots.every((s, idx) => s?.stage === STAGE_ORDER[idx]);
    if (ok) {
      setTimelineStatus('correct');
      onUnlockCard(activeTimelineNode.char);
      speakChinese(activeTimelineNode.char);
    } else {
      setTimelineStatus('wrong');
    }
  };

  const handleNextTimelineNode = () => {
    const nextIndex = (timelineNodeIdx + 1) % editionNodes.length;
    setTimelineNodeIdx(nextIndex);
    const nextNode = editionNodes[nextIndex];
    if (nextNode) initTimelineForNode(nextNode);
  };

  return (
    <div className="space-y-5">
      {/* Game Selector */}
      <div className="grid gap-3 sm:grid-cols-3">
        <button
          onClick={() => setActiveGame('assembly')}
          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
            activeGame === 'assembly'
              ? 'border-[#2F6F5E] bg-[#2F6F5E]/[0.09] ring-1 ring-[#2F6F5E]/40'
              : 'border-[#E6DDD0] bg-[#FFFDF9] hover:border-[#CBBBA4]'
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2F6F5E]/15 text-[#235648]">
            <Puzzle className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#1F1D1A]">汉字部件拼装</div>
            <div className="text-[11px] text-[#6B6358]">20 题精选 · 木+木=林</div>
          </div>
        </button>

        <button
          onClick={() => setActiveGame('picture')}
          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
            activeGame === 'picture'
              ? 'border-[#B83B2A] bg-[#B83B2A]/[0.08] ring-1 ring-[#B83B2A]/40'
              : 'border-[#E6DDD0] bg-[#FFFDF9] hover:border-[#CBBBA4]'
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B83B2A]/12 text-[#9E2A1B]">
            <ImageIcon className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#1F1D1A]">看图选字游戏</div>
            <div className="text-[11px] text-[#6B6358]">12 组场景图 · 四选一</div>
          </div>
        </button>

        <button
          onClick={() => {
            setActiveGame('timeline');
            if (activeTimelineNode && trayStages.length === 0 && placedSlots.every((s) => s === null)) {
              initTimelineForNode(activeTimelineNode);
            }
          }}
          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
            activeGame === 'timeline'
              ? 'border-[#C28C2C] bg-[#C28C2C]/[0.1] ring-1 ring-[#C28C2C]/40'
              : 'border-[#E6DDD0] bg-[#FFFDF9] hover:border-[#CBBBA4]'
          }`}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C28C2C]/15 text-[#9B6D1B]">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#1F1D1A]">演变时间轴 · 集卡</div>
            <div className="text-[11px] text-[#6B6358]">
              已解锁收藏卡 {unlockedCards.length} 张
            </div>
          </div>
        </button>
      </div>

      {/* GAME 1: COMPONENT ASSEMBLY */}
      {activeGame === 'assembly' && currentPuzzle && (
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-6 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E655A]">
            <span>
              第 {puzzleIdx + 1} / {puzzles.length} 题 · 点击部件拼合汉字
            </span>
            <span className="rounded-full bg-[#2F6F5E]/12 px-2.5 py-0.5 text-[#235648]">
              已拼出 {assemblySolved} 字
            </span>
          </div>

          <div className="mt-5 rounded-2xl bg-[#FAF6EE] p-5 text-center">
            <div className="text-xs font-semibold text-[#8C7E6E]">线索提示 / Hint</div>
            <p className="mt-1.5 text-base font-bold text-[#1F1D1A]">{currentPuzzle.hint.zh}</p>
            {language !== 'zh' && (
              <p className="mt-1 text-xs text-[#5E564C]">{currentPuzzle.hint[language]}</p>
            )}

            {/* Assembly Equation Slots */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {currentPuzzle.components.map((_, slotIdx) => {
                const tileIdx = pickedIndices[slotIdx];
                const charVal = tileIdx !== undefined ? puzzleTiles[tileIdx] : null;
                return (
                  <div key={slotIdx} className="flex items-center gap-2.5">
                    <button
                      onClick={() => tileIdx !== undefined && handlePickTile(tileIdx)}
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 font-hanzi text-3xl font-bold transition ${
                        charVal
                          ? 'border-[#2F6F5E] bg-white text-[#235648] shadow-xs'
                          : 'border-dashed border-[#CDBFA9] bg-[#FFFDF9]/70 text-[#B8AB99]'
                      }`}
                    >
                      {charVal ?? '?'}
                    </button>
                    {slotIdx < currentPuzzle.components.length - 1 && (
                      <span className="text-xl font-bold text-[#8E8273]">+</span>
                    )}
                  </div>
                );
              })}

              <span className="text-xl font-bold text-[#8E8273]">=</span>

              <div
                className={`mizige flex h-16 w-16 items-center justify-center rounded-2xl font-hanzi text-4xl font-bold ${
                  assemblyResult === 'correct' ? 'text-[#B83B2A]' : 'text-[#C2B5A2]'
                }`}
              >
                {assemblyResult === 'correct' ? currentPuzzle.targetChar : '？'}
              </div>
            </div>
          </div>

          {/* Clickable Component Tiles */}
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {puzzleTiles.map((tile, idx) => {
              const selected = pickedIndices.includes(idx);
              return (
                <button
                  key={`${tile}-${idx}`}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handlePickTile(idx)}
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl border font-hanzi text-3xl font-bold transition-[transform,border-color,background-color,opacity] duration-150 ${
                    selected
                      ? 'scale-95 border-[#245F50] bg-[#245F50]/12 text-[#1D4E41] opacity-60'
                      : 'border-[#DDD1BE] bg-[#F8F5EE] text-[#181614] shadow-xs hover:-translate-y-0.5 hover:border-[#B43424] hover:bg-white'
                  }`}
                >
                  {tile}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {assemblyResult === 'correct' && (
            <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#2F6F5E]/35 bg-[#2F6F5E]/10 p-4 sm:flex-row">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#1F5143]">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>
                  拼字成功！{currentPuzzle.formula}（{currentPuzzle.pinyin}）
                </span>
              </div>
              <button
                onClick={handleNextPuzzle}
                className="rounded-xl bg-[#2F6F5E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#235648]"
              >
                下一题 →
              </button>
            </div>
          )}

          {assemblyResult === 'wrong' && (
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#B83B2A]/35 bg-[#B83B2A]/10 p-4 text-sm font-semibold text-[#8E261A]">
              <span className="flex items-center gap-2">
                <XCircle className="h-4 w-4" />
                部件组合不太对，点击上方已选部件重新试试！
              </span>
              <button
                onClick={() => {
                  setPickedIndices([]);
                  setAssemblyResult('idle');
                }}
                className="rounded-lg bg-white px-3 py-1 text-xs font-bold text-[#B83B2A]"
              >
                重选
              </button>
            </div>
          )}
        </div>
      )}

      {/* GAME 2: PICTURE TO CHARACTER */}
      {activeGame === 'picture' && currentPic && (
        <div className="mx-auto max-w-xl rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-6 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E655A]">
            <span>
              看图选字 · 第 {picIdx + 1} / {pictureItems.length} 题
            </span>
            <span className="rounded-full bg-[#B83B2A]/10 px-2.5 py-0.5 text-[#9E2A1B]">
              答对 {picScore} 题
            </span>
          </div>

          <div className="mt-4">
            <VisualSceneCanvas sceneKey={currentPic.sceneKey} hideChar />
            <p className="mt-2.5 text-center text-xs font-medium text-[#6B6257]">
              {currentPic.caption.zh}
              {language !== 'zh' ? ` · ${currentPic.caption[language]}` : ''}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {currentPic.options.map((opt) => {
              const revealed = picChosen !== null;
              const isCorrect = opt === currentPic.targetChar;
              const isPicked = opt === picChosen;
              let cls =
                'border-[#DDD2C0] bg-[#FAF7F1] text-[#1F1D1A] hover:border-[#B83B2A] hover:bg-white';
              if (revealed) {
                if (isCorrect) {
                  cls = 'border-[#2F6F5E] bg-[#2F6F5E]/12 text-[#1F5143] ring-1 ring-[#2F6F5E]';
                } else if (isPicked) {
                  cls = 'border-[#B83B2A] bg-[#B83B2A]/12 text-[#8E261A]';
                } else {
                  cls = 'border-[#EAE2D6] bg-[#FAF7F2] text-[#A2988B] opacity-55';
                }
              }
              return (
                <button
                  key={opt}
                  disabled={revealed}
                  onClick={() => handlePicAnswer(opt)}
                  className={`rounded-2xl border py-4 font-hanzi text-4xl font-bold transition ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picChosen !== null && currentPicEntry && (
            <div className="mt-5 space-y-3">
              <div
                className={`rounded-2xl border p-4 text-sm ${
                  picChosen === currentPic.targetChar
                    ? 'border-[#2F6F5E]/35 bg-[#2F6F5E]/10 text-[#1F5143]'
                    : 'border-[#B83B2A]/35 bg-[#B83B2A]/10 text-[#8E261A]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">
                    {picChosen === currentPic.targetChar ? '回答正确！' : '正确答案：'}
                    {currentPicEntry.char}（{currentPicEntry.pinyin}）
                  </span>
                  <button
                    type="button"
                    onClick={() => speakChinese(currentPicEntry.char)}
                    aria-label={`朗读「${currentPicEntry.char}」`}
                    className="hf-btn rounded-lg bg-white/80 p-1.5 text-[#181614]"
                  >
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-1 text-xs">
                  {currentPicEntry.meanings.zh}
                  {language !== 'zh' ? ` · ${currentPicEntry.meanings[language]}` : ''}
                </p>
              </div>

              <button
                onClick={handleNextPic}
                className="w-full rounded-xl bg-[#1F1D1A] py-3 text-sm font-semibold text-white hover:bg-[#3A352E]"
              >
                下一张图 →
              </button>
            </div>
          )}
        </div>
      )}

      {/* GAME 3: EVOLUTION TIMELINE DRAG & COLLECTIBLE CARDS */}
      {activeGame === 'timeline' && activeTimelineNode && (
        <div className="space-y-5">
          <div className="rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-6 shadow-xs">
            {/* Edition Tabs */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['simple', '简单版 · 象形字'],
                    ['learner', '留学生版 · 带读音'],
                    ['advanced', '进阶版 · 会意/形声'],
                  ] as [TimelineEdition, string][]
                ).map(([ed, label]) => (
                  <button
                    key={ed}
                    onClick={() => handleChangeEdition(ed)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      edition === ed
                        ? 'bg-[#C28C2C] text-white shadow-xs'
                        : 'bg-[#F3ECE0] text-[#5B5349] hover:bg-[#E7DEC9]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-[#6E655A]">
                <span>目标汉字：</span>
                <span className="font-hanzi text-2xl font-bold text-[#B83B2A]">
                  {activeTimelineNode.char}
                </span>
                {edition === 'learner' && (
                  <button
                    onClick={() => speakChinese(activeTimelineNode.char)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#1F1D1A] px-2.5 py-1 text-[11px] font-semibold text-white"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>{activeTimelineNode.pinyin}</span>
                  </button>
                )}
              </div>
            </div>

            <p className="mt-3 text-xs text-[#6B6257]">
              将下方 5 张字形卡片<strong>拖动</strong>（或先点卡片再点时间轴槽位）按时间顺序排入「甲骨文 → 楷书」，通关解锁「{activeTimelineNode.char}」收藏卡！
            </p>

            {/* 5 Timeline Target Slots */}
            <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
              {STAGE_ORDER.map((stageKey, slotIdx) => {
                const placed = placedSlots[slotIdx];
                return (
                  <button
                    key={stageKey}
                    type="button"
                    aria-label={
                      placed
                        ? `${slotIdx + 1}. ${STAGE_LABELS[stageKey].zh}槽位，已放入字形，点击取回`
                        : `${slotIdx + 1}. ${STAGE_LABELS[stageKey].zh}槽位，点击放入已选字形`
                    }
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const dragged = e.dataTransfer.getData('text/plain') as EvolutionStage['stage'];
                      if (dragged) handlePlaceStage(dragged, slotIdx);
                    }}
                    onClick={() => {
                      if (selectedTrayStage) {
                        handlePlaceStage(selectedTrayStage, slotIdx);
                      } else if (placed) {
                        handleRemoveSlot(slotIdx);
                      }
                    }}
                    className={`hf-btn flex min-h-[116px] flex-col items-center justify-between rounded-2xl border-2 p-2 text-center ${
                      placed
                        ? timelineStatus === 'correct'
                          ? 'border-[#245F50] bg-[#245F50]/8'
                          : 'border-[#B43424]/60 bg-white'
                        : selectedTrayStage
                          ? 'border-dashed border-[#9A6B19] bg-[#FFF9ED]'
                          : 'border-dashed border-[#D6C8B4] bg-[#F8F5EE]'
                    }`}
                  >
                    <span className="text-[11px] font-bold text-[#575047]">
                      {slotIdx + 1}. {STAGE_LABELS[stageKey].zh}
                    </span>

                    {placed ? (
                      <svg viewBox="0 0 100 100" className="my-1 h-14 w-14" aria-hidden="true">
                        {placed.svgPaths.map((d, i) => (
                          <path
                            key={i}
                            d={d}
                            fill="none"
                            stroke={STAGE_COLORS[slotIdx]}
                            strokeWidth={placed.strokeWidth ?? 5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        ))}
                      </svg>
                    ) : (
                      <span className="my-4 text-xs text-[#7A7165]">拖入此处</span>
                    )}

                    <span className="text-[10px] text-[#665E54]">{STAGE_LABELS[stageKey].en}</span>
                  </button>
                );
              })}
            </div>

            {/* Shuffled Card Tray */}
            <div className="mt-5 rounded-2xl border border-[#E4DACA] bg-[#F8F5EE] p-4">
              <div className="mb-2.5 flex items-center justify-between text-xs font-semibold text-[#575047]">
                <span>待排列的演变字卡（拖拽或点击选中）</span>
                <button
                  type="button"
                  onClick={() => initTimelineForNode(activeTimelineNode)}
                  className="inline-flex items-center gap-1 text-[#98291B] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>重置本字</span>
                </button>
              </div>

              {trayStages.length === 0 ? (
                <div className="py-4 text-center text-xs text-[#575047]">
                  已全部放入时间轴，点击下方按钮验证顺序！
                </div>
              ) : (
                <div className="flex flex-wrap justify-center gap-3">
                  {trayStages.map((st, idx) => {
                    const selected = selectedTrayStage === st.stage;
                    return (
                      <button
                        key={st.stage}
                        type="button"
                        aria-pressed={selected}
                        aria-label={`待排演变字卡 ${idx + 1}，点击选中或拖动到上方时间轴`}
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData('text/plain', st.stage)}
                        onClick={() =>
                          setSelectedTrayStage((prev) => (prev === st.stage ? null : st.stage))
                        }
                        className={`flex h-20 w-20 cursor-grab items-center justify-center rounded-2xl border-2 bg-white p-2 shadow-xs transition-[transform,border-color,box-shadow] duration-150 active:cursor-grabbing ${
                          selected
                            ? 'scale-105 border-[#B43424] ring-2 ring-[#B43424]/30'
                            : 'border-[#DDD1BE] hover:border-[#9A6B19]'
                        }`}
                      >
                        <svg viewBox="0 0 100 100" className="h-14 w-14" aria-hidden="true">
                          {st.svgPaths.map((d, i) => (
                            <path
                              key={i}
                              d={d}
                              fill="none"
                              stroke="#2A2621"
                              strokeWidth={st.strokeWidth ?? 5}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          ))}
                        </svg>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Verify / Next Action Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              {timelineStatus === 'wrong' && (
                <span className="text-xs font-semibold text-[#B83B2A]">
                  顺序还差一点！提示：甲骨文最像图画，楷书最方正。点击槽位可取回重排。
                </span>
              )}
              {timelineStatus === 'correct' && (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#235648]">
                  <Sparkles className="h-4 w-4 text-[#C28C2C]" />
                  <span>恭喜通关！已解锁「{activeTimelineNode.char}」汉字收藏卡！</span>
                </span>
              )}
              {timelineStatus === 'playing' && <span />}

              <div className="flex gap-2">
                {timelineStatus !== 'correct' ? (
                  <button
                    disabled={placedSlots.some((s) => s === null)}
                    onClick={handleCheckTimeline}
                    className="rounded-xl bg-[#B83B2A] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#9C2E1F] disabled:opacity-45"
                  >
                    验证演变顺序
                  </button>
                ) : (
                  <button
                    onClick={handleNextTimelineNode}
                    className="rounded-xl bg-[#2F6F5E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#235648]"
                  >
                    挑战下一个汉字 →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Unlocked Collectible Cards Gallery */}
          <div className="rounded-3xl border border-[#E6DDD0] bg-[#FFFDF9] p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1F1D1A]">
                <Award className="h-4 w-4 text-[#C28C2C]" />
                <span>我的汉字收藏册 · Collectible Cards ({unlockedCards.length})</span>
              </div>
              <span className="text-xs text-[#7D7366]">完成演变时间轴即可永久解锁</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-6">
              {unlockedCards.map((ch) => {
                const info = charMap.get(ch);
                return (
                  <div
                    key={ch}
                    className="flex flex-col items-center rounded-2xl border border-[#E5C99B] bg-gradient-to-b from-[#FFFDF8] to-[#FAF0DC] p-3 text-center shadow-xs"
                  >
                    <span className="rounded-full bg-[#B83B2A] px-2 py-0.5 text-[9px] font-bold text-white">
                      珍藏卡
                    </span>
                    <span className="font-hanzi mt-1.5 text-4xl font-bold text-[#1F1D1A]">{ch}</span>
                    <span className="mt-1 text-xs font-bold text-[#B83B2A]">{info?.pinyin}</span>
                    <span className="mt-0.5 truncate max-w-full text-[10px] text-[#6B6256]">
                      {info?.meanings[language]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
