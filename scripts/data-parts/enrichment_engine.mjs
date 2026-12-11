import { loc, stripTone } from './helpers.mjs';
import {
  EXPLICIT_CONFUSABLE_PEERS,
  EXPLICIT_PHONETIC_PEERS,
  EXTRA_NON_HSK_PEER_META,
  VISUAL_SCENE_OVERRIDES,
} from './human_review_rules.mjs';

/**
 * Formats an entry's pinyin showing all active polyphone readings when applicable
 * (e.g. "biàn/pián", "cháo/zhāo", "jué/jiào"), resolving all reviewer notes on polyphone peers.
 */
export function formatDisplayPinyin(entry, fallbackChar = '') {
  if (!entry) {
    const meta = EXTRA_NON_HSK_PEER_META[fallbackChar];
    return meta ? meta[0] : fallbackChar;
  }
  if (Array.isArray(entry.pronunciations) && entry.pronunciations.length >= 2) {
    return entry.pronunciations.map((p) => p.pinyin).join('/');
  }
  return entry.pinyin;
}

// ============================================================================
// 1. VISUAL CONFUSABLES ENGINE (WITH 309 HUMAN REVIEW OVERRIDES)
// ============================================================================

const EXTRA_VISUAL_GROUPS = [
  ['未', '末', '味', '妹'],
  ['己', '已', '巴'],
  ['土', '士', '干', '千'],
  ['人', '入', '八', '个'],
  ['大', '太', '犬', '天', '夫'],
  ['木', '本', '禾', '术'],
  ['王', '玉', '主', '五'],
  ['田', '由', '甲', '申', '电'],
  ['鸟', '乌', '马', '岛'],
  ['贝', '见', '风', '凤'],
  ['买', '卖', '实', '头'],
  ['办', '为', '力', '刀'],
  ['拆', '折', '诉', '斤'],
  ['拔', '拨', '泼', '发'],
  ['免', '兔', '晚', '挽'],
  ['象', '像', '橡'],
  ['厉', '历', '励'],
  ['竞', '竟', '境', '镜'],
  ['候', '侯', '喉', '猴'],
  ['即', '既', '概', '慨'],
  ['段', '锻', '缎'],
  ['微', '徽', '征', '惩'],
  ['盲', '育', '忘', '望'],
  ['徒', '陡', '徙'],
  ['辨', '辩', '辫', '瓣'],
  ['燥', '躁', '澡', '操'],
  ['幕', '墓', '慕', '暮', '募'],
  ['侍', '待', '持', '特', '诗'],
  ['骄', '娇', '桥', '侨'],
  ['狭', '峡', '侠', '夹'],
  ['练', '炼', '拣', '东'],
  ['密', '蜜', '秘', '泌'],
  ['峰', '锋', '蜂', '逢'],
  ['赔', '陪', '培', '倍', '部'],
  ['检', '捡', '脸', '险', '验'],
  ['骗', '偏', '篇', '遍', '编'],
  ['换', '唤', '焕', '痪'],
  ['评', '坪', '苹', '萍', '平'],
  ['蓝', '篮', '览', '监'],
  ['模', '摸', '漠', '膜', '莫'],
  ['耍', '要', '票', '漂'],
  ['瓜', '爪', '孤', '狐'],
  ['史', '吏', '更', '便'],
  ['令', '今', '冷', '领', '邻'],
  ['午', '牛', '生', '失'],
  ['户', '尸', '尺', '尽'],
  ['币', '巾', '布', '市'],
  ['乒', '乓', '兵', '丘'],
  ['崇', '宗', '察'],
  ['戒', '成', '威'],
  ['洒', '酒', '晒', '西'],
  ['茶', '菜', '药', '苦'],
  ['休', '体', '本', '沐'],
  ['喝', '渴', '歇', '揭'],
  ['晴', '清', '请', '情', '精', '睛'],
  ['抱', '饱', '跑', '泡', '炮', '袍'],
  ['防', '房', '访', '放', '纺', '仿'],
  ['城', '诚', '成', '盛'],
  ['值', '植', '置', '直'],
  ['座', '坐', '做', '作'],
  ['再', '在'],
  ['左', '右', '石'],
  ['须', '顺', '领'],
  ['记', '纪', '己', '起'],
  ['贷', '袋', '代'],
  ['采', '彩', '菜', '踩'],
  ['形', '型', '刑'],
  ['状', '壮', '装', '妆'],
  ['刻', '克'],
  ['详', '祥', '样', '洋', '羊'],
  ['钓', '钩', '约', '均'],
  ['梢', '稍', '哨', '消', '销'],
  ['悄', '峭', '肖'],
  ['赌', '堵', '都', '煮', '著'],
  ['抄', '炒', '吵', '秒', '妙'],
  ['披', '坡', '破', '波', '玻'],
  ['租', '祖', '组', '阻', '粗'],
  ['渐', '惭', '暂', '斩'],
  ['缓', '暖', '援', '爱'],
  ['挺', '庭', '艇', '廷'],
  ['错', '借', '惜', '醋', '措'],
  ['幅', '副', '福', '富', '逼'],
  ['幅', '辐', '蝠'],
  ['狠', '恨', '很', '跟', '根', '银'],
  ['摊', '滩', '难', '准', '推', '谁'],
  ['抢', '枪', '舱', '苍', '创'],
  ['绕', '烧', '浇', '晓', '饶'],
  ['扬', '场', '肠', '汤', '杨'],
  ['飘', '漂', '票'],
  ['测', '侧', '厕', '则'],
  ['版', '板', '饭', '返', '反'],
  ['核', '刻', '孩', '该', '咳'],
  ['轮', '论', '伦', '沦'],
  ['抗', '坑', '航', '杭', '炕'],
  ['拒', '距', '柜', '矩'],
  ['误', '娱', '吴'],
  ['讯', '迅', '汛'],
  ['泛', '乏', '眨', '贬'],
  ['抵', '低', '底', '纸'],
  ['拢', '笼', '龙', '庞', '宠'],
  ['译', '择', '泽', '释'],
  ['帐', '账', '胀', '张', '长'],
  ['悔', '梅', '海', '每', '敏'],
  ['郊', '效', '校', '较', '胶'],
  ['赠', '增', '曾', '层'],
  ['剧', '据', '居', '锯'],
  ['捕', '补', '铺', '哺'],
  ['慌', '荒', '谎'],
  ['骄', '矫', '侨', '乔'],
  ['稼', '嫁', '家'],
  ['悼', '掉', '桌', '罩'],
  ['躁', '噪', '澡', '操'],
  ['担', '胆', '坦', '但'],
];

