import fs from 'node:fs';
import path from 'node:path';
import yaml from 'yaml';
import { pinyin as toPinyin } from 'pinyin-pro';
import { loc, stripTone } from './helpers.mjs';

const SCRATCH = '/Users/macbook/.gemini/antigravity/brain/3c960b3d-65f0-448d-be85-e3af466e192d/scratch';

// Hand-crafted natural daily-life sentences for the 24 proper-noun/place-abbreviation HSK chars not in the 9,931-sentence corpus
const EXTRA_24_DAILY_SENTENCES = {
  澳: {
    zh: '我打算寒假去澳门旅游，顺便尝尝那里的葡式蛋挞。',
    en: 'I plan to travel to Macao over winter break and try the Portuguese egg tarts there.',
  },
  曹: {
    zh: '曹老师讲历史故事特别生动，全班同学都听得很入迷。',
    en: 'Teacher Cao tells history stories so vividly that the whole class is captivated.',
  },
  邓: {
    zh: '我同桌姓邓，他平时特别喜欢在操场上打羽毛球。',
    en: 'My deskmate’s surname is Deng; he loves playing badminton on the playground.',
  },
  冯: {
    zh: '刚才冯经理打电话来，让我们下午三点准时去会议室开会。',
    en: 'Manager Feng just called to ask us to be at the meeting room on time at 3 p.m.',
  },
  郭: {
    zh: '郭阿姨包的饺子皮薄馅大，邻居们都非常喜欢吃。',
    en: 'Auntie Guo’s dumplings have thin wrappers and generous filling; all the neighbors love them.',
  },
  韩: {
    zh: '我室友正在自学韩语，每天晚上都会听半小时听力。',
    en: 'My roommate is teaching himself Korean and practices listening for half an hour every night.',
  },
  杭: {
    zh: '杭州西湖的春天特别美，很多游客都会来这里散步拍照。',
    en: 'West Lake in Hangzhou is gorgeous in spring, drawing many visitors for walks and photos.',
  },
  沪: {
    zh: '坐京沪高铁从北京到上海，只要四个多小时就能到达。',
    en: 'Taking the Beijing–Shanghai high-speed train gets you there in just over four hours.',
  },
  淮: {
    zh: '淮河以南和以北的饮食习惯不太一样，南方更爱吃米饭。',
    en: 'Dietary habits differ north and south of the Huai River, with rice being more common in the south.',
  },
  刘: {
    zh: '这位是新来的刘老师，这学期负责教我们汉语口语课。',
    en: 'This is our new teacher, Ms. Liu; she teaches our spoken Chinese class this semester.',
  },
  吕: {
    zh: '小吕今天忘带伞了，放学后我们合打一把伞一起回了宿舍。',
    en: 'Xiao Lü forgot his umbrella today, so we shared mine walking back to the dorm after school.',
  },
  孟: {
    zh: '孟同学写得一手好毛笔字，经常在学校书法展上获奖。',
    en: 'Classmate Meng writes beautiful calligraphy and often wins prizes at school exhibitions.',
  },
  潘: {
    zh: '潘医生看病非常耐心，把吃药的注意事项一条条写了下来。',
    en: 'Dr. Pan is very patient and wrote down every medication instruction one by one.',
  },
  浦: {
    zh: '晚上在黄浦江边吹着风看夜景，感觉整座城市格外繁华。',
    en: 'Enjoying the night view and breeze along the Huangpu River makes the whole city feel vibrant.',
  },
  秦: {
    zh: '去西安旅游时，我最想去参观闻名世界的秦始皇兵马俑。',
    en: 'When visiting Xi’an, the place I want to see most is the world-famous Terracotta Warriors of the Qin dynasty.',
  },
  蜀: {
    zh: '都说“蜀道难”，但如今高铁穿山而过，去四川方便多了。',
    en: 'People used to say the roads to Sichuan (Shu) were treacherous, yet high-speed trains now make travel effortless.',
  },
  唐: {
    zh: '我很喜欢读唐诗，尤其是李白和杜甫写的那些千古名句。',
    en: 'I love reading Tang poetry, especially the timeless lines written by Li Bai and Du Fu.',
  },
  魏: {
    zh: '魏师傅修车手艺很好，几分钟就帮我把自行车链条调好了。',
    en: 'Master Wei is great at bike repair and fixed my bicycle chain in just a few minutes.',
  },
  吴: {
    zh: '周末我们约了吴先生一家去郊外野餐，顺便看看秋天的红叶。',
    en: 'This weekend we invited Mr. Wu’s family for a picnic in the suburbs to admire the autumn leaves.',
  },
  渝: {
    zh: '成渝两地坐动车只要一个多小时，周末跨城吃火锅非常方便。',
    en: 'Taking a bullet train between Chengdu and Chongqing (Yu) takes just over an hour—perfect for weekend hotpot trips.',
  },
  袁: {
    zh: '袁隆平爷爷培育出的杂交水稻，让无数人吃上了饱饭。',
    en: 'The hybrid rice developed by Yuan Longping has helped feed countless people.',
  },
  粤: {
    zh: '这家茶楼的粤式早茶很正宗，虾饺和肠粉每次都必点。',
    en: 'The Cantonese morning dim sum at this teahouse is authentic—shrimp dumplings and rice rolls are a must-order.',
  },
  赵: {
    zh: '赵同学平时乐于助人，谁在学习上遇到难题都会去找他请教。',
    en: 'Classmate Zhao is always eager to help; whenever anyone hits a study snag, they turn to him.',
  },
  浙: {
    zh: '浙江的龙井茶清香爽口，朋友来家里做客时我常泡上一壶。',
    en: 'Zhejiang’s Longjing tea is crisp and fragrant; I often brew a pot whenever friends visit.',
  },
};

