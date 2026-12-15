// 34 Authentic 5-Stage Shang Oracle Bone Evolutions — Set D (Gan-Zhi Calendar, Directions & Nature/Farm)
// Every character is solidly attested in 《甲骨文合集》.

import { bi, ORACLE_CITATION, make5Ancient } from './etymology_helpers.mjs';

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

export const ORACLE_FAMILIES_D = [
  // 1. Stems, Branches & Directions (17 chars)
  {
    id: 'family-oracle-stems-dir',
    rootComponent: '甲',
    category: 'nature',
    title: bi('殷商干支方位 · 甲乙左右', 'Shang Calendar & Space · Stems, Branches & Directions'),
    subtitle: bi('甲、乙、丙、丁、己、辛、丑、辰、午、未、申、左、右、前、后、外、方——甲骨卜辞每日纪日与辨方的核心符号', 'Heavenly Stems, Earthly Branches & spatial directions inscribed daily on Shang oracle bones'),
    accentColor: '#7A4B2A',
    nodes: [
      n5('甲', 'jiǎ', ['天干第一；甲骨', 'first stem; shell/armor'], 'pictograph', ['甲'], null,
        ['甲骨文作十字形（象龟甲裂纹或铠甲鳞片），列十天干之首，商王「上甲」「甲骨文」皆源于此。', 'Shang Oracle Bone draws a crisp cross (turtle plastron cleft or armor plate) — first of the Ten Heavenly Stems.'],
        make5Ancient('甲',
          ['M50 20 L50 82', 'M22 50 L78 50'],
          ['M50 18 L50 84', 'M24 44 L76 44', 'M32 24 L68 24 L68 60 L32 60 Z'],
          ['M24 22 L76 22 L74 60 L26 60 Z', 'M26 42 L74 42', 'M50 22 L50 88']
        )
      ),
      n5('乙', 'yǐ', ['天干第二；幼芽', 'second stem; sprouting curve'], 'pictograph', ['乙'], '甲',
        ['甲骨文作柔韧曲折的弧线，象草木初生弯曲破土之状或流水曲折，位列十天干第二。', 'Shang Oracle Bone draws a supple curving line — a tender shoot bending as it pushes through soil, 2nd Heavenly Stem.'],
        make5Ancient('乙',
          ['M36 18 Q64 38 36 58 Q28 74 72 82'],
          ['M28 24 L62 24 Q34 56 34 74 Q34 84 78 82'],
          ['M24 22 L68 22 Q34 54 32 76 Q32 86 82 84 L82 70']
        )
      ),
      n5('丙', 'bǐng', ['天干第三；台基', 'third stem; plinth/fish tail'], 'pictograph', ['丙'], '甲',
        ['甲骨文象稳固底座或鱼尾之形，殷商卜辞高频作十天干第三位，亦用于商王庙号「外丙」。', 'Shang Oracle Bone draws a broad ceremonial plinth or fish-tail — 3rd Heavenly Stem used constantly in Shang day-naming.'],
        make5Ancient('丙',
          ['M26 24 L74 24', 'M26 42 L26 82 M74 42 L74 82', 'M26 42 L50 62 L74 42'],
          ['M22 22 L78 22', 'M26 40 L74 40 L74 82 M26 40 L26 82', 'M50 22 Q48 56 34 72 M50 54 L68 72'],
          ['M20 22 L80 22', 'M24 40 L76 40 L76 84 M24 40 L24 84', 'M50 22 Q48 56 32 74 M50 54 L70 74']
        )
      ),
      n5('丁', 'dīng', ['天干第四；钉头', 'fourth stem; nail head'], 'pictograph', ['丁'], '甲',
        ['甲骨文绘作圆点或方框（俯视钉帽之形），后演为钉身「丁」，殷商武丁大帝即以此为庙号。', 'Shang Oracle Bone drew a solid dot or square (top view of a nail head) — 4th Stem and namesake of Shang King Wu Ding.'],
        make5Ancient('丁',
          ['M34 34 L66 34 L66 66 L34 66 Z'],
          ['M32 30 Q50 24 68 30 Q72 50 50 60 Q28 50 32 30 Z', 'M50 56 L50 82'],
          ['M18 26 L82 26', 'M50 26 L50 86 L38 78']
        )
      ),
      n5('己', 'jǐ', ['自己；天干第六', 'oneself; sixth stem'], 'pictograph', ['己'], '甲',
        ['甲骨文象曲折缠绕的织丝纪线之形，位列十天干第六，后借指「自己」。', 'Shang Oracle Bone draws a bent silk-guiding thread — 6th Heavenly Stem, later loaned to mean “oneself”.'],
        make5Ancient('己',
          ['M26 24 L68 24 L68 50 L26 50 L26 80 L76 80'],
          ['M24 22 L72 22 L72 50 L24 50 L24 82 L80 82'],
          ['M24 22 L74 22 L74 50 L24 50 L24 80 Q24 86 82 86 L82 72']
        )
      ),
      n5('辛', 'xīn', ['辛苦；天干第八', 'pungent; toil; eighth stem'], 'pictograph', ['辛'], '甲',
        ['甲骨文象带平柄的尖锐刻刀/平头针具，触之锐痛，位列天干第八，引申为辛辣与辛苦。', 'Shang Oracle Bone draws a sharp flat-topped chisel/stylus — 8th Heavenly Stem, extending to pungent spice and hard toil.'],
        make5Ancient('辛',
          ['M34 18 L50 34 L66 18', 'M28 40 L72 40', 'M50 34 L50 86'],
          ['M32 18 L50 34 L68 18', 'M24 38 L76 38 M32 54 L68 54', 'M50 34 L50 86'],
          ['M48 12 L52 20 M24 24 L76 24 M36 26 L42 42 M64 26 L58 42 M18 46 L82 46 M26 64 L74 64 M50 46 L50 88']
        )
      ),
      n5('丑', 'chǒu', ['地支第二；扭手', 'second branch; Ox hour'], 'pictograph', ['丑'], '甲',
        ['甲骨文绘五指弯曲抓握的手爪之形（本义扭曲），列十二地支第二，对应清晨丑时与生肖牛。', 'Shang Oracle Bone draws a hand flexing its fingers — 2nd Earthly Branch, linked to the Ox zodiac.'],
        make5Ancient('丑',
          ['M46 18 L46 82', 'M46 30 L72 24', 'M46 48 L74 44', 'M46 66 L70 64'],
          ['M28 24 L74 24 L68 82', 'M48 24 L42 82', 'M20 52 L80 52', 'M16 82 L84 82'],
          ['M26 22 L74 22 L68 82', 'M48 22 L42 82', 'M20 52 L80 52', 'M16 82 L84 82']
        )
      ),
      n5('辰', 'chén', ['星辰；地支第五', 'stars; morning; fifth branch'], 'pictograph', ['辰'], '甲',
        ['甲骨文象贝壳制作的古农具蜃镰（亦作耕作「农」的核心部件），列十二地支第五，引申为时辰与星辰。', 'Shang Oracle Bone depicts a shell-blade farming sickle (the root of 农) — 5th Earthly Branch, extending to time and stars.'],
        make5Ancient('辰',
          ['M30 22 L72 22 L64 44 L36 44 Z', 'M36 44 Q28 66 20 82', 'M48 44 L48 82 M48 64 L74 82'],
          ['M24 20 L78 20 M26 20 Q24 60 16 84', 'M36 36 L74 36 M28 50 L82 50 M40 50 L40 84 L58 74 M76 54 L60 66 M54 54 L84 84'],
          ['M24 18 L78 18 M26 18 Q24 60 14 86', 'M36 36 L74 36 M28 50 L84 50 M40 50 L40 84 L58 74 M78 54 L60 66 M52 54 L84 84']
        )
      ),
      n5('午', 'wǔ', ['正午；地支第七', 'noon; seventh branch'], 'pictograph', ['午'], '甲',
        ['甲骨文象两头粗中间细的舂米木杵（初文「杵」），借作十二地支第七，指日上中天的正午时分。', 'Shang Oracle Bone draws a wooden grain pestle — 7th Earthly Branch, marking high noon (正午).'],
        make5Ancient('午',
          ['M50 14 L50 86', 'M36 28 Q50 40 64 28', 'M36 72 Q50 60 64 72'],
          ['M50 14 L50 86', 'M32 34 L68 34', 'M22 58 L78 58'],
          ['M40 16 Q32 34 22 46', 'M32 34 L76 34', 'M18 58 L82 58', 'M52 34 L52 88']
        )
      ),
      n5('未', 'wèi', ['尚未；地支第八', 'not yet; eighth branch'], 'pictograph', ['未'], '甲',
        ['甲骨文象大树枝叶层层叠叠、繁茂生长的形态，列十二地支第八，后借作否定副词「尚未」。', 'Shang Oracle Bone draws a tree with layered, abundant upper branches — 8th Earthly Branch, later loaned for “not yet”.'],
        make5Ancient('未',
          ['M50 18 L50 86', 'M26 30 L50 44 L74 30', 'M22 48 L50 60 L78 48', 'M30 82 L50 62 L70 82'],
          ['M28 32 L72 32', 'M20 52 L80 52', 'M50 14 L50 86', 'M50 52 L22 82 M50 52 L78 82'],
          ['M26 32 L74 32', 'M18 52 L82 52', 'M50 14 L50 88', 'M50 52 L20 84 M50 52 L80 84']
        )
      ),
      n5('申', 'shēn', ['电光；地支第九', 'lightning; stretch; ninth branch'], 'pictograph', ['申'], '甲',
        ['甲骨文象天际划破长空的曲折闪电（即「电」与「神」的象形初文），列十二地支第九，引申为伸展与申明。', 'Shang Oracle Bone draws a jagged bolt of lightning (the archaic root of 电 and 神) — 9th Earthly Branch, meaning stretch/declare.'],
        make5Ancient('申',
          ['M62 14 L38 42 L62 56 L38 86', 'M30 34 L42 42 M58 56 L72 64'],
          ['M30 28 Q50 20 70 28 L70 68 Q50 76 30 68 Z', 'M50 14 L50 86', 'M30 48 L70 48'],
          ['M24 28 L76 28 L74 70 L26 70 Z', 'M26 49 L74 49', 'M50 14 L50 88']
        )
      ),
      n5('左', 'zuǒ', ['左边；佐助', 'left; assist'], 'pictograph', ['𠂇', '工'], null,
        ['甲骨文象一只朝左伸出的三指左手（初文「𠂇」），金文小篆加曲尺「工」分化出「左」，指左侧与辅佐。', 'Shang Oracle Bone drew a left hand reaching left; Bronze & Seal added tool 工 to distinguish 左 (left / assist).'],
        make5Ancient('左',
          ['M52 24 L26 42 M52 38 L22 52 M52 52 L28 66', 'M52 24 Q58 56 64 82'],
          ['M20 34 L80 34', 'M52 16 Q42 54 18 82', 'M42 56 L78 56 M60 56 L60 80 M36 80 L84 80'],
          ['M18 32 L82 32', 'M50 14 Q42 54 16 84', 'M42 56 L78 56 M60 56 L60 82 M34 82 L86 82']
        )
      ),
      n5('右', 'yòu', ['右边；庇佑', 'right; bless/aid'], 'pictograph', ['𠂇', '口'], '左',
        ['甲骨文象朝右伸出的右手「又」，加「口」表以手相助、开口佑护，与「左」相对。', 'Shang Oracle Bone drew a right hand (又), paired with mouth (口) to convey lending a helping hand and blessing — opposite of 左.'],
        make5Ancient('右',
          ['M48 24 L74 42 M48 38 L78 52 M48 52 L72 66', 'M48 24 Q42 56 36 82'],
          ['M20 34 L80 34', 'M52 16 Q42 54 18 82', 'M40 56 L76 56 L74 82 L42 82 Z'],
          ['M18 32 L82 32', 'M50 14 Q42 54 16 84', 'M40 56 L78 56 L76 84 L42 84 Z']
        )
      ),
      n5('前', 'qián', ['前进；前面', 'front; forward; ahead'], 'compound', ['止', '舟', '刂'], '左',
        ['甲骨文作「歬」，绘脚印「止」稳稳立在「舟」上，人乘独木舟破浪直行即为「前」，小篆另加「刀」。', 'Shang Oracle Bone 歬 placed a foot (止) on a boat (舟) — gliding effortlessly forward on water.'],
        make5Ancient('前',
          ['M50 16 L50 40 M34 30 L50 30 M66 24 L66 40 M28 40 L72 40', 'M32 48 L68 48 L64 84 L36 84 Z M34 66 L66 66'],
          ['M34 16 L42 26 M66 16 L58 26 M18 32 L82 32', 'M24 44 L48 44 L48 84 M24 44 L24 84 M24 58 L48 58 M24 70 L48 70', 'M64 46 L64 74 M78 40 L78 86 L68 80'],
          ['M34 14 L42 26 M66 14 L58 26 M16 32 L84 32', 'M24 44 L48 44 L48 86 M24 44 L24 86 M24 58 L48 58 M24 70 L48 70', 'M64 46 L64 74 M78 40 L78 86 L68 80']
        )
      ),
      n5('后', 'hòu', ['皇后；以后', 'empress/ruler; after/behind'], 'compound', ['厂', '一', '口'], '前',
        ['甲骨文「后」绘女子产子或发令之形（与「司」互为左右镜像），指君主与王后；简体亦兼代先后之「後」。', 'Shang Oracle Bone shows a sovereign issuing commands (mirror of 司) — meaning queen/ruler, and in simplified script also “behind/after”.'],
        make5Ancient('后',
          ['M28 24 L72 24 M28 24 Q28 62 18 82', 'M34 40 L72 40', 'M36 56 L72 56 L70 80 L38 80 Z'],
          ['M72 16 Q50 24 28 28 M28 28 Q26 64 16 84', 'M30 44 L80 44', 'M36 58 L76 58 L74 84 L38 84 Z'],
          ['M74 14 Q50 22 26 26 M26 26 Q24 64 14 86', 'M28 44 L82 44', 'M34 58 L76 58 L74 84 L36 84 Z']
        )
      ),
      n5('外', 'wài', ['外面；中外', 'outside; foreign; beyond'], 'compound', ['夕', '卜'], '左',
        ['甲骨文左为弯月「夕」，右为龟甲占卜「卜」：古人常在白昼占卜，夜间「夕卜」乃出常规之外，遂为「外」。', 'Shang Oracle Bone pairs evening moon (夕) with divination crack (卜) — divining at night was “outside” custom, hence outside/beyond.'],
        make5Ancient('外',
          ['M36 20 Q20 44 36 74 Q26 52 38 38', 'M62 16 L62 84 M62 46 L82 60'],
          ['M36 18 Q24 44 16 56 M28 32 L48 32 Q42 66 20 84 M28 48 L38 56', 'M64 16 L64 86 M64 46 L84 62'],
          ['M36 16 Q24 44 14 56 M28 32 L48 32 Q42 66 18 84 M28 48 L38 56', 'M64 14 L64 88 M64 46 L86 62']
        )
      ),
      n5('方', 'fāng', ['四方；方国', 'direction; square; region'], 'pictograph', ['方'], '外',
        ['甲骨文象曲柄双齿农具「耒」之形，殷墟卜辞极高频用以指代周边「方国」与东西南北四方。', 'Shang Oracle Bone depicts a forked wooden plow with footrest — high-frequency Shang term for neighboring states and the four directions.'],
        make5Ancient('方',
          ['M50 14 L50 84', 'M26 30 L74 30', 'M26 30 L26 42 M74 30 L74 42', 'M50 66 L70 84'],
          ['M48 14 L52 24 M18 32 L82 32', 'M50 32 Q44 66 22 86', 'M48 48 L74 48 L66 84 L54 78'],
          ['M48 14 L52 24 M16 32 L84 32', 'M50 32 Q44 68 20 86', 'M48 48 L74 48 L66 86 L54 78']
        )
      ),
    ],
  },

  // 2. Time, Water, Farming & Living in Shang Oracle (17 chars)
  {
    id: 'family-oracle-nature-farm',
    rootComponent: '朝',
    category: 'nature',
    title: bi('殷商山川农牧 · 谷永牧渔', 'Shang Rivers & Harvest · Valleys, Herding & Life'),
    subtitle: bi('朝、暮、谷、沙、永、昔、昏、易、宿、牧、渔、采、饮、乘、牢、富、孕——甲骨文里的日月交替、江河牧渔与殷实生活', 'Dawn, dusk, flowing rivers, herding, fishing, shelter & new life vividly drawn in Shang Oracle Bone'),
    accentColor: '#264573',
    nodes: [
      n5('朝', 'zhāo', ['早晨；朝代', 'morning; court; dynasty'], 'compound', ['十', '日', '月'], null,
        ['甲骨文画面绝美：草莽丛中太阳「日」冉冉升起，天边尚悬一弯残「月」，描绘太阳初升、月未全落的清晨。', 'One of the most poetic Oracle glyphs: the sun (日) rising among wild grasses while a pale crescent moon (月) still lingers in the sky.'],
        make5Ancient('朝',
          ['M26 18 L26 34 M18 24 L26 30 L34 24', 'M22 40 L44 40 L44 60 L22 60 Z M33 48 L33 52', 'M26 66 L26 84 M18 72 L26 78 L34 72', 'M70 20 Q56 50 70 82 Q82 54 70 20'],
          ['M20 26 L48 26 M34 14 L34 38 M22 38 L46 38 L46 60 L22 60 Z M22 49 L46 49 M18 72 L50 72 M34 60 L34 86', 'M62 20 L82 20 L82 84 L74 78 M62 20 Q62 64 52 84 M62 42 L82 42 M62 60 L82 60'],
          ['M18 26 L48 26 M34 14 L34 38 M22 38 L46 38 L46 60 L22 60 Z M22 49 L46 49 M16 72 L50 72 M34 60 L34 88', 'M60 18 L82 18 L82 86 L74 78 M60 18 Q60 66 52 86 M60 40 L82 40 M60 58 L82 58']
        )
      ),
      n5('暮', 'mù', ['日暮；暮色', 'dusk; sunset; twilight'], 'compound', ['艹', '日', '大'], '朝',
        ['甲骨文本字作「莫」：太阳「日」沉入上下草莽之中，日落黄昏一目了然；后因「莫」借作否定，再加「日」造「暮」。', 'Shang Oracle Bone 莫 placed the sun (日) sinking deep between wild grasses; when 莫 was loaned for “not”, a second 日 formed 暮.'],
        make5Ancient('暮',
          ['M28 18 L28 36 M20 24 L28 30 L36 24 M72 18 L72 36 M64 24 L72 30 L80 24', 'M36 40 L64 40 L64 60 L36 60 Z M50 48 L50 52', 'M28 66 L28 84 M20 72 L28 78 L36 72 M72 66 L72 84 M64 72 L72 78 L80 72'],
          ['M20 22 L80 22 M36 14 L36 28 M64 14 L64 28', 'M30 32 L70 32 L68 50 L32 50 Z M32 41 L68 41', 'M18 58 L82 58 M50 50 Q42 64 20 70 M54 58 L82 70', 'M34 66 L66 66 L64 86 L36 86 Z M36 76 L64 76'],
          ['M20 20 L80 20 M36 12 L36 28 M64 12 L64 28', 'M30 32 L70 32 L68 50 L32 50 Z M32 41 L68 41', 'M16 58 L84 58 M50 50 Q42 64 18 70 M54 58 L84 70', 'M34 66 L66 66 L64 88 L36 88 Z M36 77 L64 77']
        )
      ),
      n5('昏', 'hūn', ['黄昏；昏暗', 'dusk; twilight; dim'], 'compound', ['氏', '日'], '暮',
        ['甲骨文绘太阳「日」沉落到地平线与人物下方，光线渐暗，即夕阳西沉的「黄昏」。', 'Shang Oracle Bone shows the sun (日) sinking low beneath a person/horizon — the dimming light of twilight.'],
        make5Ancient('昏',
          ['M24 26 L76 26 M50 14 L50 44 M32 44 L68 44', 'M34 56 L66 56 L64 82 L36 82 Z M44 68 L56 68'],
          ['M68 16 Q48 22 30 26 M30 26 L30 56 L50 48 M30 38 L78 36 M52 24 Q60 48 80 56', 'M32 62 L68 62 L66 86 L34 86 Z M34 74 L66 74'],
          ['M70 14 Q48 22 28 26 M28 26 L28 56 L50 48 M28 38 L80 36 M52 24 Q60 48 82 56', 'M32 62 L68 62 L66 86 L34 86 Z M34 74 L66 74']
        )
      ),
      n5('昔', 'xī', ['往昔；昔日', 'formerly; in the past'], 'compound', ['艹', '日'], '朝',
        ['甲骨文上为层层水波（或腊肉纹理），下为太阳「日」，本义洪水淹没往日或晒腊肉，引申为久远的「往昔」。', 'Shang Oracle Bone shows rippled floodwaters (or drying strips) above the sun (日) — recalling days of old.'],
        make5Ancient('昔',
          ['M22 24 Q36 16 50 24 Q64 32 78 24', 'M22 40 Q36 32 50 40 Q64 48 78 40', 'M32 56 L68 56 L66 82 L34 82 Z M44 68 L56 68'],
          ['M26 30 L74 30 M38 16 L38 48 M62 16 L62 48 M18 48 L82 48', 'M32 58 L68 58 L66 84 L34 84 Z M34 71 L66 71'],
          ['M24 30 L76 30 M38 16 L38 48 M62 16 L62 48 M16 48 L84 48', 'M32 58 L68 58 L66 86 L34 86 Z M34 72 L66 72']
        )
      ),
      n5('易', 'yì', ['变化；《易经》', 'change; easy; Book of Changes'], 'pictograph', ['日', '勿'], '朝',
        ['甲骨文象两只器皿倾倒酒水（或日光从云端洒下），本义流转赐予与变化无常，正是中华经典《易经》的书名。', 'Shang Oracle Bone shows liquid pouring from one vessel to another (or sunbeams breaking clouds) — ceaseless transformation (I Ching).'],
        make5Ancient('易',
          ['M30 22 L54 22 L46 44 L34 44 Z', 'M56 36 L64 48 M46 48 L56 66 M34 56 L46 78 M64 54 L76 74'],
          ['M32 18 L68 18 L66 44 L34 44 Z M34 31 L66 31', 'M44 46 L26 62 M36 54 L78 54 L70 84 L58 78 M48 54 L30 76 M62 54 L44 84'],
          ['M32 16 L68 16 L66 44 L34 44 Z M34 30 L66 30', 'M44 46 L24 62 M36 54 L80 54 L72 86 L58 78 M48 54 L28 76 M62 54 L44 86']
        )
      ),
      n5('永', 'yǒng', ['永远；永字八法', 'eternal; perpetual flow'], 'pictograph', ['永'], '朝',
        ['甲骨文绘一条支流纵横、绵延奔流的大河，以大川长流不息象征「永远」，楷书更以「永字八法」概括全部笔法。', 'Shang Oracle Bone depicts a long, branching river flowing endlessly — symbolizing eternity and inspiring calligraphy’s “Eight Principles of Yong”.'],
        make5Ancient('永',
          ['M50 14 Q42 46 50 86', 'M28 32 Q38 42 48 48', 'M72 32 Q62 42 52 48', 'M26 56 Q36 66 46 74', 'M74 56 Q64 66 54 74'],
          ['M46 14 L54 24', 'M32 34 L54 34 L54 86 L42 78', 'M22 52 L42 52 L20 78', 'M78 44 L56 58 M56 58 L82 84'],
          ['M46 14 L54 24', 'M30 34 L54 34 L54 88 L42 78', 'M20 52 L42 52 L18 80', 'M78 44 L54 58 M54 58 L84 84']
        )
      ),
      n5('谷', 'gǔ', ['山谷；溪谷', 'valley; gorge'], 'pictograph', ['八', '口'], '永',
        ['甲骨文上为两山夹峙水流喷涌而出，下为敞开的山口「口」，生动刻画泉水汇聚的深邃山谷。', 'Shang Oracle Bone shows water gushing down between folded slopes into an open canyon mouth (口) — a mountain valley.'],
        make5Ancient('谷',
          ['M38 18 L24 38 M62 18 L76 38', 'M46 32 L26 56 M54 32 L74 56', 'M34 62 L66 62 L64 84 L36 84 Z'],
          ['M38 18 L22 36 M62 18 L78 36', 'M50 32 L18 62 M50 32 L82 62', 'M32 62 L68 62 L66 86 L34 86 Z'],
          ['M38 16 L20 36 M62 16 L80 36', 'M50 30 L16 62 M50 30 L84 62', 'M32 62 L68 62 L66 86 L34 86 Z']
        )
      ),
      n5('沙', 'shā', ['细沙；沙洲', 'sand; gravel'], 'compound', ['氵', '少'], '谷',
        ['甲骨文在潺潺水流「水」旁点缀颗颗细小沙粒，水流退去后露出细碎泥沙，会意清晰至极。', 'Shang Oracle Bone scatters fine sand grains beside a flowing stream (水) — pebbles and sand revealed where water runs shallow.'],
        make5Ancient('沙',
          ['M32 16 Q24 46 34 84', 'M18 32 L22 38 M20 58 L24 64 M44 36 L48 42', 'M60 22 L66 28 M76 36 L70 42 M58 54 L64 60 M72 68 L66 76'],
          ['M24 20 Q18 38 26 54 Q32 68 20 84', 'M64 18 L64 60 M52 34 L42 52 M74 34 L86 50 M80 50 Q66 74 40 86'],
          ['M22 20 Q16 38 24 54 Q30 68 18 84', 'M64 16 L64 60 M52 34 L42 52 M74 34 L86 50 M82 50 Q66 74 38 86']
        )
      ),
      n5('宿', 'sù', ['住宿；星宿', 'lodge overnight; constellation'], 'compound', ['宀', '亻', '百'], '昏',
        ['甲骨文绘屋顶「宀」之下，一人「亻」安卧在编织草席「蓆/百」上休憩，本义夜晚寄宿，引申为二十八星宿。', 'Shang Oracle Bone depicts a person (亻) sleeping on a woven reed mat under a roof (宀) — lodging for the night, and the 28 lunar mansions.'],
        make5Ancient('宿',
          ['M20 32 L50 14 L80 32 M20 32 L20 44 M80 32 L80 44', 'M36 44 Q28 62 24 80 M32 58 L38 78', 'M52 44 L76 44 L76 80 L52 80 Z M52 56 L76 56 M52 68 L76 68'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 36 M80 24 L80 36', 'M36 38 Q26 58 18 68 M28 54 L28 84', 'M44 44 L82 44 M62 44 L56 54 M48 54 L78 54 L76 84 L50 84 Z M50 69 L76 69'],
          ['M50 12 L50 20 M18 24 L82 24 M18 24 L18 36 M82 24 L82 36', 'M36 38 Q26 58 16 68 M28 54 L28 86', 'M44 44 L82 44 M62 44 L56 54 M48 54 L78 54 L76 86 L50 86 Z M50 70 L76 70']
        )
      ),
      n5('牧', 'mù', ['放牧；牧童', 'herd cattle; shepherd'], 'compound', ['牜', '攵'], '谷',
        ['甲骨文左为有角之「牛」，右为手执教鞭「攴/攵」：手执长鞭在草原放牧牛羊，一望即明。', 'Shang Oracle Bone places a horned ox (牛) beside a hand holding a herding rod (攵) — tending livestock on open pasture.'],
        make5Ancient('牧',
          ['M22 24 Q34 36 46 24 M34 26 L34 80 M22 48 L46 48', 'M68 20 L68 50 M56 34 L80 28 M62 56 L82 82 M78 56 L58 82'],
          ['M24 24 L16 42 M20 38 L44 38 M32 18 L32 84 M14 66 L46 56', 'M62 18 L50 42 M56 34 L84 34 M76 34 Q68 68 46 84 M54 46 L84 84'],
          ['M24 22 L16 42 M20 38 L44 38 M32 16 L32 86 M14 66 L46 56', 'M62 16 L50 42 M56 34 L86 34 M76 34 Q68 68 46 86 M54 46 L86 86']
        )
      ),
      n5('渔', 'yú', ['渔夫；打鱼', 'fish; fishing'], 'compound', ['氵', '鱼'], '牧',
        ['甲骨文绘水中游鱼或手持钓竿在河流中捕鱼之形，商代已有渔猎官职，后规范作「水+鱼」。', 'Shang Oracle Bone depicts fishing by hand/line in a stream full of fish — standardized as water (氵) + fish (鱼).'],
        make5Ancient('渔',
          ['M22 22 Q16 46 26 82', 'M48 22 Q68 38 66 56 Q56 68 48 56 Q44 38 48 22 Z', 'M48 60 L38 78 M56 60 L68 78 M74 22 L82 44 L70 54'],
          ['M20 20 Q16 38 22 54 Q28 68 18 84', 'M58 18 L44 34 L72 34 M44 36 L78 36 L76 66 L46 66 Z M61 36 L61 66 M46 51 L76 51 M40 78 L84 78'],
          ['M20 20 Q16 38 22 54 Q28 68 18 84', 'M58 16 L44 34 L72 34 M44 36 L78 36 L76 66 L46 66 Z M61 36 L61 66 M46 51 L76 51 M38 76 L44 84 M52 76 L56 84 M66 76 L70 84 M78 76 L84 84'],
          { trad: '漁' }
        )
      ),
      n5('采', 'cǎi', ['采摘；神采', 'pick; pluck; gather'], 'compound', ['爫', '木'], '牧',
        ['甲骨文绘一只朝下抓握的手掌「爪」伸到树冠「木」上采摘果叶，本义采摘，引申为采集与光彩。', 'Shang Oracle Bone shows a downward-reaching hand (爪) plucking fruit straight from the crown of a tree (木).'],
        make5Ancient('采',
          ['M50 14 L50 38 M32 22 L44 38 M68 22 L56 38', 'M24 54 L76 54 M50 42 L50 86 M50 56 L26 82 M50 56 L74 82'],
          ['M68 14 Q48 20 24 22 M28 28 L34 38 M48 26 L52 38 M72 26 L64 38', 'M20 54 L80 54 M50 42 L50 86 M50 54 L20 84 M50 54 L80 84'],
          ['M70 14 Q48 20 22 22 M28 28 L34 38 M48 26 L52 38 M74 26 L64 38', 'M18 54 L82 54 M50 42 L50 88 M50 54 L18 84 M50 54 L82 84']
        )
      ),
      n5('饮', 'yǐn', ['饮食；畅饮', 'drink; beverage'], 'compound', ['饣', '欠'], '采',
        ['甲骨文绘一人俯身张大口、伸舌就着高口酒坛「酉」畅饮，生动如画；后改从「食/欠」。', 'Shang Oracle Bone vividly portrays a person leaning open-mouthed over a tall wine jar (酉) to drink.'],
        make5Ancient('饮',
          ['M22 30 L48 30 L44 78 L26 78 Z M26 52 L44 52', 'M68 20 Q56 32 54 44 L76 44 M64 46 Q62 68 50 82 M64 58 L80 82'],
          ['M30 16 L16 36 M30 16 L44 34 M22 38 L40 38 L38 62 L22 62 Z M22 38 L22 84 L42 74', 'M62 16 L52 40 M58 32 L84 32 L78 46 M64 44 Q62 70 46 84 M64 58 L84 84'],
          ['M30 16 L16 36 M30 16 L44 34 M22 38 L40 38 L38 62 L22 62 Z M22 38 L22 84 L42 74', 'M62 14 L52 40 M58 32 L86 32 L78 46 M64 44 Q62 70 44 86 M64 58 L86 86'],
          { trad: '飲' }
        )
      ),
      n5('乘', 'chéng', ['乘坐；乘风', 'ride; mount; multiply'], 'compound', ['禾', '北'], '采',
        ['甲骨文绘一人张开双足稳稳攀登在大树「木」杈之上，本义登高乘木，引申为乘车、乘舟与乘法。', 'Shang Oracle Bone shows a person perched atop a tall tree (木) — originally climbing high, extending to riding chariots and multiplying.'],
        make5Ancient('乘',
          ['M50 14 L50 86', 'M32 34 L50 42 L68 34 M26 54 L50 62 L74 54', 'M32 22 L42 36 M68 22 L58 36 M28 78 L50 62 L72 78'],
          ['M66 14 Q48 20 26 22 M20 34 L80 34 M22 50 L44 50 M38 38 L38 66 M56 50 L78 50 M62 38 L62 66', 'M50 22 L50 86 M50 62 L20 84 M50 62 L80 84'],
          ['M68 14 Q48 20 24 22 M18 34 L82 34 M20 50 L42 50 M38 38 L38 66 M58 50 L80 50 M62 38 L62 66', 'M50 20 L50 88 M50 62 L18 86 M50 62 L82 86']
        )
      ),
      n5('牢', 'láo', ['牢固；亡羊补牢', 'cattle pen; firm; secure'], 'compound', ['宀', '牛'], '牧',
        ['甲骨文在围栏/屋舍「宀」中圈养一头长角「牛」，本义关养祭牲的牛圈，引申为坚固牢靠。', 'Shang Oracle Bone encloses a horned ox (牛) inside a sturdy pen (宀) — originally a livestock corral, extending to firm and secure.'],
        make5Ancient('牢',
          ['M20 32 L50 14 L80 32 M20 32 L20 56 M80 32 L80 56', 'M34 40 Q50 52 66 40 M50 44 L50 84 M34 62 L66 62'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 38 M80 24 L80 38', 'M36 38 L24 56 M32 50 L74 50 M22 68 L80 68 M52 34 L52 86'],
          ['M50 12 L50 20 M18 24 L82 24 M18 24 L18 38 M82 24 L82 38', 'M36 38 L24 56 M32 50 L74 50 M20 68 L82 68 M52 34 L52 88']
        )
      ),
      n5('富', 'fù', ['富足；丰富', 'wealthy; abundant'], 'compound', ['宀', '畐'], '宿',
        ['甲骨文在屋宇「宀」之下放置一只腹大口圆、盛满美酒谷物的坛子「畐」：家有余粮美酒即为「富」。', 'Shang Oracle Bone stores a brimming wine/grain jar (畐) safely beneath a roof (宀) — household plenty and wealth.'],
        make5Ancient('富',
          ['M20 32 L50 14 L80 32 M20 32 L20 44 M80 32 L80 44', 'M36 42 L64 42 M40 48 L60 48 L66 78 L34 78 Z M50 48 L50 78 M36 62 L64 62'],
          ['M50 14 L50 20 M20 22 L80 22 M20 22 L20 34 M80 22 L80 34', 'M32 34 L68 34 M36 42 L64 42 L62 56 L38 56 Z', 'M28 62 L72 62 L70 86 L30 86 Z M50 62 L50 86 M30 74 L70 74'],
          ['M50 12 L50 20 M18 22 L82 22 M18 22 L18 34 M82 22 L82 34', 'M30 34 L70 34 M36 42 L64 42 L62 56 L38 56 Z', 'M26 62 L74 62 L72 86 L28 86 Z M50 62 L50 86 M28 74 L72 74']
        )
      ),
      n5('孕', 'yùn', ['怀孕；孕育', 'pregnant; nurture'], 'compound', ['乃', '子'], '宿',
        ['甲骨文温柔勾勒隆起腹部的母亲身形，腹中赫然怀抱着一个小小婴孩「子」，堪称最温暖的生命象形字。', 'Shang Oracle Bone tenderly draws a mother’s rounded silhouette cradling a tiny baby (子) inside — the timeless glyph of new life.'],
        make5Ancient('孕',
          ['M36 18 Q56 18 66 44 Q72 70 46 84', 'M36 18 Q26 46 34 82', 'M48 42 Q54 46 50 56 M44 48 L56 48 M48 56 L44 68 M50 56 L56 68'],
          ['M28 20 L70 20 L54 44 L76 44 Q72 68 58 72 M42 20 Q34 52 18 68', 'M34 58 L60 58 L46 68 M46 68 L46 88 L36 82 M20 74 L72 74'],
          ['M28 18 L72 18 L54 44 L78 44 Q72 68 58 72 M42 18 Q34 52 16 68', 'M34 58 L60 58 L46 68 M46 68 L46 88 L36 82 M18 74 L74 74']
        )
      ),
    ],
  },
];