const IDC_CHARS = new Set(['⿰', '⿱', '⿲', '⿳', '⿴', '⿵', '⿶', '⿷', '⿸', '⿹', '⿺', '⿻', '？']);
const GENERIC_RADS = new Set([
  '氵', '亻', '口', '木', '扌', '艹', '讠', '女', '心', '忄', '土', '火', '日', '月',
  '金', '钅', '目', '石', '禾', '糸', '纟', '虫', '竹', '⺮', '足', '⻊', '阝', '辶',
  '宀', '广', '疒', '门', '页', '食', '饣', '马', '鸟', '鱼', '雨', '衣', '衤', '示',
  '礻', '王', '玉', '车', '舟', '走', '见', '贝', '田', '山', '巾', '刀', '刂', '力',
  '又', '寸', '小', '大', '厂', '尸', '户', '戈', '斤', '欠', '攵', '攴', '方', '皿',
  '矢', '立', '米', '耳', '舌', '虍', '角', '身', '辛', '酉', '里', '鬼', '骨', '鹿',
  '麦', '麻', '黑', '齿', '鼠', '一', '丨', '丿', '丶', '乙', '二', '十', '八', '儿',
  '几', '匕', '匚', '卜', '卩', '厶', '夕', '子', '工', '己', '幺', '廴', '廾',
  '弋', '弓', '彐', '彡', '彳', '灬', '犭', '⺼', '⺍', '⺗', '⺡', '⺨', '⺾', '⻌',
]);

function getLayoutCode(decomp) {
  if (!decomp) return 'single';
  const first = [...decomp][0];
  return IDC_CHARS.has(first) ? first : 'single';
}