function formatSentencePinyin(zh, tokenOverrides = {}) {
  // Segment punctuation cleanly and produce natural spaced pinyin via pinyin-pro
  let raw = toPinyin(zh, {
    toneType: 'symbol',
    nonZh: 'consecutive',
    v: true,
  });

  // Apply explicit token_pinyin overrides if present (rare polyphone fixes from YAML)
  if (tokenOverrides && typeof tokenOverrides === 'object') {
    for (const [tok, py] of Object.entries(tokenOverrides)) {
      if (tok.length >= 2 && zh.includes(tok) && typeof py === 'string') {
        const autoTok = toPinyin(tok, { toneType: 'symbol', v: true });
        if (autoTok && autoTok !== py) {
          raw = raw.replace(autoTok, py);
        }
      }
    }
  }

  // Clean spacing around Chinese/ASCII punctuation & capitalize first letter
  const cleaned = raw
    .replace(/\s+([，。！？、；：,.!?;:》」”’）)])/g, '$1')
    .replace(/([《「“‘（(])\s+/g, '$1')
    .replace(/，/g, ', ')
    .replace(/。/g, '.')
    .replace(/！/g, '!')
    .replace(/？/g, '?')
    .replace(/、/g, ', ')
    .replace(/；/g, '; ')
    .replace(/：/g, ': ')
    .replace(/“/g, '"')
    .replace(/”/g, '"')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!cleaned) return '';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/**
 * Loads all 9,931 MIT-licensed HSK 1–9 authentic daily sentences + 24 proper-noun sentences.
 */
export function loadRealSentenceCorpus() {
  const sentDir = path.join(SCRATCH, 'hsk-sentences');
  const charIndex = new Map();
  let totalLoaded = 0;

  for (let lvl = 1; lvl <= 7; lvl += 1) {
    const filePath = path.join(sentDir, `hsk${lvl}.yaml`);
    if (!fs.existsSync(filePath)) continue;
    const doc = yaml.parse(fs.readFileSync(filePath, 'utf8'), { uniqueKeys: false });
    const list = doc?.sentences ?? [];
    for (const item of list) {
      if (!item?.chinese || !item?.en) continue;
      const zh = String(item.chinese).trim();
      const en = String(item.en).trim();
      if (zh.length < 4 || zh.length > 52) continue;
      const entry = {
        lvl,
        zh,
        en,
        targets: Array.isArray(item.targets) ? item.targets.map(String) : [],
        tokenPinyin: item.token_pinyin && typeof item.token_pinyin === 'object' ? item.token_pinyin : null,
      };
      totalLoaded += 1;
      for (const ch of new Set([...zh])) {
        if (!charIndex.has(ch)) charIndex.set(ch, []);
        charIndex.get(ch).push(entry);
      }
    }
  }

  // Track usage counts so adjacent characters get diverse daily sentences whenever possible
  const sentenceUseCount = new Map();

  function pickDailySentences(ch, hskLevel, candidateWords = [], maxCount = 2) {
    // 1. Check 24 proper-noun/place-abbrev hand-crafted daily sentences first if not in corpus
    const candidates = charIndex.get(ch) ?? [];
    if (candidates.length === 0 && EXTRA_24_DAILY_SENTENCES[ch]) {
      const ex = EXTRA_24_DAILY_SENTENCES[ch];
      const py = formatSentencePinyin(ex.zh);
      return [
        {
          zh: ex.zh,
          pinyin: py,
          translations: loc([ex.zh, ex.en, ex.en, ex.en, ex.en, ex.en]),
        },
      ];
    }

    if (candidates.length === 0) return [];

    const wordSet = candidateWords.filter((w) => w && w.length >= 2);

    // Score each candidate sentence for natural daily utility & relevance
    const scored = candidates.map((s) => {
      let score = 0;
      // Strong bonus if sentence explicitly targets or uses one of this character's official HSK words
      if (wordSet.some((w) => s.targets.includes(w))) score += 45;
      else if (wordSet.some((w) => s.zh.includes(w))) score += 30;
      else if (s.targets.includes(ch)) score += 25;

      // Prefer natural conversational length (8..24 characters)
      if (s.zh.length >= 8 && s.zh.length <= 22) score += 20;
      else if (s.zh.length >= 6 && s.zh.length <= 30) score += 12;
      else if (s.zh.length > 36) score -= 10;

      // Prefer matching or lower HSK level (easier for learners to understand in context)
      const lvlDiff = Math.abs(s.lvl - hskLevel);
      score += Math.max(0, 14 - lvlDiff * 3);
      if (s.lvl <= hskLevel) score += 4;

      // Diversity penalty if this exact sentence was already picked for other chars
      const used = sentenceUseCount.get(s.zh) ?? 0;
      score -= used * 9;

      return { s, score };
    });

    scored.sort((a, b) => b.score - a.score);

    const chosen = [];
    const seenZh = new Set();
    for (const { s } of scored) {
      if (seenZh.has(s.zh)) continue;
      seenZh.add(s.zh);
      chosen.push(s);
      sentenceUseCount.set(s.zh, (sentenceUseCount.get(s.zh) ?? 0) + 1);
      if (chosen.length >= maxCount) break;
    }

    return chosen.map((s) => {
      const py = formatSentencePinyin(s.zh, s.tokenPinyin);
      return {
        zh: s.zh,
        pinyin: py,
        translations: loc([s.zh, s.en, s.en, s.en, s.en, s.en]),
      };
    });
  }

  return { totalLoaded, pickDailySentences };
}

