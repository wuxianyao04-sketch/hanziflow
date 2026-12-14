// 6 New Pictograph & Cultural Root Etymology Families (38 authentic 5-stage SVG evolutions)
// Brings total 60fps 5-stage library from 16 families (73 chars) -> 22 families (111 chars).

import { loc } from './helpers.mjs';

function bi(zh, en) {
  return loc([zh, en, en, en, en, en]);
}

const ERAS = {
  oracle: loc(['商代 · 约前1300年', 'Shang · c. 1300 BCE', 'Шан · ~1300 до н.э.', '商代・紀元前1300年頃', '상나라 · 약 BC 1300', 'ราชวงศ์ซาง · ~1300 ปีก่อน ค.ศ.']),
  bronze: loc(['西周 · 约前1000年', 'Zhou · c. 1000 BCE', 'Чжоу · ~1000 до н.э.', '西周・紀元前1000年頃', '서주 · 약 BC 1000', 'ราชวงศ์โจว · ~1000 ปีก่อน ค.ศ.']),
  seal: loc(['秦代 · 约前221年', 'Qin · c. 221 BCE', 'Цинь · ~221 до н.э.', '秦代・紀元前221年頃', '진나라 · 약 BC 221', 'ราชวงศ์ฉิน · ~221 ปีก่อน ค.ศ.']),
  clerical: loc(['汉代 · 约公元100年', 'Han · c. 100 CE', 'Хань · ~100 н.э.', '漢代・紀元100年頃', '한나라 · 약 AD 100', 'ราชวงศ์ฮั่น · ~ค.ศ. 100']),
  regular: loc(['魏晋至今 · 标准楷书', 'Modern Standard', 'Современный кайшу', '現代標準楷書', '현대 표준 해서', 'ตัวบรรจงมาตรฐานปัจจุบัน']),
};

function makeStages(oraclePaths, bronzePaths, sealPaths, clericalPaths, regularPaths, notes) {
  const defaultNotes = [
    ['商代甲骨文，生动保留物象轮廓', 'Shang Oracle Bone preserving vivid visual form'],
    ['西周金文，线条浑厚古朴', 'Western Zhou Bronze with fuller strokes'],
    ['秦代小篆，曲线对称匀称', 'Qin Small Seal with symmetric curves'],
    ['汉代隶书，化圆为方便于书写', 'Han Clerical straightening curves for speed'],
    ['现代标准楷书，结构端正清晰', 'Modern standard Regular script'],
  ];
  const n = notes ?? defaultNotes;
  return [
    { stage: 'oracle', era: ERAS.oracle, svgPaths: oraclePaths, strokeWidth: 4.5, note: bi(n[0][0], n[0][1]) },
    { stage: 'bronze', era: ERAS.bronze, svgPaths: bronzePaths, strokeWidth: 5.2, note: bi(n[1][0], n[1][1]) },
    { stage: 'seal', era: ERAS.seal, svgPaths: sealPaths, strokeWidth: 4.5, note: bi(n[2][0], n[2][1]) },
    { stage: 'clerical', era: ERAS.clerical, svgPaths: clericalPaths, strokeWidth: 5.0, note: bi(n[3][0], n[3][1]) },
    { stage: 'regular', era: ERAS.regular, svgPaths: regularPaths, strokeWidth: 5.0, note: bi(n[4][0], n[4][1]) },
  ];
}