function getDistinctiveComponents(mmah, ch) {
  const out = [];
  if (
    mmah?.etymology?.phonetic &&
    mmah.etymology.phonetic.length === 1 &&
    mmah.etymology.phonetic !== ch
  ) {
    out.push({ comp: mmah.etymology.phonetic, kind: 'phonetic' });
  }
  const dec = mmah?.decomposition || '';
  for (const sym of [...dec]) {
    if (IDC_CHARS.has(sym) || sym === ch || sym === mmah?.radical || GENERIC_RADS.has(sym)) {
      continue;
    }
    if (!out.some((x) => x.comp === sym)) {
      out.push({ comp: sym, kind: 'part' });
    }
  }
  return out;
}

function buildVisualConfusableTip(entry, peers, entryMap, sharedComp = '') {
  const ch = entry.char;
  const selfPy = formatDisplayPinyin(entry, ch);
  const selfRad = entry.radical;

  const peerDescsZh = peers
    .map((p) => {
      const ep = entryMap.get(p);
      const py = formatDisplayPinyin(ep, p);
      return ep ? `「${p}」(${py}·部首${ep.radical})` : `「${p}」(${py})`;
    })
    .join('、');
  const peerDescsEn = peers
    .map((p) => {
      const ep = entryMap.get(p);
      const py = formatDisplayPinyin(ep, p);
      return ep ? `"${p}" (${py}, radical ${ep.radical})` : `"${p}" (${py})`;
    })
    .join(', ');

  if (sharedComp) {
    return loc([
      `形近辨析：均含「${sharedComp}」构件。「${ch}」(${selfPy}) 部首为「${selfRad}」，注意与 ${peerDescsZh} 区分部首与字义。`,
      `Visual contrast: share component "${sharedComp}". "${ch}" (${selfPy}) uses radical "${selfRad}" — distinguish from ${peerDescsEn}.`,
      `Похожие знаки (общий элемент «${sharedComp}»): «${ch}» (${selfPy}) vs ${peerDescsEn}.`,
      `形近字の比較（共通部品「${sharedComp}」）：「${ch}」(${selfPy}) と ${peerDescsZh} を見分けましょう。`,
      `유사 한자 비교(공통 부품 「${sharedComp}」): 「${ch}」(${selfPy})와 ${peerDescsZh}를 구별하세요.`,
      `เทียบอักษรคล้ายกัน (มีส่วนประกอบ "${sharedComp}"): "${ch}" (${selfPy}) ต่างจาก ${peerDescsEn}`,
    ]);
  }

  return loc([
    `字形辨析：注意对比「${ch}」(${selfPy}·部首${selfRad}) 与 ${peerDescsZh} 的笔画细节与偏旁结构。`,
    `Visual look-alikes: compare stroke details and components of "${ch}" (${selfPy}, radical ${selfRad}) vs ${peerDescsEn}.`,
    `Похожие по форме знаки: сравните черты «${ch}» (${selfPy}) и ${peerDescsEn}.`,
    `形が似た漢字：「${ch}」(${selfPy}・部首${selfRad}) と ${peerDescsZh} の画数と部品の違いに注目。`,
    `모양이 비슷한 한자: 「${ch}」(${selfPy})와 ${peerDescsZh}의 획과 부수 차이를 비교하세요.`,
    `อักษรรูปคล้าย: สังเกตความต่างของเส้นและส่วนประกอบระหว่าง "${ch}" (${selfPy}) กับ ${peerDescsEn}`,
  ]);
}