// ============================================================================
// 2. VISUAL CONFUSABLES ENGINE ACROSS ALL 3,000 HSK CHARACTERS
// ============================================================================

// Additional classic high-frequency standalone/stroke-similar confusable groups
const EXTRA_VISUAL_GROUPS = [
  ['未', '末', '味', '妹'],
  ['己', '已', '巳', '巴'],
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
  ['厉', '历', '励', '历'],
  ['竞', '竟', '境', '镜'],
  ['候', '侯', '喉', '猴'],
  ['即', '既', '概', '慨'],
  ['段', '锻', '断', '缎'],
  ['微', '徽', '征', '惩'],
  ['盲', '育', '忘', '望'],
  ['徒', '陡', '徙', '从'],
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
  ['崇', '祟', '宗', '察'],
  ['戍', '戌', '戊', '戒', '成'],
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
  ['再', '在', '左', '右'],
  ['像', '向', '响', '享'],
  ['须', '需', '顺', '领'],
  ['记', '纪', '己', '起'],
  ['代', '带', '戴', '袋'],
  ['采', '彩', '菜', '踩'],
  ['形', '型', '刑', '行'],
  ['状', '壮', '装', '妆'],
  ['决', '绝', '觉', '脚'],
  ['刻', '克', '客', '课'],
  ['详', '祥', '样', '洋', '羊'],
  ['钓', '钩', '约', '均'],
  ['梢', '稍', '哨', '消', '销'],
  ['梢', '悄', '峭', '肖'],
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
  ['飘', '漂', '票', '标'],
  ['测', '侧', '厕', '则'],
  ['版', '板', '饭', '返', '反'],
  ['核', '刻', '孩', '该', '咳'],
  ['轮', '论', '伦', '沦'],
  ['抗', '坑', '航', '杭', '炕'],
  ['拒', '距', '柜', '矩'],
  ['误', '娱', '吴', '吞'],
  ['讯', '迅', '汛', '凡'],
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
  ['慌', '荒', '谎', '流'],
  ['骄', '矫', '侨', '乔'],
  ['稼', '嫁', '家', '逐'],
  ['悼', '掉', '桌', '罩'],
  ['躁', '噪', '澡', '操'],
  ['瞻', '檐', '担', '胆'],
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
  '几', '匕', '匚', '卜', '卩', '厶', '夕', '子', '寸', '工', '己', '幺', '廴', '廾',
  '弋', '弓', '彐', '彡', '彳', '灬', '犭', '⺼', '⺍', '⺗', '⺡', '⺨', '⺾', '⻌',
]);

function getLayoutCode(decomp) {
  if (!decomp) return 'single';
  const first = [...decomp][0];
  return IDC_CHARS.has(first) ? first : 'single';
}

function getDistinctiveComponents(mmah, ch) {
  const out = [];
  if (mmah?.etymology?.phonetic && mmah.etymology.phonetic.length === 1 && mmah.etymology.phonetic !== ch) {
    out.push({ comp: mmah.etymology.phonetic, kind: 'phonetic' });
  }
  const dec = mmah?.decomposition || '';
  for (const sym of [...dec]) {
    if (IDC_CHARS.has(sym) || sym === ch || sym === mmah?.radical || GENERIC_RADS.has(sym)) continue;
    if (!out.some((x) => x.comp === sym)) {
      out.push({ comp: sym, kind: 'part' });
    }
  }
  return out;
}

