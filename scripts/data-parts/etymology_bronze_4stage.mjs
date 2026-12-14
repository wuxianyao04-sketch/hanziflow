// 20 Authentic 4-Stage Evolutions (Western Zhou Bronze -> Qin Small Seal -> Han Clerical -> Regular)
// Rigorously dated: these core cultural/philosophical characters are first solidly attested in Western Zhou Bronze
// or Warring States scripts, so we explicitly start at Bronze and NEVER fabricate an Oracle Bone form!

import { bi, BRONZE_CITATION, make4Stages } from './etymology_helpers.mjs';

function n4(char, pinyin, meaning, formation, components, parentChar, story, stages) {
  return {
    char,
    pinyin,
    meaning: bi(meaning[0], meaning[1]),
    formation,
    components,
    ...(parentChar ? { parentChar } : {}),
    story: bi(story[0], story[1]),
    sourceCitation: BRONZE_CITATION,
    stages,
  };
}

export const BRONZE_4STAGE_FAMILIES = [
  // 10. Western Zhou Bronze Philosophy & Ethics (10 chars, 4 stages ONLY)
  {
    id: 'family-bronze-virtue',
    rootComponent: '德',
    category: 'human',
    title: bi('金文德礼 · 仁义道信（四体）', 'Zhou Bronze Ethics · Virtue & Way (4-Stage)'),
    subtitle: bi('德、仁、义、礼、信、道、善、和、孝、忠——始见西周金文与东周古文，据实断代不造假甲骨', 'Virtue, benevolence, ritual, trust, Dao, harmony & filial care — honestly dated from Zhou Bronze onward'),
    accentColor: '#1F4E43',
    nodes: [
      n4('德', 'dé', ['品德；德行', 'virtue; moral integrity'], 'compound', ['彳', '十', '目', '心'], null,
        ['西周金文由「彳（行走）」「直（目视端正）」与「心」合成：目正、心直、行端即为「德」。确凿字形始见西周金文。', 'First attested in Western Zhou Bronze: footsteps (彳), straight gaze (直), and heart (心) — walking straight with an upright heart.'],
        make4Stages(
          ['M28 18 L16 36 M30 36 L14 58 M24 48 L24 84', 'M58 14 L58 32 M44 24 L76 24', 'M46 36 L74 36 L72 56 L48 56 Z M54 46 L66 46', 'M44 68 Q52 84 74 82 M58 64 L62 72 M76 66 L84 76'],
          ['M28 18 L16 36 M30 36 L14 58 M24 48 L24 84', 'M42 22 L78 22 M60 14 L60 32', 'M42 34 L78 34 L76 50 L44 50 Z M54 34 L54 50 M66 34 L66 50', 'M42 58 L78 58', 'M38 70 L34 80 M46 68 Q50 84 72 84 L74 76 M58 66 L64 72 M76 66 L84 76'],
          ['M30 16 L16 36 M32 36 L14 58 M24 48 L24 84', 'M42 22 L80 22 M60 14 L60 32', 'M42 34 L78 34 L76 50 L44 50 Z M54 34 L54 50 M66 34 L66 50', 'M40 58 L80 58', 'M38 70 L34 80 M46 68 Q50 84 72 84 L74 76 M58 66 L64 72 M76 66 L84 76'],
          ['M30 16 L16 36 M32 36 L14 58 M24 48 L24 84', 'M42 22 L80 22 M60 14 L60 32', 'M42 34 L78 34 L76 50 L44 50 Z M54 34 L54 50 M66 34 L66 50', 'M40 58 L80 58', 'M38 70 L34 80 M46 68 Q50 84 72 84 L74 76 M58 66 L64 72 M76 66 L84 76']
        )
      ),
      n4('仁', 'rén', ['仁爱；推己及人', 'benevolence; empathy'], 'compound', ['亻', '二'], '德',
        ['春秋战国古文及秦代小篆由单人旁「亻」与「二」合意：二人相亲、懂得将心比心即为「仁」。', 'Attested from Zhou/Warring States onward: person (亻) + two (二) — empathy begins when two humans meet.'],
        make4Stages(
          ['M36 18 Q28 46 16 62', 'M28 42 L28 84', 'M48 38 L78 38', 'M42 74 L84 74'],
          ['M36 16 Q26 46 16 60', 'M28 42 L28 84', 'M46 36 L78 36', 'M40 76 L84 76'],
          ['M36 16 Q26 46 14 58', 'M28 40 L28 86', 'M46 36 L78 36', 'M38 76 L86 76'],
          ['M36 16 Q26 46 14 58', 'M28 40 L28 86', 'M46 36 L78 36', 'M38 76 L86 76']
        )
      ),
      n4('义', 'yì', ['道义；正义', 'righteousness; honor'], 'compound', ['丶', '乂'], '德',
        ['西周金文「義」上为祥美之「羊」，下为手持仪仗「我」，以端正庄重表达道义；简体「义」凝练果决。', 'Western Zhou Bronze 義 placed auspicious sheep (羊) above ceremonial halberd (我); simplified 义 retains decisive poise.'],
        make4Stages(
          ['M36 14 L46 22 M64 14 L54 22', 'M30 26 L70 26 M32 36 L68 36 M50 22 L50 46', 'M22 52 L78 52 M36 52 L36 82 M56 46 Q64 70 80 82'],
          ['M36 14 L46 22 M64 14 L54 22', 'M28 26 L72 26 M30 36 L70 36 M50 22 L50 46', 'M20 54 L80 54 M36 54 L36 84 M56 46 Q64 72 82 84'],
          ['M44 18 L54 28', 'M68 28 Q50 64 20 84', 'M26 36 Q52 66 82 84'],
          ['M44 18 L54 28', 'M68 28 Q50 64 18 84', 'M24 36 Q52 68 84 84']
        )
      ),
      n4('礼', 'lǐ', ['礼仪；礼器', 'ritual; etiquette'], 'phono-semantic', ['礻', '乚'], '德',
        ['繁体「禮」由祭祀神案「示」与盛玉高足礼器「豊」合意；简体「礼」保留祭祀示字旁「礻」。', 'Traditional 禮 combined altar (示) with a jade-bearing ritual vessel (豊); simplified 礼 preserves 礻.'],
        make4Stages(
          ['M22 22 L46 22 M34 22 L34 80 M20 44 L46 44', 'M54 22 L82 22 M62 16 L62 42 M74 16 L74 42 M54 46 L82 46', 'M56 54 L80 54 L76 74 L60 74 Z M52 82 L84 82'],
          ['M24 18 L34 26 M16 38 L40 38 L16 66 M30 48 L30 84 M30 48 L42 58', 'M52 22 L84 22 M62 16 L62 42 M74 16 L74 42 M52 46 L84 46', 'M56 56 L80 56 L76 74 L60 74 Z M50 82 L86 82'],
          ['M26 16 L36 26 M16 38 L42 38 L16 68 M32 48 L32 84 M32 48 L44 58', 'M56 18 L56 76 Q56 84 82 84 L82 70'],
          ['M26 16 L36 26 M16 38 L42 38 L16 68 M32 48 L32 84 M32 48 L44 58', 'M56 18 L56 76 Q56 84 84 84 L84 70']
        )
      ),
      n4('信', 'xìn', ['诚信；人言', 'trust; honesty; letter'], 'compound', ['亻', '言'], '仁',
        ['战国金文与秦小篆由「亻（人）」与「言（话语）」会意：人言无欺、言出必行即为「信」。', 'Attested from Zhou/Warring States: a person (亻) standing beside their words (言) — keeping one’s word.'],
        make4Stages(
          ['M34 18 Q26 46 16 60', 'M26 42 L26 84', 'M60 16 L66 26', 'M42 32 L84 32', 'M48 44 L78 44 M48 56 L78 56', 'M46 66 L80 66 L78 84 L48 84 Z'],
          ['M34 16 Q26 46 16 58', 'M26 40 L26 84', 'M60 14 L66 24', 'M40 32 L84 32', 'M48 44 L78 44 M48 56 L78 56', 'M46 66 L80 66 L78 84 L48 84 Z'],
          ['M34 16 Q26 46 14 58', 'M26 40 L26 86', 'M58 14 L66 24', 'M40 32 L86 32', 'M48 44 L78 44 M48 56 L78 56', 'M46 66 L80 66 L78 84 L48 84 Z'],
          ['M34 16 Q26 46 14 58', 'M26 40 L26 86', 'M58 14 L66 24', 'M40 32 L86 32', 'M48 44 L78 44 M48 56 L78 56', 'M46 66 L80 66 L78 84 L48 84 Z']
        )
      ),
      n4('道', 'dào', ['道路；天道', 'the Way (Dao); road'], 'compound', ['辶', '首'], '德',
        ['西周金文在十字道路「行/辶」之中放入人头「首」与脚步「止」，迈步前行之路升华为规律之「道」。', 'First attested in Western Zhou Bronze: a head (首) moving purposefully along a road (辶) — “the Way”.'],
        make4Stages(
          ['M20 22 L28 30 M16 46 L28 46 L24 72 M14 78 Q38 82 82 82', 'M50 16 L56 26 M72 16 L66 26', 'M38 30 L82 30 M60 30 L56 40', 'M44 40 L76 40 L76 72 L44 72 Z M44 51 L76 51 M44 61 L76 61'],
          ['M20 22 L28 30 M16 48 L28 48 L24 72 M14 78 Q42 84 84 82', 'M48 16 L54 26 M72 16 L66 26', 'M38 30 L82 30 M60 30 L56 40', 'M44 40 L76 40 L76 72 L44 72 Z M44 51 L76 51 M44 61 L76 61'],
          ['M20 22 L28 30 M16 48 L28 48 L24 72 M14 78 Q42 84 86 84', 'M48 16 L54 26 M72 16 L66 26', 'M38 30 L84 30 M60 30 L56 40', 'M44 40 L76 40 L76 72 L44 72 Z M44 51 L76 51 M44 61 L76 61'],
          ['M20 22 L28 30 M16 48 L28 48 L24 72 M14 78 Q42 84 86 84', 'M48 16 L54 26 M72 16 L66 26', 'M38 30 L84 30 M60 30 L56 40', 'M44 40 L76 40 L76 72 L44 72 Z M44 51 L76 51 M44 61 L76 61']
        )
      ),
      n4('善', 'shàn', ['善良；美善', 'kind; good; skilled'], 'compound', ['羊', '口'], '义',
        ['西周金文由吉祥之「羊」与两个「言」构成，赞美温和吉祥的话语与善行，隶楷简省作「羊 + 口」。', 'Western Zhou Bronze combined auspicious sheep (羊) with twin speech glyphs (言), simplified in Clerical to 羊 over 口.'],
        make4Stages(
          ['M36 14 L44 22 M64 14 L56 22', 'M28 26 L72 26 M30 38 L70 38 M22 50 L78 50 M50 26 L50 56', 'M24 62 L44 62 L42 82 L26 82 Z', 'M56 62 L76 62 L74 82 L58 82 Z'],
          ['M36 14 L44 22 M64 14 L56 22', 'M26 26 L74 26 M28 38 L72 38 M20 50 L80 50 M50 26 L50 58', 'M34 54 L40 60 M66 54 L60 60 M16 62 L84 62', 'M30 70 L70 70 L66 86 L34 86 Z'],
          ['M36 14 L44 22 M64 14 L56 22', 'M26 26 L74 26 M28 38 L72 38 M20 50 L80 50 M50 26 L50 62', 'M32 54 L38 60 M68 54 L62 60 M16 62 L84 62', 'M30 70 L70 70 L66 86 L34 86 Z'],
          ['M36 14 L44 22 M64 14 L56 22', 'M26 26 L74 26 M28 38 L72 38 M20 50 L80 50 M50 26 L50 62', 'M32 54 L38 60 M68 54 L62 60 M16 62 L84 62', 'M30 70 L70 70 L66 86 L34 86 Z']
        )
      ),
      n4('和', 'hé', ['和谐；和而不同', 'harmony; peace'], 'phono-semantic', ['禾', '口'], '善',
        ['西周金文左为成熟庄稼「禾」（兼表声），右为唱和之「口」：音乐唱和、温饱和谐，遂成「和」。', 'Attested from Western Zhou Bronze: ripe grain (禾) beside mouth (口) — harmony in music, table, and society.'],
        make4Stages(
          ['M44 18 Q32 24 20 30', 'M34 24 L34 82 M18 46 L48 46 M34 46 L18 74 M34 48 L46 64', 'M56 34 L82 34 L78 72 L58 72 Z'],
          ['M46 18 Q32 24 18 28', 'M34 24 L34 84 M16 46 L50 46 M34 46 L16 74 M34 48 L46 62', 'M56 34 L84 34 L80 74 L58 74 Z'],
          ['M46 18 Q32 24 18 28', 'M34 24 L34 84 M16 46 L50 46 M34 46 L16 74 M34 48 L46 62', 'M56 34 L84 34 L80 74 L58 74 Z'],
          ['M46 18 Q32 24 18 28', 'M34 24 L34 84 M16 46 L50 46 M34 46 L16 74 M34 48 L46 62', 'M56 34 L84 34 L80 74 L58 74 Z']
        )
      ),
      n4('孝', 'xiào', ['孝顺；尊老', 'filial devotion'], 'compound', ['耂', '子'], '仁',
        ['西周金文极为传神：上部是白发长者「老」，下部是年轻孩儿「子」弯腰搀扶承托，温暖绵延三千年。', 'First attested in Western Zhou Bronze: a child (子) gently supporting an elder (老) from below.'],
        make4Stages(
          ['M28 26 L68 26 M50 14 L50 42 M18 42 L82 42', 'M70 20 Q46 48 18 66', 'M38 54 L64 54 L50 64 M50 64 L50 84 L40 78 M24 72 L78 72'],
          ['M26 26 L70 26 M50 14 L50 42 M16 42 L84 42', 'M72 20 Q46 48 16 66', 'M36 52 L66 52 L50 64 M50 64 L50 86 L40 78 M22 72 L80 72'],
          ['M26 26 L70 26 M50 14 L50 42 M16 42 L84 42', 'M72 20 Q46 48 16 66', 'M36 52 L66 52 L50 64 M50 64 L50 86 L40 78 M22 72 L80 72'],
          ['M26 26 L70 26 M50 14 L50 42 M16 42 L84 42', 'M72 20 Q46 48 16 66', 'M36 52 L66 52 L50 64 M50 64 L50 86 L40 78 M22 72 L80 72']
        )
      ),
      n4('忠', 'zhōng', ['忠诚；尽心', 'loyal; wholehearted'], 'phono-semantic', ['中', '心'], '信',
        ['东周金文与战国简帛由「中（居中不偏，兼表声）」与「心」合成：心居正中、尽心竭力即为「忠」。', 'Attested from Zhou Bronze/bamboo slips: center (中) above heart (心) — an unwavering, centered heart.'],
        make4Stages(
          ['M26 26 L74 26 L70 48 L30 48 Z', 'M50 14 L50 60', 'M24 70 L18 82 M36 66 Q44 84 74 84 L76 74 M52 64 L58 72 M74 66 L84 78'],
          ['M24 26 L76 26 L72 48 L28 48 Z', 'M50 14 L50 60', 'M22 70 L16 82 M36 66 Q44 84 74 84 L76 74 M52 64 L58 72 M74 66 L84 78'],
          ['M24 26 L76 26 L72 48 L28 48 Z', 'M50 14 L50 60', 'M22 70 L16 82 M34 66 Q44 84 74 84 L76 74 M52 64 L58 72 M74 66 L84 78'],
          ['M24 26 L76 26 L72 48 L28 48 Z', 'M50 14 L50 60', 'M22 70 L16 82 M34 66 Q44 84 74 84 L76 74 M52 64 L58 72 M74 66 L84 78']
        )
      ),
    ],
  },

  // 11. Western Zhou Bronze Script, Elements & Civilization (10 chars, 4 stages ONLY)
  {
    id: 'family-bronze-culture',
    rootComponent: '字',
    category: 'object',
    title: bi('金文典章 · 字书金青（四体）', 'Zhou Bronze Literacy & Elements (4-Stage)'),
    subtitle: bi('字、书、画、古、金、青、朱、气、合、法——始见西周金文与东周古文，严谨断代呈现', 'Character, calligraphy, painting, gold, qing, vermilion, Qi & law — attested from Zhou Bronze onward'),
    accentColor: '#264573',
    nodes: [
      n4('字', 'zì', ['汉字；滋生', 'character; writing'], 'compound', ['宀', '子'], null,
        ['西周金文在屋顶「宀」下生养孩童「子」，本义繁衍滋生，引申为由独体「文」孳乳而成的合体汉「字」。', 'First attested in Western Zhou Bronze: a child (子) sheltered beneath a roof (宀) — applied to derived compound characters (字).'],
        make4Stages(
          ['M48 14 L54 22', 'M20 26 L80 26 L76 36 M20 26 L18 36', 'M32 42 L68 42 L50 56 M50 56 L50 84 L40 78 M18 66 L82 66'],
          ['M48 14 L54 22', 'M18 26 L82 26 L78 36 M18 26 L16 36', 'M32 42 L68 42 L50 56 M50 56 L50 86 L40 78 M16 66 L84 66'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M30 42 L70 42 L50 56 M50 56 L50 86 L40 78 M16 66 L84 66'],
          ['M48 14 L54 22', 'M18 26 L16 36 M18 26 L82 26 L78 36', 'M30 42 L70 42 L50 56 M50 56 L50 86 L40 78 M16 66 L84 66']
        )
      ),
      n4('书', 'shū', ['书写；书法', 'write; calligraphy; book'], 'compound', ['乛', '丨'], '字',
        ['东周金文与小篆「書」上为手握毛笔「聿」、下为言语「曰」，执笔录言；简体「书」源自汉晋草书。', 'Bronze/Seal 書 paired a brush-holding hand (聿) over speech (曰); modern 书 comes directly from classic cursive calligraphy.'],
        make4Stages(
          ['M28 20 L72 20 L68 42 L28 42 M20 31 L80 31 M50 12 L50 52', 'M30 58 L70 58 L68 84 L32 84 Z M32 71 L68 71'],
          ['M26 20 L74 20 L70 44 L26 44 M18 32 L82 32 M50 12 L50 54', 'M30 60 L70 60 L68 84 L32 84 Z M32 72 L68 72'],
          ['M28 24 L68 24 L64 46', 'M18 46 L78 46 Q74 74 64 80 L54 74', 'M48 14 L48 86', 'M64 16 L76 26'],
          ['M28 24 L68 24 L64 46', 'M18 46 L78 46 Q74 74 64 80 L54 74', 'M48 14 L48 86', 'M64 16 L76 26']
        )
      ),
      n4('画', 'huà', ['绘画；勾勒', 'paint; picture'], 'compound', ['一', '田', '凵'], '书',
        ['西周金文「畫」上为持笔「聿」，下为规整田界「田」，持笔勾勒轮廓即为「画」。', 'Western Zhou Bronze 畫 showed a brush (聿) outlining neat field boundaries (田) — drawing and painting.'],
        make4Stages(
          ['M28 20 L72 20 L68 38 L28 38 M20 29 L80 29 M50 12 L50 48', 'M28 52 L72 52 L70 82 L30 82 Z M50 52 L50 82 M30 67 L70 67'],
          ['M20 20 L80 20', 'M30 34 L70 34 L70 68 L30 68 Z M50 34 L50 68 M30 51 L70 51', 'M20 44 L20 82 L80 82 L80 44'],
          ['M18 20 L82 20', 'M30 34 L70 34 L70 68 L30 68 Z M50 34 L50 68 M30 51 L70 51', 'M20 44 L20 82 L80 82 L80 44'],
          ['M18 20 L82 20', 'M30 34 L70 34 L70 68 L30 68 Z M50 34 L50 68 M30 51 L70 51', 'M20 44 L20 82 L80 82 L80 44']
        )
      ),
      n4('古', 'gǔ', ['古代；十口相传', 'ancient; antiquity'], 'compound', ['十', '口'], '字',
        ['西周金文上为「十」、下为「口」，《说文解字》巧解为历经十代口耳相传的远古往事。', 'Western Zhou Bronze 古 stacked ten (十) over mouth (口) — tales passed down through ten generations of mouths.'],
        make4Stages(
          ['M20 34 L80 34', 'M50 16 L50 54', 'M28 54 L72 54 L68 82 L32 82 Z'],
          ['M18 34 L82 34', 'M50 14 L50 54', 'M28 54 L72 54 L68 84 L32 84 Z'],
          ['M16 34 L84 34', 'M50 14 L50 54', 'M28 54 L72 54 L68 84 L32 84 Z'],
          ['M16 34 L84 34', 'M50 14 L50 54', 'M28 54 L72 54 L68 84 L32 84 Z']
        )
      ),
      n4('金', 'jīn', ['黄金；青铜金属', 'gold; metal; bronze'], 'phono-semantic', ['人', '王', '丷'], '古',
        ['西周金文上为表声的「今」，下为泥土「土」中闪闪发光的金属矿砂点，是整个青铜时代的象征。', 'First attested in Western Zhou Bronze: phonetic 今 above gleaming ore nuggets embedded in earth (土).'],
        make4Stages(
          ['M50 14 L20 42 M50 14 L80 42', 'M32 42 L68 42', 'M50 42 L50 82', 'M30 60 L34 66 M70 60 L66 66', 'M20 82 L80 82'],
          ['M50 14 Q34 32 16 44 M50 14 Q66 32 84 44', 'M32 42 L68 42 M26 58 L74 58', 'M50 42 L50 82', 'M30 66 L38 76 M70 66 L62 76', 'M18 82 L82 82'],
          ['M50 14 Q34 32 16 44 M50 14 Q66 32 84 44', 'M30 42 L70 42 M26 58 L74 58', 'M50 42 L50 82', 'M30 66 L38 76 M70 66 L62 76', 'M16 82 L84 82'],
          ['M50 14 Q34 32 16 44 M50 14 Q66 32 84 44', 'M30 42 L70 42 M26 58 L74 58', 'M50 42 L50 82', 'M30 66 L38 76 M70 66 L62 76', 'M16 82 L84 82']
        )
      ),
      n4('青', 'qīng', ['青绿；青春', 'verdant green-blue; youth'], 'compound', ['生', '月'], '金',
        ['西周金文上为嫩芽「生」、下为矿井「丹」，融合草木生发与天然矿物颜料的清朗之色。', 'Western Zhou Bronze 青 placed sprouting life (生) above mineral pigment well (丹) — nature’s vivid blue-green.'],
        make4Stages(
          ['M24 22 L76 22 M28 34 L72 34 M18 46 L82 46 M50 14 L50 46', 'M32 54 L68 54 L68 84 L32 84 Z M48 64 L52 68'],
          ['M24 22 L76 22 M28 34 L72 34 M18 46 L82 46 M50 14 L50 46', 'M32 54 L32 86 M32 54 L68 54 L68 86 L58 80 M32 65 L68 65 M32 75 L68 75'],
          ['M24 22 L76 22 M28 34 L72 34 M16 46 L84 46 M50 14 L50 46', 'M32 54 L32 86 M32 54 L68 54 L68 86 L58 80 M32 65 L68 65 M32 75 L68 75'],
          ['M24 22 L76 22 M28 34 L72 34 M16 46 L84 46 M50 14 L50 46', 'M32 54 L32 86 M32 54 L68 54 L68 86 L58 80 M32 65 L68 65 M32 75 L68 75']
        )
      ),
      n4('朱', 'zhū', ['朱红；心材', 'vermilion; cinnabar'], 'ideograph', ['木', '一'], '青',
        ['西周金文在树木「木」树干正中加一点指明红心木芯，后成为经典中华正红「朱砂色」。', 'Western Zhou Bronze 朱 marked the red heartwood inside a tree trunk (木), naming classic cinnabar vermilion.'],
        make4Stages(
          ['M50 16 L50 86', 'M26 36 L74 36', 'M46 50 L54 50', 'M50 56 L22 82 M50 56 L78 82'],
          ['M34 20 Q28 34 22 44', 'M28 34 L76 34', 'M18 54 L82 54', 'M50 14 L50 86', 'M50 54 Q34 72 18 82 M50 54 Q66 72 82 82'],
          ['M34 20 Q28 34 20 44', 'M28 34 L76 34', 'M16 54 L84 54', 'M50 14 L50 86', 'M50 54 Q34 72 18 82 M50 54 Q66 72 82 82'],
          ['M34 20 Q28 34 20 44', 'M28 34 L76 34', 'M16 54 L84 54', 'M50 14 L50 86', 'M50 54 Q34 72 18 82 M50 54 Q66 72 82 82']
        )
      ),
      n4('气', 'qì', ['云气；元气', 'Qi; vapor; breath'], 'pictograph', ['气'], '青',
        ['春秋金文与秦小篆画出三道轻盈升腾的水平云气波纹，是中华养生与太极「气」之源头。', 'Bronze and Seal 气 traced three drifting layers of rising cloud vapor — source of Qi and breath.'],
        make4Stages(
          ['M22 24 Q50 18 78 24', 'M24 50 L76 50', 'M22 76 Q50 82 78 76'],
          ['M38 16 Q32 30 22 42', 'M32 28 L76 28', 'M28 42 L72 42', 'M22 56 L70 56 Q66 80 82 84 L82 72'],
          ['M36 16 Q30 30 20 42', 'M30 28 L78 28', 'M28 42 L72 42', 'M22 56 L70 56 Q66 82 84 84 L84 72'],
          ['M36 16 Q30 30 20 42', 'M30 28 L78 28', 'M28 42 L72 42', 'M22 56 L70 56 Q66 82 84 84 L84 72']
        )
      ),
      n4('合', 'hé', ['契合；合作', 'fit; unite; cooperate'], 'compound', ['人', '一', '口'], '字',
        ['西周金文上为倒扣器盖「亼」、下为器口「口」，盖口严丝合缝，引申出合作与团合。', 'Western Zhou Bronze 合 fitted a snug lid (亼) onto a vessel mouth (口) — unity and cooperation.'],
        make4Stages(
          ['M50 14 L20 44 M50 14 L80 44', 'M32 46 L68 46', 'M28 58 L72 58 L68 82 L32 82 Z'],
          ['M50 14 Q34 34 16 46 M50 14 Q66 34 84 46', 'M30 48 L70 48', 'M28 60 L72 60 L68 84 L32 84 Z'],
          ['M50 14 Q34 34 16 46 M50 14 Q66 34 84 46', 'M30 48 L70 48', 'M28 60 L72 60 L68 84 L32 84 Z'],
          ['M50 14 Q34 34 16 46 M50 14 Q66 34 84 46', 'M30 48 L70 48', 'M28 60 L72 60 L68 84 L32 84 Z']
        )
      ),
      n4('法', 'fǎ', ['法律；方法', 'law; method'], 'compound', ['氵', '去'], '合',
        ['西周金文「灋」以水平如镜之「氵」象征公正，配去不公之「去」，隶楷简省定型为「法」。', 'Western Zhou Bronze 灋 paired level water (氵 = impartiality) with 去 (removing wrong) — simplified crisply to 法.'],
        make4Stages(
          ['M20 22 L28 30 M16 46 L24 52 M18 78 L28 60', 'M42 32 L78 32 M60 16 L60 50 M38 50 L82 50', 'M58 50 L42 78 L76 74 M68 62 L82 82'],
          ['M20 20 L28 28 M16 46 L24 52 M18 80 L28 60', 'M42 34 L78 34 M60 16 L60 52 M36 52 L84 52', 'M58 52 L40 80 L76 74 M68 62 L84 82'],
          ['M20 20 L28 28 M16 46 L24 52 M18 80 L28 60', 'M42 34 L78 34 M60 16 L60 52 M36 52 L84 52', 'M58 52 L40 80 L76 74 M68 62 L84 82'],
          ['M20 20 L28 28 M16 46 L24 52 M18 80 L28 60', 'M42 34 L78 34 M60 16 L60 52 M36 52 L84 52', 'M58 52 L40 80 L76 74 M68 62 L84 82']
        )
      ),
    ],
  },
];