export function attachAutoVisualConfusables(allEntries, mmahMap, existingConfMap, existingTipMap) {
  const entryMap = new Map(allEntries.map((e) => [e.char, e]));

  const manualPeers = new Map();
  for (const grp of EXTRA_VISUAL_GROUPS) {
    const valid = [...new Set(grp)].filter((c) => entryMap.has(c));
    if (valid.length < 2) continue;
    for (const c of valid) {
      if (!manualPeers.has(c)) manualPeers.set(c, []);
      for (const other of valid) {
        if (other !== c && !manualPeers.get(c).includes(other)) {
          manualPeers.get(c).push(other);
        }
      }
    }
  }

  const phoneticBuckets = new Map();
  const partBuckets = new Map();
  const radLayoutBuckets = new Map();

  for (const entry of allEntries) {
    const ch = entry.char;
    const m = mmahMap.get(ch);
    const comps = getDistinctiveComponents(m, ch);
    for (const { comp, kind } of comps) {
      const targetMap = kind === 'phonetic' ? phoneticBuckets : partBuckets;
      if (!targetMap.has(comp)) targetMap.set(comp, []);
      targetMap.get(comp).push(ch);
      if (entryMap.has(comp) && !targetMap.get(comp).includes(comp)) {
        targetMap.get(comp).push(comp);
      }
    }
    const rad = m?.radical || entry.radical;
    const layout = getLayoutCode(m?.decomposition);
    const rlKey = `${rad}|${layout}`;
    if (!radLayoutBuckets.has(rlKey)) radLayoutBuckets.set(rlKey, []);
    radLayoutBuckets.get(rlKey).push(ch);
  }

  function rankPeers(ch, list) {
    const self = entryMap.get(ch);
    return [...new Set(list)]
      .filter((other) => other !== ch && (entryMap.has(other) || EXTRA_NON_HSK_PEER_META[other]))
      .sort((a, b) => {
        const ea = entryMap.get(a);
        const eb = entryMap.get(b);
        if (!ea || !eb) return !ea ? 1 : -1;
        const scoreA = Math.abs(ea.strokes - self.strokes) * 2 + ea.hskLevel * 0.8;
        const scoreB = Math.abs(eb.strokes - self.strokes) * 2 + eb.hskLevel * 0.8;
        return scoreA - scoreB;
      });
  }

  let enrichedCount = 0;

  for (const entry of allEntries) {
    const ch = entry.char;
    const rule = EXPLICIT_CONFUSABLE_PEERS[ch];

    // 1. Start with explicit 'set', or curated group, or auto-detected peers
    let peers = [];
    let sharedComp = '';
    let usedExistingCuratedTip = false;

    if (rule?.set) {
      peers = rule.set.filter(
        (p) => p !== ch && (entryMap.has(p) || EXTRA_NON_HSK_PEER_META[p]),
      );
    } else {
      const existing = existingConfMap.get(ch);
      if (existing && existing.size > 0) {
        peers = [...existing];
        if (existingTipMap.has(ch)) {
          entry.confusableTip = existingTipMap.get(ch);
          usedExistingCuratedTip = true;
        }
      } else {
        const m = mmahMap.get(ch);
        const comps = getDistinctiveComponents(m, ch);

        if (manualPeers.has(ch)) {
          peers = rankPeers(ch, manualPeers.get(ch)).slice(0, 3);
        }
        if (peers.length === 0) {
          for (const { comp, kind } of comps) {
            if (kind === 'phonetic' && (phoneticBuckets.get(comp)?.length ?? 0) >= 2) {
              const ranked = rankPeers(ch, phoneticBuckets.get(comp));
              if (ranked.length > 0) {
                peers = ranked.slice(0, 3);
                sharedComp = comp;
                break;
              }
            }
          }
        }
        if (peers.length === 0) {
          if ((phoneticBuckets.get(ch)?.length ?? 0) >= 2) {
            peers = rankPeers(ch, phoneticBuckets.get(ch)).slice(0, 3);
            sharedComp = ch;
          } else {
            for (const { comp } of comps) {
              if ((partBuckets.get(comp)?.length ?? 0) >= 2) {
                const ranked = rankPeers(ch, partBuckets.get(comp));
                if (ranked.length > 0) {
                  peers = ranked.slice(0, 3);
                  sharedComp = comp;
                  break;
                }
              }
            }
          }
        }
        if (peers.length === 0) {
          const rad = m?.radical || entry.radical;
          const layout = getLayoutCode(m?.decomposition);
          const bucket = radLayoutBuckets.get(`${rad}|${layout}`) ?? [];
          const close = bucket.filter((other) => {
            if (other === ch) return false;
            const eo = entryMap.get(other);
            // Exclude pure homophones without shared components & tighten stroke delta <= 1
            return Math.abs(eo.strokes - entry.strokes) <= 1 && eo.pinyinPlain !== entry.pinyinPlain;
          });
          if (close.length > 0) {
            peers = rankPeers(ch, close).slice(0, 2);
          }
        }
      }
    }

    // 2. Apply reviewer 'remove' and 'add' adjustments if present
    if (rule?.remove) {
      const remSet = new Set(rule.remove);
      peers = peers.filter((p) => !remSet.has(p));
      usedExistingCuratedTip = false;
    }
    if (rule?.add) {
      for (const addCh of rule.add) {
        if (
          addCh !== ch &&
          !peers.includes(addCh) &&
          (entryMap.has(addCh) || EXTRA_NON_HSK_PEER_META[addCh])
        ) {
          peers.unshift(addCh);
        }
      }
      peers = peers.slice(0, 4);
      usedExistingCuratedTip = false;
    }

    if (peers.length > 0) {
      entry.confusables = peers;
      enrichedCount += 1;

      const anyPolyPeer =
        (entry.pronunciations?.length ?? 0) >= 2 ||
        peers.some((p) => (entryMap.get(p)?.pronunciations?.length ?? 0) >= 2);

      if (!usedExistingCuratedTip || anyPolyPeer || !entry.confusableTip) {
        if (usedExistingCuratedTip && entry.confusableTip && anyPolyPeer) {
          // Keep curated mnemonic tip and append multi-reading note for polyphone peers
          const polyNotesZh = [entry.char, ...peers]
            .map((c) => entryMap.get(c))
            .filter((e) => (e?.pronunciations?.length ?? 0) >= 2)
            .map((e) => `「${e.char}」多音(${formatDisplayPinyin(e)})`)
            .join('，');
          if (polyNotesZh && !entry.confusableTip.zh.includes('多音(')) {
            entry.confusableTip = {
              ...entry.confusableTip,
              zh: `${entry.confusableTip.zh}（注：${polyNotesZh}）`,
            };
          }
        } else {
          entry.confusableTip = buildVisualConfusableTip(entry, peers, entryMap, sharedComp);
        }
      }
    }
  }

  return enrichedCount;
}