export function attachAutoVisualConfusables(allEntries, mmahMap, existingConfMap, existingTipMap) {
  const entryMap = new Map(allEntries.map((e) => [e.char, e]));

  // Build extra manual visual peer map (only keep chars present in the 3,000 HSK set)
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

  // Build buckets by shared phonetic component, shared distinctive sub-component, and radical+layout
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
      // Also link the base component itself if it is one of the 3,000 HSK chars!
      if (entryMap.has(comp)) {
        if (!targetMap.has(comp)) targetMap.set(comp, []);
        if (!targetMap.get(comp).includes(comp)) targetMap.get(comp).push(comp);
      }
    }

    const rad = m?.radical || entry.radical;
    const layout = getLayoutCode(m?.decomposition);
    const rlKey = `${rad}|${layout}`;
    if (!radLayoutBuckets.has(rlKey)) radLayoutBuckets.set(rlKey, []);
    radLayoutBuckets.get(rlKey).push(ch);
  }

  // Sort candidates preferring closer stroke count and lower/more familiar HSK level
  function rankPeers(ch, list) {
    const self = entryMap.get(ch);
    return [...new Set(list)]
      .filter((other) => other !== ch && entryMap.has(other))
      .sort((a, b) => {
        const ea = entryMap.get(a);
        const eb = entryMap.get(b);
        const scoreA = Math.abs(ea.strokes - self.strokes) * 2 + ea.hskLevel * 0.8;
        const scoreB = Math.abs(eb.strokes - self.strokes) * 2 + eb.hskLevel * 0.8;
        return scoreA - scoreB;
      });
  }

  let enrichedCount = 0;

  for (const entry of allEntries) {
    const ch = entry.char;
    // Preserve curated hand-crafted confusables & tips first
    const existing = existingConfMap.get(ch);
    if (existing && existing.size > 0) {
      entry.confusables = [...existing];
      if (!entry.confusableTip && existingTipMap.has(ch)) {
        entry.confusableTip = existingTipMap.get(ch);
      }
      enrichedCount += 1;
      continue;
    }

    const m = mmahMap.get(ch);
    const comps = getDistinctiveComponents(m, ch);
    let peers = [];
    let sharedComp = '';
    let matchReason = 'radical';

    // Priority 1: Extra curated visual look-alike pairs
    if (manualPeers.has(ch)) {
      peers = rankPeers(ch, manualPeers.get(ch)).slice(0, 3);
      matchReason = 'manual';
    }

    // Priority 2: Shared phonetic component (e.g. 清/请/情/晴)
    if (peers.length === 0) {
      for (const { comp, kind } of comps) {
        if (kind === 'phonetic' && (phoneticBuckets.get(comp)?.length ?? 0) >= 2) {
          const ranked = rankPeers(ch, phoneticBuckets.get(comp));
          if (ranked.length > 0) {
            peers = ranked.slice(0, 3);
            sharedComp = comp;
            matchReason = 'sharedComp';
            break;
          }
        }
      }
    }

    // Priority 3: Shared distinctive structural component (or ch itself is a shared component)
    if (peers.length === 0) {
      if ((phoneticBuckets.get(ch)?.length ?? 0) >= 2) {
        peers = rankPeers(ch, phoneticBuckets.get(ch)).slice(0, 3);
        sharedComp = ch;
        matchReason = 'sharedComp';
      } else {
        for (const { comp } of comps) {
          if ((partBuckets.get(comp)?.length ?? 0) >= 2) {
            const ranked = rankPeers(ch, partBuckets.get(comp));
            if (ranked.length > 0) {
              peers = ranked.slice(0, 3);
              sharedComp = comp;
              matchReason = 'sharedComp';
              break;
            }
          }
        }
      }
    }

    // Priority 4: Same radical + same structure layout + close stroke count (|Δ| <= 2)
    if (peers.length === 0) {
      const rad = m?.radical || entry.radical;
      const layout = getLayoutCode(m?.decomposition);
      const bucket = radLayoutBuckets.get(`${rad}|${layout}`) ?? [];
      const close = bucket.filter((other) => {
        if (other === ch) return false;
        const eo = entryMap.get(other);
        return Math.abs(eo.strokes - entry.strokes) <= 2;
      });
      if (close.length > 0) {
        peers = rankPeers(ch, close).slice(0, 2);
        matchReason = 'radical';
      }
    }

    if (peers.length > 0) {
      entry.confusables = peers;
      enrichedCount += 1;

      const selfRad = entry.radical;
      const peerDescsZh = peers
        .map((p) => {
          const ep = entryMap.get(p);
          return `「${p}」(${ep.pinyin}·部首${ep.radical})`;
        })
        .join('、');
      const peerDescsEn = peers
        .map((p) => {
          const ep = entryMap.get(p);
          return `"${p}" (${ep.pinyin}, radical ${ep.radical})`;
        })
        .join(', ');

      if (matchReason === 'sharedComp' && sharedComp) {
        entry.confusableTip = loc([
          `形近辨析：均含「${sharedComp}」构件。「${ch}」(${entry.pinyin}) 部首为「${selfRad}」，注意与 ${peerDescsZh} 区分部首与字义。`,
          `Visual contrast: share component "${sharedComp}". "${ch}" (${entry.pinyin}) uses radical "${selfRad}" — distinguish from ${peerDescsEn}.`,
          `Похожие знаки (общий элемент «${sharedComp}»): «${ch}» (${entry.pinyin}, ключ ${selfRad}) vs ${peerDescsEn}.`,
          `形近字の比較（共通部品「${sharedComp}」）：「${ch}」(${entry.pinyin}・部首「${selfRad}」) と ${peerDescsZh} を見分けましょう。`,
          `유사 한자 비교(공통 부품 「${sharedComp}」): 「${ch}」(${entry.pinyin}, 부수 ${selfRad})와 ${peerDescsZh}의 부수를 구별하세요.`,
          `เทียบอักษรคล้ายกัน (มีส่วนประกอบ "${sharedComp}"): "${ch}" (${entry.pinyin}, หมวดนำ ${selfRad}) ต่างจาก ${peerDescsEn}`,
        ]);
      } else if (matchReason === 'manual') {
        entry.confusableTip = loc([
          `高频易混字：注意「${ch}」(${entry.pinyin}·部首${selfRad}) 与 ${peerDescsZh} 在笔画细节与部首上的差别。`,
          `Classic look-alikes: compare stroke details and radicals of "${ch}" (${entry.pinyin}, radical ${selfRad}) vs ${peerDescsEn}.`,
          `Часто путаемые знаки: сравните черты «${ch}» (${entry.pinyin}) и ${peerDescsEn}.`,
          `間違いやすい字：「${ch}」(${entry.pinyin}・部首${selfRad}) と ${peerDescsZh} の画数と形の違いに注目。`,
          `혼동하기 쉬운 한자: 「${ch}」(${entry.pinyin})와 ${peerDescsZh}의 획과 부수 차이를 비교하세요.`,
          `อักษรที่มักจำสับสน: สังเกตความต่างของเส้นและหมวดนำระหว่าง "${ch}" (${entry.pinyin}) กับ ${peerDescsEn}`,
        ]);
      } else {
        entry.confusableTip = loc([
          `同部首形近字：均从「${selfRad}」部且笔画相近，对比记忆「${ch}」(${entry.pinyin}) 与 ${peerDescsZh} 的右侧/主体构件。`,
          `Same radical "${selfRad}" & similar stroke count: compare "${ch}" (${entry.pinyin}) with ${peerDescsEn}.`,
          `Общий ключ «${selfRad}» и схожее число черт: сравните «${ch}» (${entry.pinyin}) и ${peerDescsEn}.`,
          `同じ部首「${selfRad}」の近似字：「${ch}」(${entry.pinyin}) と ${peerDescsZh} の作りを見比べましょう。`,
          `같은 부수 「${selfRad}」의 유사 한자: 「${ch}」(${entry.pinyin})와 ${peerDescsZh}의 구성을 비교하세요.`,
          `หมวดนำ "${selfRad}" เดียวกันและจำนวนขีดใกล้เคียง: เทียบ "${ch}" (${entry.pinyin}) กับ ${peerDescsEn}`,
        ]);
      }
    }
  }

  return enrichedCount;
}

