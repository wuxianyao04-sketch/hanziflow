// Batch C: 37 Authentically Attested Shang Oracle Bone 5-Stage Evolutions
// Families: Ritual & Music (9), Palaces & Weapons (11), Script, Divination & Colors (17)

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

export const ORACLE_FAMILIES_C = [
  // 7. Ritual, Banquet & Music (9 chars)
  {
    id: 'family-ritual-music',
    rootComponent: '福',
    category: 'life',
    title: bi('礼乐飨宴 · 福喜鼓舞', 'Ritual, Music & Festive Banquets'),
    subtitle: bi('福、吉、喜、乐、舞、鼓、酒、食、农——三千年前商周祭礼、欢歌与宴饮的鲜活剪影', 'Blessing, joy, music, dance, drums, wine, feast & farming attested on Shang oracle bones'),
    accentColor: '#A83324',
    nodes: [
      n5('福', 'fú', ['福气；祈福', 'blessing; fortune'], 'phono-semantic', ['礻', '畐'], null,
        ['甲骨文画着双手捧起饱满酒坛「酉/畐」敬献于祭祀神案「示」前，表达诚心祈福丰足。', 'Oracle Bone 福 showed hands offering a brimming wine jar before an altar (示) — praying for abundance.'],
        make5Stages(
          ['M26 24 L44 24 M35 24 L35 76 M22 44 L44 44', 'M68 20 Q56 32 58 58 Q68 72 78 58 Q80 32 68 20', 'M60 44 L76 44 M68 24 L68 62'],
          ['M24 18 L34 26 M16 38 L38 38 L16 66 M30 48 L30 82 M30 48 L40 58', 'M48 22 L82 22', 'M52 34 L78 34 L76 48 L54 48 Z', 'M48 56 L82 56 L80 82 L50 82 Z', 'M65 56 L65 82 M50 69 L80 69'],
          ['M24 18 L34 26 M16 38 L38 38 L16 66 M30 48 L30 84 M30 48 L40 58', 'M46 20 L84 20', 'M50 32 L80 32 L78 48 L52 48 Z', 'M46 56 L84 56 L80 84 L50 84 Z', 'M65 56 L65 84 M50 70 L82 70'],
          ['M24 18 L34 26 M16 38 L38 38 L16 66 M30 48 L30 84 M30 48 L40 58', 'M46 20 L84 20', 'M50 32 L80 32 L78 48 L52 48 Z', 'M46 56 L84 56 L80 84 L50 84 Z', 'M65 56 L65 84 M50 70 L82 70'],
          ['M24 18 L34 26 M16 38 L38 38 L16 66 M30 48 L30 84 M30 48 L40 58', 'M46 20 L84 20', 'M50 32 L80 32 L78 48 L52 48 Z', 'M46 56 L84 56 L80 84 L50 84 Z', 'M65 56 L65 84 M50 70 L82 70']
        )
      ),
      n5('吉', 'jí', ['吉利；善美', 'auspicious; lucky'], 'compound', ['士', '口'], '福',
        ['甲骨文上为立于坛上的青铜礼兵器轮廓，下为祈祷祝词之「口」，引申为吉祥顺遂。', 'Oracle Bone 吉 placed a ceremonial axe/stand above a praying mouth (口) — auspicious blessings.'],
        make5Stages(
          ['M50 16 L50 48', 'M32 34 L68 34', 'M28 54 L72 54 L66 80 L34 80 Z'],
          ['M20 32 L80 32', 'M50 16 L50 50', 'M28 50 L72 50', 'M28 60 L72 60 L68 84 L32 84 Z'],
          ['M18 32 L82 32', 'M50 14 L50 50', 'M26 50 L74 50', 'M28 60 L72 60 L68 84 L32 84 Z'],
          ['M16 32 L84 32', 'M50 14 L50 50', 'M26 50 L74 50', 'M28 60 L72 60 L68 84 L32 84 Z'],
          ['M16 32 L84 32', 'M50 14 L50 50', 'M26 50 L74 50', 'M28 60 L72 60 L68 84 L32 84 Z']
        )
      ),
      n5('喜', 'xǐ', ['喜悦；欢庆', 'joy; happiness'], 'compound', ['壴', '口'], '吉',
        ['甲骨文上部是插着羽饰的古代立鼓「壴」，下部是放声欢笑的「口」——击鼓欢歌即为「喜」。', 'Oracle Bone 喜 paired a plumed ceremonial drum (壴) over a laughing, singing mouth (口) — pure joy.'],
        make5Stages(
          ['M42 14 L50 26 L58 14', 'M32 28 L68 28 L68 50 L32 50 Z', 'M50 50 L50 62 M26 62 L74 62', 'M34 68 L66 68 L62 84 L38 84 Z'],
          ['M24 22 L76 22 M50 14 L50 32 M30 32 L70 32', 'M32 38 L68 38 L66 50 L34 50 Z', 'M36 54 L42 62 M64 54 L58 62 M18 64 L82 64', 'M30 70 L70 70 L66 86 L34 86 Z'],
          ['M22 22 L78 22 M50 14 L50 32 M28 32 L72 32', 'M32 38 L68 38 L66 50 L34 50 Z', 'M34 54 L40 62 M66 54 L60 62 M16 64 L84 64', 'M30 70 L70 70 L66 86 L34 86 Z'],
          ['M22 22 L78 22 M50 14 L50 32 M28 32 L72 32', 'M32 38 L68 38 L66 50 L34 50 Z', 'M34 54 L40 62 M66 54 L60 62 M16 64 L84 64', 'M30 70 L70 70 L66 86 L34 86 Z'],
          ['M22 22 L78 22 M50 14 L50 32 M28 32 L72 32', 'M32 38 L68 38 L66 50 L34 50 Z', 'M34 54 L40 62 M66 54 L60 62 M16 64 L84 64', 'M30 70 L70 70 L66 86 L34 86 Z']
        )
      ),
      n5('乐', 'lè', ['音乐；快乐', 'music; joy'], 'pictograph', ['乐'], '喜',
        ['甲骨文「樂」精细画出架在木座「木」上的丝弦古乐器，听乐生欢；简体「乐」凝练如拨弦。', 'Oracle Bone 樂 drew silk strings mounted on a wooden frame — music (yuè) and joy (lè) born from one pictograph.'],
        make5Stages(
          ['M30 20 Q20 30 30 40 M70 20 Q80 30 70 40', 'M42 22 L58 22 L56 42 L44 42 Z', 'M22 54 L78 54', 'M50 42 L50 84', 'M50 54 L24 80 M50 54 L76 80'],
          ['M28 18 Q18 28 28 40 M72 18 Q82 28 72 40', 'M40 20 L60 20 L58 44 L42 44 Z', 'M20 56 L80 56', 'M50 44 L50 86', 'M50 56 L22 82 M50 56 L78 82'],
          ['M72 18 Q48 24 26 28', 'M26 28 L24 54 L80 54', 'M52 28 L52 84 L42 78', 'M36 64 L20 78 M68 64 L82 78'],
          ['M72 16 Q48 24 26 28', 'M26 28 L24 54 L82 54', 'M52 28 L52 86 L42 78', 'M34 64 L18 78 M68 64 L82 78'],
          ['M72 16 Q48 24 26 28', 'M26 28 L24 54 L82 54', 'M52 28 L52 86 L42 78', 'M34 64 L18 78 M68 64 L82 78']
        )
      ),
      n5('舞', 'wǔ', ['舞蹈；翩翩', 'dance'], 'pictograph', ['⺮', '舛'], '乐',
        ['甲骨文生动勾勒一个张臂起舞、双手各握长羽彩绸的舞者剪影，后下方加双足「舛」显舞步轻盈。', 'Oracle Bone 舞 sketched a dancer with outstretched arms waving silk plumes; two nimble feet (舛) were added below.'],
        make5Stages(
          ['M50 18 L50 78', 'M22 36 L78 36', 'M22 36 L14 22 M22 36 L14 52', 'M78 36 L86 22 M78 36 L86 52', 'M50 58 L34 82 M50 58 L66 82'],
          ['M30 14 L22 26 M26 22 L78 22', 'M20 38 L80 38 M20 52 L82 52', 'M32 22 L32 52 M44 22 L44 52 M56 22 L56 52 M68 22 L68 52', 'M32 56 L22 70 M28 62 L46 62 L24 84', 'M56 60 L78 60 M68 56 L68 86 M52 74 L82 74'],
          ['M30 14 L20 28 M26 22 L78 22', 'M18 38 L82 38 M16 52 L84 52', 'M32 22 L32 52 M44 22 L44 52 M56 22 L56 52 M68 22 L68 52', 'M32 56 L20 70 M28 62 L46 62 Q38 78 22 86 M26 68 L36 74', 'M56 62 L78 62 M68 56 L68 86 M52 74 L84 74'],
          ['M30 14 L20 28 M26 22 L78 22', 'M18 38 L82 38 M16 52 L84 52', 'M32 22 L32 52 M44 22 L44 52 M56 22 L56 52 M68 22 L68 52', 'M32 56 L20 70 M28 62 L46 62 Q38 78 22 86 M26 68 L36 74', 'M56 62 L78 62 M68 56 L68 86 M52 74 L84 74'],
          ['M30 14 L20 28 M26 22 L78 22', 'M18 38 L82 38 M16 52 L84 52', 'M32 22 L32 52 M44 22 L44 52 M56 22 L56 52 M68 22 L68 52', 'M32 56 L20 70 M28 62 L46 62 Q38 78 22 86 M26 68 L36 74', 'M56 62 L78 62 M68 56 L68 86 M52 74 L84 74']
        )
      ),
      n5('鼓', 'gǔ', ['大鼓；鼓舞', 'drum; inspire'], 'compound', ['壴', '支'], '喜',
        ['甲骨文左画架上立鼓「壴」，右画一只握着鼓槌敲击的手「支（攴）」，仿佛鼓声阵阵回响。', 'Oracle Bone 鼓 paired a mounted drum (壴) with a hand wielding a drumstick (支) — striking rhythm in ink.'],
        make5Stages(
          ['M28 16 L34 26 L40 16', 'M22 28 L46 28 L46 56 L22 56 Z', 'M34 56 L34 76 M18 76 L50 76', 'M76 26 L56 44', 'M64 46 L80 62 M68 46 L56 76'],
          ['M16 28 L48 28 M32 16 L32 38 M20 38 L44 38', 'M20 46 L44 46 L42 60 L22 60 Z', 'M24 66 L28 74 M42 66 L38 74 M16 80 L48 72', 'M54 32 L84 32 M68 16 L68 44', 'M56 46 L78 46 Q68 72 50 84 M58 54 Q68 72 84 84'],
          ['M16 28 L48 28 M32 16 L32 38 M20 38 L44 38', 'M20 46 L44 46 L42 60 L22 60 Z', 'M24 66 L28 74 M42 66 L38 74 M14 80 L48 72', 'M54 32 L84 32 M68 16 L68 46', 'M56 46 L78 46 Q68 74 50 84 M58 54 Q68 74 84 84'],
          ['M16 28 L48 28 M32 16 L32 38 M20 38 L44 38', 'M20 46 L44 46 L42 60 L22 60 Z', 'M24 66 L28 74 M42 66 L38 74 M14 80 L48 72', 'M54 32 L84 32 M68 16 L68 46', 'M56 46 L78 46 Q68 74 50 84 M58 54 Q68 74 84 84'],
          ['M16 28 L48 28 M32 16 L32 38 M20 38 L44 38', 'M20 46 L44 46 L42 60 L22 60 Z', 'M24 66 L28 74 M42 66 L38 74 M14 80 L48 72', 'M54 32 L84 32 M68 16 L68 46', 'M56 46 L78 46 Q68 74 50 84 M58 54 Q68 74 84 84']
        )
      ),
      n5('酒', 'jiǔ', ['美酒；酿造', 'wine; liquor'], 'phono-semantic', ['氵', '酉'], '福',
        ['甲骨文右画尖底酿酒大陶坛「酉」，左添水滴「氵」表坛中醇香酒液。', 'Oracle Bone 酒 paired water drops (氵) with a pointed clay fermentation jar (酉) — brewed wine.'],
        make5Stages(
          ['M22 24 L26 32 M18 48 L24 54 M20 74 L28 64', 'M52 20 L72 20', 'M56 20 L56 34 M68 20 L68 34', 'M44 34 Q40 64 62 80 Q84 64 80 34 Z', 'M48 56 L76 56'],
          ['M20 22 L28 30 M16 44 L24 50 M18 78 L28 60', 'M38 22 L82 22', 'M42 36 L78 36 L78 82 L42 82 Z', 'M54 22 L54 58 M66 22 L66 58 L76 58', 'M42 70 L78 70'],
          ['M20 20 L28 28 M16 44 L24 50 M18 80 L28 60', 'M38 22 L84 22', 'M42 36 L78 36 L78 82 L42 82 Z', 'M54 22 L54 56 Q50 62 46 64 M66 22 L66 58 L76 58', 'M42 70 L78 70'],
          ['M20 20 L28 28 M16 44 L24 50 M18 80 L28 60', 'M38 22 L84 22', 'M42 36 L78 36 L78 82 L42 82 Z', 'M54 22 L54 56 Q50 62 46 64 M66 22 L66 58 L76 58', 'M42 70 L78 70'],
          ['M20 20 L28 28 M16 44 L24 50 M18 80 L28 60', 'M38 22 L84 22', 'M42 36 L78 36 L78 82 L42 82 Z', 'M54 22 L54 56 Q50 62 46 64 M66 22 L66 58 L76 58', 'M42 70 L78 70']
        )
      ),
      n5('食', 'shí', ['食物；进食', 'food; eat'], 'compound', ['人', '良'], '酒',
        ['甲骨文上画倒扣餐盖「亼」，下画盛满香米的高足食器「皀」，直观描绘开盖享用美食的画面。', 'Oracle Bone 食 lifted a lid over a footed bowl heaped with fragrant grain — a meal ready to eat.'],
        make5Stages(
          ['M50 14 L24 38 M50 14 L76 38', 'M36 42 L64 42 L60 64 L40 64 Z', 'M40 53 L60 53', 'M50 64 L50 82 M32 82 L68 82'],
          ['M50 14 Q34 32 18 42', 'M50 14 Q66 32 82 42', 'M48 30 L54 38', 'M32 42 L68 42 L66 64 L32 64', 'M32 42 L32 84 L52 74', 'M32 53 L66 53', 'M70 64 L56 72 M46 66 Q60 78 80 84'],
          ['M50 14 Q34 32 16 42', 'M50 14 Q66 32 84 42', 'M48 28 L54 36', 'M32 40 L68 40 L66 64 L32 64', 'M32 40 L32 84 L52 74', 'M32 52 L66 52', 'M70 64 L56 72 M46 66 Q60 78 82 84'],
          ['M50 14 Q34 32 16 42', 'M50 14 Q66 32 84 42', 'M48 28 L54 36', 'M32 40 L68 40 L66 64 L32 64', 'M32 40 L32 84 L52 74', 'M32 52 L66 52', 'M70 64 L56 72 M46 66 Q60 78 82 84'],
          ['M50 14 Q34 32 16 42', 'M50 14 Q66 32 84 42', 'M48 28 L54 36', 'M32 40 L68 40 L66 64 L32 64', 'M32 40 L32 84 L52 74', 'M32 52 L66 52', 'M70 64 L56 72 M46 66 Q60 78 82 84']
        )
      ),
      n5('农', 'nóng', ['农耕；农业', 'farming; agriculture'], 'compound', ['冖', '辰'], '食',
        ['甲骨文画着林木之下双手握持弯刃石镰「辰」开垦耕作，简化字凝练保留农耕之形。', 'Oracle Bone 农 showed hands wielding a stone sickle (辰) amid woods to clear farmland — the dawn of agriculture.'],
        make5Stages(
          ['M30 22 L30 44 M20 32 L40 32', 'M70 22 L70 44 M60 32 L80 32', 'M28 50 L74 50 M32 50 Q28 72 20 84', 'M36 62 L72 62 M44 62 L44 82 L60 74 M54 64 L78 82'],
          ['M22 30 L78 30 L74 42 M22 30 L18 42', 'M48 16 Q42 58 18 84', 'M40 48 L40 84 L58 72', 'M72 44 L56 58', 'M46 46 Q62 70 84 84'],
          ['M20 30 L80 30 L74 42 M20 30 L18 42', 'M48 16 Q42 58 16 84', 'M40 48 L40 84 L58 72', 'M74 44 L56 58', 'M46 46 Q62 70 84 84'],
          ['M20 30 L18 42', 'M20 30 L80 30 L74 42', 'M48 16 Q42 58 16 84', 'M40 48 L40 84 L58 72', 'M74 44 L56 58', 'M46 46 Q62 70 84 84'],
          ['M20 30 L18 42', 'M20 30 L80 30 L74 42', 'M48 16 Q42 58 16 84', 'M40 48 L40 84 L58 72', 'M74 44 L56 58', 'M46 46 Q62 70 84 84']
        )
      ),
    ],
  },

  // 8. Palaces, Architecture & Weapons (11 chars)
  {
    id: 'family-palace-weapons',
    rootComponent: '宫',
    category: 'object',
    title: bi('宫室兵戈 · 守疆卫土', 'Palaces, Watchtowers & Weapons'),
    subtitle: bi('宫、室、京、高、户、宾、向、乡、兵、矢、刀——商代建筑礼制与守疆兵器象形', 'Palace, chamber, capital, tower, door, guest, hometown, weapon, arrow & blade in Shang Oracle Bone'),
    accentColor: '#6D4C3D',
    nodes: [
      n5('宫', 'gōng', ['宫殿；居室', 'palace; chamber'], 'pictograph', ['宀', '吕'], null,
        ['甲骨文在屋顶「宀」下画出两间连通的厅室「吕」，原泛指居室，秦汉后专指皇家宫殿。', 'Oracle Bone 宫 framed twin connected rooms (吕) beneath a sheltering roof (宀).'],
        make5Stages(
          ['M20 34 L50 16 L80 34', 'M34 38 L66 38 L66 54 L34 54 Z', 'M30 62 L70 62 L70 82 L30 82 Z'],
          ['M48 14 L54 22', 'M20 26 L80 26 L76 36 M20 26 L18 36', 'M34 38 L66 38 L64 54 L36 54 Z', 'M28 62 L72 62 L70 84 L30 84 Z'],
          ['M48 14 L54 22', 'M18 26 L82 26 L78 36 M18 26 L16 36', 'M34 36 L66 36 L64 52 L36 52 Z', 'M28 62 L72 62 L70 84 L30 84 Z'],
          ['M48 14 L54 22', 'M18 26 L16 36', 'M18 26 L82 26 L78 36', 'M34 36 L66 36 L64 52 L36 52 Z', 'M28 62 L72 62 L70 84 L30 84 Z'],
          ['M48 14 L54 22', 'M18 26 L16 36', 'M18 26 L82 26 L78 36', 'M34 36 L66 36 L64 52 L36 52 Z', 'M28 62 L72 62 L70 84 L30 84 Z']
        )
      ),
      n5('室', 'shì', ['内室；居室', 'room; inner chamber'], 'phono-semantic', ['宀', '至'], '宫',
        ['甲骨文上为屋顶「宀」，下为飞箭射落到达地面「至」——人所归至歇息的居室即是「室」。', 'Oracle Bone 室 placed an arrow arriving at ground (至) beneath a roof (宀) — the room where one returns to rest.'],
        make5Stages(
          ['M20 34 L50 16 L80 34', 'M50 38 L50 78', 'M34 46 L50 62 L66 46', 'M24 80 L76 80'],
          ['M48 14 L54 22', 'M18 26 L82 26 L78 36 M18 26 L16 36', 'M26 40 L74 40', 'M48 40 L30 56 L70 54 M62 48 L74 60', 'M28 68 L72 68 M50 56 L50 82 M18 82 L82 82'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M26 40 L74 40', 'M46 40 L28 56 L70 54 M62 48 L74 60', 'M26 68 L74 68 M50 56 L50 82 M16 82 L84 82'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M26 40 L74 40', 'M46 40 L28 56 L70 54 M62 48 L74 60', 'M26 68 L74 68 M50 56 L50 82 M16 82 L84 82'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M26 40 L74 40', 'M46 40 L28 56 L70 54 M62 48 L74 60', 'M26 68 L74 68 M50 56 L50 82 M16 82 L84 82']
        )
      ),
      n5('京', 'jīng', ['京城；高台', 'capital city'], 'pictograph', ['亠', '口', '小'], '宫',
        ['甲骨文画出一座高耸在人工土台上的宏伟建筑，本义高台，后专指都城「京城」「北京」。', 'Oracle Bone 京 sketched a grand tower perched atop a high terrace — naming China’s capitals (北京, 南京).'],
        make5Stages(
          ['M26 36 L50 16 L74 36', 'M32 36 L68 36 L68 56 L32 56 Z', 'M36 56 L26 84 M50 56 L50 84 M64 56 L74 84'],
          ['M48 14 L54 22', 'M16 28 L84 28', 'M30 40 L70 40 L68 58 L32 58 Z', 'M50 58 L50 84 L40 78', 'M32 66 L20 78 M68 66 L80 78'],
          ['M48 14 L54 22', 'M16 28 L84 28', 'M28 40 L72 40 L68 58 L32 58 Z', 'M50 58 L50 86 L40 78', 'M32 66 L18 78 M68 66 L82 78'],
          ['M48 14 L54 22', 'M14 28 L86 28', 'M28 40 L72 40 L68 58 L32 58 Z', 'M50 58 L50 86 L40 78', 'M32 66 L18 78 M68 66 L82 78'],
          ['M48 14 L54 22', 'M14 28 L86 28', 'M28 40 L72 40 L68 58 L32 58 Z', 'M50 58 L50 86 L40 78', 'M32 66 L18 78 M68 66 L82 78']
        )
      ),
      n5('高', 'gāo', ['高耸；高楼', 'tall; lofty'], 'pictograph', ['亠', '口', '冂'], '京',
        ['甲骨文逼真画出一座尖顶飞檐、底层开着拱门的宏伟重檐高楼！', 'Oracle Bone 高 drew a soaring multi-story watchtower with pitched roof and arched gate below!'],
        make5Stages(
          ['M26 30 L50 14 L74 30', 'M34 32 L66 32 L66 48 L34 48 Z', 'M24 52 L76 52 L76 84 M24 52 L24 84', 'M38 64 L62 64 L62 84 M38 64 L38 84'],
          ['M48 12 L54 20', 'M16 24 L84 24', 'M32 32 L68 32 L66 46 L34 46 Z', 'M22 54 L22 86 M22 54 L78 54 L78 86 L68 80', 'M38 64 L62 64 L60 76 L40 76 Z'],
          ['M48 12 L54 20', 'M14 24 L86 24', 'M32 32 L68 32 L66 46 L34 46 Z', 'M20 54 L20 86 M20 54 L80 54 L80 86 L70 80', 'M38 64 L62 64 L60 76 L40 76 Z'],
          ['M48 12 L54 20', 'M14 24 L86 24', 'M32 32 L68 32 L66 46 L34 46 Z', 'M20 54 L20 86 M20 54 L80 54 L80 86 L70 80', 'M38 64 L62 64 L60 76 L40 76 Z'],
          ['M48 12 L54 20', 'M14 24 L86 24', 'M32 32 L68 32 L66 46 L34 46 Z', 'M20 54 L20 86 M20 54 L80 54 L80 86 L70 80', 'M38 64 L62 64 L60 76 L40 76 Z']
        )
      ),
      n5('户', 'hù', ['单扇门；人家', 'door; household'], 'pictograph', ['户'], '宫',
        ['甲骨文恰为「门」字的一半，清晰画出一扇单开门扉，引申为一户人家。', 'Oracle Bone 户 is literally half of 门 — a single wooden door leaf, counting individual households.'],
        make5Stages(
          ['M36 18 L36 84', 'M36 18 L66 18 L66 54 L36 54'],
          ['M46 14 L54 24', 'M28 30 L74 30 L72 52 L28 52', 'M28 30 Q26 64 16 84'],
          ['M46 14 L54 24', 'M26 30 L76 30 L72 52 L26 52', 'M26 30 Q26 64 16 84'],
          ['M46 14 L54 24', 'M26 30 L76 30 L72 52 L26 52', 'M26 30 Q26 64 16 84'],
          ['M46 14 L54 24', 'M26 30 L76 30 L72 52 L26 52', 'M26 30 Q26 64 16 84']
        )
      ),
      n5('宾', 'bīn', ['贵宾；迎客', 'honored guest'], 'compound', ['宀', '兵'], '宫',
        ['甲骨文在屋顶「宀」下画着迈步入室的来客与脚步，表现礼迎远方贵宾的古礼。', 'Oracle Bone 宾 depicted an honored visitor stepping beneath a welcoming roof (宀).'],
        make5Stages(
          ['M20 32 L50 14 L80 32', 'M38 40 L62 40 L58 58 L42 58 Z', 'M50 60 L50 82 M34 70 L34 82 M50 72 L68 72'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M62 34 Q46 38 30 42', 'M30 42 L30 64 M30 50 L72 50 M58 50 L58 64', 'M16 64 L84 64', 'M38 70 L20 84 M62 70 L82 84'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M62 34 Q46 38 30 42', 'M30 42 L30 64 M30 50 L74 50 M58 50 L58 64', 'M16 64 L84 64', 'M38 70 L20 84 M62 70 L82 84'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M62 34 Q46 38 30 42', 'M30 42 L30 64 M30 50 L74 50 M58 50 L58 64', 'M16 64 L84 64', 'M38 70 L20 84 M62 70 L82 84'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M62 34 Q46 38 30 42', 'M30 42 L30 64 M30 50 L74 50 M58 50 L58 64', 'M16 64 L84 64', 'M38 70 L20 84 M62 70 L82 84']
        )
      ),
      n5('向', 'xiàng', ['朝向；北窗', 'direction; originally window'], 'pictograph', ['丿', '冂', '口'], '户',
        ['甲骨文画出一座墙上开着方窗「口」的房屋，本义为朝北的窗户，后引申为朝向、方向。', 'Oracle Bone 向 drew a house wall with an open square window (口) — originally “window”, later “direction”.'],
        make5Stages(
          ['M22 36 L50 18 L78 36 L78 78 L22 78 Z', 'M38 48 L62 48 L62 66 L38 66 Z'],
          ['M50 16 L40 30', 'M22 30 L22 84', 'M22 30 L78 30 L78 84 L68 78', 'M36 48 L64 48 L62 68 L38 68 Z'],
          ['M50 14 L40 30', 'M20 30 L20 84', 'M20 30 L80 30 L80 84 L70 78', 'M36 48 L64 48 L62 68 L38 68 Z'],
          ['M50 14 L40 30', 'M20 30 L20 84', 'M20 30 L80 30 L80 84 L70 78', 'M36 48 L64 48 L62 68 L38 68 Z'],
          ['M50 14 L40 30', 'M20 30 L20 84', 'M20 30 L80 30 L80 84 L70 78', 'M36 48 L64 48 L62 68 L38 68 Z']
        )
      ),
      n5('乡', 'xiāng', ['故乡；乡村', 'hometown; village'], 'pictograph', ['乡'], '宾',
        ['甲骨文画着两个人面对面围坐于盛满饭菜的食器「皀」两旁共餐，勾勒出邻里相聚的温暖故乡。', 'Oracle Bone 乡 pictured two neighbors facing each other over a shared food bowl — warm village roots!'],
        make5Stages(
          ['M22 26 Q32 42 22 74', 'M78 26 Q68 42 78 74', 'M40 34 L60 34 L56 56 L44 56 Z', 'M50 56 L50 76 M38 76 L62 76'],
          ['M40 20 L22 48 L48 44', 'M62 28 L34 68 L74 60', 'M64 44 L80 78'],
          ['M42 18 L20 48 L50 44', 'M64 26 L32 68 L76 60', 'M66 44 L82 82'],
          ['M42 18 L20 48 L50 44', 'M64 26 L32 68 L76 60', 'M66 46 Q60 72 44 86'],
          ['M42 18 L20 48 L50 44', 'M64 26 L32 68 L76 60', 'M66 46 Q60 72 44 86']
        )
      ),
      n5('兵', 'bīng', ['兵器；兵法', 'weapon; soldier'], 'compound', ['丘', '八'], '京',
        ['甲骨文上画利斧「斤」，下画双手「廾」紧握斧柄，直观会意执器守卫疆土。', 'Oracle Bone 兵 showed two hands (廾) tightly gripping an axe (斤) — defense and strategy.'],
        make5Stages(
          ['M36 16 L64 16 M36 16 L36 52 M36 32 L64 32 M54 32 L54 52', 'M24 58 L38 78 M76 58 L62 78', 'M22 68 L78 68'],
          ['M62 16 Q46 22 30 26', 'M30 26 L30 62', 'M30 42 L74 42 M58 42 L58 62', 'M16 62 L84 62', 'M38 70 L20 84 M62 70 L82 84'],
          ['M62 16 Q46 22 30 26', 'M30 26 L30 62', 'M30 42 L76 42 M58 42 L58 62', 'M14 62 L86 62', 'M38 70 L18 84 M62 70 L84 84'],
          ['M62 16 Q46 22 30 26', 'M30 26 L30 62', 'M30 42 L76 42 M58 42 L58 62', 'M14 62 L86 62', 'M38 70 L18 84 M62 70 L84 84'],
          ['M62 16 Q46 22 30 26', 'M30 26 L30 62', 'M30 42 L76 42 M58 42 L58 62', 'M14 62 L86 62', 'M38 70 L18 84 M62 70 L84 84']
        )
      ),
      n5('矢', 'shǐ', ['箭矢；端直', 'arrow; straight'], 'pictograph', ['矢'], '兵',
        ['甲骨文笔直画出尖锐箭头、直杆与尾端箭羽，因箭矢端直迅疾而成为知、短、矩等字的偏旁。', 'Oracle Bone 矢 drew a pointed arrowhead, straight shaft, and tail fletching — radical in 知 (know) and 矩 (square).'],
        make5Stages(
          ['M50 14 L32 34 M50 14 L68 34', 'M50 14 L50 78', 'M34 66 L50 78 L66 66'],
          ['M38 16 Q32 30 22 42', 'M32 30 L74 30', 'M18 54 L82 54', 'M50 30 Q48 64 20 84', 'M50 56 Q66 72 84 84'],
          ['M36 16 Q30 30 20 42', 'M30 30 L76 30', 'M16 54 L84 54', 'M50 30 Q48 66 18 84', 'M50 56 Q66 72 84 84'],
          ['M36 16 Q30 30 20 42', 'M30 30 L76 30', 'M16 54 L84 54', 'M50 30 Q48 66 18 84', 'M50 56 Q66 72 84 84'],
          ['M36 16 Q30 30 20 42', 'M30 30 L76 30', 'M16 54 L84 54', 'M50 30 Q48 66 18 84', 'M50 56 Q66 72 84 84']
        )
      ),
      n5('刀', 'dāo', ['弯刀；裁切', 'knife; blade'], 'pictograph', ['刀'], '兵',
        ['甲骨文画出一把短柄弯背宽刃的商代青铜刀，作右偏旁化作立刀旁「刂」。', 'Oracle Bone 刀 sketched a curved single-edged bronze knife — becoming right radical 刂 in 剑, 刻, and 分.'],
        make5Stages(
          ['M52 16 Q72 34 66 74', 'M52 16 Q42 46 32 76', 'M42 48 L66 48'],
          ['M24 24 L76 24 Q72 68 62 82 L50 76', 'M48 24 Q42 58 20 82'],
          ['M22 24 L78 24 Q74 70 62 84 L50 78', 'M48 24 Q42 60 18 84'],
          ['M22 24 L78 24 Q74 70 62 84 L50 78', 'M48 24 Q42 60 18 84'],
          ['M22 24 L78 24 Q74 70 62 84 L50 78', 'M48 24 Q42 60 18 84']
        )
      ),
    ],
  },

  // 9. Script, Divination, Tools & Five Colors (17 chars)
  {
    id: 'family-script-tools',
    rootComponent: '文',
    category: 'object',
    title: bi('文史典印 · 卜玉五色', 'Writing, Seals, Tools & Colors'),
    subtitle: bi('文、史、典、印、艺、臣、卜、兆、主、工、斤、斗、力、白、黑、黄、丹——中华文脉与工匠色彩源流', 'Pattern, history, classic, seal, art, oracle cracks, tools & natural pigments attested in Shang Oracle Bone'),
    accentColor: '#8A5E14',
    nodes: [
      n5('文', 'wén', ['纹理；文化', 'pattern; script; culture'], 'pictograph', ['文'], null,
        ['甲骨文画着一个正面站立的人，胸口绘有精美对称纹饰——从花纹升华为「文字」「文化」。', 'Oracle Bone 文 sketched a standing figure with ornate chest patterns — evolving from motif to “writing” and “culture”.'],
        make5Stages(
          ['M50 16 L50 32', 'M22 36 L78 36', 'M50 36 L38 52 L50 64 L62 52 Z', 'M40 62 L24 84 M60 62 L76 84'],
          ['M48 16 L54 28', 'M18 34 L82 34', 'M62 34 Q48 64 20 84', 'M34 38 Q52 66 82 84'],
          ['M48 14 L54 26', 'M16 34 L84 34', 'M64 34 Q48 66 18 84', 'M34 38 Q52 66 84 84'],
          ['M48 14 L54 26', 'M16 34 L84 34', 'M64 34 Q48 66 18 84', 'M34 38 Q52 66 84 84'],
          ['M48 14 L54 26', 'M16 34 L84 34', 'M64 34 Q48 66 18 84', 'M34 38 Q52 66 84 84']
        )
      ),
      n5('史', 'shǐ', ['史官；历史', 'history; scribe'], 'compound', ['中', '又'], '文',
        ['甲骨文画着一只右手「又」高举着刻字竹板或计数简册，描绘记录国政大事的古代史官。', 'Oracle Bone 史 drew a right hand holding up a wooden tally board — the ancient court chronicler.'],
        make5Stages(
          ['M30 18 L70 18 L66 44 L34 44 Z', 'M50 14 L50 56', 'M50 56 Q38 68 24 82', 'M50 56 L76 82'],
          ['M26 26 L74 26 L70 52 L30 52 Z', 'M50 14 Q48 64 20 84', 'M34 56 Q56 72 82 84'],
          ['M24 26 L76 26 L72 52 L28 52 Z', 'M50 14 Q48 66 18 84', 'M32 56 Q56 74 84 84'],
          ['M24 26 L76 26 L72 52 L28 52 Z', 'M50 14 Q48 66 18 84', 'M32 56 Q56 74 84 84'],
          ['M24 26 L76 26 L72 52 L28 52 Z', 'M50 14 Q48 66 18 84', 'M32 56 Q56 74 84 84']
        )
      ),
      n5('典', 'diǎn', ['经典；典籍', 'classic; canon'], 'compound', ['曲', '八'], '史',
        ['甲骨文画着下方一双恭敬托举的手「廾」，高高捧起一卷编绳竹书「册」——值得双手奉读的重要典籍！', 'Oracle Bone 典 showed two reverent hands (廾) lifting a bound bamboo book (册) — a timeless classic!'],
        make5Stages(
          ['M28 18 L28 56 M42 16 L42 58 M58 16 L58 58 M72 18 L72 56', 'M22 36 Q50 44 78 36', 'M28 62 L40 82 M72 62 L60 82 M22 68 L78 68'],
          ['M26 28 L74 28 L74 62 L26 62 Z', 'M26 45 L74 45 M42 16 L42 62 M58 16 L58 62', 'M16 62 L84 62', 'M38 70 L20 84 M62 70 L82 84'],
          ['M26 28 L74 28 L74 62 L26 62 Z', 'M26 45 L74 45 M42 16 L42 62 M58 16 L58 62', 'M14 62 L86 62', 'M38 70 L18 84 M62 70 L84 84'],
          ['M26 28 L74 28 L74 62 L26 62 Z', 'M26 45 L74 45 M42 16 L42 62 M58 16 L58 62', 'M14 62 L86 62', 'M38 70 L18 84 M62 70 L84 84'],
          ['M26 28 L74 28 L74 62 L26 62 Z', 'M26 45 L74 45 M42 16 L42 62 M58 16 L58 62', 'M14 62 L86 62', 'M38 70 L18 84 M62 70 L84 84']
        )
      ),
      n5('印', 'yìn', ['印章；印刷', 'seal; stamp; print'], 'compound', ['𠂉', '卩'], '文',
        ['甲骨文画着一只右手「爪」按压在跪坐人影「卩」上，本义按压留痕，后发展为朱红「印章」与印刷术。', 'Oracle Bone 印 depicted a hand pressing down to leave an impression — giving birth to carved seals and printing.'],
        make5Stages(
          ['M26 22 Q40 28 46 46 M34 18 L44 34 M20 34 L38 42', 'M62 28 L78 28 L74 58 L62 58', 'M62 28 L62 82'],
          ['M46 18 Q36 24 24 28', 'M24 28 L24 72 L48 64', 'M24 48 L46 48', 'M56 26 L80 26 L78 66 L68 60', 'M56 26 L56 86'],
          ['M46 18 Q36 24 22 28', 'M22 28 L22 72 L48 62', 'M22 48 L46 48', 'M56 26 L82 26 L78 68 L68 60', 'M56 26 L56 86'],
          ['M46 18 Q36 24 22 28', 'M22 28 L22 72 L48 62', 'M22 48 L46 48', 'M56 26 L82 26 L78 68 L68 60', 'M56 26 L56 86'],
          ['M46 18 Q36 24 22 28', 'M22 28 L22 72 L48 62', 'M22 48 L46 48', 'M56 26 L82 26 L78 68 L68 60', 'M56 26 L56 86']
        )
      ),
      n5('艺', 'yì', ['艺术；栽植', 'art; craft; plant'], 'compound', ['艹', '乙'], '文',
        ['甲骨文「埶」画着一个人跪在地上、双手小心翼翼栽种一株嫩苗——细心耕耘的技艺升华为「艺术」。', 'Oracle Bone 埶 (ancient 艺) drew a kneeling gardener gently planting a sapling — art as patient cultivation!'],
        make5Stages(
          ['M32 22 L32 76 M20 36 L44 36 M22 54 L42 54 M18 76 L46 76', 'M70 30 Q58 46 62 76 M56 44 L76 44 M54 54 L44 50'],
          ['M18 30 L82 30 M36 16 L36 42 M64 16 L64 42', 'M24 50 L70 50 Q52 72 34 80 Q50 86 80 82 L82 70'],
          ['M16 30 L84 30 M36 16 L36 42 M64 16 L64 42', 'M24 52 L70 52 Q50 74 32 80 Q48 86 82 82 L84 70'],
          ['M16 30 L84 30 M36 16 L36 42 M64 16 L64 42', 'M24 52 L70 52 Q50 74 32 80 Q48 86 82 82 L84 70'],
          ['M16 30 L84 30 M36 16 L36 42 M64 16 L64 42', 'M24 52 L70 52 Q50 74 32 80 Q48 86 82 82 L84 70']
        )
      ),
      n5('臣', 'chén', ['大臣；垂目', 'minister; statesman'], 'pictograph', ['臣'], '史',
        ['甲骨文画出一只竖立俯视的眼睛「目」，象征官员低头垂目、恭敬聆听百姓与朝政的姿态。', 'Oracle Bone 臣 drew a vertical eye looking downward — an attentive minister listening humbly.'],
        make5Stages(
          ['M36 18 Q68 24 66 50 Q68 76 36 82 Q28 50 36 18 Z', 'M46 46 L54 46'],
          ['M24 20 L78 20', 'M24 20 L24 82 L80 82', 'M52 20 L52 38', 'M24 38 L72 38 L72 60 L24 60', 'M52 60 L52 82'],
          ['M24 20 L80 20', 'M24 20 L24 82 L82 82', 'M52 20 L52 38', 'M24 38 L74 38 L74 60 L24 60', 'M52 60 L52 82'],
          ['M24 20 L80 20', 'M24 20 L24 82 L82 82', 'M52 20 L52 38', 'M24 38 L74 38 L74 60 L24 60', 'M52 60 L52 82'],
          ['M24 20 L80 20', 'M24 20 L24 82 L82 82', 'M52 20 L52 38', 'M24 38 L74 38 L74 60 L24 60', 'M52 60 L52 82']
        )
      ),
      n5('卜', 'bǔ', ['占卜；龟甲裂纹', 'divination; oracle crack'], 'pictograph', ['丨', '丶'], '文',
        ['甲骨文直接描画灼烧龟甲表面崩裂出的一纵一斜两条裂纹，是甲骨文诞生的历史见证。', 'Oracle Bone 卜 literally sketches the branching crack across a heated tortoise shell.'],
        make5Stages(
          ['M44 16 L44 84', 'M44 48 L72 30'],
          ['M44 16 L44 84', 'M44 44 L72 56'],
          ['M44 14 L44 86', 'M44 42 L74 56'],
          ['M44 14 L44 86', 'M44 40 L74 56'],
          ['M44 14 L44 86', 'M44 40 L74 56']
        )
      ),
      n5('兆', 'zhào', ['预兆；龟裂', 'omen; sign; trillion'], 'pictograph', ['儿', '丷'], '卜',
        ['甲骨文画出灼烧龟甲后左右对称延展的多道细密龟裂纹，古人观纹察吉凶，遂称「征兆」。', 'Oracle Bone 兆 traced symmetric branching cracks across a heated shell — read as omens (征兆).'],
        make5Stages(
          ['M36 20 Q42 50 28 80', 'M64 20 Q58 50 72 80', 'M22 36 L34 44 M20 62 L32 54', 'M78 36 L66 44 M80 62 L68 54'],
          ['M40 16 L40 52 Q38 72 20 84', 'M20 34 L34 44 M18 62 L36 52', 'M58 16 L58 76 Q58 84 82 84 L82 72', 'M78 32 L62 44 M62 52 L78 62'],
          ['M40 16 L40 52 Q38 74 18 84', 'M20 34 L34 44 M18 62 L36 52', 'M58 16 L58 76 Q58 84 84 84 L84 72', 'M78 32 L62 44 M62 52 L78 62'],
          ['M40 16 L40 52 Q38 74 18 84', 'M20 34 L34 44 M18 62 L36 52', 'M58 16 L58 76 Q58 84 84 84 L84 72', 'M78 32 L62 44 M62 52 L78 62'],
          ['M40 16 L40 52 Q38 74 18 84', 'M20 34 L34 44 M18 62 L36 52', 'M58 16 L58 76 Q58 84 84 84 L84 72', 'M78 32 L62 44 M62 52 L78 62']
        )
      ),
      n5('主', 'zhǔ', ['灯火；主人', 'lamp flame; host'], 'pictograph', ['丶', '王'], '卜',
        ['甲骨文画出一盏高足油灯，顶端一点正是明亮摇曳的灯火——一灯居中照亮满室，引申为「主人」。', 'Oracle Bone 主 drew a pedestal oil lamp crowned with a bright flame dot — the focal point of the home (“host”).'],
        make5Stages(
          ['M50 14 Q44 22 50 28 Q56 22 50 14', 'M28 34 L72 34', 'M50 34 L50 80', 'M24 80 L76 80'],
          ['M46 14 L54 24', 'M24 32 L76 32', 'M28 56 L72 56', 'M18 80 L82 80', 'M50 32 L50 80'],
          ['M46 14 L54 24', 'M22 32 L78 32', 'M26 56 L74 56', 'M16 82 L84 82', 'M50 32 L50 82'],
          ['M46 14 L54 24', 'M22 32 L78 32', 'M26 56 L74 56', 'M16 82 L84 82', 'M50 32 L50 82'],
          ['M46 14 L54 24', 'M22 32 L78 32', 'M26 56 L74 56', 'M16 82 L84 82', 'M50 32 L50 82']
        )
      ),
      n5('工', 'gōng', ['工匠；曲尺', 'craft; artisan'], 'pictograph', ['工'], '文',
        ['甲骨文画出古代木匠建筑师使用的规矩曲尺或夯土重器，简洁三笔象征精益求精的工匠精神。', 'Oracle Bone 工 sketched an ancient carpenter’s square or tamping tool — three crisp strokes embodying craft.'],
        make5Stages(
          ['M26 24 L74 24', 'M50 24 L50 76', 'M24 76 L76 76'],
          ['M24 24 L76 24', 'M50 24 L50 78', 'M18 78 L82 78'],
          ['M22 24 L78 24', 'M50 24 L50 78', 'M16 78 L84 78'],
          ['M22 24 L78 24', 'M50 24 L50 78', 'M14 78 L86 78'],
          ['M22 24 L78 24', 'M50 24 L50 78', 'M14 78 L86 78']
        )
      ),
      n5('斤', 'jīn', ['斧斤；市斤', 'ancient axe; jin (500g)'], 'pictograph', ['斤'], '工',
        ['甲骨文画出一把弯柄宽刃的伐木青铜斧，后演变为中国菜市场日用的重量单位「斤」。', 'Oracle Bone 斤 drew a curved-handle bronze axe — today the everyday 500g market weight across China.'],
        make5Stages(
          ['M62 18 L34 28', 'M34 28 L34 78', 'M34 44 L66 44', 'M56 44 L56 80'],
          ['M66 16 Q48 22 30 28', 'M30 28 Q28 60 18 82', 'M30 46 L82 46', 'M60 46 L60 84'],
          ['M68 16 Q48 22 28 28', 'M28 28 Q28 60 18 84', 'M28 46 L84 46', 'M60 46 L60 86'],
          ['M68 16 Q48 22 28 28', 'M28 28 Q28 60 18 84', 'M28 46 L84 46', 'M60 46 L60 86'],
          ['M68 16 Q48 22 28 28', 'M28 28 Q28 60 18 84', 'M28 46 L84 46', 'M60 46 L60 86']
        )
      ),
      n5('斗', 'dǒu', ['北斗；量勺', 'dipper; Big Dipper'], 'pictograph', ['斗'], '工',
        ['甲骨文画出一把长柄深槽的舀酒量米木勺，古人仰望北方夜空七星酷似此勺，遂名「北斗」。', 'Oracle Bone 斗 sketched a long-handled grain scoop — lending its name to the Big Dipper (北斗).'],
        make5Stages(
          ['M26 24 L54 24 L50 48 L30 48 Z', 'M52 46 L74 82'],
          ['M30 22 L42 32', 'M24 40 L36 50', 'M16 62 L84 54', 'M62 14 L62 86'],
          ['M30 20 L42 30', 'M24 38 L36 48', 'M16 62 L84 54', 'M62 14 L62 86'],
          ['M30 20 L42 30', 'M24 38 L36 48', 'M16 62 L84 54', 'M62 14 L62 86'],
          ['M30 20 L42 30', 'M24 38 L36 48', 'M16 62 L84 54', 'M62 14 L62 86']
        )
      ),
      n5('力', 'lì', ['力量；木犁', 'strength; wooden plow'], 'pictograph', ['力'], '工',
        ['甲骨文画着一把古代翻土耕作的尖刃木犁（耒耜），挥犁耕田需用气力，故引申为「力量」。', 'Oracle Bone 力 drew a pointed wooden plow — tilling soil required effort, evolving into “strength” (and 男 = 田 + 力).'],
        make5Stages(
          ['M54 16 Q42 52 24 82', 'M38 42 L68 38 L58 76'],
          ['M22 34 L76 34 Q72 72 60 84 L50 78', 'M50 14 Q44 58 20 84'],
          ['M20 34 L78 34 Q72 74 60 84 L50 78', 'M50 14 Q44 60 18 84'],
          ['M20 34 L78 34 Q72 74 60 84 L50 78', 'M50 14 Q44 60 18 84'],
          ['M20 34 L78 34 Q72 74 60 84 L50 78', 'M50 14 Q44 60 18 84']
        )
      ),
      n5('白', 'bái', ['洁白；留白', 'white; clear'], 'pictograph', ['白'], '文',
        ['甲骨文画出一颗洁白光润的米粒或初升太阳轮廓，引申出纯净洁白与明晰「明白」。', 'Oracle Bone 白 sketched a radiant orb or husked grain — extending to pure white and clarity (明白).'],
        make5Stages(
          ['M50 16 Q28 40 32 76 L68 76 Q72 40 50 16 Z', 'M36 52 L64 52'],
          ['M50 16 L42 32', 'M28 32 L72 32 L70 82 L30 82 Z', 'M30 56 L70 56'],
          ['M50 14 L42 32', 'M26 32 L74 32 L72 82 L28 82 Z', 'M28 56 L72 56'],
          ['M50 14 L42 32', 'M26 32 L74 32 L72 82 L28 82 Z', 'M28 56 L72 56'],
          ['M50 14 L42 32', 'M26 32 L74 32 L72 82 L28 82 Z', 'M28 56 L72 56']
        )
      ),
      n5('黑', 'hēi', ['墨黑；玄色', 'black; dark'], 'pictograph', ['黑'], '白',
        ['甲骨文画着炉火「灬」在烟囱口下方不断燃烧熏黑，以烟熏之色造出「黑」。', 'Oracle Bone 黑 showed a chimney darkened by rising soot from flames (灬) burning directly beneath.'],
        make5Stages(
          ['M30 18 L70 18 L66 44 L34 44 Z', 'M38 26 L44 34 M62 26 L56 34', 'M50 44 L50 72 M24 72 L76 72', 'M28 76 L24 84 M44 76 L44 84 M58 76 L58 84 M72 76 L76 84'],
          ['M26 16 L74 16 L70 42 L30 42 Z', 'M36 24 L42 32 M64 24 L58 32', 'M50 16 L50 66 M28 54 L72 54 M18 66 L82 66', 'M22 74 L16 84 M40 74 L42 84 M58 74 L60 84 M74 74 L82 84'],
          ['M26 16 L74 16 L70 42 L30 42 Z', 'M36 24 L42 32 M64 24 L58 32', 'M50 16 L50 66 M26 54 L74 54 M16 66 L84 66', 'M22 74 L16 84 M40 74 L42 84 M58 74 L60 84 M74 74 L84 84'],
          ['M26 16 L74 16 L70 42 L30 42 Z', 'M36 24 L42 32 M64 24 L58 32', 'M50 16 L50 66 M26 54 L74 54 M16 66 L84 66', 'M22 74 L16 84 M40 74 L42 84 M58 74 L60 84 M74 74 L84 84'],
          ['M26 16 L74 16 L70 42 L30 42 Z', 'M36 24 L42 32 M64 24 L58 32', 'M50 16 L50 66 M26 54 L74 54 M16 66 L84 66', 'M22 74 L16 84 M40 74 L42 84 M58 74 L60 84 M74 74 L84 84']
        )
      ),
      n5('黄', 'huáng', ['黄色；黄河', 'yellow; golden'], 'pictograph', ['廿', '由', '八'], '白',
        ['甲骨文画着站立人形腰间佩戴一块璀璨圆玉佩，后专指温暖尊贵的中华大地之色「黄」。', 'Oracle Bone 黄 pictured a figure wearing a luminous jade pendant at the waist — naming imperial yellow and the Yellow River.'],
        make5Stages(
          ['M50 16 L50 38', 'M28 32 L72 32', 'M34 40 C34 62 66 62 66 40 C66 36 34 36 34 40 Z', 'M42 62 L28 84 M58 62 L72 84'],
          ['M20 24 L80 24 M36 14 L36 34 M64 14 L64 34', 'M16 36 L84 36', 'M28 46 L72 46 L70 72 L30 72 Z', 'M50 36 L50 72 M30 59 L70 59', 'M38 76 L20 86 M62 76 L82 86'],
          ['M20 24 L80 24 M36 14 L36 34 M64 14 L64 34', 'M14 36 L86 36', 'M28 46 L72 46 L70 72 L30 72 Z', 'M50 36 L50 72 M30 59 L70 59', 'M38 76 L18 86 M62 76 L84 86'],
          ['M20 24 L80 24 M36 14 L36 34 M64 14 L64 34', 'M14 36 L86 36', 'M28 46 L72 46 L70 72 L30 72 Z', 'M50 36 L50 72 M30 59 L70 59', 'M38 76 L18 86 M62 76 L84 86'],
          ['M20 24 L80 24 M36 14 L36 34 M64 14 L64 34', 'M14 36 L86 36', 'M28 46 L72 46 L70 72 L30 72 Z', 'M50 36 L50 72 M30 59 L70 59', 'M38 76 L18 86 M62 76 L84 86']
        )
      ),
      n5('丹', 'dān', ['丹青；朱砂', 'cinnabar; sincere'], 'pictograph', ['冂', '一', '丶'], '黄',
        ['甲骨文画出一方开采矿石的矿井，正中一点正是天然红色朱砂矿，由此诞生国画雅称「丹青」。', 'Oracle Bone 丹 drew a mine shaft with a single dot of crimson cinnabar ore inside — source of 丹青 (Chinese painting).'],
        make5Stages(
          ['M28 20 L72 20 L72 80 L28 80 Z', 'M48 48 L52 52'],
          ['M32 20 L32 62 Q30 76 20 84', 'M32 20 L68 20 L68 84 L58 78', 'M46 32 L54 40', 'M16 54 L84 54'],
          ['M32 20 L32 62 Q30 76 18 84', 'M32 20 L68 20 L68 84 L58 78', 'M46 32 L54 40', 'M14 54 L86 54'],
          ['M32 20 L32 62 Q30 76 18 84', 'M32 20 L68 20 L68 84 L58 78', 'M46 32 L54 40', 'M14 54 L86 54'],
          ['M32 20 L32 62 Q30 76 18 84', 'M32 20 L68 20 L68 84 L58 78', 'M46 32 L54 40', 'M14 54 L86 54']
        )
      ),
    ],
  },
];