// ============================================================================
// 2. PHONETIC CONFUSABLES ENGINE (WITH ALL 73 HUMAN REVIEW OVERRIDES)
// ============================================================================

const TONE_VOWEL_TO_NUM = {
  ā: 1, á: 2, ǎ: 3, à: 4,
  ō: 1, ó: 2, ǒ: 3, ò: 4,
  ē: 1, é: 2, ě: 3, è: 4,
  ī: 1, í: 2, ǐ: 3, ì: 4,
  ū: 1, ú: 2, ǔ: 3, ù: 4,
  ǖ: 1, ǘ: 2, ǚ: 3, ǜ: 4,
};

function parsePinyinSyllable(rawPy) {
  const first = (rawPy || '').split(/[\s/,]+/)[0]?.trim() || '';
  if (!first) return null;
  let tone = 5;
  for (const ch of first) {
    if (TONE_VOWEL_TO_NUM[ch]) {
      tone = TONE_VOWEL_TO_NUM[ch];
      break;
    }
  }
  const plain = stripTone(first).toLowerCase().replace(/[^a-züv]/g, '');
  if (!plain) return null;

  let initial = '';
  for (const init of ['zh', 'ch', 'sh']) {
    if (plain.startsWith(init)) {
      initial = init;
      break;
    }
  }
  if (!initial) {
    const c0 = plain[0];
    if ('bpmfdtnlgkhjqxzcsr'.includes(c0)) {
      initial = c0;
    }
  }
  const final = plain.slice(initial.length);
  return { plain, initial, final, tone, raw: first };
}

const RETROFLEX_SWAP = { z: 'zh', zh: 'z', c: 'ch', ch: 'c', s: 'sh', sh: 's' };
const NASAL_SWAP = {
  an: 'ang', ang: 'an',
  en: 'eng', eng: 'en',
  in: 'ing', ing: 'in',
  ian: 'iang', iang: 'ian',
  uan: 'uang', uang: 'uan',
};
const INITIAL_SWAP = {
  n: 'l', l: 'n',
  f: 'h', h: 'f',
  j: 'q', q: 'j',
  x: 'q',
  r: 'l',
  b: 'p', p: 'b',
  d: 't', t: 'd',
  g: 'k', k: 'g',
};