// ============================================================================
// 3. PHONETIC CONFUSABLES ENGINE ACROSS ALL 3,000 HSK CHARACTERS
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

export function attachAutoPhoneticConfusables(allEntries, existingPhoneticMap, existingPhoneticTipMap) {
  const bySyllable = new Map(); // plain -> entry[]
  const parsedMap = new Map();

  for (const entry of allEntries) {
    const parsed = parsePinyinSyllable(entry.pinyin);
    if (!parsed) continue;
    parsedMap.set(entry.char, parsed);
    if (!bySyllable.has(parsed.plain)) bySyllable.set(parsed.plain, []);
    bySyllable.get(parsed.plain).push(entry);
  }

  function pickBestFromSyllable(self, targetPlain, preferSameTone = true) {
    const list = (bySyllable.get(targetPlain) ?? []).filter((e) => e.char !== self.char);
    if (list.length === 0) return null;
    const selfP = parsedMap.get(self.char);
    const sorted = [...list].sort((a, b) => {
      const pa = parsedMap.get(a.char);
      const pb = parsedMap.get(b.char);
      const toneBonusA = preferSameTone && pa?.tone === selfP?.tone ? -3 : 0;
      const toneBonusB = preferSameTone && pb?.tone === selfP?.tone ? -3 : 0;
      return (a.hskLevel + toneBonusA) - (b.hskLevel + toneBonusB);
    });
    return sorted[0];
  }

  let count = 0;

  for (const entry of allEntries) {
    const ch = entry.char;
    const existing = existingPhoneticMap.get(ch);
    if (existing && existing.size > 0) {
      entry.phoneticConfusables = [...existing];
      if (!entry.phoneticTip && existingPhoneticTipMap.has(ch)) {
        entry.phoneticTip = existingPhoneticTipMap.get(ch);
      }
      count += 1;
      continue;
    }

    const p = parsedMap.get(ch);
    if (!p) continue;

    let peer = null;
    let tip = null;

    // Priority 1: 平翘舌 (z/zh, c/ch, s/sh)
    if (RETROFLEX_SWAP[p.initial]) {
      const targetInit = RETROFLEX_SWAP[p.initial];
      const cand = pickBestFromSyllable(entry, targetInit + p.final, true);
      if (cand) {
        peer = cand;
        const pairLabel = `${p.initial}/${targetInit}`;
        tip = loc([
          `平翘舌对比（${pairLabel}）：「${ch}」(${entry.pinyin}) 与「${cand.char}」(${cand.pinyin}) 易混，发 ${targetInit.length === 2 ? targetInit : p.initial} 时需卷舌，发 ${targetInit.length === 1 ? targetInit : p.initial} 时舌尖平伸。`,
          `Flat vs Retroflex (${pairLabel}): compare "${ch}" (${entry.pinyin}) vs "${cand.char}" (${cand.pinyin}) — curl the tongue back for zh/ch/sh and keep it flat for z/c/s.`,
          `Контраст ${pairLabel}: сравните «${ch}» (${entry.pinyin}) и «${cand.char}» (${cand.pinyin}) — следите за положением кончика языка.`,
          `そり舌音と平舌音の区別（${pairLabel}）：「${ch}」(${entry.pinyin}) と「${cand.char}」(${cand.pinyin}) の舌の位置を聞き比べましょう。`,
          `권설음/평설음 비교 (${pairLabel}): 「${ch}」(${entry.pinyin})와 「${cand.char}」(${cand.pinyin})의 혀 위치를 구별해 발음하세요.`,
          `เทียบเสียงลิ้นราบ/ม้วนลิ้น (${pairLabel}): ฟังเทียบ "${ch}" (${entry.pinyin}) กับ "${cand.char}" (${cand.pinyin})`,
        ]);
      }
    }

    // Priority 2: 前后鼻音 (-n / -ng)
    if (!peer && NASAL_SWAP[p.final]) {
      const targetFinal = NASAL_SWAP[p.final];
      const cand = pickBestFromSyllable(entry, p.initial + targetFinal, true);
      if (cand) {
        peer = cand;
        const pairLabel = `-${p.final.endsWith('g') ? 'ng' : 'n'}/-${targetFinal.endsWith('g') ? 'ng' : 'n'}`;
        tip = loc([
          `前后鼻音对比（${pairLabel}）：「${ch}」(${entry.pinyin}) 与「${cand.char}」(${cand.pinyin}) 仅韵尾不同，前鼻音 -n 舌尖抵上齿龈，后鼻音 -ng 舌根后抬共鸣。`,
          `Front vs Back Nasal (${pairLabel}): "${ch}" (${entry.pinyin}) vs "${cand.char}" (${cand.pinyin}) — touch tongue tip forward for -n, raise tongue back for -ng.`,
          `Носовые финалы (${pairLabel}): «${ch}» (${entry.pinyin}) и «${cand.char}» (${cand.pinyin}) различаются передним -n и задним -ng.`,
          `前鼻音・後鼻音の比較（${pairLabel}）：「${ch}」(${entry.pinyin}) と「${cand.char}」(${cand.pinyin}) の語尾の響きを聞き分けましょう。`,
          `전비음/후비음 비교 (${pairLabel}): 「${ch}」(${entry.pinyin})와 「${cand.char}」(${cand.pinyin})의 끝소리 -n / -ng 차이에 주의하세요.`,
          `เทียบเสียงนาสิกหน้า/หลัง (${pairLabel}): "${ch}" (${entry.pinyin}) กับ "${cand.char}" (${cand.pinyin}) ต่างกันที่ตัวสะกด -n และ -ng`,
        ]);
      }
    }

    // Priority 3: 易混声母 (n/l, f/h, j/q/x, b/p, d/t, g/k)
    if (!peer && INITIAL_SWAP[p.initial]) {
      const targetInit = INITIAL_SWAP[p.initial];
      const cand = pickBestFromSyllable(entry, targetInit + p.final, true);
      if (cand) {
        peer = cand;
        const pairLabel = `${p.initial}/${targetInit}`;
        tip = loc([
          `易混声母对比（${pairLabel}）：「${ch}」(${entry.pinyin}) 与「${cand.char}」(${cand.pinyin}) 韵母相同，点击交替听读分辨声母发音部位与送气强弱。`,
          `Initial contrast (${pairLabel}): "${ch}" (${entry.pinyin}) vs "${cand.char}" (${cand.pinyin}) share the same final — listen alternately to sharpen the initial distinction.`,
          `Контраст инициалей (${pairLabel}): «${ch}» (${entry.pinyin}) и «${cand.char}» (${cand.pinyin}) — послушайте попеременно.`,
          `子音の聞き分け（${pairLabel}）：「${ch}」(${entry.pinyin}) と「${cand.char}」(${cand.pinyin}) の頭子音・有気/無気の違いを確認しましょう。`,
          `성모 발음 비교 (${pairLabel}): 「${ch}」(${entry.pinyin})와 「${cand.char}」(${cand.pinyin})의 첫소리 발음 위치와 거센소리 여부를 비교하세요.`,
          `เทียบพยัญชนะต้น (${pairLabel}): "${ch}" (${entry.pinyin}) กับ "${cand.char}" (${cand.pinyin}) สระเหมือนกัน ฟังเทียบเสียงต้น`,
        ]);
      }
    }

    // Priority 4: 同音不同调 (Tone Contrast — same syllable, different tone)
    if (!peer) {
      const sameSyl = (bySyllable.get(p.plain) ?? []).filter((e) => {
        if (e.char === ch) return false;
        const ep = parsedMap.get(e.char);
        return ep && ep.tone !== p.tone;
      });
      if (sameSyl.length > 0) {
        sameSyl.sort((a, b) => a.hskLevel - b.hskLevel);
        const cand = sameSyl[0];
        peer = cand;
        tip = loc([
          `声调辨析：「${ch}」(${entry.pinyin}) 与「${cand.char}」(${cand.pinyin}) 声韵母完全相同但声调不同，一调之差词义迥异，建议交替跟读。`,
          `Tone contrast: "${ch}" (${entry.pinyin}) vs "${cand.char}" (${cand.pinyin}) share the exact same syllable with different tones — listen alternately to lock in pitch contour.`,
          `Контраст тонов: «${ch}» (${entry.pinyin}) и «${cand.char}» (${cand.pinyin}) отличаются только тоном — слушайте попеременно.`,
          `声調の聞き分け：「${ch}」(${entry.pinyin}) と「${cand.char}」(${cand.pinyin}) は音節が同じで声調だけが異なります。`,
          `성조 구별: 「${ch}」(${entry.pinyin})와 「${cand.char}」(${cand.pinyin})는 음절은 같고 성조만 다르므로 번갈아 듣고 따라 읽으세요.`,
          `เทียบวรรณยุกต์: "${ch}" (${entry.pinyin}) กับ "${cand.char}" (${cand.pinyin}) พยางค์เหมือนกันแต่เสียงวรรณยุกต์ต่างกัน`,
        ]);
      }
    }

    if (peer && tip) {
      entry.phoneticConfusables = [peer.char];
      entry.phoneticTip = tip;
      count += 1;
    }
  }

  return count;
}

