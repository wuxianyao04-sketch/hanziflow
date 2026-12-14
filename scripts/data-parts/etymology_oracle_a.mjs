// Batch A: 33 Authentically Attested Shang Oracle Bone 5-Stage Evolutions
// Families: Numerals (13), Seasons & Sky (10), Earth & Crops (10)

import { bi, make5Stages, ORACLE_CITATION } from './etymology_helpers.mjs';

function n5(char, pinyin, meaning, formation, components, parentChar, story, stages) {
  return {
    char,
    pinyin,
    meaning: bi(meaning[0], meaning[1]),
    formation,
    components,
    ...(parentChar ? { parentChar } : {}),
    story: bi(story[0], story[1]),
    sourceCitation: ORACLE_CITATION,
    stages,
  };
}

export const ORACLE_FAMILIES_A = [
  // 1. Numerals (13 chars — ALL among the best-attested glyphs in the entire Shang Oracle Bone corpus!)
  {
    id: 'family-numerals',
    rootComponent: '一',
    category: 'object',
    title: bi('甲骨纪数 · 一至千万', 'Oracle Bone Numerals · 1 to 10,000'),
    subtitle: bi('一至十、百、千、万——商代甲骨卜辞中最清晰确凿的十进制纪数体系', '1–10, 100, 1,000 & 10,000 — China’s ancient decimal system preserved on Shang oracle bones'),
    accentColor: '#1F4E43',
    nodes: [
      n5('一', 'yī', ['数字一；合一', 'one; unity'], 'ideograph', ['一'], null,
        ['甲骨文以一道简洁横画指事数字「1」，三千余年字形一以贯之。', 'A single horizontal bar denoting “1” — unchanged across 3,300 years.'],
        make5Stages(['M18 50 L82 50'], ['M16 50 L84 50'], ['M16 50 L84 50'], ['M14 50 L86 50'], ['M14 50 L86 50'])
      ),
      n5('二', 'èr', ['数字二；成双', 'two; pair'], 'ideograph', ['一', '一'], '一',
        ['上下两道平行横画直观指代数字「2」，古亦借以象征天与地。', 'Two parallel horizontal bars indicating “2”, also symbolizing Heaven and Earth.'],
        make5Stages(['M26 36 L74 36', 'M24 64 L76 64'], ['M26 36 L74 36', 'M20 66 L80 66'], ['M26 34 L74 34', 'M18 68 L82 68'], ['M26 34 L74 34', 'M16 70 L84 70'], ['M26 34 L74 34', 'M16 70 L84 70'])
      ),
      n5('三', 'sān', ['数字三；多数', 'three; many'], 'ideograph', ['一', '一', '一'], '二',
        ['三道横画指代「3」，在汉字构字与成语中也常表“极多”。', 'Three horizontal strokes for “3”, often symbolizing abundance across Chinese script.'],
        make5Stages(['M24 28 L76 28', 'M26 50 L74 50', 'M24 72 L76 72'], ['M24 26 L76 26', 'M28 50 L72 50', 'M20 74 L80 74'], ['M24 26 L76 26', 'M28 50 L72 50', 'M18 76 L82 76'], ['M24 26 L76 26', 'M28 50 L72 50', 'M16 76 L84 76'], ['M24 26 L76 26', 'M28 50 L72 50', 'M16 76 L84 76'])
      ),
      n5('四', 'sì', ['数字四；四方', 'four'], 'ideograph', ['囗', '儿'], '三',
        ['商代甲骨文原写作四道横画「亖」，春秋战国起假借古形演变为方整对称的「四」以避免与「三」混淆。', 'Shang Oracle Bone originally drew four stacked bars (亖); from Warring States onward it shifted to the distinct square frame 四.'],
        make5Stages(
          ['M24 22 L76 22', 'M24 40 L76 40', 'M24 58 L76 58', 'M24 76 L76 76'],
          ['M24 24 L76 24', 'M24 42 L76 42', 'M24 60 L76 60', 'M24 78 L76 78'],
          ['M20 26 L80 26 L76 76 L24 76 Z', 'M42 26 Q38 56 30 66', 'M58 26 Q62 56 70 64'],
          ['M18 26 L82 26 L76 76 L24 76 Z', 'M42 26 Q38 56 30 66', 'M58 26 L58 60 L72 60'],
          ['M18 26 L82 26 L76 76 L24 76 Z', 'M42 26 Q38 56 30 66', 'M58 26 L58 60 L72 60'],
          [
            ['商代甲骨文原以四横「亖」纪数', 'Shang Oracle Bone drew four parallel bars (亖)'],
            ['西周金文沿用四横积画写法', 'Western Zhou Bronze continued the four-bar tally'],
            ['战国至小篆改借对称方框「四」防混', 'Small Seal standardized the distinct four-sided frame'],
            ['汉代隶书方折匀称', 'Han Clerical squared the frame crisply'],
            ['现代标准楷书「四」', 'Modern standard Regular script 四'],
          ]
        )
      ),
      n5('五', 'wǔ', ['数字五；五行', 'five'], 'ideograph', ['二', '乂'], '四',
        ['甲骨文在上下两横（天地）间画交叉符号「✕」，象征阴阳交错居中，隶楷拉直为「五」。', 'Oracle Bone 五 placed a crossing ✕ between Heaven and Earth bars, symbolizing balanced centrality.'],
        make5Stages(
          ['M24 22 L76 22', 'M24 78 L76 78', 'M32 22 L68 78', 'M68 22 L32 78'],
          ['M24 22 L76 22', 'M24 78 L76 78', 'M36 22 Q50 50 64 78', 'M64 22 Q50 50 36 78'],
          ['M22 22 L78 22', 'M22 78 L78 78', 'M34 22 Q50 50 66 78', 'M66 22 Q50 50 34 78'],
          ['M24 24 L76 24', 'M50 24 L40 78', 'M30 50 L68 50 L64 78', 'M16 78 L84 78'],
          ['M24 24 L76 24', 'M50 24 L40 78', 'M30 50 L68 50 L64 78', 'M16 78 L84 78']
        )
      ),
      n5('六', 'liù', ['数字六；六顺', 'six'], 'ideograph', ['亠', '八'], '五',
        ['甲骨文像尖顶茅屋轮廓「𠆢」，后上部出点、下部舒展为八字底座，成为吉祥数「六」。', 'Oracle Bone 六 resembled a pitched hut roof before opening into its modern dot-bar-legs silhouette.'],
        make5Stages(
          ['M50 22 L20 68', 'M50 22 L80 68', 'M20 68 L34 68', 'M66 68 L80 68'],
          ['M50 18 L50 34', 'M50 34 L22 72', 'M50 34 L78 72'],
          ['M50 16 L50 34', 'M22 36 L78 36', 'M40 48 L22 78', 'M60 48 L78 78'],
          ['M48 16 L54 28', 'M16 38 L84 38', 'M38 52 Q30 70 20 82', 'M62 52 Q72 68 82 82'],
          ['M48 16 L54 28', 'M16 38 L84 38', 'M38 52 Q30 70 20 82', 'M62 52 Q72 68 82 82']
        )
      ),
      n5('七', 'qī', ['数字七；切分', 'seven'], 'ideograph', ['一', '乚'], '六',
        ['甲骨文画作等长一横一竖正交「十」（本为“切断”初文），后来竖画右弯成竖弯钩以与「十」区分。', 'Oracle Bone 七 was an equal cross-cut (original “cut”); later its vertical bent right to stay distinct from 十 (ten).'],
        make5Stages(
          ['M20 50 L80 50', 'M50 20 L50 80'],
          ['M20 50 L80 50', 'M50 20 L50 76 Q50 84 62 84'],
          ['M18 48 L82 48', 'M50 18 L50 74 Q50 84 74 84'],
          ['M16 54 L84 44', 'M48 18 L48 74 Q48 84 78 84 L80 72'],
          ['M16 54 L84 44', 'M48 18 L48 74 Q48 84 78 84 L80 72']
        )
      ),
      n5('八', 'bā', ['数字八；相背分', 'eight'], 'ideograph', ['丿', '捺'], '七',
        ['甲骨文画出左右两条相背弯曲的弧线，本义为“分开”，假借为数字「8」。', 'Oracle Bone 八 drew two symmetric arcs curving away from each other — originally “divide”, borrowed for “8”.'],
        make5Stages(
          ['M40 24 Q34 54 20 78', 'M60 24 Q66 54 80 78'],
          ['M40 24 Q34 54 18 80', 'M60 24 Q66 54 82 80'],
          ['M40 22 Q34 54 18 80', 'M60 22 Q66 54 82 80'],
          ['M38 30 Q30 60 16 82', 'M56 22 Q68 58 84 82'],
          ['M38 30 Q30 60 16 82', 'M56 22 Q68 58 84 82']
        )
      ),
      n5('九', 'jiǔ', ['数字九；肘臂', 'nine'], 'pictograph', ['丿', '乙'], '八',
        ['甲骨文画着一只弯曲伸展的人手与手肘，假借为最大个位数「9」。', 'Oracle Bone 九 traced a bent arm and elbow, borrowed for the supreme single digit “9”.'],
        make5Stages(
          ['M44 18 Q44 50 24 80', 'M28 42 Q56 36 62 66 Q66 80 80 74'],
          ['M46 16 Q42 52 20 82', 'M24 38 L60 38 Q56 76 78 80'],
          ['M46 16 Q40 54 18 82', 'M22 38 L60 38 Q56 80 80 82 L82 70'],
          ['M46 16 Q40 56 18 84', 'M22 38 L62 38 Q58 82 80 82 L82 70'],
          ['M46 16 Q40 56 18 84', 'M22 38 L62 38 Q58 82 80 82 L82 70']
        )
      ),
      n5('十', 'shí', ['数字十；完满', 'ten'], 'ideograph', ['一', '丨'], '九',
        ['商代甲骨文原写作一根笔直竖针「丨」，西周金文在竖画正中加一点，小篆拉长成横竖正交的「十」！', 'Shang Oracle Bone 十 was a single vertical needle; Western Zhou Bronze added a center dot that grew into a crisp cross!'],
        make5Stages(
          ['M50 16 L50 84'],
          ['M50 16 L50 84', 'M42 50 L58 50'],
          ['M50 16 L50 84', 'M22 50 L78 50'],
          ['M16 48 L84 48', 'M50 14 L50 86'],
          ['M16 48 L84 48', 'M50 14 L50 86'],
          [
            ['商代甲骨文原为单根竖画「丨」', 'Shang Oracle Bone was a single vertical needle'],
            ['西周金文正中添圆点渐展为短横', 'Western Zhou Bronze added a center dot'],
            ['秦代小篆横竖正交匀称', 'Small Seal stretched the dot into a full cross'],
            ['汉代隶书端正舒展', 'Han Clerical balanced both axes cleanly'],
            ['现代标准楷书「十」', 'Modern standard Regular script 十'],
          ]
        )
      ),
      n5('百', 'bǎi', ['一百；众多', 'hundred'], 'phono-semantic', ['一', '白'], '十',
        ['甲骨文在「白（象形米粒/光点，表声）」顶端加一横「一」，表示一百之数。', 'Oracle Bone 百 added a horizontal “one” bar atop 白 (phonetic) to mark one hundred.'],
        make5Stages(
          ['M26 22 L74 22', 'M50 22 Q30 44 34 76 L66 76 Q70 44 50 22', 'M36 54 L64 54'],
          ['M22 20 L78 20', 'M50 20 L44 36', 'M30 36 L70 36 L68 82 L32 82 Z', 'M32 58 L68 58'],
          ['M20 20 L80 20', 'M50 20 L44 36', 'M30 36 L70 36 L70 82 L30 82 Z', 'M30 58 L70 58'],
          ['M16 20 L84 20', 'M50 20 L44 36', 'M30 36 L70 36 L70 84 L30 84 Z', 'M30 60 L70 60'],
          ['M16 20 L84 20', 'M50 20 L44 36', 'M30 36 L70 36 L70 84 L30 84 Z', 'M30 60 L70 60']
        )
      ),
      n5('千', 'qiān', ['一千；千里', 'thousand'], 'phono-semantic', ['丿', '十'], '百',
        ['甲骨文画着一个侧立人形「人」（表声），在人腿处加一短横指事符号，表示一千。', 'Oracle Bone 千 placed an indicator bar across a standing person (人, phonetic) to signify one thousand.'],
        make5Stages(
          ['M52 16 Q42 46 28 82', 'M48 42 L66 76', 'M30 54 L70 54'],
          ['M54 16 Q44 46 30 80', 'M22 48 L78 48', 'M50 28 L50 84'],
          ['M66 18 Q48 26 28 32', 'M18 50 L82 50', 'M50 26 L50 86'],
          ['M68 18 Q48 26 26 30', 'M16 50 L84 50', 'M50 24 L50 86'],
          ['M68 18 Q48 26 26 30', 'M16 50 L84 50', 'M50 24 L50 86']
        )
      ),
      n5('万', 'wàn', ['一万；万物', 'ten thousand; myriad'], 'pictograph', ['一', '𠂌'], '千',
        ['甲骨文「萬」活灵活现画出一只张开双螯、翘起节尾的大蝎子！因同音假借为极大数字「一万」，简体「万」取自古已有之的俗体简写。', 'Oracle Bone 萬 drew a scorpion with pincers and jointed tail! Borrowed for 10,000, simplified 万 preserves a historic cursive shorthand.'],
        make5Stages(
          ['M30 22 Q20 34 34 42 M70 22 Q80 34 66 42', 'M36 38 L64 38 L60 60 L40 60 Z', 'M50 60 Q50 78 68 82 Q78 80 74 70'],
          ['M28 20 Q22 32 36 38 M72 20 Q78 32 64 38', 'M34 38 L66 38 L62 62 L38 62 Z', 'M50 38 L50 78 Q66 84 74 74'],
          ['M22 24 L78 24 M36 16 L36 30 M64 16 L64 30', 'M30 34 L70 34 L66 56 L34 56 Z', 'M24 60 L76 60 L72 84 L28 84 Z', 'M50 34 L50 80'],
          ['M16 24 L84 24', 'M46 24 Q42 58 20 84', 'M44 46 L76 46 Q72 78 60 84 L50 78'],
          ['M16 24 L84 24', 'M46 24 Q42 58 20 84', 'M44 46 L76 46 Q72 78 60 84 L50 78']
        )
      ),
    ],
  },

  // 2. Seasons, Weather & Sky (10 chars — ALL attested in Shang Oracle Bone divinations!)
  {
    id: 'family-seasons-sky',
    rootComponent: '年',
    category: 'nature',
    title: bi('岁时天象 · 风雷日月', 'Seasons, Harvest & Sky Phenomena'),
    subtitle: bi('年、秋、冬、夕、旦、光、雷、风、电、雪——商代卜辞中关于收成与天象的珍贵记录', 'Year, autumn, winter, dusk, dawn, light, thunder, wind, lightning & snow in Shang divinations'),
    accentColor: '#A83324',
    nodes: [
      n5('年', 'nián', ['年份；谷熟', 'year; harvest'], 'compound', ['禾', '千'], null,
        ['甲骨文画着一个人弯腰背负沉甸甸的稻谷「禾」，本义为五谷丰熟，一年一收遂成「年」。', 'Oracle Bone 年 drew a person carrying a heavy sheaf of grain (禾) — “harvest” became “year”.'],
        make5Stages(
          ['M50 14 Q36 22 26 30', 'M50 18 L50 48', 'M34 32 L66 32', 'M50 48 Q42 64 28 82', 'M50 56 L68 82'],
          ['M62 16 Q46 22 32 28', 'M50 22 L50 84', 'M30 42 L70 42', 'M34 62 L68 62'],
          ['M40 16 Q32 30 22 40', 'M34 28 L76 28', 'M28 48 L72 48', 'M18 66 L82 66', 'M52 28 L52 86'],
          ['M36 16 Q30 30 20 42', 'M32 28 L78 28', 'M32 48 L74 48', 'M32 48 L32 66', 'M16 66 L84 66', 'M54 28 L54 86'],
          ['M36 16 Q30 30 20 42', 'M32 28 L78 28', 'M32 48 L74 48', 'M32 48 L32 66', 'M16 66 L84 66', 'M54 28 L54 86']
        )
      ),
      n5('秋', 'qiū', ['秋季；丰收', 'autumn; harvest'], 'compound', ['禾', '火'], '年',
        ['甲骨文画着秋日田间的蟋蟀/蝗虫与下方火焰「火」，后来左旁转为成熟庄稼「禾」，象征金秋丰熟。', 'Oracle Bone 秋 pictured an autumn cricket above fire (火), later shifting to ripe grain (禾) beside fire.'],
        make5Stages(
          ['M46 18 Q36 26 42 42 Q50 54 62 44 Q64 26 46 18', 'M32 22 L42 28 M66 22 L56 28', 'M50 58 Q40 72 28 84', 'M50 66 L72 84', 'M30 68 L36 74 M70 68 L64 74'],
          ['M40 18 Q28 24 20 30', 'M32 24 L32 82 M18 46 L46 46 M32 48 L18 74 M32 48 L44 64', 'M68 20 Q66 56 48 82', 'M68 50 L84 82', 'M54 40 L60 52 M82 38 L74 50'],
          ['M42 18 Q30 24 20 28', 'M32 24 L32 84 M16 46 L46 46 M32 46 L16 74 M32 48 L44 62', 'M68 18 Q66 56 48 84', 'M68 50 Q76 68 86 84', 'M54 38 L60 52 M84 36 L74 50'],
          ['M42 18 Q30 24 18 28', 'M32 24 L32 84 M16 46 L46 46 M32 46 L16 74 M32 48 L44 62', 'M68 18 Q66 56 48 84', 'M68 50 Q76 68 86 84', 'M54 38 L60 52 M84 36 L74 50'],
          ['M42 18 Q30 24 18 28', 'M32 24 L32 84 M16 46 L46 46 M32 46 L16 74 M32 48 L44 62', 'M68 18 Q66 56 48 84', 'M68 50 Q76 68 86 84', 'M54 38 L60 52 M84 36 L74 50']
        )
      ),
      n5('冬', 'dōng', ['冬季；岁终', 'winter; year-end'], 'compound', ['夂', '冫'], '秋',
        ['甲骨文画出一根两端打结的绳索，本义是“终结”（一年尽头）；秦汉时在下方加两点寒冰「冫」专指冬季。', 'Oracle Bone 冬 drew a rope knotted at both ends (“end” of the year); two ice drops (冫) were added below for winter.'],
        make5Stages(
          ['M36 20 Q50 12 64 20', 'M50 20 Q36 42 64 54 Q46 70 50 82', 'M36 82 Q50 90 64 82'],
          ['M44 16 Q34 32 24 44', 'M42 26 L66 26 Q52 48 24 62', 'M38 36 Q56 50 78 62', 'M44 68 L54 74', 'M40 80 L58 86'],
          ['M44 16 Q34 30 24 44', 'M40 24 L66 24 Q50 48 22 62', 'M38 36 Q56 50 80 62', 'M44 68 L54 74', 'M40 80 L58 86'],
          ['M42 14 Q34 30 22 44', 'M38 24 L68 24 Q52 48 18 62', 'M36 34 Q56 50 82 62', 'M44 68 L54 74', 'M40 80 L60 86'],
          ['M42 14 Q34 30 22 44', 'M38 24 L68 24 Q52 48 18 62', 'M36 34 Q56 50 82 62', 'M44 68 L54 74', 'M40 80 L60 86']
        )
      ),
      n5('夕', 'xī', ['黄昏；除夕', 'dusk; evening'], 'pictograph', ['夕'], '年',
        ['甲骨文画出一弯初升的新月（与「月」同源，渐化去内横而分化出傍晚「夕」与「除夕」）。', 'Oracle Bone 夕 shared its crescent-moon origin with 月, later omitting the inner bar to specify dusk and New Year’s Eve (除夕).'],
        make5Stages(
          ['M62 20 Q34 34 38 64 Q44 82 64 80 Q50 64 52 38 Q56 26 62 20'],
          ['M58 18 Q36 36 28 58', 'M46 32 L72 32 Q58 64 26 84', 'M40 50 L54 60'],
          ['M52 16 Q38 34 24 52', 'M42 30 L74 30 Q58 64 24 84', 'M38 48 L56 60'],
          ['M48 16 Q36 34 22 50', 'M42 28 L74 28 Q58 66 24 86', 'M38 48 L56 60'],
          ['M48 16 Q36 34 22 50', 'M42 28 L74 28 Q58 66 24 86', 'M38 48 L56 60']
        )
      ),
      n5('旦', 'dàn', ['黎明；元旦', 'dawn; daybreak'], 'ideograph', ['日', '一'], '夕',
        ['甲骨文画着一轮太阳「日」刚刚跃出地平线「一」，直观展现天地破晓的「旦」（元旦）。', 'Oracle Bone 旦 shows the sun (日) rising just above the horizon line (一) — literally daybreak (元旦, New Year’s Day).'],
        make5Stages(
          ['M34 22 L66 22 L66 56 L34 56 Z', 'M36 40 L64 40', 'M22 76 L78 76'],
          ['M32 20 L68 20 L68 58 L32 58 Z', 'M32 39 L68 39', 'M18 78 L82 78'],
          ['M30 20 L70 20 L70 60 L30 60 Z', 'M30 40 L70 40', 'M16 80 L84 80'],
          ['M30 18 L70 18 L70 62 L30 62 Z', 'M30 40 L70 40', 'M16 80 L84 80'],
          ['M30 18 L70 18 L70 62 L30 62 Z', 'M30 40 L70 40', 'M16 80 L84 80']
        )
      ),
      n5('光', 'guāng', ['光芒；光阴', 'light; radiance'], 'compound', ['小', '兀'], '旦',
        ['甲骨文画着一个跪坐的人「儿」，头顶熊熊燃起明亮的「火」焰，以举火照亮四方会意「光」。', 'Oracle Bone 光 shows a kneeling person carrying bright flames (火) overhead — a torchbearer illuminating the dark.'],
        make5Stages(
          ['M50 14 Q44 28 36 40', 'M50 26 L64 40', 'M36 22 L40 30 M64 22 L60 30', 'M46 46 Q42 66 24 82', 'M54 46 L54 76 Q54 84 78 84'],
          ['M50 16 L50 44', 'M32 26 L40 38 M68 26 L60 38', 'M20 46 L80 46', 'M42 46 Q38 68 22 84', 'M56 46 L56 78 Q56 84 80 84'],
          ['M50 16 L50 46', 'M30 26 L38 38 M70 26 L62 38', 'M18 48 L82 48', 'M42 48 Q38 70 20 84', 'M58 48 L58 78 Q58 84 82 84 L82 72'],
          ['M50 14 L50 46', 'M28 26 L38 38 M72 26 L62 38', 'M16 48 L84 48', 'M42 48 Q38 72 20 84', 'M58 48 L58 78 Q58 84 82 84 L82 72'],
          ['M50 14 L50 46', 'M28 26 L38 38 M72 26 L62 38', 'M16 48 L84 48', 'M42 48 Q38 72 20 84', 'M58 48 L58 78 Q58 84 82 84 L82 72']
        )
      ),
      n5('雷', 'léi', ['雷鸣；惊雷', 'thunder'], 'phono-semantic', ['雨', '田'], '光',
        ['甲骨文画出闪电连接四只隆隆滚动的车轮（古「畾」），秦汉起上加雨字头、下简为「田」。', 'Oracle Bone 雷 drew lightning joining rolling thunder-wheels; later topped with rain (雨) over 田.'],
        make5Stages(
          ['M50 16 L36 46 L62 52 L44 84', 'M22 30 C32 30 32 46 22 46 C12 46 12 30 22 30 Z', 'M76 30 C86 30 86 46 76 46 C66 46 66 30 76 30 Z', 'M24 62 C34 62 34 78 24 78 C14 78 14 62 24 62 Z', 'M74 62 C84 62 84 78 74 78 C64 78 64 62 74 62 Z'],
          ['M22 16 L78 16', 'M20 28 L80 28 L78 46', 'M50 16 L50 48', 'M28 54 L72 54 L70 84 L30 84 Z', 'M50 54 L50 84 M30 69 L70 69'],
          ['M22 16 L78 16', 'M18 28 L82 28 L78 46', 'M18 28 L18 46', 'M50 16 L50 48', 'M32 36 L40 40 M60 36 L68 40', 'M28 54 L72 54 L70 84 L30 84 Z', 'M50 54 L50 84 M30 69 L70 69'],
          ['M24 16 L76 16', 'M18 28 L18 44', 'M18 28 L82 28 L78 44', 'M50 16 L50 48', 'M30 36 L40 40 M60 36 L70 40', 'M28 54 L72 54 L70 84 L30 84 Z', 'M50 54 L50 84 M30 69 L70 69'],
          ['M24 16 L76 16', 'M18 28 L18 44', 'M18 28 L82 28 L78 44', 'M50 16 L50 48', 'M30 36 L40 40 M60 36 L70 40', 'M28 54 L72 54 L70 84 L30 84 Z', 'M50 54 L50 84 M30 69 L70 69']
        )
      ),
      n5('电', 'diàn', ['闪电；雷电', 'lightning; electricity'], 'pictograph', ['曰', '乚'], '雷',
        ['甲骨文「申（电之本字）」画出一道划破夜空的锯齿形闪电！后来加上雨字头作「電」，现代简体「电」清雅保留核心闪电轮廓。', 'Oracle Bone 申 (original 电) traced a zigzag lightning bolt piercing the sky! Modern simplified 电 preserves that crisp flash.'],
        make5Stages(
          ['M56 16 L34 40 L64 56 L42 84', 'M34 40 L20 44', 'M64 56 L78 52'],
          ['M50 14 L50 82 Q50 88 72 86', 'M30 30 L70 30 L68 62 L32 62 Z', 'M32 46 L68 46'],
          ['M28 28 L72 28 L70 64 L30 64 Z', 'M30 46 L70 46', 'M50 14 L50 78 Q50 86 78 86 L80 74'],
          ['M26 28 L74 28 L70 66 L30 66 Z', 'M28 47 L72 47', 'M50 14 L50 78 Q50 86 80 86 L82 72'],
          ['M26 28 L74 28 L70 66 L30 66 Z', 'M28 47 L72 47', 'M50 14 L50 78 Q50 86 80 86 L82 72']
        )
      ),
      n5('风', 'fēng', ['清风；风俗', 'wind; style'], 'phono-semantic', ['几', '虫'], '雷',
        ['商代甲骨文借用振翅生风的长尾神鸟「凤」表示「风」；秦汉定型为凡声、虫意的「風」，草书化作飘逸的简体「风」。', 'Shang Oracle Bone borrowed the long-plumed phoenix (凤) whose wings stirred the breeze; modern 风 flows from cursive calligraphy.'],
        make5Stages(
          ['M40 16 L54 16 M48 16 L48 26', 'M38 26 Q60 28 58 48 Q56 64 38 64 Q30 44 38 26', 'M58 46 Q74 58 70 82', 'M42 64 L34 82'],
          ['M28 20 Q28 58 18 82', 'M28 20 L68 20 Q68 68 82 82', 'M38 42 L60 42 L58 64 L40 64 Z', 'M50 32 L50 76'],
          ['M26 20 Q26 58 18 84', 'M26 20 L70 20 Q70 72 84 84', 'M38 42 L60 42 L58 62 L40 62 Z', 'M50 32 L50 76'],
          ['M28 20 Q28 58 16 84', 'M28 20 L72 20 Q70 74 84 84 L84 72', 'M60 36 Q48 56 32 76', 'M38 42 Q52 58 64 74'],
          ['M28 20 Q28 58 16 84', 'M28 20 L72 20 Q70 74 84 84 L84 72', 'M60 36 Q48 56 32 76', 'M38 42 Q52 58 64 74']
        )
      ),
      n5('雪', 'xuě', ['白雪；瑞雪', 'snow'], 'compound', ['雨', '彐'], '风',
        ['甲骨文在雨滴「雨」下画扫帚/羽毛「彗」，会意如羽毛轻落、可以手扫的冬日飞雪，后简为「雨 + 彐」。', 'Oracle Bone 雪 paired rain (雨) with a soft sweep/feather — winter precipitation solid enough to brush aside.'],
        make5Stages(
          ['M22 18 L78 18', 'M34 26 L34 38 M50 26 L50 38 M66 26 L66 38', 'M32 52 L68 52', 'M28 66 L72 66', 'M24 80 L76 80', 'M50 48 L50 82'],
          ['M22 16 L78 16', 'M20 28 L80 28 L78 44', 'M50 16 L50 48', 'M28 56 L72 56 L72 82 L28 82', 'M30 69 L72 69'],
          ['M22 16 L78 16', 'M18 28 L82 28 L78 44', 'M18 28 L18 44', 'M50 16 L50 48', 'M28 56 L72 56 L72 82 L26 82', 'M30 69 L72 69'],
          ['M22 16 L78 16', 'M18 28 L18 44', 'M18 28 L82 28 L78 44', 'M50 16 L50 48', 'M30 36 L40 40 M60 36 L70 40', 'M28 56 L72 56 L72 82 L26 82', 'M30 69 L72 69'],
          ['M22 16 L78 16', 'M18 28 L18 44', 'M18 28 L82 28 L78 44', 'M50 16 L50 48', 'M30 36 L40 40 M60 36 L70 40', 'M28 56 L72 56 L72 82 L26 82', 'M30 69 L72 69']
        )
      ),
    ],
  },

  // 3. Earth, Topography & Agrarian Crops (10 chars — ALL attested in Shang Oracle Bone inscriptions!)
  {
    id: 'family-earth-crops',
    rootComponent: '土',
    category: 'plant',
    title: bi('沃土嘉禾 · 农耕百谷', 'Earth, Hills & Harvest Crops'),
    subtitle: bi('土、石、丘、州、生、麦、瓜、豆、桑、丰——农耕文明扎根大地的十个象形基石', 'Earth, stone, hill, river-island, sprout, wheat, melon, vessel-bean, mulberry & abundance'),
    accentColor: '#6D4C3D',
    nodes: [
      n5('土', 'tǔ', ['土地；社稷', 'earth; soil'], 'pictograph', ['土'], null,
        ['甲骨文画着地面「一」上隆起的一堆厚实土块（上古祭祀土地神的土堆社坛），线条洗练厚重。', 'Oracle Bone 土 sketches a mound of fertile earth rising from the ground line — the ancient earth-altar.'],
        make5Stages(
          ['M50 22 C40 34 38 56 50 76 C62 56 60 34 50 22 Z', 'M20 78 L80 78'],
          ['M50 18 L50 78', 'M34 46 L66 46', 'M18 78 L82 78'],
          ['M50 18 L50 80', 'M28 48 L72 48', 'M16 80 L84 80'],
          ['M26 48 L74 48', 'M50 16 L50 80', 'M14 80 L86 80'],
          ['M26 48 L74 48', 'M50 16 L50 80', 'M14 80 L86 80']
        )
      ),
      n5('石', 'shí', ['岩石；金石', 'stone; rock'], 'compound', ['厂', '口'], '土',
        ['甲骨文上为陡峭山崖「厂」，崖底静卧着一块棱角分明的滚落山石「口」，构图浑然天成。', 'Oracle Bone 石 places a solid boulder (口) beneath a steep cliff overhang (厂).'],
        make5Stages(
          ['M26 20 L78 20', 'M26 20 Q22 50 16 78', 'M38 48 L68 48 L64 78 L38 78 Z'],
          ['M20 22 L80 22', 'M34 22 Q28 54 16 80', 'M36 50 L72 50 L68 80 L36 80 Z'],
          ['M18 22 L82 22', 'M36 22 Q28 54 16 80', 'M36 50 L74 50 L70 80 L36 80 Z'],
          ['M18 22 L82 22', 'M40 22 Q30 56 16 78', 'M34 50 L76 50 L72 80 L34 80 Z'],
          ['M18 22 L82 22', 'M40 22 Q30 56 16 78', 'M34 50 L76 50 L72 80 L34 80 Z']
        )
      ),
      n5('丘', 'qiū', ['山丘；丘陵', 'hill; mound'], 'pictograph', ['丘'], '土',
        ['甲骨文画着两座并排起伏的圆润小土山，坐落在平缓地平线上。', 'Oracle Bone 丘 sketches two rolling mounds resting side by side on the horizon.'],
        make5Stages(
          ['M20 76 L34 32 L50 76 L66 32 L80 76', 'M16 76 L84 76'],
          ['M30 28 L30 78', 'M30 48 L72 48', 'M68 32 L68 78', 'M16 78 L84 78'],
          ['M54 18 Q40 24 28 28', 'M28 28 L28 78', 'M28 48 L76 48', 'M62 48 L62 78', 'M16 78 L84 78'],
          ['M62 18 Q44 24 28 28', 'M28 28 L28 78', 'M28 48 L76 48', 'M62 48 L62 78', 'M14 78 L86 78'],
          ['M62 18 Q44 24 28 28', 'M28 28 L28 78', 'M28 48 L76 48', 'M62 48 L62 78', 'M14 78 L86 78']
        )
      ),
      n5('州', 'zhōu', ['九州；沙洲', 'river island; province'], 'pictograph', ['川', '丶'], '丘',
        ['甲骨文在蜿蜒河流「川」中点出露出水面的高爽沙洲，古人依水筑村遂成「州」。', 'Oracle Bone 州 dotted dry islands amid flowing rivers (川) — where early towns grew into provinces.'],
        make5Stages(
          ['M28 18 Q20 48 28 82', 'M50 18 Q44 48 50 82', 'M72 18 Q66 48 72 82', 'M38 44 Q42 50 38 56 Q34 50 38 44', 'M62 44 Q66 50 62 56 Q58 50 62 44'],
          ['M28 20 Q24 54 18 82', 'M50 22 L50 80', 'M74 16 L74 84', 'M16 44 L22 54 M38 44 L44 54 M62 44 L68 54'],
          ['M30 18 L30 56 Q28 72 18 84', 'M52 22 L52 80', 'M74 16 L74 86', 'M18 44 L24 54 M40 44 L46 54 M62 44 L68 54'],
          ['M20 44 L16 56', 'M32 18 L32 58 Q30 74 20 84', 'M42 44 L46 54', 'M54 20 L54 80', 'M64 44 L68 54', 'M76 16 L76 86'],
          ['M20 44 L16 56', 'M32 18 L32 58 Q30 74 20 84', 'M42 44 L46 54', 'M54 20 L54 80', 'M64 44 L68 54', 'M76 16 L76 86']
        )
      ),
      n5('生', 'shēng', ['生长；生命', 'grow; life; birth'], 'compound', ['丿', '三', '丨'], '土',
        ['甲骨文画着一株嫩绿草芽冲破大地「一（土）」茁壮舒展双叶，充满破土而出的生命张力。', 'Oracle Bone 生 sketches a fresh sprout breaking upward out of the earth line (土) with spreading leaves.'],
        make5Stages(
          ['M50 18 L50 80', 'M50 42 L28 24 M50 42 L72 24', 'M22 80 L78 80'],
          ['M50 16 L50 80', 'M26 36 Q40 42 50 42 Q60 42 74 36', 'M28 58 L72 58', 'M18 80 L82 80'],
          ['M34 22 Q28 38 20 50', 'M28 38 L76 38', 'M28 58 L72 58', 'M18 80 L82 80', 'M50 16 L50 80'],
          ['M34 22 Q28 38 20 50', 'M28 38 L76 38', 'M28 58 L72 58', 'M16 80 L84 80', 'M50 16 L50 80'],
          ['M34 22 Q28 38 20 50', 'M28 38 L76 38', 'M28 58 L72 58', 'M16 80 L84 80', 'M50 16 L50 80']
        )
      ),
      n5('麦', 'mài', ['小麦；麦穗', 'wheat; barley'], 'pictograph', ['丰', '夂'], '生',
        ['甲骨文「來」画着芒刺垂穗的小麦植株，后下部添脚步「夂」作「麥」，简体「麦」清爽利落。', 'Oracle Bone 來 drew bearded wheat; later adding footsteps below (麥), now sleekly simplified as 麦.'],
        make5Stages(
          ['M50 16 L50 84', 'M24 34 Q38 42 50 40 Q62 42 76 34', 'M26 56 L50 44 L74 56', 'M32 76 L50 62 L68 76'],
          ['M24 26 L76 26', 'M28 38 L72 38', 'M20 50 L80 50', 'M50 16 L50 50', 'M44 52 Q34 68 20 82', 'M42 60 L66 60 Q52 76 24 86', 'M36 66 Q56 78 80 86'],
          ['M24 24 L76 24', 'M28 36 L72 36', 'M20 48 L80 48', 'M50 14 L50 48', 'M44 50 Q34 68 20 82', 'M40 60 L66 60 Q50 76 24 86', 'M36 66 Q56 78 82 86'],
          ['M24 24 L76 24', 'M28 36 L72 36', 'M20 48 L80 48', 'M50 14 L50 48', 'M44 50 Q34 68 20 80', 'M40 58 L68 58 Q50 76 22 86', 'M34 64 Q56 78 82 86'],
          ['M24 24 L76 24', 'M28 36 L72 36', 'M20 48 L80 48', 'M50 14 L50 48', 'M44 50 Q34 68 20 80', 'M40 58 L68 58 Q50 76 22 86', 'M34 64 Q56 78 82 86']
        )
      ),
      n5('瓜', 'guā', ['瓜果；藤蔓', 'melon; gourd'], 'pictograph', ['瓜'], '生',
        ['甲骨文画着两根弯曲缠绕的藤蔓中间垂挂一枚饱满大瓜，生动传神。', 'Oracle Bone 瓜 sketches a round melon suspended between two curling vine tendrils.'],
        make5Stages(
          ['M50 16 Q26 26 24 78', 'M50 16 Q74 26 76 78', 'M50 28 C38 38 38 66 50 74 C62 66 62 38 50 28 Z'],
          ['M66 16 Q46 22 28 28', 'M28 28 Q26 58 18 82', 'M46 26 L46 78 L62 68', 'M56 54 L66 74', 'M56 26 Q66 58 84 82'],
          ['M68 16 Q48 22 28 28', 'M28 28 Q26 58 18 82', 'M46 26 L46 78 L64 68', 'M58 54 L68 74', 'M58 26 Q68 60 84 82'],
          ['M68 16 Q48 22 28 28', 'M28 28 Q26 58 18 84', 'M46 26 L46 78 L64 68', 'M58 56 L66 74', 'M58 26 Q68 60 84 84'],
          ['M68 16 Q48 22 28 28', 'M28 28 Q26 58 18 84', 'M46 26 L46 78 L64 68', 'M58 56 L66 74', 'M58 26 Q68 60 84 84']
        )
      ),
      n5('豆', 'dòu', ['礼器豆；豆类', 'stemmed vessel; bean'], 'pictograph', ['一', '口', '丷'], '瓜',
        ['甲骨文画的是一只带盘盖、圆腹、高柄与稳固底座的古代盛食礼器，后假借为豆类作物。', 'Oracle Bone 豆 drew a high-footed ritual serving dish — later borrowed to name beans and soybeans.'],
        make5Stages(
          ['M24 22 L76 22', 'M32 34 L68 34 L62 56 L38 56 Z', 'M50 56 L50 78', 'M24 78 L76 78'],
          ['M22 22 L78 22', 'M30 34 L70 34 L66 56 L34 56 Z', 'M36 62 L42 74 M64 62 L58 74', 'M18 78 L82 78'],
          ['M22 20 L78 20', 'M30 34 L70 34 L66 56 L34 56 Z', 'M36 62 L42 76 M64 62 L58 76', 'M16 80 L84 80'],
          ['M22 20 L78 20', 'M30 34 L70 34 L66 56 L34 56 Z', 'M36 62 L42 76 M64 62 L58 76', 'M16 80 L84 80'],
          ['M22 20 L78 20', 'M30 34 L70 34 L66 56 L34 56 Z', 'M36 62 L42 76 M64 62 L58 76', 'M16 80 L84 80']
        )
      ),
      n5('桑', 'sāng', ['桑树；桑梓', 'mulberry tree'], 'compound', ['又', '木'], '生',
        ['甲骨文画着枝繁叶茂的桑树「木」上多只巧手「又」采摘桑叶养蚕，尽显丝绸源头记忆。', 'Oracle Bone 桑 showed nimble hands (又) gathering tender mulberry leaves from a tree (木) to feed silkworms.'],
        make5Stages(
          ['M50 48 L50 86', 'M22 58 L78 58', 'M50 58 L24 82 M50 58 L76 82', 'M42 18 L58 18 L42 32 M44 22 L58 32', 'M22 36 L38 36 L22 50 M24 40 L38 50', 'M62 36 L78 36 L62 50 M64 40 L78 50'],
          ['M40 16 L60 16 L40 30 M42 20 L60 30', 'M22 34 L42 34 L22 48 M24 38 L42 48', 'M58 34 L78 34 L58 48 M60 38 L78 48', 'M18 58 L82 58', 'M50 50 L50 86', 'M50 58 L20 82 M50 58 L80 82'],
          ['M38 14 L60 14 L38 28 M42 18 L60 28', 'M20 34 L42 34 L20 48 M24 38 L42 48', 'M58 34 L80 34 L58 48 M62 38 L80 48', 'M18 58 L82 58', 'M50 50 L50 86', 'M50 58 Q34 72 18 82 M50 58 Q66 72 82 82'],
          ['M38 14 L60 14 L38 28 M42 18 L60 28', 'M20 34 L42 34 L20 48 M24 38 L42 48', 'M58 34 L80 34 L58 48 M62 38 L80 48', 'M18 58 L82 58', 'M50 50 L50 86', 'M50 58 Q34 72 18 82 M50 58 Q66 72 82 82'],
          ['M38 14 L60 14 L38 28 M42 18 L60 28', 'M20 34 L42 34 L20 48 M24 38 L42 48', 'M58 34 L80 34 L58 48 M62 38 L80 48', 'M18 58 L82 58', 'M50 50 L50 86', 'M50 58 Q34 72 18 82 M50 58 Q66 72 82 82']
        )
      ),
      n5('丰', 'fēng', ['丰收；繁茂', 'abundant; lush'], 'pictograph', ['三', '丨'], '生',
        ['甲骨文画着一根直立枝干上生出三层饱满茂盛的枝叶，象征丰盈富足与五谷丰登。', 'Oracle Bone 丰 drew three lush tiers of foliage bursting along a straight stalk — picturing abundance.'],
        make5Stages(
          ['M50 16 L50 86', 'M28 28 Q50 38 72 28', 'M24 46 Q50 56 76 46', 'M20 64 Q50 74 80 64'],
          ['M50 14 L50 86', 'M26 28 L74 28', 'M28 46 L72 46', 'M20 64 L80 64'],
          ['M50 14 L50 86', 'M24 28 L76 28', 'M28 46 L72 46', 'M18 64 L82 64'],
          ['M24 28 L76 28', 'M28 46 L72 46', 'M16 64 L84 64', 'M50 14 L50 86'],
          ['M24 28 L76 28', 'M28 46 L72 46', 'M16 64 L84 64', 'M50 14 L50 86']
        )
      ),
    ],
  },
];