function buildPhoneticTipForPair(entry, peerEntry) {
  const ch = entry.char;
  const selfPy = formatDisplayPinyin(entry, ch);
  const peerPy = formatDisplayPinyin(peerEntry, peerEntry.char);
  const p1 = parsePinyinSyllable(entry.pinyin);
  const p2 = parsePinyinSyllable(peerEntry.pinyin);

  if (p1 && p2 && p1.final === p2.final && p1.initial !== p2.initial) {
    const label = `${p1.initial || '零声母'}/${p2.initial || '零声母'}`;
    return loc([
      `声母对比（${label}）：「${ch}」(${selfPy}) 与「${peerEntry.char}」(${peerPy}) 韵母相同，点击交替听读分辨声母发音部位与送气差异。`,
      `Initial contrast (${label}): "${ch}" (${selfPy}) vs "${peerEntry.char}" (${peerPy}) share the same final — listen alternately to distinguish the initial consonants.`,
      `Контраст инициалей (${label}): «${ch}» (${selfPy}) и «${peerEntry.char}» (${peerPy}) — слушайте попеременно.`,
      `頭子音の比較（${label}）：「${ch}」(${selfPy}) と「${peerEntry.char}」(${peerPy}) の発音を聞き分けましょう。`,
      `성모 발음 비교 (${label}): 「${ch}」(${selfPy})와 「${peerEntry.char}」(${peerPy})의 첫소리 차이를 비교하세요.`,
      `เทียบพยัญชนะต้น (${label}): "${ch}" (${selfPy}) กับ "${peerEntry.char}" (${peerPy})`,
    ]);
  }

  if (p1 && p2 && NASAL_SWAP[p1.final] === p2.final) {
    return loc([
      `前后鼻音对比（-n/-ng）：「${ch}」(${selfPy}) 与「${peerEntry.char}」(${peerPy}) 韵尾易混，注意区分前鼻音舌尖抵齿龈与后鼻音舌根后抬。`,
      `Front vs Back Nasal (-n/-ng): "${ch}" (${selfPy}) vs "${peerEntry.char}" (${peerPy}) — contrast front -n and back -ng endings.`,
      `Носовые финалы (-n/-ng): «${ch}» (${selfPy}) и «${peerEntry.char}» (${peerPy}).`,
      `前鼻音・後鼻音の区別：「${ch}」(${selfPy}) と「${peerEntry.char}」(${peerPy}) の語尾の響きを比較しましょう。`,
      `전비음/후비음 비교: 「${ch}」(${selfPy})와 「${peerEntry.char}」(${peerPy})의 끝소리를 구별하세요.`,
      `เทียบเสียงนาสิก -n/-ng: "${ch}" (${selfPy}) กับ "${peerEntry.char}" (${peerPy})`,
    ]);
  }

  return loc([
    `易混读音对比：「${ch}」(${selfPy}) 与「${peerEntry.char}」(${peerPy}) 读音相近易混，建议点击右上角交替听读跟练声韵调细节。`,
    `Sound contrast: "${ch}" (${selfPy}) vs "${peerEntry.char}" (${peerPy}) are commonly confused in pronunciation — listen alternately and shadow aloud.`,
    `Фонетический контраст: сравните произношение «${ch}» (${selfPy}) и «${peerEntry.char}» (${peerPy}).`,
    `発音の聞き分け：「${ch}」(${selfPy}) と「${peerEntry.char}」(${peerPy}) を交互に聞いて練習しましょう。`,
    `유사 발음 비교: 「${ch}」(${selfPy})와 「${peerEntry.char}」(${peerPy})를 번갈아 듣고 발음을 연습하세요.`,
    `เทียบเสียงอ่านที่มักสับสน: "${ch}" (${selfPy}) กับ "${peerEntry.char}" (${peerPy})`,
  ]);
}