// ============================================================================
// 4. EXPANDED VISUAL MEANING SCENE MAPPER (42 BESPOKE ANIMATED SCENES)
// ============================================================================

const EXPLICIT_SCENE_GROUPS = {
  sun: '日阳晴早暖照光昼晨晒昏晓晃晶旺畅显映晓晒晖旭',
  moon: '月阴朗望朔朦胧宵夜',
  sunmoon: '明朝',
  star: '星宇宙亮闪耀辉灿烂璀璨霄',
  cloud: '云风气空雾飘吹蓝天岚霞霭霾',
  rain: '雨淋滴漏湿潮润洒泽露雹',
  snow: '雪冰冷冻冬寒霜凉凝滑凌',
  lightning: '电雷震暴磁轰劈',
  river: '河江溪流波浪涛涌渡洲涉漫漂浮泳游润泽渊源汇泄',
  water: '水泉液汁汗泪洗浴浇渴喝泡浸沉湿洁清淡浓汤酒',
  boat: '船舟航海港湾洋岛岸舰艇帆泊航',
  mountain: '山峰岩岭峡崖岗峻崇岳崎岖坡坝岭峦',
  fire: '火热烧炒烤灯炎燃焦炭烟煤爆焰灭烘熏燥熄烫烛炉',
  tree: '木树本枝根杆松柏柳桃梅枫杨柱桌椅床板材架楼桥',
  woods: '林森丛茂',
  flower: '花草叶芽苗莲兰菊芳香荣药茶蔬藤芦荷萍芽蕾蕊',
  fruit: '果苹梨瓜麦稻谷禾穗米粮农丰收熟种子核桃枣',
  field: '田亩耕种庄稼土泥地坡块基域界坪坛垦',
  food: '饭吃菜面饼肉蛋糖盐味餐厨饿饱饺馒粥饮宴喂尝吞咽咬嚼',
  tea: '茶杯壶咖啡泡品',
  spring: '春芽暖苏复苏',
  fu: '福寿喜吉庆贺祝祥禄',
  campus: '学书课读写字词文诗笔纸墨画卷册典章篇讲教考题校班师',
  transport: '车铁站轨辆轮轿货巴士驾驶运载输转停',
  flight: '飞机翼降升腾翔航',
  house: '家房室屋宿居安宅庭院客厅堂寓舍宫殿寺庙棚',
  door: '门窗户开关闭间阁阀锁闯闪闲闷闹',
  city: '城楼桥塔市街巷村乡镇国京建筑墙垣堡碑坊广场',
  heart: '心爱想念感情喜乐悲怒恐怕思忘意志愿望怀怜惜恨悔恼愁忧虑悦愉慰忠',
  eye: '目眼看见望视察观睡眠觉睛眉盲眨盯瞧盼瞄瞪睁瞬睹',
  speech: '口说话言语讲谈问答唱喊笑哭呼吸听耳音声响叫吵闹嘱咐议论评述诉',
  hand: '手打拿推拉抱拍抓握指折拆拔拨扔挂提抬搬摸擦扫洗捡拾投抛挥振撑',
  walk: '走跑跳行步路道追赶进退达远近过回来去逃追迁逛跨跃迈踏踩奔赴途',
  bird: '鸟翅羽鸡鸭鹅鸣鸽鹰鹤燕鸦鸥鹊鹏',
  animal: '马牛羊狗猫虎龙鱼虾虫蜂蝶象猴鹿熊狼狮猪兔鼠蛇蛙龟兽畜牧',
  money: '钱金银铜铁币买卖贵贱财富宝贝贸商价值费税账赔赚贷赠赏储',
  clock: '时钟表秒分年岁季夏秋午暮久暂迟早昨今明旬代纪期历',
  music: '乐歌曲琴鼓舞节拍韵调奏弹唱笛筝弦',
  clothes: '衣服衫裙裤鞋帽丝线织绣绸布棉穿戴袖领袜巾被毯',
  health: '医药病痛康健体身血骨肉力强壮练养诊治伤愈疲累晕咳吐',
  people: '人友伴众从民孩童男女父母兄弟姐妹队群客邻宾侣',
};