export const PICTOGRAPH_ETYMOLOGY_FAMILIES = [
  // 1. Living Creatures & Zodiac Pictographs (9 chars)
  {
    id: 'family-creatures',
    rootComponent: '牛',
    category: 'life',
    title: bi('生灵瑞兽 · 象形活画', 'Living Creatures · Pictographs'),
    subtitle: bi('牛羊马虎龙、鱼鸟龟象——古人用寥寥几笔勾勒天地万物神韵', 'Ox, sheep, horse, tiger, dragon, fish, bird, tortoise & elephant — ancient wildlife in ink'),
    accentColor: '#264573',
    nodes: [
      {
        char: '牛',
        pinyin: 'niú',
        meaning: bi('耕牛；坚韧', 'ox; cattle'),
        formation: 'pictograph',
        components: ['牛'],
        story: bi(
          '甲骨文正面抓住了牛头与一对高高向上弯起的大牛角，两侧短笔为牛耳，极简传神。',
          'Oracle Bone 牛 captures the ox face-on with boldly upturned horns and side ears — minimalist mastery.'
        ),
        stages: makeStages(
          ['M50 28 L50 84', 'M24 20 Q36 46 50 42 Q64 46 76 20', 'M32 54 L68 54'],
          ['M50 24 L50 84', 'M22 22 Q36 44 50 42 Q64 44 78 22', 'M28 56 L72 56'],
          ['M50 20 L50 86', 'M24 28 Q38 42 50 42 Q62 42 76 28', 'M22 58 L78 58'],
          ['M34 22 Q28 38 22 48', 'M28 40 L74 40', 'M18 60 L82 60', 'M52 16 L52 86'],
          ['M34 22 Q28 38 22 48', 'M28 40 L74 40', 'M16 60 L84 60', 'M52 15 L52 86'],
          [
            ['正面勾勒双角弯弯的牛头', 'Front view of an ox with curved horns'],
            ['金文线条加粗，角形浑厚', 'Thicker Bronze lines with bold horns'],
            ['小篆双角对称收拢为横弧', 'Small Seal curves into symmetric arcs'],
            ['隶书左角化撇，两横分明', 'Clerical turns left horn into a crisp stroke'],
            ['现代标准楷书「牛」', 'Modern standard Regular script 牛'],
          ]
        ),
      },
      {
        char: '羊',
        pinyin: 'yáng',
        meaning: bi('绵羊；祥美', 'sheep; goat'),
        formation: 'pictograph',
        components: ['羊'],
        parentChar: '牛',
        story: bi(
          '甲骨文正面画着头顶双角对称下卷、面颊尖俏的温顺山羊，是美、善、祥、鲜的共同字源。',
          'Oracle Bone 羊 sketches a gentle sheep face with symmetric horns — root of 美 (beauty), 善 (kindness), and 祥 (lucky).'
        ),
        stages: makeStages(
          ['M26 24 Q38 14 50 32 Q62 14 74 24', 'M30 44 L70 44', 'M36 58 L64 58', 'M50 32 L50 84'],
          ['M28 20 Q40 16 50 32 Q60 16 72 20', 'M28 44 L72 44', 'M32 58 L68 58', 'M50 32 L50 84'],
          ['M30 18 Q42 26 50 34', 'M70 18 Q58 26 50 34', 'M26 44 L74 44', 'M28 58 L72 58', 'M50 34 L50 86'],
          ['M34 16 L44 28', 'M66 16 L56 28', 'M24 34 L76 34', 'M28 50 L72 50', 'M18 66 L82 66', 'M50 34 L50 86'],
          ['M34 16 L43 27', 'M66 16 L57 27', 'M24 34 L76 34', 'M28 50 L72 50', 'M18 66 L82 66', 'M50 34 L50 86']
        ),
      },
      {
        char: '马',
        pinyin: 'mǎ',
        meaning: bi('骏马；驰骋', 'horse; steed'),
        formation: 'pictograph',
        components: ['马'],
        parentChar: '牛',
        story: bi(
          '甲骨文侧绘昂首长鬃、四蹄奔腾的骏马；繁体「馬」四点如马蹄，简体「马」凝练为疾驰剪影。',
          'Oracle Bone 马 drew a galloping steed with flowing mane and four hooves; modern simplified 马 distills it into three swift strokes.'
        ),
        stages: makeStages(
          ['M30 20 Q50 14 66 26 L62 46 Q52 44 36 46 Z', 'M36 24 L26 36 M34 34 L24 44', 'M36 46 L32 78', 'M58 46 L66 78', 'M66 42 Q78 52 76 74'],
          ['M28 20 L66 20 L64 48 L30 48 Z', 'M34 30 L64 30 M34 39 L64 39', 'M30 48 L26 80 M44 48 L44 80 M58 48 L60 80', 'M64 48 Q78 58 74 80'],
          ['M28 18 L66 18 L66 52 L28 52 Z', 'M28 30 L64 30 M28 41 L64 41', 'M24 64 L30 78 M40 64 L44 78 M56 64 L58 78 M70 64 L76 78'],
          ['M28 20 L68 20 L64 46', 'M32 20 L28 54 L76 54 Q74 78 64 82 L54 76', 'M20 70 L80 70'],
          ['M28 20 L68 20 L62 46', 'M32 22 L26 52 L76 52 Q72 80 62 84 L52 78', 'M18 68 L74 68']
        ),
      },
      {
        char: '虎',
        pinyin: 'hǔ',
        meaning: bi('老虎；威严', 'tiger'),
        formation: 'pictograph',
        components: ['虍', '几'],
        parentChar: '牛',
        story: bi(
          '甲骨文侧画张开大口、身披斑斓虎纹、长尾上卷的猛虎，上部保留了威风凛凛的虎头与条纹「虍」。',
          'Oracle Bone 虎 sketched a striped tiger with open jaws and curling tail — its top strokes became radical 虍.'
        ),
        stages: makeStages(
          ['M30 22 Q50 12 72 24', 'M34 26 L56 36 L34 46', 'M52 36 Q66 52 54 74 Q42 84 26 78', 'M56 48 L70 46 M54 60 L68 60'],
          ['M50 14 L50 32 M50 22 L68 22', 'M28 32 L74 32 L68 42', 'M30 32 Q28 60 18 82', 'M36 48 L66 44', 'M44 36 L44 58 L68 58', 'M42 62 Q38 78 28 86', 'M56 60 L56 80 Q56 86 78 86 L78 76'],
          ['M50 14 L50 30 M50 22 L70 22', 'M26 30 L76 30 L70 40', 'M28 30 Q26 60 18 82', 'M34 46 L66 42', 'M44 34 L44 56 L68 56', 'M42 60 Q38 76 28 84', 'M56 58 L56 80 Q56 86 78 86 L78 76'],
          ['M50 14 L50 30 M50 21 L72 21', 'M26 30 L76 30 L70 40', 'M28 30 Q26 60 18 84', 'M34 46 L68 42', 'M44 34 L44 54 L68 54', 'M44 60 Q38 76 28 85', 'M56 58 L56 80 Q56 85 78 85 L78 74'],
          ['M50 14 L50 30 M50 21 L72 21', 'M26 30 L76 30 L70 40', 'M28 30 Q26 60 18 84', 'M34 46 L68 42', 'M44 34 L44 54 L68 54', 'M44 60 Q38 76 28 85', 'M56 58 L56 80 Q56 85 78 85 L78 74']
        ),
      },
      {
        char: '龙',
        pinyin: 'lóng',
        meaning: bi('神龙；祥瑞', 'dragon'),
        formation: 'pictograph',
        components: ['龙'],
        parentChar: '虎',
        story: bi(
          '甲骨文描绘头戴华冠、长躯蜿蜒腾飞的中华神龙；现代简化字「龙」由草书潇洒行笔演化而来，依旧气韵飞动。',
          'Oracle Bone 龙 curled like a crowned sky serpent; simplified 龙 comes from flowing cursive calligraphy, preserving its soaring sweep.'
        ),
        stages: makeStages(
          ['M36 16 L54 16 M45 16 L45 28', 'M34 28 Q58 26 56 44 Q54 58 34 62 Q22 66 28 80 Q44 90 76 76'],
          ['M34 16 L56 16 M45 16 L45 28', 'M30 28 L60 28 Q60 48 44 54 Q26 62 32 78 Q50 88 78 74'],
          ['M24 22 L46 22 M35 16 L35 34', 'M22 36 L48 36 L44 82 L26 82 Z', 'M56 18 L56 78 Q56 86 78 84', 'M56 34 L76 34 M56 52 L76 52 M56 68 L76 68'],
          ['M20 40 L80 40', 'M48 16 Q42 54 20 84', 'M50 40 L50 76 Q50 86 78 86 L82 72', 'M70 50 Q58 66 44 76', 'M66 20 L76 30'],
          ['M18 40 L80 40', 'M48 15 Q42 56 18 84', 'M50 38 L50 76 Q50 86 78 86 L82 72', 'M70 50 Q58 66 44 76', 'M64 18 L74 28']
        ),
      },
      {
        char: '鱼',
        pinyin: 'yú',
        meaning: bi('游鱼；年年有余', 'fish'),
        formation: 'pictograph',
        components: ['鱼'],
        parentChar: '龙',
        story: bi(
          '甲骨文竖绘尖头、鳞纹鱼身与舒展尾鳍的游鱼；楷书将鱼尾凝练为一横，构成“年年有余”的吉祥图腾。',
          'Oracle Bone 鱼 drew a leaping fish from snout and scales to fanned tail — streamlined into a clean horizontal base in modern 鱼.'
        ),
        stages: makeStages(
          ['M50 14 L34 32 L66 32 Z', 'M34 32 Q26 52 38 68 L62 68 Q74 52 66 32', 'M36 46 L64 46 M50 32 L50 68', 'M38 68 L26 84 M62 68 L74 84'],
          ['M46 14 Q36 24 30 34 L68 34 Q62 24 52 14', 'M30 34 L70 34 L66 68 L34 68 Z', 'M32 50 L68 50 M50 34 L50 68', 'M34 68 L24 84 M66 68 L76 84'],
          ['M44 14 L28 32 L68 32 L56 18', 'M28 36 L72 36 L68 68 L32 68 Z', 'M30 52 L70 52 M50 36 L50 68', 'M24 80 L34 80 M44 80 L54 80 M64 80 L76 80'],
          ['M44 14 Q36 26 24 36', 'M40 22 L62 22 L52 36', 'M28 38 L72 38 L68 68 L32 68 Z', 'M30 53 L70 53 M50 38 L50 68', 'M18 82 L82 82'],
          ['M44 14 Q36 26 24 36', 'M40 22 L62 22 L52 36', 'M28 38 L72 38 L68 68 L32 68 Z', 'M30 53 L70 53 M50 38 L50 68', 'M18 82 L82 82']
        ),
      },
      {
        char: '鸟',
        pinyin: 'niǎo',
        meaning: bi('飞鸟；灵动', 'bird'),
        formation: 'pictograph',
        components: ['鸟'],
        parentChar: '鱼',
        story: bi(
          '甲骨文活灵活现勾勒出顶着羽冠、圆眼尖喙、栖息枝头的小鸟；中间一点正是灵动的鸟眼，底部一横犹如树枝。',
          'Oracle Bone 鸟 sketches a perched bird with crest and tail — the tiny inner dot is its bright eye, and the bottom stroke its branch.'
        ),
        stages: makeStages(
          ['M48 14 Q36 22 34 36 Q34 52 56 54 Q70 54 70 40 Q68 24 48 14', 'M46 28 L49 31', 'M56 54 Q66 68 74 82', 'M42 54 L36 74 M24 76 L54 76'],
          ['M46 14 L36 26 L36 52 L66 52 L66 26 L46 26', 'M46 36 L52 38', 'M36 52 L74 52 Q74 74 62 82 L52 76', 'M24 72 L62 72'],
          ['M46 14 L34 26 L34 54 L66 54 L66 26 L34 26', 'M44 38 L56 38', 'M34 54 L76 54 Q74 78 64 84 L54 78', 'M20 72 L64 72'],
          ['M46 14 L38 24', 'M32 24 L66 24 L62 46', 'M46 34 L52 38', 'M32 24 L32 58 L76 58 Q72 80 62 84 L52 78', 'M18 70 L64 70'],
          ['M46 14 L38 24', 'M32 24 L66 24 L62 46', 'M46 34 L52 38', 'M32 24 L32 58 L76 58 Q72 80 62 84 L52 78', 'M18 70 L64 70']
        ),
      },
      {
        char: '龟',
        pinyin: 'guī',
        meaning: bi('灵龟；长寿', 'tortoise; turtle'),
        formation: 'pictograph',
        components: ['⺈', '电'],
        parentChar: '鱼',
        story: bi(
          '甲骨文细绘乌龟昂首、格纹硬甲与短尾；三千年前的甲骨文正是刻在龟甲之上，让华夏文明得以穿越时空。',
          'Oracle Bone 龟 drew the head, patterned shell, and tail of the tortoise — the very shells on which Shang scribes carved Oracle Bone script.'
        ),
        stages: makeStages(
          ['M46 14 Q36 22 46 32 Q58 22 46 14', 'M28 34 Q24 56 36 74 L64 74 Q74 56 70 34 Z', 'M32 54 L68 54 M50 34 L50 74', 'M50 74 Q64 86 78 82'],
          ['M44 14 L32 30 L64 30 L52 16', 'M28 34 L70 34 L66 72 L32 72 Z', 'M30 52 L68 52 M50 34 L50 72', 'M50 72 Q58 84 78 84 L78 74'],
          ['M44 14 L28 30 L64 30 L52 20', 'M28 36 L70 36 L66 72 L32 72 Z', 'M30 54 L68 54 M50 36 L50 74', 'M50 72 Q54 84 78 84 L78 72'],
          ['M42 14 Q34 26 24 34', 'M38 22 L62 22 L52 36', 'M28 38 L70 38 L66 70 L32 70 Z', 'M30 54 L68 54', 'M50 38 L50 78 Q50 86 78 86 L80 72'],
          ['M42 14 Q34 26 24 34', 'M38 22 L62 22 L52 36', 'M28 38 L70 38 L66 70 L32 70 Z', 'M30 54 L68 54', 'M50 38 L50 78 Q50 86 78 86 L80 72']
        ),
      },
      {
        char: '象',
        pinyin: 'xiàng',
        meaning: bi('大象；象形', 'elephant; image'),
        formation: 'pictograph',
        components: ['⺈', '豕'],
        parentChar: '虎',
        story: bi(
          '甲骨文传神勾勒长鼻高扬、厚背健腿的大象侧影；汉字六书之首「象形」正借此字命名。',
          'Oracle Bone 象 sketched a long upturned trunk and sturdy legs — lending its name to 象形 (pictograph), the first method of Hanzi creation.'
        ),
        stages: makeStages(
          ['M28 16 Q18 28 34 34 L58 34', 'M34 34 Q70 36 68 58 Q66 74 52 78', 'M42 52 L28 76 M52 58 L38 82', 'M58 58 L74 80'],
          ['M44 14 L28 28 L64 28 L52 16', 'M28 32 L72 32 L68 48 L32 48 Z', 'M50 32 L50 48', 'M46 48 Q64 64 52 84 L42 78', 'M46 56 L26 70 M50 64 L26 82', 'M58 60 L78 80'],
          ['M44 14 L28 28 L64 28 L52 18', 'M26 32 L74 32 L70 48 L30 48 Z', 'M50 32 L50 48', 'M46 48 Q62 66 52 84 L42 78', 'M46 56 L24 70 M50 64 L24 82', 'M58 60 L78 80'],
          ['M42 14 Q34 24 24 30', 'M38 20 L62 20 L52 32', 'M26 32 L74 32 L70 48 L30 48 Z', 'M50 32 L50 48', 'M46 48 Q60 66 52 85 L42 78', 'M44 56 L24 68 M48 64 L22 82', 'M68 52 L54 62 M54 62 L80 82'],
          ['M42 14 Q34 24 24 30', 'M38 20 L62 20 L52 32', 'M26 32 L74 32 L70 48 L30 48 Z', 'M50 32 L50 48', 'M46 48 Q60 66 52 85 L42 78', 'M44 56 L24 68 M48 64 L22 82', 'M68 52 L54 62 M54 62 L80 82']
        ),
      },
    ],
  },

  // 2. Ancient Vessels, Vehicles & Tools (7 chars)
  {
    id: 'family-vessels',
    rootComponent: '车',
    category: 'object',
    title: bi('舟车器物 · 造物匠心', 'Chariots, Boats & Ancient Vessels'),
    subtitle: bi('车、舟、弓、册、井、鼎、壶——三千年前的交通与生活器物浓缩成方寸汉字', 'Chariot, boat, bow, bamboo scroll, well, tripod & pitcher — ancient inventions preserved in script'),
    accentColor: '#6D4C3D',
    nodes: [
      {
        char: '车',
        pinyin: 'chē',
        meaning: bi('车舆；车辆', 'vehicle; chariot'),
        formation: 'pictograph',
        components: ['车'],
        story: bi(
          '甲骨文俯瞰画出双轮马车的车厢、长轴与两只车轮；简体「车」四笔利落凝练，贯通古今交通。',
          'Oracle Bone 车 gave a bird’s-eye view of a two-wheeled chariot and axle — streamlined cleanly into four strokes today.'
        ),
        stages: makeStages(
          ['M18 34 L18 68', 'M82 34 L82 68', 'M18 50 L82 50', 'M36 38 L64 38 L64 62 L36 62 Z', 'M50 16 L50 84'],
          ['M24 20 L76 20', 'M30 34 L70 34 L70 62 L30 62 Z', 'M22 76 L78 76', 'M50 14 L50 86'],
          ['M22 22 L78 22', 'M28 34 L72 34 L72 62 L28 62 Z', 'M20 76 L80 76', 'M50 14 L50 86'],
          ['M22 28 L78 28', 'M42 16 L26 52 L72 52', 'M18 68 L82 68', 'M50 32 L50 86'],
          ['M22 28 L78 28', 'M42 16 L26 52 L72 52', 'M18 68 L82 68', 'M50 32 L50 86']
        ),
      },
      {
        char: '舟',
        pinyin: 'zhōu',
        meaning: bi('小舟；龙舟', 'boat; skiff'),
        formation: 'pictograph',
        components: ['舟'],
        parentChar: '车',
        story: bi(
          '甲骨文俯视勾勒两头微翘、中间带有船舱横板的木舟，作左偏旁衍生出船、航、舰等所有舟行汉字。',
          'Oracle Bone 舟 sketches a wooden skiff with cross-planks from above — root radical for 船 (ship) and 航 (sail).'
        ),
        stages: makeStages(
          ['M36 16 Q26 50 36 84', 'M64 16 Q74 50 64 84', 'M34 34 L66 34', 'M34 54 L66 54', 'M36 72 L64 72'],
          ['M36 18 Q30 52 34 84', 'M36 20 L64 20 Q68 54 62 84', 'M34 40 L66 40', 'M34 62 L64 62'],
          ['M48 14 L38 26', 'M34 26 L34 64 Q32 78 24 86', 'M34 26 L66 26 L66 84 L56 78', 'M20 54 L80 54', 'M46 38 L52 44 M46 64 L52 70'],
          ['M48 14 L40 24', 'M34 24 L34 64 Q32 78 24 86', 'M34 24 L66 24 L66 84 L56 78', 'M18 54 L82 54', 'M46 36 L52 42 M46 64 L52 70'],
          ['M48 14 L40 24', 'M34 24 L34 64 Q32 78 24 86', 'M34 24 L66 24 L66 84 L56 78', 'M18 54 L82 54', 'M46 36 L52 42 M46 64 L52 70']
        ),
      },
      {
        char: '弓',
        pinyin: 'gōng',
        meaning: bi('长弓；张弛', 'bow; arch'),
        formation: 'pictograph',
        components: ['弓'],
        parentChar: '车',
        story: bi(
          '甲骨文仅用一根曲折蓄力的线条勾勒双弧长弓，优雅呈现“一张一弛，文武之道”的平衡美学。',
          'Oracle Bone 弓 traces a double-curved wooden bow — inspiring China’s proverb on tension and rest (一张一弛).'
        ),
        stages: makeStages(
          ['M36 16 Q66 26 44 46 Q68 62 34 84'],
          ['M32 18 L66 18 Q58 34 36 42 Q68 54 60 82 L44 82'],
          ['M28 18 L70 18 L70 36 L30 36 L30 54 L72 54 Q68 82 56 86 L44 80'],
          ['M28 18 L70 18 L66 36 L30 36 L26 54 L72 54 Q66 82 56 86 L44 80'],
          ['M28 18 L70 18 L66 36 L30 36 L26 54 L72 54 Q66 82 56 86 L44 80']
        ),
      },
      {
        char: '册',
        pinyin: 'cè',
        meaning: bi('竹简；书册', 'bamboo scroll; volume'),
        formation: 'pictograph',
        components: ['册'],
        parentChar: '弓',
        story: bi(
          '甲骨文画出几根竖直竹片与横穿其间的牛皮编绳，正是造纸术发明前中国最早的书籍模样。',
          'Oracle Bone 册 draws vertical bamboo slips bound by a leather cord — China’s earliest books before paper.'
        ),
        stages: makeStages(
          ['M26 20 L26 80', 'M42 16 L42 84', 'M58 18 L58 82', 'M74 22 L74 78', 'M18 46 Q50 56 82 46'],
          ['M26 22 L26 82', 'M26 22 L48 22 L48 82', 'M54 22 L76 22 L76 82', 'M54 22 L54 82', 'M16 52 L84 52'],
          ['M24 22 L24 82', 'M24 22 L46 22 L46 82', 'M54 22 L76 22 L76 82', 'M54 22 L54 82', 'M16 52 L84 52'],
          ['M24 22 L24 64 Q22 76 16 84', 'M24 22 L46 22 L46 82', 'M52 22 L52 82', 'M52 22 L76 22 L76 82 L68 78', 'M16 52 L84 52'],
          ['M24 22 L24 64 Q22 76 16 84', 'M24 22 L46 22 L46 82', 'M52 22 L52 82', 'M52 22 L76 22 L76 82 L68 78', 'M16 52 L84 52']
        ),
      },
      {
        char: '井',
        pinyin: 'jǐng',
        meaning: bi('水井；井然', 'water well; orderly'),
        formation: 'pictograph',
        components: ['井'],
        parentChar: '册',
        story: bi(
          '甲骨文俯视画着四根交叉卡紧的方形木头井栏，极简四笔定格了古代村落取水聚居的核心地标。',
          'Oracle Bone 井 offers a bird’s-eye view of four interlocking wooden beams framing a village well.'
        ),
        stages: makeStages(
          ['M20 34 L80 34', 'M20 66 L80 66', 'M34 20 L34 80', 'M66 20 L66 80'],
          ['M20 34 L80 34', 'M18 64 L82 64', 'M36 18 L36 82', 'M64 18 L64 82'],
          ['M20 36 L80 36', 'M18 62 L82 62', 'M36 18 L36 82', 'M64 18 L64 82'],
          ['M22 36 L78 36', 'M16 60 L84 60', 'M38 18 L38 56 Q36 74 22 86', 'M64 16 L64 86'],
          ['M22 36 L78 36', 'M16 60 L84 60', 'M38 18 L38 56 Q36 74 22 86', 'M64 16 L64 86']
        ),
      },
      {
        char: '鼎',
        pinyin: 'dǐng',
        meaning: bi('青铜鼎；诚信', 'bronze tripod cauldron'),
        formation: 'pictograph',
        components: ['目', '片'],
        parentChar: '井',
        story: bi(
          '甲骨文精确勾勒双耳、圆腹、三足鼎立的青铜重器轮廓，成为中华礼乐文明与“一言九鼎”的象征。',
          'Oracle Bone 鼎 outlines a twin-handled, three-legged ritual bronze cauldron — symbol of dignity and solemn trust.'
        ),
        stages: makeStages(
          ['M28 18 Q28 30 38 30', 'M72 18 Q72 30 62 30', 'M28 30 Q26 60 50 62 Q74 60 72 30 Z', 'M34 60 L26 84', 'M50 62 L50 84', 'M66 60 L74 84'],
          ['M30 16 L70 16 L70 50 L30 50 Z', 'M30 28 L70 28 M30 39 L70 39', 'M22 60 L44 60 M36 52 L36 84', 'M56 60 L78 60 M64 52 L64 84'],
          ['M32 16 L68 16 L68 48 L32 48 Z', 'M32 27 L68 27 M32 37 L68 37', 'M20 58 L44 58 M38 50 L38 84', 'M56 58 L80 58 M62 50 L62 84'],
          ['M32 16 L68 16 L68 48 L32 48 Z', 'M32 27 L68 27 M32 37 L68 37', 'M22 56 L22 68 L44 68 M38 52 L38 84', 'M56 54 L78 54 L78 68 L56 68 M62 52 L62 84'],
          ['M32 16 L68 16 L68 48 L32 48 Z', 'M32 27 L68 27 M32 37 L68 37', 'M22 56 L22 68 L44 68 M38 52 L38 84', 'M56 54 L78 54 L78 68 L56 68 M62 52 L62 84']
        ),
      },
      {
        char: '壶',
        pinyin: 'hú',
        meaning: bi('茶壶；酒壶', 'pitcher; teapot'),
        formation: 'pictograph',
        components: ['士', '冖', '业'],
        parentChar: '鼎',
        story: bi(
          '甲骨文对称画出一只带盖、细颈、圆腹的古代青铜或陶制大壶，盛满中华茶酒待客的温热气息。',
          'Oracle Bone 壶 symmetrically outlines a lidded, round-bellied ceremonial pitcher for wine and hot tea.'
        ),
        stages: makeStages(
          ['M34 18 L66 18', 'M42 18 L42 36 M58 18 L58 36', 'M32 36 Q20 58 32 82 L68 82 Q80 58 68 36 Z'],
          ['M26 22 L74 22', 'M50 14 L50 32', 'M24 36 L76 36 L76 48', 'M30 48 L70 48 L66 82 L34 82 Z'],
          ['M24 22 L76 22', 'M50 14 L50 32', 'M22 36 L78 36 L76 48', 'M32 48 L68 48 L68 82 L32 82 Z', 'M44 52 L44 82 M56 52 L56 82'],
          ['M24 22 L76 22 M50 14 L50 32 M32 32 L68 32', 'M20 42 L80 42 L76 52', 'M42 52 L42 82 M58 52 L58 82', 'M28 60 L36 74 M72 60 L64 74', 'M20 82 L80 82'],
          ['M24 22 L76 22 M50 14 L50 32 M32 32 L68 32', 'M20 42 L80 42 L76 52', 'M42 52 L42 82 M58 52 L58 82', 'M28 60 L36 74 M72 60 L64 74', 'M20 82 L80 82']
        ),
      },
    ],
  },

  // 3. Bamboo, Grain, Silk, Clothing & Jade (6 chars)
  {
    id: 'family-silk-grain',
    rootComponent: '玉',
    category: 'plant',
    title: bi('丝竹美玉 · 衣食礼乐', 'Jade, Silk, Bamboo & Grain'),
    subtitle: bi('玉、竹、禾、米、丝、衣——中华衣食住行与君子审美最优雅的六个象形母字', 'Jade, bamboo, grain, rice, silk & robe — six foundational roots of Chinese aesthetics and daily life'),
    accentColor: '#1F4E43',
    nodes: [
      {
        char: '玉',
        pinyin: 'yù',
        meaning: bi('美玉；品德', 'jade; virtue'),
        formation: 'pictograph',
        components: ['王', '丶'],
        story: bi(
          '甲骨文像一根丝绳串联起三块温润玉佩；后人为与「王」区分，在右下方添上一点定型为「玉」。',
          'Oracle Bone 玉 depicted three jade discs strung on a silk cord; a dot was added at the lower right to distinguish it from 王.'
        ),
        stages: makeStages(
          ['M50 16 L50 84', 'M26 24 L74 24', 'M26 50 L74 50', 'M26 76 L74 76'],
          ['M50 18 L50 82', 'M24 24 L76 24', 'M26 50 L74 50', 'M22 78 L78 78'],
          ['M50 18 L50 82', 'M24 22 L76 22', 'M26 50 L74 50', 'M20 80 L80 80', 'M64 60 L72 68'],
          ['M24 22 L76 22', 'M28 50 L72 50', 'M18 80 L82 80', 'M50 22 L50 80', 'M64 60 L74 70'],
          ['M24 22 L76 22', 'M28 50 L72 50', 'M18 80 L82 80', 'M50 22 L50 80', 'M64 60 L74 70']
        ),
      },
      {
        char: '竹',
        pinyin: 'zhú',
        meaning: bi('竹子；气节', 'bamboo'),
        formation: 'pictograph',
        components: ['竹'],
        parentChar: '玉',
        story: bi(
          '甲骨文活灵活现画出两根带下垂竹叶的细长竹枝；作上偏旁化作竹字头「⺮」，派生出笔、简、笑、策等字。',
          'Oracle Bone 竹 drew two slender stalks with drooping leaves; as top radical ⺮ it builds brush (笔), smile (笑), and strategy (策).'
        ),
        stages: makeStages(
          ['M32 22 L32 82', 'M18 36 L32 22 L44 36', 'M68 22 L68 82', 'M56 36 L68 22 L82 36'],
          ['M32 20 L32 82', 'M18 38 L32 24 L46 38', 'M68 20 L68 82', 'M54 38 L68 24 L82 38'],
          ['M32 20 L32 82', 'M18 34 Q28 24 44 32', 'M68 20 L68 82', 'M56 34 Q68 24 82 32'],
          ['M28 18 Q24 34 16 46', 'M24 34 L46 34', 'M34 34 L34 82', 'M62 18 Q58 34 52 44', 'M58 34 L84 34', 'M72 34 L72 84 L62 78'],
          ['M28 18 Q24 34 16 46', 'M24 34 L46 34', 'M34 34 L34 82', 'M62 18 Q58 34 52 44', 'M58 34 L84 34', 'M72 34 L72 84 L62 78']
        ),
      },
      {
        char: '禾',
        pinyin: 'hé',
        meaning: bi('禾苗；谷物', 'grain plant'),
        formation: 'pictograph',
        components: ['禾'],
        parentChar: '竹',
        story: bi(
          '甲骨文在「木」的顶端添上一撇弯曲下垂的沉甸甸谷穗，一眼区分野树「木」与成熟庄稼「禾」。',
          'Oracle Bone 禾 adds a heavy drooping ear of grain atop 木 — instantly distinguishing grain crops from wild trees.'
        ),
        stages: makeStages(
          ['M50 26 Q38 14 26 24', 'M50 26 L50 84', 'M28 48 L72 48', 'M50 50 L26 78', 'M50 50 L74 78'],
          ['M66 16 Q48 22 30 28', 'M50 26 L50 84', 'M24 46 L76 46', 'M50 48 L22 78', 'M50 48 L78 78'],
          ['M68 16 Q48 24 26 30', 'M50 26 L50 86', 'M22 48 L78 48', 'M50 48 Q36 66 20 80', 'M50 48 Q64 66 80 80'],
          ['M68 16 Q48 24 26 28', 'M18 46 L82 46', 'M50 24 L50 86', 'M50 46 Q36 66 18 80', 'M50 46 Q64 66 82 80'],
          ['M68 16 Q48 24 26 28', 'M18 46 L82 46', 'M50 24 L50 86', 'M50 46 Q36 66 18 80', 'M50 46 Q64 66 82 80']
        ),
      },
      {
        char: '米',
        pinyin: 'mǐ',
        meaning: bi('大米；稻粒', 'rice; grain'),
        formation: 'pictograph',
        components: ['米'],
        parentChar: '禾',
        story: bi(
          '甲骨文画着一横分隔上下六颗晶莹饱满的稻谷粒，象征脱壳筛净后的粒粒白米。',
          'Oracle Bone 米 scattered plump husked rice grains symmetrically around a separator — celebrating China’s 7,000-year rice heritage.'
        ),
        stages: makeStages(
          ['M22 50 L78 50', 'M34 26 L38 36', 'M50 22 L50 36', 'M66 26 L62 36', 'M34 74 L38 64', 'M50 78 L50 64', 'M66 74 L62 64'],
          ['M20 50 L80 50', 'M50 18 L50 82', 'M30 26 L38 38', 'M70 26 L62 38', 'M38 62 L26 78', 'M62 62 L74 78'],
          ['M20 50 L80 50', 'M50 16 L50 84', 'M28 24 L38 38', 'M72 24 L62 38', 'M46 52 Q32 68 20 80', 'M54 52 Q68 68 80 80'],
          ['M28 24 L38 36', 'M72 24 L62 36', 'M18 48 L82 48', 'M50 16 L50 86', 'M50 48 Q34 68 18 80', 'M50 48 Q66 68 82 80'],
          ['M28 24 L38 36', 'M72 24 L62 36', 'M18 48 L82 48', 'M50 16 L50 86', 'M50 48 Q34 68 18 80', 'M50 48 Q66 68 82 80']
        ),
      },
      {
        char: '丝',
        pinyin: 'sī',
        meaning: bi('蚕丝；丝绸', 'silk; thread'),
        formation: 'pictograph',
        components: ['纟', '纟'],
        parentChar: '玉',
        story: bi(
          '甲骨文并排画出两束缠绕光洁的蚕丝线团，简化为偏旁「纟」后撑起红绿紫素绸纸等半壁美学汉字。',
          'Oracle Bone 丝 drew two twisted skeins of fine silk — its side radical 纟 anchors textiles, paper, and traditional color names.'
        ),
        stages: makeStages(
          ['M30 20 Q18 32 30 42 Q42 52 30 62', 'M30 62 L24 80 M30 62 L36 80', 'M70 20 Q58 32 70 42 Q82 52 70 62', 'M70 62 L64 80 M70 62 L76 80'],
          ['M30 18 Q18 30 30 42 Q18 54 30 64', 'M22 76 L38 76', 'M70 18 Q58 30 70 42 Q58 54 70 64', 'M62 76 L78 76'],
          ['M30 18 L20 40 L38 38 L20 62 L40 58', 'M68 18 L58 40 L76 38 L58 62 L78 58', 'M18 78 L82 78'],
          ['M32 20 L20 44 L40 42', 'M42 32 L22 64 L44 60', 'M68 20 L56 44 L76 42', 'M78 32 L58 64 L80 60', 'M16 78 L84 78'],
          ['M32 20 L20 44 L40 42', 'M42 32 L22 64 L44 60', 'M68 20 L56 44 L76 42', 'M78 32 L58 64 L80 60', 'M16 78 L84 78']
        ),
      },
      {
        char: '衣',
        pinyin: 'yī',
        meaning: bi('衣裳；服饰', 'clothing; robe'),
        formation: 'pictograph',
        components: ['衣'],
        parentChar: '丝',
        story: bi(
          '甲骨文传神勾勒出古代交领右衽长袍的衣领、双袖与宽大下摆，是衣字旁「衤」的源头。',
          'Oracle Bone 衣 sketched the overlapping collar, wide sleeves, and flowing hem of an ancient robe.'
        ),
        stages: makeStages(
          ['M50 18 L30 34 M50 18 L70 34', 'M30 34 L22 52', 'M70 34 L78 52', 'M38 38 L34 80 M62 38 L66 80'],
          ['M50 16 L50 28', 'M22 30 L78 30', 'M50 30 Q36 52 20 68', 'M38 48 L38 82 L54 72', 'M74 42 L56 54 L80 82'],
          ['M48 16 L54 26', 'M20 32 L80 32', 'M48 32 Q36 54 18 68', 'M38 48 L38 82 L54 72', 'M74 44 L56 56 L82 82'],
          ['M48 14 L54 24', 'M18 32 L82 32', 'M48 32 Q36 54 18 68', 'M38 48 L38 84 L56 72', 'M74 44 L56 56', 'M50 48 Q64 68 82 84'],
          ['M48 14 L54 24', 'M18 32 L82 32', 'M48 32 Q36 54 18 68', 'M38 48 L38 84 L56 72', 'M74 44 L56 56', 'M50 48 Q64 68 82 84']
        ),
      },
    ],
  },

  // 4. Senses, Lineage & Righteous Action (6 chars)
  {
    id: 'family-body-virtue',
    rootComponent: '耳',
    category: 'human',
    title: bi('耳足君子 · 止戈为武', 'Senses, Childhood & Noble Action'),
    subtitle: bi('耳、足、子、王、正、武——由人体感官与步履延伸出的礼乐与和平哲思', 'Ear, foot, child, king, upright & martial peace — from human anatomy to ethics'),
    accentColor: '#A83324',
    nodes: [
      {
        char: '耳',
        pinyin: 'ěr',
        meaning: bi('耳朵；倾听', 'ear; listen'),
        formation: 'pictograph',
        components: ['耳'],
        story: bi(
          '甲骨文准确画出人耳外廓与耳轮褶皱的侧面形态，衍生出聪、闻、联等听觉与沟通汉字。',
          'Oracle Bone 耳 traced the curved outline of a human ear — root of 闻 (hear) and 聪 (perceptive/smart).'
        ),
        stages: makeStages(
          ['M36 18 Q72 20 68 50 Q64 80 34 78', 'M36 18 Q44 48 34 78', 'M44 42 Q56 46 44 54'],
          ['M28 20 L74 20', 'M36 20 L36 74', 'M64 20 L64 84', 'M36 42 L64 42', 'M36 58 L64 58', 'M24 76 L64 68'],
          ['M24 20 L78 20', 'M34 20 L34 74', 'M66 20 L66 86', 'M34 40 L66 40', 'M34 56 L66 56', 'M20 76 L66 68'],
          ['M22 20 L80 20', 'M34 20 L34 72', 'M66 20 L66 86', 'M34 40 L66 40', 'M34 56 L66 56', 'M18 76 L66 68'],
          ['M22 20 L80 20', 'M34 20 L34 72', 'M66 20 L66 86', 'M34 40 L66 40', 'M34 56 L66 56', 'M18 76 L66 68']
        ),
      },
      {
        char: '足',
        pinyin: 'zú',
        meaning: bi('脚部；知足', 'foot; sufficient'),
        formation: 'pictograph',
        components: ['口', '止'],
        parentChar: '耳',
        story: bi(
          '上部像膝盖小腿（楷化为「口」），下部「止」本是脚掌象形，既表双足行走，也引申为「知足常乐」。',
          'Knee/leg above footprint (止) — evolving from the human foot into “ample” and “contentment” (知足).'
        ),
        stages: makeStages(
          ['M38 18 Q50 12 62 18 Q62 34 50 38 Q38 34 38 18 Z', 'M50 38 L50 76', 'M32 54 L32 76 L68 76', 'M50 56 L68 56'],
          ['M34 18 L66 18 L64 40 L36 40 Z', 'M50 40 L50 76', 'M50 58 L70 58', 'M34 52 Q30 70 20 84', 'M34 62 Q52 74 80 84'],
          ['M32 18 L68 18 L64 40 L36 40 Z', 'M50 40 L50 74', 'M50 58 L72 58', 'M34 50 Q28 70 18 84', 'M34 62 Q52 74 82 84'],
          ['M32 18 L68 18 L64 40 L36 40 Z', 'M50 40 L50 74', 'M50 58 L72 58', 'M34 50 Q28 70 18 84', 'M34 62 Q54 76 82 84'],
          ['M32 18 L68 18 L64 40 L36 40 Z', 'M50 40 L50 74', 'M50 58 L72 58', 'M34 50 Q28 70 18 84', 'M34 62 Q54 76 82 84']
        ),
      },
      {
        char: '子',
        pinyin: 'zǐ',
        meaning: bi('孩童；君子', 'child; master'),
        formation: 'pictograph',
        components: ['子'],
        parentChar: '耳',
        story: bi(
          '甲骨文画出圆圆小脑袋、挥舞双臂、下身裹在襁褓里的可爱婴儿，后亦成为孔子、老子与君子的尊称。',
          'Oracle Bone 子 sketches a swaddled baby waving its arms — later also honoring great sages like Confucius (孔子) and Laozi (老子).'
        ),
        stages: makeStages(
          ['M50 18 C60 18 62 32 50 34 C38 32 40 18 50 18 Z', 'M24 38 Q50 50 76 38', 'M50 34 L50 84'],
          ['M34 20 L66 20 L50 38', 'M50 38 L50 82 L40 76', 'M20 50 L80 50'],
          ['M30 20 L68 20 L50 40', 'M50 40 L50 84 L38 78', 'M18 52 L82 52'],
          ['M28 20 L68 20 L50 38', 'M50 38 Q54 64 50 84 L38 78', 'M16 54 L84 54'],
          ['M28 20 L68 20 L50 38', 'M50 38 Q54 64 50 84 L38 78', 'M16 54 L84 54']
        ),
      },
      {
        char: '王',
        pinyin: 'wáng',
        meaning: bi('君王；贯通三才', 'king; monarch'),
        formation: 'pictograph',
        components: ['王'],
        parentChar: '子',
        story: bi(
          '甲骨文原像象征王权的宽刃青铜大斧；《说文解字》亦巧释为“一竖贯通天、人、地三界者为王”。',
          'Oracle Bone 王 sketched a ceremonial bronze axe; Han scholars also explained it as one upright stroke linking Heaven, Humanity, and Earth.'
        ),
        stages: makeStages(
          ['M50 22 L50 78', 'M32 24 L68 24', 'M22 78 Q50 62 78 78'],
          ['M28 22 L72 22', 'M32 48 L68 48', 'M20 78 L80 78', 'M50 22 L50 78'],
          ['M24 22 L76 22', 'M28 50 L72 50', 'M18 80 L82 80', 'M50 22 L50 80'],
          ['M24 22 L76 22', 'M28 50 L72 50', 'M16 80 L84 80', 'M50 22 L50 80'],
          ['M24 22 L76 22', 'M28 50 L72 50', 'M16 80 L84 80', 'M50 22 L50 80']
        ),
      },
      {
        char: '正',
        pinyin: 'zhèng',
        meaning: bi('端正；公正', 'upright; straight'),
        formation: 'compound',
        components: ['一', '止'],
        parentChar: '足',
        story: bi(
          '甲骨文上端是一座方城（后简为一横），下方是一只径直迈步的脚掌「止」，不偏不倚即为「正」。',
          'Oracle Bone 正 showed a foot (止) marching straight toward a destination — evolving into uprightness and justice.'
        ),
        stages: makeStages(
          ['M36 18 L64 18 L64 34 L36 34 Z', 'M50 42 L50 80', 'M34 56 L34 80', 'M50 60 L68 60', 'M22 80 L78 80'],
          ['M24 22 L76 22', 'M50 22 L50 80', 'M50 50 L72 50', 'M32 46 L32 80', 'M18 80 L82 80'],
          ['M22 22 L78 22', 'M50 22 L50 80', 'M50 50 L74 50', 'M32 46 L32 80', 'M16 80 L84 80'],
          ['M22 22 L78 22', 'M50 22 L50 80', 'M50 50 L74 50', 'M32 46 L32 80', 'M16 80 L84 80'],
          ['M22 22 L78 22', 'M50 22 L50 80', 'M50 50 L74 50', 'M32 46 L32 80', 'M16 80 L84 80']
        ),
      },
      {
        char: '武',
        pinyin: 'wǔ',
        meaning: bi('武术；止戈为武', 'martial arts; peace-keeping'),
        formation: 'compound',
        components: ['止', '戈'],
        parentChar: '正',
        story: bi(
          '由「止（停止/脚步）」与「戈（古代兵器）」合意——《左传》名言“止戈为武”，以实力止息战乱方为真正武德。',
          'Combines 止 (halt/foot) and 戈 (halberd) — famous classical ideal “halting weapons is the true essence of martial valor” (止戈为武).'
        ),
        stages: makeStages(
          ['M24 44 L24 78 M36 38 L36 78 M16 78 L46 78', 'M48 34 L80 34', 'M60 16 Q64 56 80 82', 'M72 20 L80 28'],
          ['M26 24 L46 24', 'M18 42 L80 42', 'M36 42 L36 78 M24 54 L24 78 M16 80 L50 72', 'M56 16 Q60 62 82 84 L82 70', 'M68 20 L76 28'],
          ['M24 24 L48 24', 'M18 42 L80 42', 'M36 42 L36 76 M24 56 L24 76 M16 80 L50 72', 'M56 16 Q60 64 82 84 L82 70', 'M68 20 L76 28'],
          ['M24 24 L48 24', 'M18 42 L80 42', 'M36 42 L36 76 M36 58 L48 58 M24 56 L24 78 M16 80 L52 72', 'M56 16 Q60 64 82 84 L82 68', 'M68 20 L76 28'],
          ['M24 24 L48 24', 'M18 42 L80 42', 'M36 42 L36 76 M36 58 L48 58 M24 56 L24 78 M16 80 L52 72', 'M56 16 Q60 64 82 84 L82 68', 'M68 20 L76 28']
        ),
      },
    ],
  },

  // 5. Center & Four Cardinal Directions (5 chars)
  {
    id: 'family-directions',
    rootComponent: '中',
    category: 'nature',
    title: bi('中正四方 · 天地坐标', 'Center & Four Cardinal Directions'),
    subtitle: bi('中、东、南、西、北——从广场旗杆、日出树梢到鸟归晚巢的东方空间诗学', 'Center, East, South, West & North — how ancient Chinese mapped space with flags, trees, and birds’ nests'),
    accentColor: '#8A5E14',
    nodes: [
      {
        char: '中',
        pinyin: 'zhōng',
        meaning: bi('中心；中和；中国', 'center; balance; China'),
        formation: 'pictograph',
        components: ['口', '丨'],
        story: bi(
          '甲骨文画着一根直立旗杆插在广场中央，上下飘动旗帜以观风聚众，由此引申为“正中”与「中和」哲学。',
          'Oracle Bone 中 planted a fluttering banner pole right at the center of a square — symbolizing both center and equilibrium.'
        ),
        stages: makeStages(
          ['M50 14 L50 86', 'M32 36 Q50 28 68 36 Q68 58 50 62 Q32 58 32 36 Z', 'M50 14 Q62 12 68 20', 'M50 86 Q38 88 32 80'],
          ['M50 14 L50 86', 'M28 34 L72 34 L70 60 L30 60 Z'],
          ['M50 14 L50 86', 'M24 32 L76 32 L72 60 L28 60 Z'],
          ['M22 32 L78 32 L74 60 L26 60 Z', 'M50 14 L50 86'],
          ['M22 32 L78 32 L74 60 L26 60 Z', 'M50 14 L50 86']
        ),
      },
      {
        char: '东',
        pinyin: 'dōng',
        meaning: bi('东方；日出之处', 'east'),
        formation: 'compound',
        components: ['木', '日'],
        parentChar: '中',
        story: bi(
          '古字「東」画着一轮太阳「日」正从大树「木」的枝干后冉冉升起；简体「东」取草书流畅笔意。',
          'Ancient 東 pictured the rising sun (日) climbing behind a tree (木); simplified 东 captures its graceful cursive flow.'
        ),
        stages: makeStages(
          ['M50 14 L50 86', 'M28 36 Q50 24 72 36 Q72 62 50 66 Q28 62 28 36 Z', 'M50 38 L24 22 M50 38 L76 22', 'M50 64 L22 82 M50 64 L78 82'],
          ['M22 24 L78 24', 'M28 36 L72 36 L72 62 L28 62 Z', 'M28 49 L72 49', 'M50 14 L50 86', 'M50 62 L20 82 M50 62 L80 82'],
          ['M22 24 L78 24', 'M28 36 L72 36 L72 62 L28 62 Z', 'M28 49 L72 49', 'M50 14 L50 86', 'M50 62 Q34 74 18 82 M50 62 Q66 74 82 82'],
          ['M20 30 L80 30', 'M46 16 L26 56 L72 56', 'M50 36 L50 84 L40 78', 'M34 66 L20 80', 'M66 66 L80 80'],
          ['M20 30 L80 30', 'M46 16 L26 56 L72 56', 'M50 36 L50 84 L40 78', 'M34 66 L20 80', 'M66 66 L80 80']
        ),
      },
      {
        char: '南',
        pinyin: 'nán',
        meaning: bi('南方；向阳', 'south'),
        formation: 'pictograph',
        components: ['十', '冂', '羊'],
        parentChar: '中',
        story: bi(
          '甲骨文像悬挂敲击的古代南方青铜钟铃乐器，后专指温暖向阳的「南方」，也是「指南针」之名由来。',
          'Oracle Bone 南 drew a hanging southern bell instrument — naming the sunlit South and China’s “south-pointing” compass (指南针).'
        ),
        stages: makeStages(
          ['M50 14 L50 32', 'M30 32 L70 32 L76 74 L24 74 Z', 'M34 52 L66 52 M50 32 L50 74'],
          ['M22 24 L78 24', 'M50 14 L50 36', 'M24 38 L76 38 L76 82 L66 78', 'M24 38 L24 84', 'M36 52 L64 52 M32 64 L68 64 M50 52 L50 80'],
          ['M20 24 L80 24', 'M50 14 L50 36', 'M24 38 L76 38 L76 84 L66 78', 'M24 38 L24 84', 'M36 52 L64 52 M30 64 L70 64 M50 52 L50 82'],
          ['M18 24 L82 24', 'M50 14 L50 38', 'M24 38 L24 84', 'M24 38 L76 38 L76 84 L66 78', 'M38 42 L44 50 M62 42 L56 50', 'M34 54 L66 54 M30 66 L70 66 M50 54 L50 82'],
          ['M18 24 L82 24', 'M50 14 L50 38', 'M24 38 L24 84', 'M24 38 L76 38 L76 84 L66 78', 'M38 42 L44 50 M62 42 L56 50', 'M34 54 L66 54 M30 66 L70 66 M50 54 L50 82']
        ),
      },
      {
        char: '西',
        pinyin: 'xī',
        meaning: bi('西方；日落归巢', 'west'),
        formation: 'pictograph',
        components: ['西'],
        parentChar: '中',
        story: bi(
          '甲骨文巧妙画出一只编织小鸟巢：日落时百鸟归巢栖息，古人便以此诗意指代太阳落山的「西方」。',
          'Oracle Bone 西 sketched a woven bird’s nest — birds returning home at sunset gave Chinese its poetic character for “West”.'
        ),
        stages: makeStages(
          ['M24 32 Q50 20 76 32 Q74 72 50 76 Q26 72 24 32 Z', 'M36 32 L64 66', 'M64 32 L36 66'],
          ['M22 24 L78 24', 'M24 40 L76 40 L72 78 L28 78 Z', 'M42 24 L42 60 Q38 66 32 68', 'M58 24 L58 60 Q62 64 70 64'],
          ['M18 24 L82 24', 'M24 40 L76 40 L74 78 L26 78 Z', 'M42 24 L42 60 Q36 66 30 68', 'M58 24 L58 60 Q62 64 70 64'],
          ['M18 24 L82 24', 'M24 42 L26 80', 'M24 42 L76 42 L74 80', 'M42 24 L42 58 Q38 66 30 70', 'M58 24 L58 60 L70 60', 'M26 78 L74 78'],
          ['M18 24 L82 24', 'M24 42 L26 80', 'M24 42 L76 42 L74 80', 'M42 24 L42 58 Q38 66 30 70', 'M58 24 L58 60 L70 60', 'M26 78 L74 78']
        ),
      },
      {
        char: '北',
        pinyin: 'běi',
        meaning: bi('北方；相背', 'north'),
        formation: 'compound',
        components: ['匕', '匕'],
        parentChar: '中',
        story: bi(
          '甲骨文画着两个人背靠背站立（原本即「背」之初文）；因房屋坐北朝南，背后方向便是「北方」。',
          'Oracle Bone 北 drew two people standing back-to-back — since homes faced warm sunlight south, behind your back lay the North.'
        ),
        stages: makeStages(
          ['M38 22 Q28 46 22 76', 'M34 46 L18 58', 'M62 22 Q72 46 78 76', 'M66 46 L82 58'],
          ['M40 20 L40 78', 'M20 46 L40 46', 'M18 76 L44 66', 'M60 20 L60 76 Q60 82 82 82 L82 70', 'M80 38 L60 52'],
          ['M40 18 L40 78', 'M20 46 L40 46', 'M18 76 L44 66', 'M60 18 L60 76 Q60 84 82 84 L82 70', 'M80 38 L60 52'],
          ['M20 46 L40 46', 'M40 18 L40 78', 'M18 76 L44 66', 'M80 38 L60 50', 'M60 18 L60 76 Q60 84 82 84 L82 70'],
          ['M20 46 L40 46', 'M40 18 L40 78', 'M18 76 L44 66', 'M80 38 L60 50', 'M60 18 L60 76 Q60 84 82 84 L82 70']
        ),
      },
    ],
  },

  // 6. Sky, Rivers, Home & Nation (5 chars)
  {
    id: 'family-sky-home',
    rootComponent: '雨',
    category: 'nature',
    title: bi('云雨成川 · 家国同构', 'Rain, Clouds, Rivers & Homeland'),
    subtitle: bi('雨、云、川、家、国——从天降甘霖到屋檐家园与疆域社稷的宏阔画卷', 'Rain, cloud, river, home & country — from sky and flowing streams to sheltering roofs and nation'),
    accentColor: '#264573',
    nodes: [
      {
        char: '雨',
        pinyin: 'yǔ',
        meaning: bi('雨水；降雨', 'rain'),
        formation: 'pictograph',
        components: ['一', '冂', '丨'],
        story: bi(
          '甲骨文上画水平云层，下方垂落点点晶莹雨滴，如临窗观雨，是雪、雷、露、霜、霞的共同雨字头。',
          'Oracle Bone 雨 hangs glistening raindrops beneath a cloud bar — heading snow (雪), thunder (雷), dew (露), and frost (霜).'
        ),
        stages: makeStages(
          ['M20 22 L80 22', 'M32 34 L32 48 M32 60 L32 74', 'M50 34 L50 48 M50 60 L50 74', 'M68 34 L68 48 M68 60 L68 74'],
          ['M20 22 L80 22', 'M22 36 L78 36 L78 78', 'M22 36 L22 78', 'M50 22 L50 80', 'M34 48 L38 54 M34 64 L38 70 M62 48 L66 54 M62 64 L66 70'],
          ['M20 20 L80 20', 'M20 36 L80 36 L80 82 L70 76', 'M20 36 L20 82', 'M50 20 L50 82', 'M32 48 L38 54 M32 64 L38 70 M62 48 L68 54 M62 64 L68 70'],
          ['M20 20 L80 20', 'M20 36 L20 82', 'M20 36 L80 36 L80 82 L70 76', 'M50 20 L50 82', 'M32 48 L40 54 M32 64 L40 70 M60 48 L68 54 M60 64 L68 70'],
          ['M20 20 L80 20', 'M20 36 L20 82', 'M20 36 L80 36 L80 82 L70 76', 'M50 20 L50 82', 'M32 48 L40 54 M32 64 L40 70 M60 48 L68 54 M60 64 L68 70']
        ),
      },
      {
        char: '云',
        pinyin: 'yún',
        meaning: bi('云彩；云气', 'cloud; mist'),
        formation: 'pictograph',
        components: ['二', '厶'],
        parentChar: '雨',
        story: bi(
          '甲骨文上画天际横线，下画卷曲升腾的柔和云气；现代简体「云」直接恢复了最古朴飘逸的商周本字！',
          'Oracle Bone 云 drew curling vapor beneath the sky line — modern simplified 云 directly restores this ancient 3,000-year-old pictograph!'
        ),
        stages: makeStages(
          ['M26 24 L74 24', 'M20 42 L80 42', 'M50 42 Q28 54 32 70 Q42 84 68 72 Q76 62 60 58'],
          ['M28 24 L72 24', 'M18 44 L82 44', 'M48 44 Q30 62 28 76 L72 72', 'M62 58 L76 78'],
          ['M28 24 L72 24', 'M18 44 L82 44', 'M48 44 L26 76 L74 72', 'M64 58 L78 80'],
          ['M28 24 L72 24', 'M16 46 L84 46', 'M46 46 L24 78 L74 72', 'M64 58 L80 80'],
          ['M28 24 L72 24', 'M16 46 L84 46', 'M46 46 L24 78 L74 72', 'M64 58 L80 80']
        ),
      },
      {
        char: '川',
        pinyin: 'chuān',
        meaning: bi('江川；川流不息', 'river; stream'),
        formation: 'pictograph',
        components: ['川'],
        parentChar: '雨',
        story: bi(
          '甲骨文用三道并排奔涌的曲折水波勾勒大河气势，成为四川与「海纳百川」的精神意象。',
          'Oracle Bone 川 traces three parallel rushing river currents — naming Sichuan (四川) and “a hundred rivers flowing to sea.”'
        ),
        stages: makeStages(
          ['M28 18 Q20 38 30 56 Q36 72 24 84', 'M50 18 Q44 38 52 56 Q58 72 48 84', 'M72 18 Q66 38 74 56 Q80 72 70 84'],
          ['M30 18 Q26 48 22 84', 'M50 20 L50 80', 'M72 16 L72 84'],
          ['M30 18 Q28 52 20 84', 'M50 20 L50 78', 'M72 16 L72 86'],
          ['M30 18 L30 54 Q28 72 18 84', 'M50 22 L50 76', 'M72 16 L72 86'],
          ['M30 18 L30 54 Q28 72 18 84', 'M50 22 L50 76', 'M72 16 L72 86']
        ),
      },
      {
        char: '家',
        pinyin: 'jiā',
        meaning: bi('家庭；家园', 'home; family'),
        formation: 'compound',
        components: ['宀', '豕'],
        parentChar: '川',
        story: bi(
          '屋顶「宀」下庇护着「豕（猪）」：农耕时代屋檐下养着牲畜即意味着定居安稳、衣食无忧的温暖家园。',
          'A sheltering roof (宀) above livestock (豕) — in ancient agrarian China, raising pigs under one’s roof signified settled warmth and home.'
        ),
        stages: makeStages(
          ['M20 36 L50 16 L80 36', 'M34 46 L66 46', 'M50 46 Q56 64 50 82 L40 78', 'M46 54 L28 66 M48 64 L26 78', 'M56 58 L74 78'],
          ['M50 14 L50 24', 'M20 26 L80 26 L76 36', 'M20 26 L18 36', 'M30 40 L70 40', 'M48 40 Q60 60 52 84 L42 78', 'M48 48 L24 62 M50 58 L22 76', 'M72 48 L56 60 L82 82'],
          ['M48 14 L52 24', 'M18 26 L82 26 L76 36', 'M18 26 L16 36', 'M28 40 L72 40', 'M48 40 Q60 62 52 84 L42 78', 'M48 48 L24 62 M50 58 L22 76', 'M72 48 L56 60 L82 82'],
          ['M48 14 L54 22', 'M18 26 L16 36', 'M18 26 L82 26 L76 36', 'M28 40 L72 40', 'M48 40 Q60 62 52 84 L42 78', 'M46 48 L24 60 M50 58 L22 76', 'M72 46 L56 58', 'M54 56 L82 82'],
          ['M48 14 L54 22', 'M18 26 L16 36', 'M18 26 L82 26 L76 36', 'M28 40 L72 40', 'M48 40 Q60 62 52 84 L42 78', 'M46 48 L24 60 M50 58 L22 76', 'M72 46 L56 58', 'M54 56 L82 82']
        ),
      },
      {
        char: '国',
        pinyin: 'guó',
        meaning: bi('国家；邦国', 'country; nation'),
        formation: 'compound',
        components: ['囗', '玉'],
        parentChar: '家',
        story: bi(
          '外框「囗」如城郭疆域，繁体内藏人口与戈守卫，简体「国」则在疆域之内珍藏美玉「玉」，寓意山河锦绣。',
          'Outer borders (囗) protecting jade/treasure (玉) inside — symbolizing a cherished homeland and harmonious nation.'
        ),
        stages: makeStages(
          ['M26 36 L44 36 L44 54 L26 54 Z', 'M22 66 L52 66', 'M54 24 L76 24', 'M62 16 Q66 56 80 80'],
          ['M20 20 L80 20 L80 80 L20 80 Z', 'M32 38 L46 38 L46 54 L32 54 Z', 'M28 66 L52 66', 'M56 28 L72 28 M60 22 Q64 56 74 74'],
          ['M18 18 L82 18 L82 82 L18 82 Z', 'M32 32 L68 32', 'M34 50 L66 50', 'M30 68 L70 68', 'M50 32 L50 68', 'M60 56 L66 62'],
          ['M18 18 L18 82', 'M18 18 L82 18 L82 82', 'M32 34 L68 34', 'M34 50 L66 50', 'M30 68 L70 68', 'M50 34 L50 68', 'M60 56 L66 62', 'M18 82 L82 82'],
          ['M18 18 L18 82', 'M18 18 L82 18 L82 82', 'M32 34 L68 34', 'M34 50 L66 50', 'M30 68 L70 68', 'M50 34 L50 68', 'M60 56 L66 62', 'M18 82 L82 82']
        ),
      },
    ],
  },
];