export function attachAutoPhoneticConfusables(
  allEntries,
  existingPhoneticMap,
  existingPhoneticTipMap,
) {
  const entryMap = new Map(allEntries.map((e) => [e.char, e]));
  const bySyllable = new Map();
  const parsedMap = new Map();

  for (const entry of allEntries) {
    const parsed = parsePinyinSyllable(entry.pinyin);
    if (!parsed) continue;
    parsedMap.set(entry.char, parsed);
    if (!bySyllable.has(parsed.plain)) bySyllable.set(parsed.plain, []);
    bySyllable.get(parsed.plain).push(entry);
  }

  function pickBestFromSyllable(self, targetPlain, requireSameToneFirst = true) {
    const list = (bySyllable.get(targetPlain) ?? []).filter((e) => e.char !== self.char);
    if (list.length === 0) return null;
    const selfP = parsedMap.get(self.char);
    const sorted = [...list].sort((a, b) => {
      const pa = parsedMap.get(a.char);
      const pb = parsedMap.get(b.char);
      const toneBonusA = requireSameToneFirst && pa?.tone === selfP?.tone ? -6 : 0;
      const toneBonusB = requireSameToneFirst && pb?.tone === selfP?.tone ? -6 : 0;
      return a.hskLevel + toneBonusA - (b.hskLevel + toneBonusB);
    });
    return sorted[0];
  }

  let count = 0;

  for (const entry of allEntries) {
    const ch = entry.char;

    // 1. Top priority: explicit reviewer phonetic override from 73-row feedback
    if (EXPLICIT_PHONETIC_PEERS[ch]) {
      const peers = EXPLICIT_PHONETIC_PEERS[ch].filter((p) => p !== ch && entryMap.has(p));
      if (peers.length > 0) {
        entry.phoneticConfusables = peers;
        entry.phoneticTip = buildPhoneticTipForPair(entry, entryMap.get(peers[0]));
        count += 1;
        continue;
      }
    }

    // 2. Curated phonetic confusable groups (with polyphone reading note refreshed)
    const existing = existingPhoneticMap.get(ch);
    if (existing && existing.size > 0) {
      const peers = [...existing];
      entry.phoneticConfusables = peers;
      const anyPoly =
        (entry.pronunciations?.length ?? 0) >= 2 ||
        peers.some((p) => (entryMap.get(p)?.pronunciations?.length ?? 0) >= 2);
      if (existingPhoneticTipMap.has(ch) && !anyPoly) {
        entry.phoneticTip = existingPhoneticTipMap.get(ch);
      } else if (entryMap.has(peers[0])) {
        entry.phoneticTip = buildPhoneticTipForPair(entry, entryMap.get(peers[0]));
      }
      count += 1;
      continue;
    }

    const p = parsedMap.get(ch);
    if (!p) continue;

    let peer = null;

    if (RETROFLEX_SWAP[p.initial]) {
      peer = pickBestFromSyllable(entry, RETROFLEX_SWAP[p.initial] + p.final, true);
    }
    if (!peer && NASAL_SWAP[p.final]) {
      peer = pickBestFromSyllable(entry, p.initial + NASAL_SWAP[p.final], true);
    }
    if (!peer && INITIAL_SWAP[p.initial]) {
      peer = pickBestFromSyllable(entry, INITIAL_SWAP[p.initial] + p.final, true);
    }
    if (!peer) {
      const sameSyl = (bySyllable.get(p.plain) ?? []).filter((e) => {
        if (e.char === ch) return false;
        const ep = parsedMap.get(e.char);
        return ep && ep.tone !== p.tone;
      });
      if (sameSyl.length > 0) {
        sameSyl.sort((a, b) => a.hskLevel - b.hskLevel);
        peer = sameSyl[0];
      }
    }

    if (peer) {
      entry.phoneticConfusables = [peer.char];
      entry.phoneticTip = buildPhoneticTipForPair(entry, peer);
      count += 1;
    }
  }

  return count;
}

// ============================================================================
// 3. VISUAL MEANING SCENE RESOLVER (OBEYS ALL 2,995 HUMAN REVIEW DECISIONS)
// ============================================================================