const RADICAL_TO_SCENE = {
  '氵': 'river',
  '水': 'water',
  '火': 'fire',
  '灬': 'fire',
  '木': 'tree',
  '艹': 'flower',
  '心': 'heart',
  '忄': 'heart',
  '讠': 'speech',
  '言': 'speech',
  '口': 'speech',
  '扌': 'hand',
  '手': 'hand',
  '目': 'eye',
  '辶': 'walk',
  '走': 'walk',
  '⻊': 'walk',
  '足': 'walk',
  '彳': 'walk',
  '宀': 'house',
  '广': 'house',
  '户': 'door',
  '门': 'door',
  '钅': 'money',
  '金': 'money',
  '贝': 'money',
  '鸟': 'bird',
  '隹': 'bird',
  '羽': 'bird',
  '鱼': 'animal',
  '马': 'animal',
  '牛': 'animal',
  '羊': 'animal',
  '犭': 'animal',
  '犬': 'animal',
  '虫': 'animal',
  '雨': 'rain',
  '冫': 'snow',
  '日': 'sun',
  '月': 'moon',
  '山': 'mountain',
  '石': 'mountain',
  '土': 'field',
  '田': 'field',
  '禾': 'fruit',
  '米': 'fruit',
  '食': 'food',
  '饣': 'food',
  '车': 'transport',
  '舟': 'boat',
  '衣': 'clothes',
  '衤': 'clothes',
  '纟': 'clothes',
  '糸': 'clothes',
  '巾': 'clothes',
  '疒': 'health',
  '亻': 'people',
  '女': 'people',
  '子': 'people',
  '竹': 'campus',
  '⺮': 'campus',
  '文': 'campus',
  '页': 'people',
  '耳': 'speech',
  '音': 'music',
  '风': 'cloud',
  '气': 'cloud',
  '阝': 'city',
};

