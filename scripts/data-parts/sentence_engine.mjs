import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'yaml';
import { pinyin as toPinyin } from 'pinyin-pro';
import { loc } from './helpers.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCRATCH = '/Users/macbook/.gemini/antigravity/brain/3c960b3d-65f0-448d-be85-e3af466e192d/scratch';
const SUPP_SENTENCES_PATH = path.join(__dirname, 'supplemental_sentences.json');

/**
 * High-precision compound & phrase pinyin overrides (character-by-character syllable arrays).
 * Fixes all polyphone compounds, neutral-tone spoken words, and word-boundary ambiguities.
 */
const EXPLICIT_PHRASE_PINYIN = {
  // Reviewer-flagged polyphones & word-boundary traps
  清吧: ['qīng', 'bā'],
  酒吧: ['jiǔ', 'bā'],
  网吧: ['wǎng', 'bā'],
  吧台: ['bā', 'tái'],
  书吧: ['shū', 'bā'],
  大都会: ['dà', 'dū', 'huì'],
  都会: ['dōu', 'huì'],
  上下班: ['shàng', 'xià', 'bān'],
  上班: ['shàng', 'bān'],
  下班: ['xià', 'bān'],
  每天: ['měi', 'tiān'],
  今天: ['jīn', 'tiān'],
  明天: ['míng', 'tiān'],
  昨天: ['zuó', 'tiān'],
  白天: ['bái', 'tiān'],
  大城市: ['dà', 'chéng', 'shì'],
  大城: ['dà', 'chéng'],
  螺丝刀: ['luó', 'sī', 'dāo'],
  系鞋带: ['jì', 'xié', 'dài'],
  系好鞋带: ['jì', 'hǎo', 'xié', 'dài'],
  系安全带: ['jì', 'ān', 'quán', 'dài'],
  把鞋带系好: ['bǎ', 'xié', 'dài', 'jì', 'hǎo'],
  系好: ['jì', 'hǎo'],
  系上: ['jì', 'shang'],
  关系: ['guān', 'xi'],
  没关系: ['méi', 'guān', 'xi'],
  排行榜: ['pái', 'háng', 'bǎng'],
  秘书长: ['mì', 'shū', 'zhǎng'],
  董事长: ['dǒng', 'shì', 'zhǎng'],
  护士长: ['hù', 'shi', 'zhǎng'],
  班长: ['bān', 'zhǎng'],
  校长: ['xiào', 'zhǎng'],
  院长: ['yuàn', 'zhǎng'],
  市长: ['shì', 'zhǎng'],
  部长: ['bù', 'zhǎng'],
  局长: ['jú', 'zhǎng'],
  家长: ['jiā', 'zhǎng'],
  组长: ['zǔ', 'zhǎng'],
  队长: ['duì', 'zhǎng'],
  店长: ['diàn', 'zhǎng'],
  村长: ['cūn', 'zhǎng'],
  兄长: ['xiōng', 'zhǎng'],
  长辈: ['zhǎng', 'bèi'],
  长大: ['zhǎng', 'dà'],
  成长: ['chéng', 'zhǎng'],
  生长: ['shēng', 'zhǎng'],
  长高: ['zhǎng', 'gāo'],
  长出: ['zhǎng', 'chū'],
  长满: ['zhǎng', 'mǎn'],
  长得: ['zhǎng', 'de'],
  长期: ['cháng', 'qī'],
  长时间: ['cháng', 'shí', 'jiān'],
  劈柴: ['pī', 'chái'],
  扇风: ['shān', 'fēng'],
  扇扇子: ['shān', 'shàn', 'zi'],
  揣摩: ['chuǎi', 'mó'],
  揣测: ['chuǎi', 'cè'],
  绰号: ['chuò', 'hào'],
  芭蕾: ['bā', 'léi'],
  芭蕾舞: ['bā', 'léi', 'wǔ'],
  撒葱花: ['sǎ', 'cōng', 'huā'],
  撒盐: ['sǎ', 'yán'],
  撒上: ['sǎ', 'shàng'],
  撒在: ['sǎ', 'zài'],
  撒了: ['sǎ', 'le'],
  撒满: ['sǎ', 'mǎn'],
  撒谎: ['sā', 'huǎng'],
  撒娇: ['sā', 'jiāo'],
  撒手: ['sā', 'shǒu'],
  种植: ['zhòng', 'zhí'],
  种树: ['zhòng', 'shù'],
  种花: ['zhòng', 'huā'],
  种菜: ['zhòng', 'cài'],
  种地: ['zhòng', 'dì'],
  种田: ['zhòng', 'tián'],
  种了: ['zhòng', 'le'],
  种子: ['zhǒng', 'zi'],
  将军: ['jiāng', 'jūn'],
  将来: ['jiāng', 'lái'],
  将要: ['jiāng', 'yào'],
  即将: ['jí', 'jiāng'],
  统统: ['tōng', 'tōng'],
  重新: ['chóng', 'xīn'],
  重复: ['chóng', 'fù'],
  重蹈: ['chóng', 'dǎo'],
  重庆: ['Chóng', 'qìng'],
  铺满: ['pū', 'mǎn'],
  铺着: ['pū', 'zhe'],
  铺上: ['pū', 'shàng'],
  铺床: ['pū', 'chuáng'],
  铺路: ['pū', 'lù'],
  地毯: ['dì', 'tǎn'],
  床铺: ['chuáng', 'pù'],
  店铺: ['diàn', 'pù'],
  卧铺: ['wò', 'pù'],
  晕车: ['yùn', 'chē'],
  晕船: ['yùn', 'chuán'],
  头晕: ['tóu', 'yūn'],
  晕倒: ['yūn', 'dǎo'],
  倒水: ['dào', 'shuǐ'],
  倒茶: ['dào', 'chá'],
  倒进: ['dào', 'jìn'],
  倒出: ['dào', 'chū'],
  倒垃圾: ['dào', 'lā', 'jī'],
  倒车: ['dào', 'chē'],
  摔倒: ['shuāi', 'dǎo'],
  倒闭: ['dǎo', 'bì'],
  舍不得: ['shě', 'bu', 'de'],
  恨不得: ['hèn', 'bu', 'de'],
  怪不得: ['guài', 'bu', 'de'],
  巴不得: ['bā', 'bu', 'de'],
  不得不: ['bù', 'dé', 'bù'],
  只得: ['zhǐ', 'dé'],
  免得: ['miǎn', 'de'],
  觉得: ['jué', 'de'],
  记得: ['jì', 'de'],
  认得: ['rèn', 'de'],
  懂得: ['dǒng', 'de'],
  显得: ['xiǎn', 'de'],
  值得: ['zhí', 'de'],
  舍己为人: ['shě', 'jǐ', 'wèi', 'rén'],
  宿舍: ['sù', 'shè'],
  牡丹: ['mǔ', 'dān'],
  是不是: ['shì', 'bú', 'shì'],
  对不对: ['duì', 'bu', 'duì'],
  好不好: ['hǎo', 'bu', 'hǎo'],
  行不行: ['xíng', 'bu', 'xíng'],
  能不能: ['néng', 'bu', 'néng'],
  会不会: ['huì', 'bu', 'huì'],
  要不要: ['yào', 'bu', 'yào'],
  婚礼当天: ['hūn', 'lǐ', 'dāng', 'tiān'],
  当天: ['dāng', 'tiān'],
  当时: ['dāng', 'shí'],
  当地: ['dāng', 'dì'],
  当作: ['dàng', 'zuò'],
  当成: ['dàng', 'chéng'],
  上当: ['shàng', 'dàng'],
  率领: ['shuài', 'lǐng'],
  坦率: ['tǎn', 'shuài'],
  直率: ['zhí', 'shuài'],
  效率: ['xiào', 'lǜ'],
  汇率: ['huì', 'lǜ'],
  概率: ['gài', 'lǜ'],
  睡觉: ['shuì', 'jiào'],
  午觉: ['wǔ', 'jiào'],
  睡个好觉: ['shuì', 'gè', 'hǎo', 'jiào'],
  一觉睡到: ['yí', 'jiào', 'shuì', 'dào'],
  呕吐: ['ǒu', 'tù'],
  吐了: ['tù', 'le'],
  气势磅礴: ['qì', 'shì', 'páng', 'bó'],
  磅礴: ['páng', 'bó'],
  商贾: ['shāng', 'gǔ'],
  喧哗: ['xuān', 'huá'],
  哗然: ['huá', 'rán'],
  哗哗: ['huā', 'huā'],
  哗啦: ['huā', 'lā'],
  雕琢: ['diāo', 'zhuó'],
  琢磨: ['zuó', 'mo'],
  便宜: ['pián', 'yi'],
  占便宜: ['zhàn', 'pián', 'yi'],
  方便: ['fāng', 'biàn'],
  随便: ['suí', 'biàn'],
  顺便: ['shùn', 'biàn'],
  出差: ['chū', 'chāi'],
  差不多: ['chà', 'bu', 'duō'],
  差别: ['chā', 'bié'],
  差距: ['chā', 'jù'],
  时差: ['shí', 'chā'],
  战略: ['zhàn', 'lüè'],
  策略: ['cè', 'lüè'],
  忽略: ['hū', 'lüè'],
  省略: ['shěng', 'lüè'],
  侵略: ['qīn', 'lüè'],
  掠夺: ['lüè', 'duó'],
  掠过: ['lüè', 'guò'],
  作为: ['zuò', 'wéi'],
  成为: ['chéng', 'wéi'],
  认为: ['rèn', 'wéi'],
  以为: ['yǐ', 'wéi'],
  行为: ['xíng', 'wéi'],
  因为: ['yīn', 'wèi'],
  为了: ['wèi', 'le'],
  为什么: ['wèi', 'shén', 'me'],
  要是: ['yào', 'shì'],

  // Spoken neutral-tone words flagged across review rows
  事情: ['shì', 'qing'],
  热闹: ['rè', 'nao'],
  舒服: ['shū', 'fu'],
  衣服: ['yī', 'fu'],
  秘密: ['mì', 'mi'],
  苗条: ['miáo', 'tiao'],
  太太: ['tài', 'tai'],
  意识: ['yì', 'shi'],
  认识: ['rèn', 'shi'],
  知识: ['zhī', 'shi'],
  苍蝇: ['cāng', 'ying'],
  挖苦: ['wā', 'ku'],
  多少: ['duō', 'shao'],
  先生: ['xiān', 'sheng'],
  学生: ['xué', 'sheng'],
  朋友: ['péng', 'you'],
  喜欢: ['xǐ', 'huan'],
  清楚: ['qīng', 'chu'],
  麻烦: ['má', 'fan'],
  暖和: ['nuǎn', 'huo'],
  漂亮: ['piào', 'liang'],
  聪明: ['cōng', 'ming'],
  明白: ['míng', 'bai'],
  告诉: ['gào', 'su'],
  商量: ['shāng', 'liang'],
  收拾: ['shōu', 'shi'],
  休息: ['xiū', 'xi'],
  消息: ['xiāo', 'xi'],
  招呼: ['zhāo', 'hu'],
  模糊: ['mó', 'hu'],
  暖和: ['nuǎn', 'huo'],
  早上: ['zǎo', 'shang'],
  晚上: ['wǎn', 'shang'],
  路上: ['lù', 'shang'],
  身上: ['shēn', 'shang'],
  头上: ['tóu', 'shang'],
  脸上: ['liǎn', 'shang'],
  手上: ['shǒu', 'shang'],
  桌上: ['zhuō', 'shang'],
  墙上: ['qiáng', 'shang'],
  天上: ['tiān', 'shang'],
  地上: ['dì', 'shang'],
  奶奶: ['nǎi', 'nai'],
  爷爷: ['yé', 'ye'],
  爸爸: ['bà', 'ba'],
  妈妈: ['mā', 'ma'],
  哥哥: ['gē', 'ge'],
  姐姐: ['jiě', 'jie'],
  弟弟: ['dì', 'di'],
  妹妹: ['mèi', 'mei'],
  叔叔: ['shū', 'shu'],
  舅舅: ['jiù', 'jiu'],
  看看: ['kàn', 'kan'],
  试试: ['shì', 'shi'],
  想想: ['xiǎng', 'xiang'],
  说说: ['shuō', 'shuo'],
  听听: ['tīng', 'ting'],
  走走: ['zǒu', 'zou'],
  聊聊: ['liáo', 'liao'],
  尝尝: ['cháng', 'chang'],
  闻闻: ['wén', 'wen'],

  // Common -zi neutral-tone nouns
  一下子: ['yí', 'xià', 'zi'],
  一辈子: ['yí', 'bèi', 'zi'],
  一肚子: ['yí', 'dù', 'zi'],
  肚子: ['dù', 'zi'],
  轮子: ['lún', 'zi'],
  虫子: ['chóng', 'zi'],
  孩子: ['hái', 'zi'],
  桌子: ['zhuō', 'zi'],
  椅子: ['yǐ', 'zi'],
  杯子: ['bēi', 'zi'],
  饺子: ['jiǎo', 'zi'],
  包子: ['bāo', 'zi'],
  筷子: ['kuài', 'zi'],
  瓶子: ['píng', 'zi'],
  帽子: ['mào', 'zi'],
  鞋子: ['xié', 'zi'],
  袜子: ['wà', 'zi'],
  裤子: ['kù', 'zi'],
  裙子: ['qún', 'zi'],
  镜子: ['jìng', 'zi'],
  房子: ['fáng', 'zi'],
  院子: ['yuàn', 'zi'],
  孙子: ['sūn', 'zi'],
  儿子: ['ér', 'zi'],
  妻子: ['qī', 'zi'],
  鼻子: ['bí', 'zi'],
  嗓子: ['sǎng', 'zi'],
  脖子: ['bó', 'zi'],
  脑子: ['nǎo', 'zi'],
  日子: ['rì', 'zi'],
  样子: ['yàng', 'zi'],
  名字: ['míng', 'zi'],
  竹子: ['zhú', 'zi'],
  叶子: ['yè', 'zi'],
  橘子: ['jú', 'zi'],
  桃子: ['táo', 'zi'],
  本子: ['běn', 'zi'],
  尺子: ['chǐ', 'zi'],
  剪子: ['jiǎn', 'zi'],
  袋子: ['dài', 'zi'],
  盒子: ['hé', 'zi'],
  箱子: ['xiāng', 'zi'],
  篮子: ['lán', 'zi'],
  笼子: ['lóng', 'zi'],
  绳子: ['shéng', 'zi'],
  钳子: ['qián', 'zi'],
  锤子: ['chuí', 'zi'],
  梯子: ['tī', 'zi'],
  扇子: ['shàn', 'zi'],
  笛子: ['dí', 'zi'],
  狮子: ['shī', 'zi'],
  猴子: ['hóu', 'zi'],
  兔子: ['tù', 'zi'],
  鸭子: ['yā', 'zi'],
  蚊子: ['wén', 'zi'],
  爪子: ['zhuǎ', 'zi'],
  盘子: ['pán', 'zi'],
  勺子: ['sháo', 'zi'],
  叉子: ['chā', 'zi'],
  被子: ['bèi', 'zi'],
  毯子: ['tǎn', 'zi'],
  刷子: ['shuā', 'zi'],
  牌子: ['pái', 'zi'],
  面子: ['miàn', 'zi'],
  步子: ['bù', 'zi'],
  身子: ['shēn', 'zi'],
  个子: ['gè', 'zi'],
  胖子: ['pàng', 'zi'],
  村子: ['cūn', 'zi'],
  林子: ['lín', 'zi'],
  池子: ['chí', 'zi'],
  沙子: ['shā', 'zi'],
  石子: ['shí', 'zi'],
  豆子: ['dòu', 'zi'],
  瓜子: ['guā', 'zi'],
  茄子: ['qié', 'zi'],
};