const EXPLICIT_SCENE_GROUPS = {
  sun: '日阳晴早暖照光昼晨晒昏晓晃晶旺畅显映晖旭',
  moon: '月阴朗望朔朦胧宵夜',
  sunmoon: '明朝',
  star: '星宇宙亮闪耀辉灿烂璀璨霄',
  cloud: '云风气空雾飘吹天岚霞霭霾',
  rain: '雨淋滴漏湿潮润洒泽露雹',
  snow: '雪冰冷冻冬寒霜凉凝滑凌',
  lightning: '电雷震暴磁轰劈',
  river: '河江溪流波浪涛涌渡洲涉漫漂浮泳游润泽渊源汇泄',
  water: '水泉液汁汗泪洗浴浇渴喝泡浸沉湿洁清淡浓汤酒',
  boat: '船舟航海港湾洋岛岸舰艇帆泊',
  mountain: '山峰岩岭峡崖岗峻崇岳崎岖坡坝峦',
  fire: '火热烧炒烤灯炎燃焦炭烟煤爆焰灭烘熏燥熄烫烛炉',
  tree: '木树本枝根杆松柏柳桃梅枫杨柱桌椅床板材架楼桥',
  woods: '林森丛茂',
  flower: '花草叶芽苗莲兰菊芳香荣药茶蔬藤芦荷萍蕾蕊',
  fruit: '果苹梨瓜麦稻谷禾穗米粮农丰收熟种子核枣',
  field: '田亩耕种庄稼土泥地坡块基域界坪坛垦',
  food: '饭吃菜面饼肉蛋糖盐味餐厨饿饱饺馒粥饮宴喂尝吞咽咬嚼',
  tea: '茶杯壶咖啡泡品',
  spring: '春芽暖苏',
  fu: '福寿喜吉庆贺祝祥禄',
  campus: '学书课读写字词文诗笔纸墨画卷册典章篇讲教考题校班师',
  transport: '车铁站轨辆轮轿货驾驶运载输转停',
  flight: '飞机翼降升腾翔航',
  house: '家房室屋宿居安宅庭院客厅堂寓舍宫殿寺庙棚',
  door: '门窗户开关闭间阁阀锁闯闪闲闷闹',
  city: '城楼桥塔市街巷村乡镇国京建筑墙垣堡碑坊广场',
  heart: '心爱想念感情喜乐悲怒恐怕思忘意志愿望怀怜惜恨悔恼愁忧虑悦愉慰忠',
  eye: '目眼看见望视察观睡眠觉睛眉盲眨盯瞧盼瞄瞪睁瞬睹',
  speech: '口说话言语讲谈问答唱喊笑哭呼吸听耳音声响叫吵闹嘱咐议论评述诉',
  hand: '手打拿推拉抱拍抓握指折拆拔拨扔挂提抬搬摸擦扫洗捡拾投抛挥振撑',
  walk: '走跑跳行步路道追赶进退达远近过回来去逃迁逛跨跃迈踏踩奔赴途',
  bird: '鸟翅羽鸡鸭鹅鸣鸽鹰鹤燕鸦鸥鹊鹏',
  animal: '马牛羊狗猫虎龙鱼虾虫蜂蝶象猴鹿熊狼狮猪兔鼠蛇蛙龟兽畜牧',
  money: '钱金银铜铁币买卖贵贱财富宝贝贸商价值费税账赔赚贷赠赏储',
  clock: '时钟表秒分年岁季夏秋午暮久暂迟早昨今旬代纪期历',
  music: '乐歌曲琴鼓舞节拍韵调奏弹笛筝弦',
  clothes: '衣服衫裙裤鞋帽丝线织绣绸布棉穿戴袖领袜巾被毯',
  health: '医药病痛康健体身血骨肉力强壮练养诊治伤愈疲累晕咳吐',
  people: '人友伴众民孩童男女父母兄弟姐妹队群客邻宾侣',
};

const CHAR_EXPLICIT_SCENE = new Map();
for (const [sceneKey, charsStr] of Object.entries(EXPLICIT_SCENE_GROUPS)) {
  for (const ch of [...charsStr]) {
    if (!CHAR_EXPLICIT_SCENE.has(ch)) {
      CHAR_EXPLICIT_SCENE.set(ch, sceneKey);
    }
  }
}

export function resolveVisualSceneKey(entry, existingVisualMap) {
  const ch = entry.char;

  // Check 2,995-row human review decision first!
  if (Object.prototype.hasOwnProperty.call(VISUAL_SCENE_OVERRIDES, ch)) {
    const decision = VISUAL_SCENE_OVERRIDES[ch];
    if (decision === null) {
      return undefined; // Reviewer marked 建议留空 or abstract mismatch -> strictly blank!
    }
    if (decision === 'KEEP') {
      return existingVisualMap[ch] || CHAR_EXPLICIT_SCENE.get(ch) || undefined;
    }
    return decision; // Exact concrete scene key requested by reviewer!
  }

  // For the ~42 unreviewed characters, only assign explicit concrete scenes (NO blind radical fallback!)
  if (existingVisualMap[ch]) return existingVisualMap[ch];
  if (CHAR_EXPLICIT_SCENE.has(ch)) return CHAR_EXPLICIT_SCENE.get(ch);
  return undefined;
}