const EN_KEYWORD_SCENE = [
  [/\b(sun|solar|bright|shine|dawn|noon|warm|daytime)\b/i, 'sun'],
  [/\b(moon|lunar|midnight|night|evening)\b/i, 'moon'],
  [/\b(star|galaxy|universe|sparkle|glitter)\b/i, 'star'],
  [/\b(cloud|wind|air|sky|fog|mist|breeze|atmosphere)\b/i, 'cloud'],
  [/\b(snow|ice|freeze|cold|winter|frost|chill)\b/i, 'snow'],
  [/\b(rain|drizzle|wet|damp|dew|shower)\b/i, 'rain'],
  [/\b(thunder|lightning|electric|storm|shock)\b/i, 'lightning'],
  [/\b(river|stream|wave|tide|flow|swim|lake|pond|flood)\b/i, 'river'],
  [/\b(sea|ocean|ship|boat|sail|harbor|port|island)\b/i, 'boat'],
  [/\b(water|drink|wash|soup|liquid|tear|sweat)\b/i, 'water'],
  [/\b(mountain|hill|peak|cliff|rock|stone|cave)\b/i, 'mountain'],
  [/\b(fire|flame|burn|heat|hot|cook|roast|lamp|smoke)\b/i, 'fire'],
  [/\b(forest|woods|jungle)\b/i, 'forest'],
  [/\b(tree|wood|timber|branch|root|desk|chair|bridge)\b/i, 'tree'],
  [/\b(flower|blossom|grass|leaf|plant|herb|garden|fragrant)\b/i, 'flower'],
  [/\b(fruit|apple|peach|grain|rice|wheat|harvest|crop|seed)\b/i, 'fruit'],
  [/\b(field|farm|soil|earth|land|ground|mud)\b/i, 'field'],
  [/\b(eat|food|meal|dish|meat|bread|sugar|salt|hungry|taste|kitchen)\b/i, 'food'],
  [/\b(tea|cup|coffee)\b/i, 'tea'],
  [/\b(house|home|room|roof|live|dwell|family|palace|hall|hotel)\b/i, 'house'],
  [/\b(door|gate|window|open|close|shut|lock)\b/i, 'door'],
  [/\b(city|town|village|street|tower|building|country|capital|wall)\b/i, 'city'],
  [/\b(heart|love|feel|emotion|happy|sad|angry|fear|worry|think|wish|mind|hope|soul)\b/i, 'heart'],
  [/\b(eye|see|look|watch|view|observe|sleep|dream|blind|glance)\b/i, 'eye'],
  [/\b(speak|say|talk|word|language|ask|answer|sing|laugh|cry|voice|sound|hear|listen)\b/i, 'speech'],
  [/\b(hand|hit|hold|push|pull|catch|grab|throw|carry|lift|write|draw|paint|touch|finger)\b/i, 'hand'],
  [/\b(walk|run|jump|step|road|path|chase|enter|return|arrive|far|near|travel|trip|pass)\b/i, 'walk'],
  [/\b(bird|wing|feather|chicken|duck|eagle|dove|fly|soar)\b/i, 'bird'],
  [/\b(horse|cow|sheep|dog|cat|tiger|dragon|fish|insect|bee|butterfly|animal|beast|pet)\b/i, 'animal'],
  [/\b(car|train|vehicle|bus|wheel|station|drive|transport|traffic)\b/i, 'transport'],
  [/\b(airplane|flight|aviation|wing|airport)\b/i, 'flight'],
  [/\b(money|gold|silver|coin|buy|sell|price|rich|wealth|trade|business|bank|tax|pay|cost)\b/i, 'money'],
  [/\b(time|clock|hour|minute|second|year|season|autumn|summer|moment|period|history|calendar)\b/i, 'clock'],
  [/\b(music|song|melody|drum|dance|rhythm|tune|play instrument|concert)\b/i, 'music'],
  [/\b(clothes|shirt|dress|shoe|hat|silk|cloth|cotton|wear|weave|thread)\b/i, 'clothes'],
  [/\b(doctor|medicine|ill|sick|pain|health|body|blood|bone|strong|exercise|cure|hospital)\b/i, 'health'],
  [/\b(book|study|learn|school|class|exam|teacher|student|read|poem|article|paper|pen|library)\b/i, 'campus'],
  [/\b(person|people|friend|child|man|woman|father|mother|brother|sister|team|crowd|guest)\b/i, 'people'],
];

const CHAR_EXPLICIT_SCENE = new Map();
for (const [sceneKey, charsStr] of Object.entries(EXPLICIT_SCENE_GROUPS)) {
  for (const ch of [...charsStr]) {
    if (!CHAR_EXPLICIT_SCENE.has(ch)) {
      CHAR_EXPLICIT_SCENE.set(ch, sceneKey);
    }
  }
}

export function resolveVisualSceneKey(entry, existingVisualMap) {
  if (existingVisualMap[entry.char]) return existingVisualMap[entry.char];
  if (CHAR_EXPLICIT_SCENE.has(entry.char)) return CHAR_EXPLICIT_SCENE.get(entry.char);

  // Keyword match on English definition (highly accurate for abstract/cross-radical chars)
  const en = entry.meanings?.en || '';
  for (const [regex, key] of EN_KEYWORD_SCENE) {
    if (regex.test(en)) return key;
  }

  // Radical semantic mapping (high precision for semantic-phonetic characters)
  if (RADICAL_TO_SCENE[entry.radical]) {
    return RADICAL_TO_SCENE[entry.radical];
  }

  return undefined;
}