const DI_NOUN_WORDS = new Set([
  '地方', '地球', '土地', '草地', '地铁', '地图', '地面', '地区', '地址', '地板',
  '地毯', '地位', '地道', '地理', '地质', '地步', '地带', '地域', '地狱', '地震',
  '地下', '地上', '地里', '当地', '外地', '本地', '内地', '工地', '场地', '空地',
  '林地', '耕地', '湿地', '基地', '营地', '阵地', '领地', '圣地', '高地', '盆地',
  '陆地', '雪地', '田地', '天地', '质地', '境地', '余地', '目的地',
  '根据地', '栖息地', '发源地', '所在地',
]);

const DE_FULL_TONE_WORDS = new Set([
  '得到', '获得', '取得', '赢得', '夺得', '博得', '心得', '所得', '得失', '得意',
  '得体', '得罪', '得病', '得知', '得以', '得力', '得当', '得逞', '得奖', '得分',
  '得救', '得空', '不得不', '不见得', '难得', '舍得', '自得', '哭笑不得', '迫不得已',
  '一举两得', '相得益彰', '得不偿失', '只得',
]);

const ERHUA_PREFIX_CHARS = new Set([
  '点', '这', '那', '哪', '会', '块', '玩', '孩', '事', '劲', '同', '头', '花',
  '鸟', '歌', '门', '味', '空', '弯', '伴', '盖', '边', '尖', '丝', '根', '皮', '馅',
]);

const PUNCT_SET = new Set([...'，。！？、；：,.!?;:“”‘’「」《》（）()—…']);

/**
 * Builds a deterministic character-aligned Mandarin sentence pinyin formatter.
 */
