import { loc, stripTone } from './helpers.mjs';
import {
  EXPLICIT_CONFUSABLE_PEERS,
  EXPLICIT_PHONETIC_PEERS,
  EXTRA_NON_HSK_PEER_META,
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
// 3. STRICT CONCRETE VISUAL MEANING SCENE RESOLVER (宁缺毋滥: 403 scenes / 481 chars)
// ============================================================================
// Only unmistakably concrete, visually self-evident characters receive a dynamic scene.
// At most 3 direct concrete synonyms per scene (avg 1.19); abstract/forced mappings stay blank.

const STRICT_VISUAL_SCENE_GROUPS = {
  // 1. Nature, Weather & Landscape
  sun: '日',
  moon: '月',
  sunmoon: '明',
  star: '星',
  cloud: '云',
  wind: '风',
  rain: '雨',
  snow: '雪',
  ice: '冰',
  lightning: '雷电',
  rainbow: '虹',
  mountain: '山',
  water: '水',
  river: '河江',
  sea: '海',
  fire: '火',
  field: '田',
  stone: '石',
  spring: '春',
  'nature:springwater': '泉',
  'nature:lake': '湖',
  'nature:waterfall': '瀑',
  'nature:island': '岛',
  'nature:cliff': '崖',
  'nature:hill': '丘坡',
  'nature:dam': '坝',
  'nature:sand': '沙',
  'nature:soil': '土',
  'nature:smoke': '烟',
  'nature:fog': '雾',
  'nature:wave': '波涛',
  'nature:sunrise': '晨阳',
  'nature:sunset': '昏',
  'nature:night': '夜',
  'nature:autumn': '秋',
  'nature:winter': '冬',
  'nature:summer': '夏',
  'nature:glow': '霞',
  'nature:drought': '旱',
  'nature:shore': '岸',
  'nature:pond': '塘',
  'nature:peak': '峰岭',
  'nature:bay': '湾',
  'nature:stream': '溪',
  'nature:flame': '焰',

  // 2. Plants & Concrete Foods
  tree: '木树',
  woods: '林',
  forest: '森',
  sprout: '草苗',
  leaf: '叶',
  flower: '花',
  bamboo: '竹',
  fruit: '果苹',
  'food:banana': '蕉',
  'food:veg': '菜蔬',
  'food:rice': '米',
  food: '饭',
  'food:noodle': '面',
  'food:dumpling': '饺',
  'food:meat': '肉',
  'food:egg': '蛋卵',
  'food:chili': '辣',
  'food:lemon': '酸',
  'food:honey': '蜜',
  tea: '茶',
  'food:wine': '酒',
  'plant:cypress': '柏',
  'plant:willow': '柳',
  'plant:peach': '桃',
  'plant:pear': '梨',
  'plant:orange': '橘橙',
  'plant:grape': '葡萄',
  'plant:melon': '瓜',
  'plant:persimmon': '柿',
  'plant:eggplant': '茄',
  'plant:mushroom': '菇',
  'plant:radish': '萝',
  'plant:lotus': '荷莲',
  'plant:chrysanthemum': '菊',
  'plant:plum': '梅',
  'plant:branch': '枝',
  'plant:wheat': '麦稻禾',
  'plant:bean': '豆',
  'plant:garlic': '蒜',
  'plant:scallion': '葱',
  'plant:bud': '芽',
  'plant:vine': '藤',
  'food:bun': '馒',
  'food:cake': '饼',
  'food:soup': '汤粥',
  'food:candy': '糖',
  'food:salt': '盐',
  'food:coffee': '咖啡',
  'food:milk': '奶',
  'food:grill': '烤',
  'food:steam': '蒸',
  'food:boil': '煮炖',

  // 3. Distinct Anatomical Animals
  'animal:horse': '马',
  'animal:cow': '牛',
  'animal:sheep': '羊',
  'animal:pig': '猪',
  'animal:dog': '狗犬',
  'animal:cat': '猫',
  'animal:rabbit': '兔',
  'animal:tiger': '虎',
  'animal:deer': '鹿',
  'animal:monkey': '猴',
  'animal:wolf': '狼',
  bird: '鸟',
  'animal:chicken': '鸡',
  'animal:duck': '鸭鹅',
  'animal:fish': '鱼',
  'animal:frog': '蛙',
  'animal:bug': '虫',
  'animal:bee': '蜂',
  'animal:dragon': '龙',
  'animal:shell': '贝',
  'animal:elephant': '象',
  'animal:panda': '熊',
  'animal:lion': '狮',
  'animal:leopard': '豹',
  'animal:mouse': '鼠',
  'animal:snake': '蛇',
  'animal:turtle': '龟',
  'animal:shrimp': '虾',
  'animal:shark': '鲨',
  'animal:crocodile': '鳄',
  'animal:eagle': '鹰',
  'animal:pigeon': '鸽',
  'animal:swallow': '燕',
  'animal:crane': '鹤',
  'animal:snail': '螺',
  'animal:mosquito': '蚊',
  'animal:ape': '猩',
  'animal:wing': '翅翼',
  'animal:tail': '尾',

  // 4. Human, Body, Expressions & Concrete Actions
  'person:one': '人',
  people: '众',
  eye: '目眼睛',
  'body:blink': '眨',
  'body:brow': '眉',
  'body:ear': '耳',
  'body:nose': '鼻',
  'body:mouth': '口嘴唇',
  'body:tooth': '牙齿',
  hand: '手',
  'body:foot': '脚足',
  heart: '心',
  'body:brain': '脑',
  'body:muscle': '肌',
  'face:smile': '笑',
  'face:cry': '哭泪',
  'face:angry': '怒',
  'face:shock': '惊',
  'face:fear': '怕',
  'face:sleepy': '睡眠',
  walk: '走',
  'action:run': '跑',
  'action:jump': '跳',
  'action:swim': '游泳',
  'action:wash': '洗',
  'action:clap': '拍',
  'action:blow': '吹',
  'body:head': '头',
  'body:face': '脸颊',
  'body:neck': '脖颈',
  'body:tongue': '舌',
  'body:shoulder': '肩',
  'body:arm': '臂',
  'body:fist': '拳',
  'body:finger': '指',
  'body:chest': '胸',
  'body:belly': '肚腹',
  'body:waist': '腰',
  'body:leg': '腿',
  'body:knee': '膝',
  'body:bone': '骨',
  'body:blood': '血',
  'body:sweat': '汗',
  'body:lung': '肺',
  'body:stomach': '胃',
  'person:king': '王皇',
  'person:baby': '婴娃',
  'person:police': '警',
  'person:soldier': '兵',
  'person:teacher': '师',
  'person:dad': '爸父',
  'person:mom': '妈母',
  'person:grandpa': '爷',
  'action:sit': '坐',
  'action:stand': '站立',
  'action:lie': '躺趴',
  'action:squat': '蹲',
  'action:kneel': '跪',
  'action:bow': '鞠躬',
  'action:raise': '举',
  'action:carry': '扛',
  'action:hug': '抱搂',
  'action:push': '推',
  'action:pull': '拉拽',
  'action:climb': '爬',
  'action:kick': '踢',
  'action:shoot': '射',
  'action:fish': '钓',
  'action:dig': '挖掘',
  'action:sweep': '扫',
  'action:brush': '刷',
  'action:drip': '滴',
  'action:spray': '喷',
  'action:float': '浮',
  'action:rise': '升',
  'action:fall': '降落',
  'action:eat': '吃',
  'action:drink': '喝',
  'action:sing': '唱',
  'action:dream': '梦',
  'action:write': '写',
  'action:read': '读',
  'action:listen': '听',
  'action:look': '看盯',
  'action:chop': '砍劈',
  'action:bite': '咬啃',
  'action:throw': '扔抛',
  'action:waterplant': '浇淋',

  // 5. Architecture, Objects, Tools, Clothing & Transport
  house: '家房屋',
  door: '门户',
  'obj:window': '窗',
  city: '城',
  'obj:building': '楼',
  'obj:bridge': '桥',
  'obj:road': '路',
  'obj:stairs': '梯阶',
  'obj:brick': '墙砖壁',
  'obj:tent': '帐篷',
  'obj:book': '书册',
  'obj:pen': '笔',
  'obj:desk': '桌',
  'obj:chair': '椅',
  'obj:bed': '床',
  'obj:bowl': '碗',
  'obj:cup': '杯',
  'obj:chopsticks': '筷',
  'obj:pot': '锅',
  'obj:knife': '刀',
  'obj:scissors': '剪',
  'obj:ruler': '尺',
  'obj:mirror': '镜',
  'obj:umbrella': '伞',
  'obj:lamp': '灯',
  'obj:candle': '烛蜡',
  'obj:ball': '球',
  clothes: '衣衫',
  'obj:hat': '帽',
  'obj:shoe': '鞋',
  'obj:sock': '袜',
  'obj:towel': '巾帕',
  transport: '车',
  boat: '船舟',
  flight: '飞',
  'obj:sword': '剑',
  'obj:axe': '斧',
  'obj:hammer': '锤',
  'obj:nail': '钉',
  'obj:saw': '锯',
  'obj:needle': '针',
  'obj:thread': '线绳',
  'obj:net': '网',
  'obj:hook': '钩',
  'obj:lock': '锁',
  'obj:key': '钥匙',
  'obj:bell': '铃',
  'obj:drum': '鼓',
  'obj:qin': '琴',
  'obj:flute': '笛',
  'obj:fan': '扇',
  'obj:arrow': '箭',
  'obj:shield': '盾',
  'obj:flag': '旗',
  'obj:bottle': '瓶',
  'obj:can': '罐',
  'obj:kettle': '壶',
  'obj:plate': '盘',
  'obj:basin': '盆',
  'obj:bucket': '桶',
  'obj:basket': '筐篮',
  'obj:box': '箱',
  'obj:cabinet': '柜',
  'obj:stool': '凳',
  'obj:pillow': '枕',
  'obj:quilt': '毯',
  'obj:curtain': '帘',
  'obj:paper': '纸',
  'obj:ink': '墨',
  'obj:stamp': '印',
  'obj:ticket': '票',
  'obj:pill': '药',
  'obj:mask': '罩',
  'obj:necklace': '链',
  'obj:pearl': '珠',
  'obj:jade': '玉',
  'obj:pants': '裤',
  'obj:skirt': '裙',
  'obj:boot': '靴',
  'obj:button': '纽扣',
  'obj:pagoda': '塔',
  'obj:temple': '庙寺殿',
  'obj:tile': '瓦',
  'obj:pillar': '柱',
  'obj:well': '井',
  'obj:street': '街巷',
  'obj:shed': '棚',
  'obj:wheel': '轮',
  'obj:track': '轨',
  'obj:sail': '帆',
  'obj:oar': '桨',
  'obj:warship': '舰',
  'obj:sedan': '轿',
  'obj:fork': '叉',

  // 6. Numbers, Colors, Directions, Spatial Contrasts & Cultural Icons
  'num:0': '零',
  'num:1': '一',
  'num:2': '二',
  'num:3': '三',
  'num:4': '四',
  'num:5': '五',
  'num:6': '六',
  'num:7': '七',
  'num:8': '八',
  'num:9': '九',
  'num:10': '十',
  'num:100': '百',
  'num:1000': '千',
  'num:10000': '万',
  'color:red': '红',
  'color:yellow': '黄',
  'color:blue': '蓝',
  'color:green': '绿',
  'color:black': '黑',
  'color:white': '白',
  'color:gray': '灰',
  'color:purple': '紫',
  'dir:up': '上',
  'dir:down': '下',
  'dir:left': '左',
  'dir:right': '右',
  'dir:north': '北',
  'dir:south': '南',
  'dir:east': '东',
  'dir:west': '西',
  'dir:turn': '弯',
  'pos:in': '里内',
  'pos:out': '外',
  'pos:center': '中',
  'pos:front': '前',
  'pos:back': '后',
  'contrast:big': '大',
  'contrast:small': '小',
  'contrast:tall': '高',
  'contrast:short': '矮',
  'contrast:long': '长',
  'contrast:shortlen': '短',
  'contrast:wide': '宽',
  'contrast:narrow': '窄',
  'contrast:thick': '厚',
  'contrast:thin': '薄',
  'contrast:coarse': '粗',
  'contrast:fine': '细',
  'contrast:deep': '深',
  'contrast:shallow': '浅',
  'contrast:fast': '快',
  'contrast:slow': '慢',
  'contrast:dark': '暗',
  'contrast:bright': '亮晴',
  'contrast:many': '多',
  'contrast:few': '少',
  'contrast:heavy': '重',
  'contrast:light': '轻',
  'contrast:far': '远',
  'contrast:near': '近',
  'contrast:full': '满',
  'contrast:empty': '空',
  'contrast:hot': '热暖',
  'contrast:cold': '冷凉',
  'contrast:wet': '湿',
  'contrast:flat': '平',
  'contrast:tilt': '斜',
  'contrast:straight': '直',
  'contrast:convex': '凸',
  'contrast:concave': '凹',
  'contrast:sharp': '尖',
  'contrast:horiz': '横',
  'contrast:vert': '竖',
  'math:half': '半',
  'math:circle': '圆圈',
  'math:square': '方',
  'math:plus': '加',
  'math:minus': '减',
  'math:stack': '叠',
  'action:spin': '转绕',
  clock: '时钟',
  music: '歌曲',
  money: '钱币',
  health: '医',
  fu: '福',

  // 7. Expanded High-Clarity Concrete Scenes (115 scenes / 132 chars)
  'nature:canyon': '峡',
  'nature:harbor': '港',
  'nature:pit': '坑',
  'nature:frost': '霜',
  'nature:freeze': '冻',
  'nature:overcast': '阴',
  'nature:morning': '早',
  'nature:evening': '晚',
  'nature:sunbath': '晒',
  'nature:burn': '燃烧',
  'nature:surge': '涌',
  'plant:jujube': '枣',
  'plant:ginger': '姜',
  'plant:reed': '芦',
  'plant:firewood': '柴',
  'food:oil': '油',
  'food:sausage': '肠',
  'food:juice': '汁',
  'food:fragrant': '香',
  'food:stinky': '臭',
  'food:hungry': '饿',
  'food:thirsty': '渴',
  'animal:feather': '羽',
  'animal:nest': '巢窝',
  'animal:hatch': '孵',
  'animal:sparrow': '雀',
  'animal:herd': '牧',
  'animal:hunt': '猎',
  'body:liver': '肝',
  'body:kidney': '肾',
  'body:spine': '脊',
  'body:pulse': '脉',
  'health:sick': '病',
  'health:wound': '伤',
  'health:dizzy': '晕',
  'person:man': '男',
  'person:woman': '女',
  'person:child': '孩童',
  'person:friends': '友朋',
  'person:farmer': '农',
  'person:fisher': '渔',
  'person:chef': '厨',
  'person:monk': '僧',
  'face:sad': '悲愁',
  'face:shy': '羞',
  'face:tired': '累疲',
  'face:pain': '疼痛',
  'action:ride': '骑',
  'action:row': '划',
  'action:movebox': '搬',
  'action:handshake': '握',
  'action:grab': '抓',
  'action:hang': '挂',
  'action:knock': '敲',
  'action:smash': '砸',
  'action:slice': '切割',
  'action:sew': '缝',
  'action:tear': '撕扯',
  'action:fold': '折',
  'action:wipe': '擦',
  'action:pile': '堆',
  'action:step': '踩踏',
  'action:leap': '跨越',
  'action:aim': '瞄',
  'action:stare': '瞪',
  'action:peek': '窥',
  'action:dance': '舞',
  'action:tremble': '抖颤',
  'action:shake': '摇晃',
  'action:break': '破',
  'action:wearhat': '戴',
  'action:press': '按',
  'action:pickup': '捡拾',
  'action:pullout': '拔',
  'action:insert': '插',
  'action:wavehand': '挥',
  'action:chase': '追',
  'action:shout': '喊',
  'action:weave': '织编',
  'action:bathe': '澡',
  'action:collide': '碰',
  'action:paste': '贴',
  'action:wrap': '裹',
  'obj:carton': '盒',
  'obj:spoon': '勺',
  'obj:painting': '画',
  'obj:card': '卡',
  'obj:trash': '垃圾',
  'obj:robe': '袍',
  'obj:kite': '筝',
  'obj:firecracker': '炮',
  'obj:stele': '碑',
  'obj:tomb': '墓',
  'obj:tire': '胎',
  'obj:gold': '金',
  'obj:treasure': '宝',
  'obj:lid': '盖',
  'obj:bat': '棒',
  'obj:garden': '园',
  'obj:village': '村乡',
  'obj:shop': '店',
  'obj:pavilion': '阁',
  'color:cyan': '青',
  'color:colorful': '彩',
  'contrast:fat': '胖',
  'contrast:thinbody': '瘦',
  'contrast:flatshape': '扁',
  'math:pair': '双',
  'dir:enter': '进',
  'dir:exit': '出',
  'dir:return': '回',
  'sign:stop': '停止',
  'sign:forbid': '禁',
  'sign:open': '开',
  'sign:close': '关闭',
};

const STRICT_CHAR_TO_SCENE = new Map();
for (const [sceneKey, charsStr] of Object.entries(STRICT_VISUAL_SCENE_GROUPS)) {
  for (const ch of [...charsStr]) {
    if (!STRICT_CHAR_TO_SCENE.has(ch)) {
      STRICT_CHAR_TO_SCENE.set(ch, sceneKey);
    }
  }
}

export function resolveVisualSceneKey(entry) {
  return STRICT_CHAR_TO_SCENE.get(entry.char) || undefined;
}