export function createMandarinPinyinFormatter(completeHskList = []) {
  // Collect unambiguous multi-char words from Complete-HSK (only 1 non-surname reading)
  const dictMap = new Map();
  for (const [phrase, syls] of Object.entries(EXPLICIT_PHRASE_PINYIN)) {
    dictMap.set(phrase, syls);
  }

  for (const item of completeHskList) {
    const s = item.s;
    if (!s || [...s].length < 2 || [...s].length > 5 || dictMap.has(s)) continue;
    const validForms = (item.f || []).filter((f) => {
      const mList = (f.m || []).filter((m) => !/^variant|^old variant|^surname /i.test(m));
      const y = f.i?.y || '';
      return mList.length > 0 && y && !/^[A-ZĀÁǍÀĒÉĚÈŌÓǑÒ]/.test(y);
    });
    const distinctY = [...new Set(validForms.map((f) => f.i.y.trim()))];
    if (distinctY.length === 1) {
      const syls = distinctY[0]
        .replace(/u:/g, 'ü')
        .replace(/v/g, 'ü')
        .replace(/5/g, '')
        .split(/\s+/);
      if (syls.length === [...s].length) {
        dictMap.set(s, syls);
      }
    }
  }

  return function formatSentencePinyin(zh, tokenOverrides = null, targetCharReading = null) {
    if (!zh) return '';
    const chars = [...zh];
    // 1-to-1 syllable array from pinyin-pro (v: false preserves authentic ü!)
    const rawArr = toPinyin(zh, {
      toneType: 'symbol',
      type: 'array',
    });
    const syls = chars.map((ch, idx) => {
      const s = rawArr[idx] ?? ch;
      return String(s).replace(/u:/g, 'ü').replace(/v/g, 'ü');
    });

    const locked = new Array(chars.length).fill(false);

    // 0. If a polyphone sentence explicitly declares the reading of its target char (e.g. "nìng · 脾气固执")
    // and the target char occurs cleanly, enforce that reading when not overridden by a multi-char phrase.
    if (targetCharReading?.char && targetCharReading?.pinyin) {
      const { char: tCh, pinyin: tPy } = targetCharReading;
      const occurrences = [];
      for (let i = 0; i < chars.length; i += 1) {
        if (chars[i] === tCh) occurrences.push(i);
      }
      if (occurrences.length === 1) {
        syls[occurrences[0]] = tPy;
        locked[occurrences[0]] = true;
      }
    }

    // 1. Apply explicit per-sentence YAML token_pinyin overrides first
    if (tokenOverrides && typeof tokenOverrides === 'object') {
      for (const [tok, pyStr] of Object.entries(tokenOverrides)) {
        const tokChars = [...tok];
        const pySyls = String(pyStr).replace(/u:/g, 'ü').replace(/v/g, 'ü').trim().split(/\s+/);
        if (tokChars.length >= 2 && tokChars.length === pySyls.length) {
          let pos = 0;
          while (pos <= chars.length - tokChars.length) {
            const match = tokChars.every((c, k) => chars[pos + k] === c);
            if (match) {
              for (let k = 0; k < tokChars.length; k += 1) {
                syls[pos + k] = pySyls[k];
                locked[pos + k] = true;
              }
              pos += tokChars.length;
            } else {
              pos += 1;
            }
          }
        }
      }
    }

    // 2. Apply longest-first dictionary match (len 5 down to 2) for EXPLICIT_PHRASE_PINYIN first, then Complete-HSK
    for (const sourceOnlyExplicit of [true, false]) {
      for (let i = 0; i < chars.length; i += 1) {
        if (locked[i] || PUNCT_SET.has(chars[i])) continue;
        for (let len = Math.min(5, chars.length - i); len >= 2; len -= 1) {
          let anyLocked = false;
          for (let k = 0; k < len; k += 1) {
            if (locked[i + k]) {
              anyLocked = true;
              break;
            }
          }
          if (anyLocked) continue;
          const sub = chars.slice(i, i + len).join('');
          if (sourceOnlyExplicit && !EXPLICIT_PHRASE_PINYIN[sub]) continue;
          const hit = dictMap.get(sub);
          if (hit && hit.length === len) {
            for (let k = 0; k < len; k += 1) {
              syls[i + k] = hit[k];
              locked[i + k] = true;
            }
            i += len - 1;
            break;
          }
        }
      }
    }

    // 3. Context grammar rules for unlocked 把 (bǎ vs bà), 地 (de vs dì), 得 (de vs děi vs dé), and 儿 (erhua r)
    for (let i = 0; i < chars.length; i += 1) {
      const ch = chars[i];

      // 3.0 Fix pinyin-pro false 'bà' on preposition/verb 把 after nouns ending in 刀/门/车 (e.g. 螺丝刀把...)
      if (ch === '把' && !locked[i]) {
        const biPrev = i > 0 ? chars[i - 1] + ch : '';
        const triPrev = i >= 2 ? chars[i - 2] + chars[i - 1] + ch : '';
        const next = i + 1 < chars.length ? chars[i + 1] : '';
        const isHandleNoun =
          /^(门把|车把|扫把|拖把|火把)$/.test(biPrev) ||
          (biPrev === '刀把' && !triPrev.endsWith('丝刀把') && (next === '儿' || next === '子' || PUNCT_SET.has(next)));
        if (!isHandleNoun) {
          syls[i] = 'bǎ';
        }
      }

      // 3a. Adverbial particle 地 -> neutral 'de'
      if (ch === '地' && !locked[i]) {
        const prev = i > 0 ? chars[i - 1] : '';
        const next = i + 1 < chars.length ? chars[i + 1] : '';
        const biPrev = i > 0 ? prev + ch : '';
        const biNext = next ? ch + next : '';
        const triPrev = i >= 2 ? chars[i - 2] + prev + ch : '';
        const isNoun =
          DI_NOUN_WORDS.has(biPrev) ||
          DI_NOUN_WORDS.has(biNext) ||
          DI_NOUN_WORDS.has(triPrev);
        if (!isNoun && prev && next && !PUNCT_SET.has(prev) && !PUNCT_SET.has(next)) {
          syls[i] = 'de';
          locked[i] = true;
        }
      }

      // 3b. Complement 'de' vs modal 'děi' vs lexical 'dé' for 得
      if (ch === '得' && !locked[i]) {
        const prev = i > 0 ? chars[i - 1] : '';
        const next = i + 1 < chars.length ? chars[i + 1] : '';
        const biPrev = prev ? prev + ch : '';
        const biNext = next ? ch + next : '';
        const triWindow = (prev || '') + ch + (next || '');
        const isFullDe =
          DE_FULL_TONE_WORDS.has(biPrev) ||
          DE_FULL_TONE_WORDS.has(biNext) ||
          DE_FULL_TONE_WORDS.has(triWindow);
        if (!isFullDe) {
          const prev2 = i >= 2 ? chars[i - 2] + prev : '';
          const isClauseStartOrModal =
            i === 0 ||
            PUNCT_SET.has(prev) ||
            /^(看来|今天|明天|现在|以后|还是|一定|至少|起码|恐怕|大概|肯定)$/.test(prev2) ||
            /^[真可总非还就也却你我他她它]$/.test(prev);
          const nextLooksVerbal =
            next &&
            !PUNCT_SET.has(next) &&
            !/^[很太真最更非常多么好坏快慢高大]$/.test(next);

          if (isClauseStartOrModal && nextLooksVerbal) {
            syls[i] = 'děi';
          } else if (prev && !PUNCT_SET.has(prev)) {
            syls[i] = 'de';
          }
          locked[i] = true;
        }
      }

      // 3c. Erhua (儿化音): merge 'r' onto preceding syllable (e.g. 一点儿 -> yì diǎnr, 这儿 -> zhèr)
      if (ch === '儿' && i > 0) {
        const prev = chars[i - 1];
        const next = i + 1 < chars.length ? chars[i + 1] : '';
        const isLexicalEr =
          /^(女儿|儿童|儿子|婴儿|幼儿|少儿|孤儿|儿科|儿女|健儿|宠儿)$/.test(prev + ch) ||
          /^(儿子|儿童|儿科|儿女|儿歌|儿媳|儿孙)$/.test(ch + next);
        if (!isLexicalEr && ERHUA_PREFIX_CHARS.has(prev) && syls[i - 1] && !syls[i - 1].endsWith('r')) {
          syls[i - 1] = `${syls[i - 1]}r`;
          syls[i] = '';
        }
      }
    }

    // 4. Assemble cleanly spaced sentence pinyin with normalized Western punctuation
    const tokens = [];
    for (let i = 0; i < chars.length; i += 1) {
      const ch = chars[i];
      const py = syls[i];
      if (!py) continue;
      if (PUNCT_SET.has(ch)) {
        tokens.push({ kind: 'punct', text: ch });
      } else {
        tokens.push({ kind: 'syl', text: py });
      }
    }

    let out = '';
    for (let i = 0; i < tokens.length; i += 1) {
      const t = tokens[i];
      if (t.kind === 'punct') {
        const mapPunct = {
          '，': ', ',
          '。': '.',
          '！': '!',
          '？': '?',
          '、': ', ',
          '；': '; ',
          '：': ': ',
          '“': ' "',
          '”': '" ',
          '（': ' (',
          '）': ') ',
        };
        out = out.trimEnd() + (mapPunct[t.text] ?? t.text);
      } else {
        if (out && !out.endsWith(' ') && !out.endsWith('"') && !out.endsWith('(')) {
          out += ' ';
        }
        out += t.text;
      }
    }

    const cleaned = out.replace(/\s+([,.!?;:)])/g, '$1').replace(/\s{2,}/g, ' ').trim();
    if (!cleaned) return '';
    // Capitalize first letter even when sentence opens with a quotation mark
    return cleaned.replace(/^([("“‘\s]*)(\p{L})/u, (_, lead, ch) => `${lead}${ch.toUpperCase()}`);
  };
}

/**
 * Hand-crafted conversational, sense-differentiated daily-life sentences
 * addressing reviewer feedback across HSK 1–9, polyphones, and multi-sense characters.
 */
const CURATED_MULTI_SENSE_SENTENCES = {
  吧: [
    { sense: 'ba · 提议商量', zh: '外面雨停了，我们一起出去散散步吧。', en: 'The rain outside has stopped; let’s go out for a walk.' },
    { sense: 'ba · 推测确认', zh: '你坐了一天火车，现在一定很累了吧？', en: 'You’ve been on the train all day—you must be tired now, right?' },
    { sense: 'bā · 休闲场所', zh: '周末晚上我们去街角那家清吧听歌聊天。', en: 'On weekend evenings we go to that quiet lounge bar on the corner for music and a chat.' },
  ],
  白: [
    { sense: '白色', zh: '她今天穿了一件干净的白衬衫，看起来很精神。', en: 'She is wearing a clean white shirt today and looks very sharp.' },
    { sense: '白天 / 明亮', zh: '夏天白天很长，晚上七点多天还亮着呢。', en: 'Daytime is long in summer; it’s still light out past seven in the evening.' },
    { sense: '白白地（徒劳）', zh: '今天超市关门装修，害得我白跑了一趟。', en: 'The supermarket was closed for renovation today, so I made the trip for nothing.' },
  ],
  比: [
    { sense: '比较高低', zh: '弟弟今年长高了不少，已经比我还高了。', en: 'My younger brother grew a lot this year and is already taller than me.' },
    { sense: '比赛得分', zh: '昨晚那场足球赛太精彩了，最后比分是三比二。', en: 'Last night’s soccer match was thrilling, ending with a score of three to two.' },
    { sense: '比如（举例）', zh: '我喜欢吃很多热带水果，比如芒果和菠萝。', en: 'I love eating many tropical fruits, such as mangoes and pineapples.' },
  ],
  菜: [
    { sense: '蔬菜', zh: '妈妈每天早上都会去菜市场买新鲜的青菜。', en: 'Mom goes to the market every morning to buy fresh green vegetables.' },
    { sense: '菜肴（饭菜）', zh: '这家小馆子做的家常菜味道特别地道。', en: 'The home-style dishes at this little restaurant taste really authentic.' },
    { sense: '点菜', zh: '服务员，我们已经选好了，现在可以点菜了吗？', en: 'Waiter, we’ve decided—can we order our dishes now?' },
  ],
  茶: [
    { sense: '喝茶', zh: '爷爷每天吃完早饭都爱泡一壶热腾腾的绿茶。', en: 'Grandpa loves brewing a pot of steaming green tea after breakfast every day.' },
    { sense: '奶茶 / 茶饮', zh: '天太热了，我点了一杯少糖的冰柠檬茶。', en: 'It’s so hot out that I ordered an iced lemon tea with less sugar.' },
    { sense: '茶叶', zh: '朋友从杭州旅游回来，送了我一盒龙井茶叶。', en: 'My friend came back from a trip to Hangzhou and gave me a box of Longjing tea leaves.' },
  ],
  差: [
    { sense: 'chà · 欠缺（时间/数量）', zh: '现在差十分八点，我们快点儿走，别迟到了。', en: 'It’s ten to eight now—let’s hurry so we aren’t late.' },
    { sense: 'chà · 不好 / 差不多', zh: '今天雾太大，视线很差，开车一定要慢一点儿。', en: 'The fog is thick today and visibility is poor, so drive slowly.' },
    { sense: 'chā · 差别 / 时差', zh: '刚飞到国外那两天，我还在努力倒时差。', en: 'During my first two days abroad, I was still trying to get over jet lag.' },
    { sense: 'chāi · 出差办公', zh: '爸爸下周要去上海出差三天，周五晚上回来。', en: 'Dad is going to Shanghai on a three-day business trip next week and returning Friday night.' },
  ],
  场: [
    { sense: '名 · 场所（操场/商场）', zh: '每天下午放学后，操场上都有很多同学在踢球。', en: 'Every afternoon after school, lots of students play soccer on the sports field.' },
    { sense: '量 · 文体活动', zh: '这周末有空吗？我想请你去看一场新上映的电影。', en: 'Are you free this weekend? I’d like to treat you to a newly released movie.' },
    { sense: '量 · 自然天气', zh: '下了一场秋雨之后，早晚的天气明显凉快多了。', en: 'After an autumn rain shower, mornings and evenings feel noticeably cooler.' },
  ],
  唱: [
    { sense: '唱歌', zh: '过生日的时候，大家围在一起给她唱了生日歌。', en: 'On her birthday, everyone gathered around and sang the birthday song to her.' },
    { sense: 'KTV欢唱', zh: '考完试大家心情特别好，约好周末一起去唱歌。', en: 'Everyone felt great after exams and made plans to go to karaoke this weekend.' },
    { sense: '合唱 / 演唱', zh: '这首老歌旋律很美，我到现在还会跟着哼唱。', en: 'This old song has a lovely melody; I can still hum and sing along to it.' },
  ],
  出: [
    { sense: '出门 / 出去', zh: '外面快下雨了，你出门的时候记得带把伞。', en: 'It’s about to rain outside—remember to take an umbrella when you head out.' },
    { sense: '出现 / 出太阳', zh: '连着阴了好几天，今天早上终于出太阳了。', en: 'After several cloudy days in a row, the sun finally came out this morning.' },
    { sense: '出钱 / 出力', zh: '这次班级野餐，大家有钱出钱、有力出力，准备得特别快。', en: 'For our class picnic, everyone pitched in money or effort and got ready quickly.' },
  ],
  错: [
    { sense: '错误（不对）', zh: '不好意思，我刚才看错门牌号，敲错门了。', en: 'Sorry about that—I misread the house number and knocked on the wrong door.' },
    { sense: '不错（很好）', zh: '学校门口新开的面馆味道真不错，价格也实惠。', en: 'The new noodle shop by the school gate tastes pretty good and is affordable too.' },
    { sense: '错过（失去机会）', zh: '早上闹钟没响，我差点儿错过第一班地铁。', en: 'My alarm didn’t go off this morning, and I almost missed the first subway train.' },
  ],
  打: [
    { sense: '球类运动', zh: '周六下午我们常去体育馆打篮球或者打羽毛球。', en: 'On Saturday afternoons we often go to the gym to play basketball or badminton.' },
    { sense: '打电话', zh: '到家以后记得给妈妈打个电话报个平安。', en: 'Remember to give Mom a call when you get home so she knows you’re safe.' },
    { sense: '打车 / 打开', zh: '行李箱太重了，我们还是在手机上打车去车站吧。', en: 'The suitcase is too heavy; let’s hail a taxi to the station on our phone.' },
  ],
  大: [
    { sense: '面积/体积大', zh: '这套房子客厅很大，阳光照进来特别敞亮。', en: 'This apartment has a spacious living room, bright and airy in the sunlight.' },
    { sense: '风大 / 雨大', zh: '外面风大，快把外套穿上，小心着凉。', en: 'It’s windy outside—put on your coat so you don’t catch a cold.' },
    { sense: '年纪大', zh: '姐姐比我大三岁，从小就很照顾我。', en: 'My older sister is three years older than me and has always looked after me.' },
  ],
  蛋: [
    { sense: '鸡蛋', zh: '我每天早饭都会吃一个水煮鸡蛋，喝一杯牛奶。', en: 'Every morning for breakfast I eat a boiled egg and drink a glass of milk.' },
    { sense: '西红柿炒蛋', zh: '我最先学会做的家常菜就是西红柿炒鸡蛋。', en: 'The very first home-cooked dish I learned to make was scrambled eggs with tomatoes.' },
    { sense: '蛋糕', zh: '今天同学生日，我们去面包店买了一个草莓蛋糕。', en: 'It’s our classmate’s birthday today, so we bought a strawberry cake from the bakery.' },
  ],
  第: [
    { sense: '次序（第一）', zh: '这是我第一次来北京看雪，心里特别激动。', en: 'This is my very first time seeing snow in Beijing, and I’m thrilled.' },
    { sense: '楼层/章节次序', zh: '今天汉语课我们学习第五课的生词和对话。', en: 'In today’s Chinese class we’re studying the new words and dialogue in Lesson Five.' },
    { sense: '名次', zh: '他在学校运动会一百米短跑中拿了第二名。', en: 'He won second place in the 100-meter sprint at the school sports meet.' },
  ],
  动: [
    { sense: '运动 / 活动', zh: '在电脑前坐久了，最好站起来活动一下肩膀。', en: 'After sitting at a computer for a long time, it’s best to stand up and stretch your shoulders.' },
    { sense: '移动 / 别动', zh: '站好别动，我帮你在樱花树下拍张照片。', en: 'Hold still—let me take a photo of you under the cherry blossom tree.' },
    { sense: '感动（触动内心）', zh: '看到朋友们悄悄准备的生日礼物，她感动得眼圈都红了。', en: 'Seeing the birthday gift her friends secretly prepared moved her almost to tears.' },
  ],
  都: [
    { sense: 'dōu · 全部总括', zh: '全班同学都已经到齐了，我们现在出发吧。', en: 'The whole class is here now—let’s head out.' },
    { sense: 'dōu · 已经（表强调）', zh: '都晚上十一点了，快放下手机早点儿睡觉吧。', en: 'It’s already eleven at night—put down your phone and go to sleep.' },
    { sense: 'dū · 首都 / 都市', zh: '北京是中国的首都，既有古老胡同也有现代高楼。', en: 'Beijing is the capital of China, blending ancient hutongs with modern skyscrapers.' },
  ],
  对: [
    { sense: '正确（没错）', zh: '你算得完全对，这道数学题就是这个答案。', en: 'Your calculation is completely right; that’s the exact answer to this math problem.' },
    { sense: '对待（介词）', zh: '房东阿姨对我们特别热情，常送自己种的水果过来。', en: 'Our landlady is super warm toward us and often brings over fruit she grew herself.' },
    { sense: '量词（成双）', zh: '沙发上摆着一对可爱的熊猫抱枕。', en: 'A pair of cute panda cushions is sitting on the sofa.' },
  ],
  饿: [
    { sense: '肚子饿', zh: '上完一下午的体育课，我肚子早就饿得咕咕叫了。', en: 'After a whole afternoon of PE class, my stomach is already growling with hunger.' },
    { sense: '防饿垫肚子', zh: '包里带着几块饼干，路上要是饿了可以先垫垫肚子。', en: 'I packed a few biscuits in my bag in case we get hungry on the way.' },
  ],
  儿: [
    { sense: 'ér · 儿子 / 儿女', zh: '张阿姨的儿子今年刚上大学，周末常回家看她。', en: 'Aunt Zhang’s son just started college this year and often visits home on weekends.' },
    { sense: 'ér · 儿童', zh: '周末的儿童公园里到处都是放风筝的小朋友。', en: 'On weekends the children’s park is full of kids flying kites.' },
    { sense: '-r · 口语儿化后缀', zh: '在这儿稍等我一会儿，我去便利店买瓶水马上回来。', en: 'Wait right here for me for a moment—I’ll grab a bottle of water and be right back.' },
  ],
  放: [
    { sense: '安放 / 放置', zh: '我把刚洗好的苹果放在客厅茶几上了，快吃吧。', en: 'I put the freshly washed apples on the coffee table—help yourself.' },
    { sense: '放假 / 放学', zh: '再过两个星期就放寒假了，我打算买票回家过年。', en: 'Winter break starts in two weeks, and I plan to buy a ticket home for New Year.' },
    { sense: '放心（解除担忧）', zh: '我已经平安到宿舍了，您和爸爸就放心吧。', en: 'I’ve arrived safely back at the dorm, so you and Dad can rest assured.' },
  ],
  分: [
    { sense: 'fēn · 时间/分数', zh: '离火车发车还有二十分钟，我们去检票口排队吧。', en: 'There are twenty minutes left before departure; let’s line up at the ticket gate.' },
    { sense: 'fēn · 分享 / 分开', zh: '这个西瓜真甜，切开分给大家一人一块吧。', en: 'This watermelon is really sweet—let’s slice it up and share a piece with everyone.' },
    { sense: 'fèn · 部分 / 过分', zh: '这篇文章前面大部分内容都很容易理解。', en: 'Most of the earlier part of this article is very easy to follow.' },
  ],
  服: [
    { sense: '衣服 / 服装', zh: '换季打折的时候，我去商场买了一件厚羽绒服。', en: 'During the seasonal sale, I bought a thick down jacket at the mall.' },
    { sense: '舒服', zh: '秋天不冷也不热，出门骑车吹吹风最舒服了。', en: 'Autumn is neither too cold nor too hot—cycling outdoors in the breeze feels wonderful.' },
    { sense: '服药 / 信服', zh: '感冒药要按说明书在饭后半小时温水服用。', en: 'Take the cold medicine with warm water half an hour after meals as directed.' },
  ],
  便: [
    { sense: 'biàn · 方便 / 便利', zh: '我家楼下就是地铁站，每天上下班坐车特别方便。', en: 'There’s a subway station right downstairs from my home, making commuting super convenient.' },
    { sense: 'biàn · 顺便 / 随便', zh: '你下楼拿快递的时候，顺便帮我带一瓶酱油吧。', en: 'While you’re going downstairs to pick up a parcel, could you grab a bottle of soy sauce for me?' },
    { sense: 'pián · 便宜（实惠）', zh: '晚上八点以后，超市里的新鲜蔬菜和面包都会便宜不少。', en: 'After 8 p.m., fresh vegetables and bread at the supermarket get much cheaper.' },
  ],
  长: [
    { sense: 'cháng · 长度大', zh: '这条羊毛围巾又软又长，冬天围着特别暖和。', en: 'This wool scarf is soft and long—super warm to wear in winter.' },
    { sense: 'cháng · 特长/擅长', zh: '每个人都有自己的长处，多互相学习才能进步更快。', en: 'Everyone has their own strengths; learning from each other helps us improve faster.' },
    { sense: 'zhǎng · 生长/长大', zh: '几个月没见，邻居家的小男孩又长高了一大截。', en: 'I haven’t seen the neighbor’s little boy in months, and he’s grown so much taller.' },
    { sense: 'zhǎng · 班长/负责人', zh: '我们班的班长做事特别细心，同学们都很信任她。', en: 'Our class monitor is very thoughtful and reliable; everyone trusts her.' },
  ],
  行: [
    { sense: 'xíng · 可以 / 赞同', zh: '“明天早上九点在校门口集合，行吗？”“行，没问题！”', en: '“Shall we meet at the school gate at 9 a.m. tomorrow?” “Sure, no problem!”' },
    { sense: 'xíng · 出行 / 步行', zh: '从宿舍步行到图书馆只要五分钟，非常近。', en: 'Walking from the dorm to the library takes only five minutes—it’s very close.' },
    { sense: 'háng · 银行 / 行业', zh: '下午我要去一趟银行，办一张新的储蓄卡。', en: 'I need to go to the bank this afternoon to open a new debit card.' },
  ],
  乐: [
    { sense: 'lè · 快乐 / 开心', zh: '祝你生日快乐，新的一岁天天开心！', en: 'Happy birthday to you, and may every day of the coming year bring you joy!' },
    { sense: 'yuè · 音乐 / 乐器', zh: '写完作业以后，我喜欢戴上耳机听一会儿轻音乐。', en: 'After finishing homework, I like putting on headphones and listening to light music.' },
  ],
  好: [
    { sense: 'hǎo · 优秀 / 满意', zh: '今天天气真好，洗好的被子晒一下午就干爽了。', en: 'The weather is lovely today; washed quilts dry crisp and fresh in one afternoon.' },
    { sense: 'hǎo · 很 / 许久', zh: '我们好久没见面了，周末找家火锅店聚一聚吧。', en: 'We haven’t seen each other in ages—let’s get together at a hotpot place this weekend.' },
    { sense: 'hào · 爱好 / 好奇', zh: '他从小最大的业余爱好就是收集各地的明信片。', en: 'His biggest hobby since childhood has been collecting postcards from different places.' },
  ],
  还: [
    { sense: 'hái · 仍然 / 还有', zh: '雨还在下，我们等雨小一点儿再往回走吧。', en: 'It’s still raining; let’s wait until it lets up a bit before heading back.' },
    { sense: 'hái · 选择（还是）', zh: '今天中午你想吃牛肉面，还是去食堂吃盖浇饭？', en: 'Would you like beef noodles for lunch today, or rice bowls at the cafeteria?' },
    { sense: 'huán · 归还', zh: '这本小说我已经看完了，明天上课顺便还给你。', en: 'I’ve finished reading this novel and will return it to you in class tomorrow.' },
  ],
  得: [
    { sense: 'dé · 得到 / 获得', zh: '经过一个学期的刻苦练习，她在口语比赛里得了第一名。', en: 'After practicing hard all semester, she won first place in the speaking contest.' },
    { sense: 'de · 程度补语助词', zh: '奶奶虽然七十多岁了，但每天买菜做饭走得可快了。', en: 'Even though Grandma is in her seventies, she walks briskly shopping and cooking every day.' },
    { sense: 'děi · 必须 / 需要', zh: '明天一早要赶高铁，今天晚上得早点儿收拾行李。', en: 'We have an early high-speed train tomorrow, so we have to pack early tonight.' },
  ],
  地: [
    { sense: 'dì · 地面 / 地方', zh: '刚拖完的地板还有点儿湿，走过去的时候小心滑。', en: 'The freshly mopped floor is still a bit damp—watch your step so you don’t slip.' },
    { sense: 'dì · 地铁', zh: '早高峰路上容易堵车，坐地铁上班更准时。', en: 'Roads get congested during morning rush hour, so taking the subway is more punctual.' },
    { sense: 'de · 状语助词', zh: '怕吵醒正在午睡的妹妹，他轻轻地把房门关上了。', en: 'So as not to wake his napping little sister, he gently closed the bedroom door.' },
  ],
  少: [
    { sense: 'shǎo · 数量少', zh: '晚上尽量少喝浓茶和咖啡，免得夜里睡不着觉。', en: 'Try to drink less strong tea or coffee at night so you don’t have trouble sleeping.' },
    { sense: 'shǎo · 缺少 / 少不了', zh: '冬天吃火锅，芝麻酱和蒜泥一样都少不了。', en: 'When eating winter hotpot, sesame paste and minced garlic are both indispensable.' },
    { sense: 'shào · 少年 / 年轻', zh: '社区青少年活动中心周末免费开放乒乓球台。', en: 'The community youth center opens its ping-pong tables for free on weekends.' },
  ],
  唉: [
    { sense: 'āi · 答应声', zh: '“小陈，过来帮我搭把手抬一下桌子！”“唉，马上来！”', en: '“Xiao Chen, come give me a hand lifting this table!” “Sure, coming right over!”' },
    { sense: 'ài · 惋惜叹息', zh: '唉，出门太急忘看天气预报，没带伞被淋湿了。', en: 'Alas, I rushed out without checking the forecast and got soaked without an umbrella.' },
  ],
  磅: [
    { sense: 'bàng · 重量/过磅', zh: '寄快递前先把箱子放到台秤上过磅称一下重量。', en: 'Before mailing the parcel, put the box on the scale to weigh it.' },
    { sense: 'páng · 气势磅礴', zh: '站在壶口瀑布边，黄河奔腾而下，真是气势磅礴。', en: 'Standing beside Hukou Waterfall as the Yellow River roars down is truly majestic.' },
  ],
  贾: [
    { sense: 'jiǎ · 姓氏', zh: '住在我对门的贾爷爷特别热心，常帮邻居收快递。', en: 'Grandpa Jia across the hall is super helpful and often accepts parcels for neighbors.' },
    { sense: 'gǔ · 商贾（商人）', zh: '这座江南水乡古镇码头众多，自古以来便是商贾云集之地。', en: 'With its many docks, this Jiangnan water town has gathered merchants since ancient times.' },
  ],
  哗: [
    { sense: 'huá · 喧哗吵闹', zh: '阅览室里大家都在安静看书，请不要大声喧哗。', en: 'Everyone is reading quietly in the library room—please refrain from loud noise.' },
    { sense: 'huā · 哗哗水声', zh: '水龙头没关紧，自来水正哗哗地往下流呢。', en: 'The faucet wasn’t turned off tightly, and tap water is gushing out.' },
  ],
  琢: [
    { sense: 'zhuó · 雕琢打磨', zh: '这块和田玉经过老工匠精心雕琢，花纹细腻极了。', en: 'Carved and polished carefully by a master artisan, this Hetian jade has exquisite patterns.' },
    { sense: 'zuó · 琢磨（思索）', zh: '这道题的解法我琢磨了半天，终于弄明白其中的道理了。', en: 'I mulled over this problem for a long while and finally figured out how it works.' },
  ],
  撇: [
    { sense: 'piē · 撇开 / 撇浮油', zh: '炖鸡汤的时候，把上面那层浮油撇掉喝起来更清爽。', en: 'When simmering chicken soup, skimming off the layer of oil on top makes it taste cleaner.' },
    { sense: 'piě · 笔画“丿” / 撇嘴', zh: '写汉字“八”和“人”时，要注意撇和捺的起笔位置不同。', en: 'When writing 八 and 人, notice the different starting points of the left- and right-falling strokes.' },
  ],
  拧: [
    { sense: 'nǐng · 旋转拧开', zh: '这瓶果酱的盖子太紧了，你能帮我拧开吗？', en: 'The lid on this jam jar is way too tight—could you unscrew it for me?' },
    { sense: 'níng · 绞挤水分', zh: '洗完脸记得把湿毛巾拧干，挂到阳台上晾一晾。', en: 'After washing your face, wring out the wet towel and hang it on the balcony to air.' },
    { sense: 'nìng · 脾气固执', zh: '他这人脾气有点儿拧，认准的道理谁劝也不改。', en: 'He can be a bit stubborn—once he’s convinced of something, no one can talk him out of it.' },
  ],

  // Specific reviewer sentence fixes (HSK 4–9)
  递: [
    { sense: '快递投递', zh: '快递员刚才打电话说，包裹已经放进楼下丰巢柜了。', en: 'The courier just called to say the package has been placed in the parcel locker downstairs.' },
    { sense: '顺手传递', zh: '麻烦帮我把餐桌上的纸巾递过来一下，谢谢！', en: 'Could you please pass me the napkins on the dining table? Thanks!' },
  ],
  肚: [
    { sense: '肚子肠胃', zh: '我今天肚子有点儿疼，可能是昨晚吃坏东西了。', en: 'My stomach hurts a bit today; I might have eaten something off last night.' },
    { sense: '饥饿饱腹', zh: '跑完五公里回来，我肚子饿得一下子吃了两碗米饭。', en: 'After coming back from a 5K run, I was so hungry I ate two bowls of rice right away.' },
  ],
  官: [
    { sense: '人体器官', zh: '心脏是人体非常重要的器官，平时要注意规律作息。', en: 'The heart is a vital organ of the human body, so keep a regular sleep schedule.' },
    { sense: '五官 / 官方', zh: '买火车票最好在官方软件上预订，既安全又省心。', en: 'It’s best to book train tickets on the official app—safe and hassle-free.' },
  ],
  究: [
    { sense: '研究生', zh: '表姐今年考上了研究生，九月份就要去新学校报到了。', en: 'My cousin got into graduate school this year and registers at her new university in September.' },
    { sense: '讲究 / 究竟', zh: '这家老字号面馆做汤底特别讲究，每天都要熬足四个小时。', en: 'This time-honored noodle shop is very particular about its broth, simmering it for four hours daily.' },
  ],
  络: [
    { sense: '无线网络', zh: '这家咖啡馆有免费无线网络，不少人带着电脑来办公。', en: 'This café has free Wi-Fi, so quite a few people bring laptops here to work.' },
    { sense: '保持联络', zh: '毕业以后大家虽然去了不同城市，但平时还经常微信联络。', en: 'Even though everyone moved to different cities after graduation, we still stay in touch on WeChat.' },
    { sense: '经络 / 静脉', zh: '抽血化验的时候，护士很快就找到了手背上的静脉血管。', en: 'During the blood test, the nurse quickly found the vein on the back of my hand.' },
  ],
  闪: [
    { sense: '闪电雷雨', zh: '窗外突然划过一道闪电，紧接着就下起了倾盆大雨。', en: 'A flash of lightning suddenly streaked outside the window, followed right away by heavy rain.' },
    { sense: '躲闪避让', zh: '骑电动车的师傅及时往旁边一闪，避开了路上的水坑。', en: 'The e-bike rider swerved aside just in time to avoid the puddle on the road.' },
  ],
  厨: [
    { sense: '厨房做饭', zh: '妈妈正在厨房里切菜煲汤，屋子里飘满了饭菜香。', en: 'Mom is chopping vegetables and simmering soup in the kitchen, filling the house with delicious aromas.' },
    { sense: '下厨 / 厨师', zh: '周末有空的时候，我喜欢自己下厨做两道拿手菜犒劳自己。', en: 'When I’m free on weekends, I enjoy cooking a couple of my signature dishes at home.' },
  ],
  煲: [
    { sense: '煲汤慢炖', zh: '每次周末回家，奶奶总会提前用砂锅煲一锅热乎乎的玉米排骨汤。', en: 'Whenever I visit home on weekends, Grandma simmers a warm claypot of corn and pork-rib soup ahead of time.' },
    { sense: '电饭煲', zh: '出门前用电饭煲预约好煮粥，早上起来就能喝到热粥了。', en: 'Set the rice cooker timer before bed and you’ll have hot porridge ready when you wake up.' },
  ],
  豹: [
    { sense: '猎豹奔跑', zh: '猎豹奔跑的速度极快，是陆地上跑得最快的动物。', en: 'The cheetah runs at incredible speed and is the fastest land animal.' },
  ],
  飙: [
    { sense: '价格飙升', zh: '连续几天的强降雨导致蔬菜运输受阻，市场供应趋紧，蔬菜价格随之飙升。', en: 'Days of heavy rain disrupted vegetable transport, tightening market supply and sending vegetable prices soaring.' },
    { sense: '气温飙高', zh: '刚进七月，中午的最高气温一下子飙到了三十七度。', en: 'Right at the start of July, the midday high temperature shot up to 37 degrees.' },
  ],
  笛: [
    { sense: '吹奏竹笛', zh: '他从小学习吹笛子，现在已经能在舞台上独奏了。', en: 'He has learned to play the bamboo flute since childhood and can now perform solos on stage.' },
    { sense: '鸣笛提示', zh: '小区门口有禁止鸣笛的标志，开车经过时请保持安静。', en: 'There is a no-honking sign at the residential gate—please keep quiet when driving past.' },
  ],
  垫: [
    { sense: '坐垫 / 垫高', zh: '这把木椅子坐久了有点儿硬，垫个软坐垫就舒服多了。', en: 'This wooden chair feels hard after sitting a while; adding a soft cushion makes it much comfier.' },
    { sense: '垫底 / 垫付', zh: '尽管公司采取了多项措施扭转经营局面，其季度销售额仍在几家主要竞争对手中垫底。', en: 'Although the company took multiple measures to turn business around, its quarterly sales still ranked last among key rivals.' },
  ],
  遛: [
    { sense: '遛弯儿散步', zh: '每天吃过晚饭，爷爷都爱去河边公园遛弯儿消食。', en: 'Every evening after dinner, Grandpa loves taking a leisurely stroll in the riverside park.' },
    { sense: '遛狗', zh: '傍晚小区草坪边有不少邻居牵着绳子出来遛狗。', en: 'In the evening many neighbors walk their dogs on leashes near the community lawn.' },
  ],
  沐: [
    { sense: '沐浴洗漱', zh: '这款沐浴露有一股淡淡的柑橘清香，夏天洗完澡特别清爽。', en: 'This body wash has a light citrus fragrance and leaves you feeling refreshed in summer.' },
    { sense: '沐浴阳光', zh: '冬日午后坐在阳台上沐浴着温暖的阳光，整个人都放松下来。', en: 'Sitting on the balcony bathed in warm winter afternoon sunshine makes you relax completely.' },
  ],
  浴: [
    { sense: '浴室洗澡', zh: '运动出了一身汗，回家进浴室冲个热水澡最解乏了。', en: 'After working up a sweat exercising, taking a hot shower in the bathroom melts away fatigue.' },
    { sense: '沐浴用品', zh: '出差住酒店时，我习惯自己带旅行装的洗发水和沐浴露。', en: 'When staying at hotels on business trips, I usually bring my own travel-size shampoo and body wash.' },
  ],
  谱: [
    { sense: '菜谱 / 食谱', zh: '我照着手机上的家常菜谱试做了一次红烧肉，味道居然很棒！', en: 'I tried cooking braised pork belly following a recipe on my phone, and it turned out delicious!' },
    { sense: '离谱 / 靠谱', zh: '这家网红餐厅排队居然要等四个小时，实在太离谱了。', en: 'Waiting four hours in line for this trendy restaurant is honestly way over the top.' },
  ],
  渝: [
    { sense: '川渝地区', zh: '川渝两地的饮食文化很相近，街头巷尾到处都是地道的火锅店。', en: 'Sichuan and Chongqing share a close food culture, with authentic hotpot spots on every street.' },
    { sense: '重庆简称', zh: '我买了一张周末去重庆的高铁票，想去体验山城“渝”的夜景。', en: 'I bought a weekend bullet-train ticket to Chongqing (Yu) to enjoy the mountain city’s night views.' },
  ],
  层: [
    { sense: '楼层（一层）', zh: '教学楼一层是宽敞的阅览室，三层以上都是多媒体教室。', en: 'The first floor of the classroom building is a spacious reading room, and floors three and up are classrooms.' },
    { sense: '层次 / 重叠', zh: '天冷的时候穿衣服可以多穿几层，进暖气房也方便随时脱下来。', en: 'Dress in layers when it’s cold so you can easily take one off indoors when the heat is on.' },
  ],
  蹲: [
    { sense: '蹲下身子', zh: '他蹲下来把松开的鞋带重新系好。', en: 'He squatted down to retie his loose shoelace.' },
    { sense: '蹲守 / 蹲在地上', zh: '小朋友蹲在花坛边，好奇地看着一群蚂蚁搬家。', en: 'The child squatted beside the flowerbed, curiously watching a line of ants move home.' },
    { sense: '久蹲腿麻', zh: '在地毯上蹲久了突然站起来，腿会有点儿发麻。', en: 'Standing up suddenly after squatting for a long time can make your legs tingle.' },
  ],
  书: [
    { sense: '书籍 / 读书', zh: '周末我最喜欢窝在阳台上看一本轻松的小说。', en: 'On weekends I love curling up on the balcony with a light novel.' },
    { sense: '书法 / 书写', zh: '爷爷退休后报了书法班，每天早上都要练半小时毛笔字。', en: 'After retiring, Grandpa joined a calligraphy class and practices brush writing every morning.' },
    { sense: '证书 / 说明书', zh: '买新家电的时候，先看看说明书再插电使用更安全。', en: 'When buying a new appliance, read the user manual first before plugging it in.' },
  ],
};

// Sentences in the YAML corpus that reviewers explicitly flagged as awkward or redundant
const BANNED_SENTENCE_SUBSTRINGS = [
  '他蹲下来系鞋。',
  '他很狠。',
  '沐浴露味道清淡',
  '离谱儿',
  '脉络很清晰地',
];

const FORMAL_HEAVY_REGEX = /剥削|政权|当局|官僚|帝国主义|殖民|政变|屠杀|毙命|贿赂|军事政权/;
const DAILY_SPOKEN_BONUS_REGEX = /我|你|妈妈|爸爸|奶奶|爷爷|朋友|同学|老师|周末|今天|明天|早上|晚上|超市|地铁|手机|做饭|吃饭|喝|买|家|宿舍|学校|公园|天气|下雨|舒服|方便|好吃|便宜|休息/;

/**
 * Loads the 9,931-sentence HSK 1–9 corpus + 24 proper-noun sentences + curated multi-sense bank,
 * and picks 3 (or 2–4) diverse, sense-differentiated, everyday conversational sentences per character.
 */
export function createSentenceEngine(completeHskList = []) {
  const formatPinyin = createMandarinPinyinFormatter(completeHskList);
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
      let zh = String(item.chinese).trim();
      const en = String(item.en).trim();
      if (zh.length < 5 || zh.length > 48) continue;
      if (BANNED_SENTENCE_SUBSTRINGS.some((b) => zh.includes(b))) continue;
      // Apply global reviewer naturalness cleanups
      if (zh.includes('祖母')) zh = zh.replace(/祖母/g, '奶奶');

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

  // Load 24 proper-noun fallback sentences + add conversational second sentences
  const PROPER_NOUN_SENTENCES = {
    澳: [
      { sense: '澳门', zh: '我打算寒假去澳门旅游，顺便尝尝那里的葡式蛋挞。', en: 'I plan to visit Macao over winter break and try the Portuguese egg tarts there.' },
      { sense: '澳大利亚', zh: '表哥在澳大利亚留学，那边现在的季节正好和国内相反。', en: 'My cousin studies in Australia, where the seasons are right opposite to ours.' },
    ],
    曹: [
      { sense: '姓氏', zh: '曹老师讲历史故事特别生动，全班同学都听得很入迷。', en: 'Teacher Cao tells history stories so vividly that the whole class is captivated.' },
    ],
    邓: [
      { sense: '姓氏', zh: '我同桌姓邓，他平时特别喜欢下课后去操场打羽毛球。', en: 'My deskmate’s surname is Deng; he loves playing badminton on the playground after class.' },
    ],
    冯: [
      { sense: '姓氏', zh: '刚才冯经理发微信说，下午三点大家准时到会议室开短会。', en: 'Manager Feng just messaged on WeChat asking everyone to meet at 3 p.m.' },
    ],
    郭: [
      { sense: '姓氏', zh: '郭阿姨包的白菜猪肉饺子皮薄馅大，邻居们都爱吃。', en: 'Auntie Guo’s dumplings have thin wrappers and generous filling; all the neighbors love them.' },
    ],
    韩: [
      { sense: '韩语 / 韩国', zh: '我室友正在自学韩语，每天晚上都会跟着视频练半小时口语。', en: 'My roommate is learning Korean and practices speaking with videos for half an hour every night.' },
      { sense: '韩式料理', zh: '学校后街新开了一家韩式烤肉店，周末去尝尝吧。', en: 'A new Korean BBQ restaurant just opened behind campus—let’s try it this weekend.' },
    ],
    杭: [
      { sense: '杭州', zh: '春天的杭州西湖绿柳成荫，好多游客在湖边骑车拍照。', en: 'Hangzhou’s West Lake is shaded with green willows in spring, with visitors cycling and taking photos.' },
    ],
    沪: [
      { sense: '上海简称', zh: '坐京沪高铁从北京南站到上海虹桥，最快四个半小时就到了。', en: 'Taking the Beijing–Shanghai bullet train gets you there in just four and a half hours.' },
    ],
    淮: [
      { sense: '秦岭淮河', zh: '地理老师说，中国南北方的自然分界线是秦岭和淮河。', en: 'Our geography teacher explained that the Qinling Mountains and Huai River divide northern and southern China.' },
    ],
    刘: [
      { sense: '姓氏', zh: '这位是新来的刘老师，这学期负责教我们汉语听力课。', en: 'This is our new teacher, Ms. Liu; she teaches our Chinese listening class this semester.' },
    ],
    吕: [
      { sense: '姓氏', zh: '小吕今天忘带雨伞了，放学后我们合打一把伞回了宿舍。', en: 'Xiao Lü forgot his umbrella today, so we shared mine walking back to the dorm.' },
    ],
    孟: [
      { sense: '姓氏', zh: '孟同学写得一手好毛笔字，过年时常帮大家写春联。', en: 'Classmate Meng writes beautiful calligraphy and often writes Spring Festival couplets for everyone.' },
    ],
    潘: [
      { sense: '姓氏', zh: '潘医生看病非常耐心，把吃药的时间和禁忌一条条写清楚了。', en: 'Dr. Pan is very patient and wrote down every medication schedule and precaution clearly.' },
    ],
    浦: [
      { sense: '黄浦江 / 浦东', zh: '晚上在黄浦江边吹着晚风看外滩夜景，真是太漂亮了。', en: 'Enjoying the evening breeze and night skyline along the Huangpu River is gorgeous.' },
    ],
    秦: [
      { sense: '秦朝 / 陕西简称', zh: '去西安旅游的时候，我们专门预约参观了秦始皇兵马俑。', en: 'When traveling in Xi’an, we booked tickets specifically to see the Qin Terracotta Warriors.' },
    ],
    蜀: [
      { sense: '四川古称', zh: '以前人们总说“蜀道难”，现在通了高铁，进出四川方便极了。', en: 'People used to say roads into Sichuan (Shu) were arduous, yet bullet trains now make travel effortless.' },
    ],
    唐: [
      { sense: '唐诗 / 唐代', zh: '我很喜欢读唐诗，寥寥二十个字就能描绘出动人的画面。', en: 'I love reading Tang poetry—just twenty characters can paint a vivid scene.' },
      { sense: '唐人街', zh: '春节期间，海外不少城市的唐人街都会举办舞龙舞狮表演。', en: 'During Spring Festival, Chinatowns in many cities abroad hold dragon and lion dances.' },
    ],
    魏: [
      { sense: '姓氏', zh: '楼下修车铺的魏师傅手艺很好，几分钟就帮我把车链条调好了。', en: 'Master Wei at the bike shop downstairs fixed my bicycle chain in just a few minutes.' },
    ],
    吴: [
      { sense: '姓氏', zh: '周末我们约了吴先生一家去郊外露营，顺便看看秋天的红叶。', en: 'This weekend we invited Mr. Wu’s family to go camping and admire the autumn leaves.' },
    ],
    袁: [
      { sense: '姓氏', zh: '袁隆平爷爷培育的杂交水稻高产抗病，让千家万户吃上了饱饭。', en: 'The hybrid rice developed by Yuan Longping helped countless families eat their fill.' },
    ],
    粤: [
      { sense: '广东简称 / 粤菜', zh: '这家茶楼的粤式早茶很地道，虾饺和叉烧包每次去都必点。', en: 'The Cantonese morning dim sum here is authentic—shrimp dumplings and BBQ pork buns are must-orders.' },
      { sense: '粤语', zh: '他在广州工作了三年，现在已经能听懂不少日常粤语了。', en: 'After working in Guangzhou for three years, he can now understand plenty of everyday Cantonese.' },
    ],
    赵: [
      { sense: '姓氏', zh: '赵同学平时特别热心，谁搬宿舍或者遇到难题他都会主动帮忙。', en: 'Classmate Zhao is super warmhearted and always pitches in whenever anyone moves dorms or needs help.' },
    ],
    浙: [
      { sense: '浙江简称', zh: '浙江杭州出产的西湖龙井清香爽口，爸爸最爱在午后泡上一杯。', en: 'West Lake Longjing tea from Zhejiang is crisp and fragrant; Dad loves brewing a cup in the afternoon.' },
    ],
  };

  // Load supplemental conversational sentences generated for characters that had <3 corpus examples
  const supplementalMap = fs.existsSync(SUPP_SENTENCES_PATH)
    ? JSON.parse(fs.readFileSync(SUPP_SENTENCES_PATH, 'utf8'))
    : {};

  // Characters where reviewers specifically asked to keep only 1 concise sentence
  const SINGLE_SENTENCE_ONLY = new Set(['苍', '诧', '贿', '鞠', '僚', '豹']);

  const sentenceUseCount = new Map();

  function scoreConversationalCandidate(s, ch, hskLevel, targetWords = []) {
    let score = 0;
    if (targetWords.some((w) => w && s.targets.includes(w))) score += 55;
    else if (targetWords.some((w) => w && s.zh.includes(w))) score += 40;
    else if (s.targets.includes(ch)) score += 26;

    // Conversational daily length sweet spot (9..25 chars)
    if (s.zh.length >= 9 && s.zh.length <= 24) score += 24;
    else if (s.zh.length >= 7 && s.zh.length <= 32) score += 14;
    else if (s.zh.length > 38) score -= 12;

    if (DAILY_SPOKEN_BONUS_REGEX.test(s.zh)) score += 14;
    if (FORMAL_HEAVY_REGEX.test(s.zh)) score -= 35;

    const lvlDiff = Math.abs(s.lvl - hskLevel);
    score += Math.max(0, 15 - lvlDiff * 3);
    if (s.lvl <= hskLevel + 1) score += 5;

    const used = sentenceUseCount.get(s.zh) ?? 0;
    score -= used * 10;
    return score;
  }

  function buildExampleObj(zh, en, senseLabel, existingTranslations = null, tokenPinyin = null, targetChar = '') {
    let targetCharReading = null;
    if (targetChar && senseLabel) {
      const m = /^([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]+)\s*[·•]/i.exec(senseLabel.trim());
      if (m && m[1]) {
        targetCharReading = { char: targetChar, pinyin: m[1].toLowerCase() };
      }
    }
    const py = formatPinyin(zh, tokenPinyin, targetCharReading);
    const translations = existingTranslations
      ? { ...existingTranslations, zh, en: existingTranslations.en || en }
      : loc([zh, en, en, en, en, en]);
    const out = { zh, pinyin: py, translations };
    if (senseLabel) out.senseLabel = senseLabel;
    return out;
  }

  /**
   * Attaches 3 (or 2–4) diverse, sense-differentiated, everyday conversational example sentences
   * with textbook-standard Mandarin pinyin to `entry`.
   */
  function enrichCharacterExamples(entry, rawOfficialWordsStr = '', flaggedInReview = false) {
    const ch = entry.char;

    // 1. Hand-curated multi-sense / reviewer-fixed characters take top priority
    if (CURATED_MULTI_SENSE_SENTENCES[ch]) {
      entry.examples = CURATED_MULTI_SENSE_SENTENCES[ch].map((item) =>
        buildExampleObj(item.zh, item.en, item.sense, null, null, ch),
      );
      return entry;
    }

    if (PROPER_NOUN_SENTENCES[ch]) {
      entry.examples = PROPER_NOUN_SENTENCES[ch].map((item) =>
        buildExampleObj(item.zh, item.en, item.sense, null, null, ch),
      );
      return entry;
    }

    const candidates = charIndex.get(ch) ?? [];
    const targetCount = SINGLE_SENTENCE_ONLY.has(ch)
      ? 1
      : entry.pronunciations?.length >= 3
        ? 3
        : 3;

    // Gather distinct sense buckets:
    // - For polyphones: one bucket per pronunciation reading (using that reading's representative words)
    // - For monophones: one bucket per distinct word from entry.words + official HSK 3.0 example words
    const officialTokens = (rawOfficialWordsStr || '')
      .trim()
      .split(/\s+/)
      .filter((w) => w && w.length >= 2 && w.length <= 4);
    const entryWords = (entry.words || []).map((w) => w.word).filter((w) => w && w !== ch);
    const allDistinctWords = [...new Set([...entryWords, ...officialTokens])];

    const chosen = [];
    const seenZh = new Set();
    const usedWords = new Set();

    // Keep curated 6-lang gold sentence #1 ONLY if it was NOT flagged by reviewers in examples.json!
    if (
      !flaggedInReview &&
      Array.isArray(entry.examples) &&
      entry.examples.length === 1 &&
      entry.examples[0]?.translations?.ru &&
      entry.examples[0].translations.ru !== entry.examples[0].translations.en
    ) {
      const ex0 = entry.examples[0];
      const matchedW = allDistinctWords.find((w) => ex0.zh.includes(w));
      if (matchedW) usedWords.add(matchedW);
      let label = matchedW || '';
      if (entry.pronunciations?.length >= 2) {
        const matchedP =
          entry.pronunciations.find((p) => (p.words || []).some((w) => ex0.zh.includes(w))) ||
          entry.pronunciations[0];
        label = `${matchedP.pinyin}${matchedW ? ` · ${matchedW}` : ''}`;
      }
      chosen.push(buildExampleObj(ex0.zh, ex0.translations.en, label, ex0.translations));
      seenZh.add(ex0.zh);
    }

    // Slot-by-slot selection for polyphones: ensure each distinct pronunciation gets its own sentence!
    if (entry.pronunciations && entry.pronunciations.length >= 2 && candidates.length > 0) {
      for (const pron of entry.pronunciations) {
        if (chosen.length >= Math.max(targetCount, entry.pronunciations.length)) break;
        const pWords = (pron.words || []).filter((w) => w && w.length >= 2);
        if (pWords.length === 0) continue;
        // Skip if already covered by kept sentence #1
        if (pWords.some((w) => [...seenZh].some((z) => z.includes(w)))) continue;

        const matching = candidates.filter(
          (s) => !seenZh.has(s.zh) && pWords.some((w) => s.zh.includes(w)),
        );
        if (matching.length > 0) {
          matching.sort(
            (a, b) =>
              scoreConversationalCandidate(b, ch, entry.hskLevel, pWords) -
              scoreConversationalCandidate(a, ch, entry.hskLevel, pWords),
          );
          const best = matching[0];
          const hitWord = pWords.find((w) => best.zh.includes(w)) || pWords[0];
          usedWords.add(hitWord);
          seenZh.add(best.zh);
          sentenceUseCount.set(best.zh, (sentenceUseCount.get(best.zh) ?? 0) + 1);
          chosen.push(
            buildExampleObj(
              best.zh,
              best.en,
              `${pron.pinyin} · ${hitWord}`,
              null,
              best.tokenPinyin,
            ),
          );
        }
      }
    }

    // Next, fill remaining slots up to targetCount, forcing each slot to use a DIFFERENT word/usage!
    for (const word of allDistinctWords) {
      if (chosen.length >= targetCount) break;
      if (usedWords.has(word)) continue;
      const matching = candidates.filter((s) => !seenZh.has(s.zh) && s.zh.includes(word));
      if (matching.length === 0) continue;
      matching.sort(
        (a, b) =>
          scoreConversationalCandidate(b, ch, entry.hskLevel, [word]) -
          scoreConversationalCandidate(a, ch, entry.hskLevel, [word]),
      );
      const best = matching[0];
      // Avoid near-duplicate openings (like two "她的舞蹈..." sentences on 蹈)
      if ([...seenZh].some((z) => z.slice(0, 5) === best.zh.slice(0, 5))) continue;

      usedWords.add(word);
      seenZh.add(best.zh);
      sentenceUseCount.set(best.zh, (sentenceUseCount.get(best.zh) ?? 0) + 1);

      let label = word;
      if (entry.pronunciations?.length >= 2) {
        const matchedP = entry.pronunciations.find((p) => (p.words || []).includes(word));
        if (matchedP) label = `${matchedP.pinyin} · ${word}`;
      }
      chosen.push(buildExampleObj(best.zh, best.en, label, null, best.tokenPinyin));
    }

    // Finally, fill any remaining slots with highest-scoring conversational sentences from corpus
    if (chosen.length < targetCount && candidates.length > 0) {
      const remaining = candidates
        .filter((s) => !seenZh.has(s.zh))
        .map((s) => ({
          s,
          score: scoreConversationalCandidate(s, ch, entry.hskLevel, allDistinctWords),
        }))
        .sort((a, b) => b.score - a.score);

      for (const { s } of remaining) {
        if (chosen.length >= targetCount) break;
        if ([...seenZh].some((z) => z.slice(0, 5) === s.zh.slice(0, 5))) continue;
        // Skip sentences using an already-covered word if another distinct sentence exists
        const hitW = allDistinctWords.find((w) => s.zh.includes(w));
        if (hitW && usedWords.has(hitW) && remaining.length > 6 && chosen.length >= 2) continue;
        if (hitW) usedWords.add(hitW);
        seenZh.add(s.zh);
        sentenceUseCount.set(s.zh, (sentenceUseCount.get(s.zh) ?? 0) + 1);
        chosen.push(buildExampleObj(s.zh, s.en, hitW || '', null, s.tokenPinyin));
      }
    }

    // Append verified supplemental daily-life sentences if still below targetCount
    const suppList = supplementalMap[ch];
    if (chosen.length < targetCount && Array.isArray(suppList) && suppList.length > 0) {
      for (const item of suppList) {
        if (chosen.length >= targetCount) break;
        const zh = String(item?.zh || '').trim();
        const en = String(item?.en || '').trim();
        if (!zh || !en || !zh.includes(ch) || seenZh.has(zh)) continue;
        seenZh.add(zh);
        chosen.push(buildExampleObj(zh, en, String(item?.sense || '').trim(), null, null, ch));
      }
    }

    // Always re-run Mandarin Pinyin Refiner on any existing fallback examples if corpus had 0 matches
    if (chosen.length === 0 && Array.isArray(entry.examples) && entry.examples.length > 0) {
      entry.examples = entry.examples.map((ex) =>
        buildExampleObj(ex.zh, ex.translations?.en || ex.zh, ex.senseLabel || '', ex.translations),
      );
    } else if (chosen.length > 0) {
      entry.examples = chosen;
    }

    return entry;
  }

  return { totalLoaded, formatPinyin, enrichCharacterExamples };
}
