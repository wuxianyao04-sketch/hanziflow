// 36 Authentic 3-Stage Qin-Han Small Seal Evolutions (Seal -> Clerical -> Regular) — Part B
// Rigorously dated: attested in 《说文解字》/ Qin-Han Seal onward — NEVER fabricating Oracle Bone or Zhou Bronze!

import { bi, SEAL_CITATION, make3Ancient } from './etymology_helpers.mjs';

function n3(char, pinyin, meaning, formation, components, parentChar, story, stages) {
  return {
    char,
    pinyin,
    meaning: bi(meaning[0], meaning[1]),
    formation,
    components,
    ...(parentChar ? { parentChar } : {}),
    story: bi(story[0], story[1]),
    sourceCitation: SEAL_CITATION,
    stages,
  };
}

export const GALLERY_SEAL_FAMILIES_B = [
  // 4. Colors, Metals, Zodiac & Weapons/Words (12 chars)
  {
    id: 'family-seal-colors-zodiac',
    rootComponent: '红',
    category: 'object',
    title: bi('小篆织色生肖 · 红碧猴词（三体）', 'Qin-Han Seal Dyes, Metals & Zodiac (3-Stage)'),
    subtitle: bi('红、蓝、绿、碧、紫、银、铁、猴、狗、猪、箭、词——秦汉小篆定型的染织色系、金属与生肖形声字', 'Silk dyes, silver/iron, zodiac animals & lyric words — attested from Qin-Han Seal onward'),
    accentColor: '#A83324',
    nodes: [
      n3('红', 'hóng', ['朱红；喜庆红', 'red; crimson; auspicious'], 'phono-semantic', ['纟', '工'], null,
        ['《说文》小篆「紅」左从丝帛「糸」，右以「工」表声，本指染成浅粉红色的丝帛，后成为喜庆正红之名。', 'Shuowen Seal 紅 pairs silk (糸) with phonetic 工 — dyed crimson silk that became China’s color of celebration.'],
        make3Ancient('红',
          ['M32 18 L18 36 L38 36 L18 54 L40 52 M30 56 L30 84 M20 66 L14 80 M38 66 L42 78', 'M50 30 L84 30 M67 30 L67 78 M46 78 L86 78'],
          { trad: '紅' }
        )
      ),
      n3('蓝', 'lán', ['靛蓝；蓝天', 'indigo; blue'], 'phono-semantic', ['艹', '监'], '红',
        ['《说文》小篆「藍」上从植物「艸」，下以「監」表声：本义是提炼靛青染料的蓼蓝草，故青出于蓝。', 'Shuowen Seal 藍 pairs plant (艸) with phonetic 監 — originally the indigo dye plant behind “blue comes from indigo”.'],
        make3Ancient('蓝',
          ['M22 20 L78 20 M36 12 L36 28 M64 12 L64 28', 'M22 34 L22 60 M36 34 L36 58 M60 32 L50 48 M56 42 L80 42 M58 52 L76 52', 'M24 66 L76 66 L74 84 L26 84 Z M40 66 L40 84 M60 66 L60 84 M18 84 L82 84'],
          { trad: '藍' }
        )
      ),
      n3('绿', 'lǜ', ['翠绿；绿茶', 'green; verdant'], 'phono-semantic', ['纟', '录'], '红',
        ['《说文》小篆「綠」左从丝线「糸」，右以「錄/彔」表声，特指以蓝草与黄草复染而成的青黄色丝绸。', 'Shuowen Seal 綠 pairs silk (糸) with phonetic 彔 — silk dyed green by combining yellow and indigo baths.'],
        make3Ancient('绿',
          ['M30 18 L16 36 L36 36 L16 54 L38 52 M28 56 L28 84 M18 66 L14 80 M36 66 L40 78', 'M50 22 L78 22 L76 44 L48 44 M46 33 L80 33 M44 46 L86 46 M66 46 L66 86 L58 80 M48 56 L58 64 M46 78 L60 68 M82 54 L70 64 M70 66 L86 82'],
          { trad: '綠' }
        )
      ),
      n3('碧', 'bì', ['碧玉；碧水', 'jade-green; bluish-green'], 'phono-semantic', ['王', '白', '石'], '绿',
        ['《说文》小篆上为美玉「玉」与「白」，下为坚石「石」，专指青绿澄澈的碧玉与澄江碧水。', 'Shuowen Seal combines jade (玉), bright white (白), and stone (石) — luminous jade-green stone and clear water.'],
        make3Ancient('碧',
          ['M18 22 L44 22 M20 34 L42 34 M16 46 L46 42 M31 22 L31 44', 'M68 14 L62 22 M54 22 L82 22 L80 46 L56 46 Z M56 34 L80 34', 'M22 58 L78 58 M44 58 Q36 74 18 84 M36 68 L74 68 L72 86 L38 86 Z']
        )
      ),
      n3('紫', 'zǐ', ['紫气；紫禁城', 'purple; violet'], 'phono-semantic', ['此', '糸'], '红',
        ['《说文》小篆上为「此」表声，下为蚕丝「糸」，青赤相间而成尊贵深紫，古称“紫气东来”。', 'Shuowen Seal places phonetic 此 above silk (糸) — royal purple silk dyed from red and indigo, evoking “purple mist from the east”.'],
        make3Ancient('紫',
          ['M32 16 L32 42 M32 28 L44 28 M20 24 L20 44 M16 46 L46 40', 'M56 16 L56 40 Q56 44 82 44 M80 22 L56 32', 'M48 48 L34 60 L62 60 L34 72 L68 70 M50 72 L50 88 M36 78 L22 86 M64 78 L78 86']
        )
      ),
      n3('银', 'yín', ['白银；银河', 'silver; silvery'], 'phono-semantic', ['钅', '艮'], '碧',
        ['《说文》小篆「銀」左从金属「金」，右以「艮」表声，指洁白柔韧的白银，夜空星河亦美称「银河」。', 'Shuowen Seal 銀 pairs metal (金) with phonetic 艮 — lustrous white silver and the poetic “Silver River” (Milky Way).'],
        make3Ancient('银',
          ['M28 16 L14 38 M28 16 L42 36 M20 38 L36 38 M18 52 L38 52 M28 38 L28 78 M14 80 L42 74', 'M52 20 L80 20 L78 48 L52 48 M52 34 L78 34 M52 20 L52 84 L68 74 M82 54 L66 64 M60 54 L86 84'],
          { trad: '銀' }
        )
      ),
      n3('铁', 'tiě', ['钢铁；铁骨', 'iron; firm; resolute'], 'phono-semantic', ['钅', '失'], '银',
        ['《说文》小篆「鐵」左从金属「金」，右为声旁，战国秦汉冶铁术兴盛使铁成为农具与兵器的脊梁。', 'Shuowen Seal 鐵 pairs metal (金) with a phonetic — iron forging transformed Qin-Han farming, craft, and resolve.'],
        make3Ancient('铁',
          ['M28 16 L14 38 M28 16 L42 36 M20 38 L36 38 M18 52 L38 52 M28 38 L28 78 M14 80 L42 74', 'M48 26 L80 26 M64 16 L64 46 M48 46 L80 46 M50 56 L78 56 M50 68 L78 68 M64 46 Q60 76 46 86 M68 48 Q74 74 86 84'],
          { trad: '鐵' }
        )
      ),
      n3('猴', 'hóu', ['猕猴；灵猴', 'monkey; zodiac Monkey'], 'phono-semantic', ['犭', '侯'], '红',
        ['商代甲骨文象形猕猴作「夒」；战国秦汉新造形声字「猴」（犬+侯声），机敏灵巧，居十二生肖第九位。', 'While Shang Oracle drew a monkey as 夒, Qin-Han created phono-semantic 猴 (animal 犭 + 侯) — the clever 9th zodiac sign.'],
        make3Ancient('猴',
          ['M34 18 L14 40 M20 22 Q34 52 26 84 L18 78 M32 46 L14 68', 'M48 18 L38 42 M44 34 L44 84', 'M56 20 L82 20 L80 34 M54 36 L86 36 M62 44 L54 58 M60 52 L82 52 M52 66 L86 66 M68 52 Q66 76 52 86 M68 68 L86 86']
        )
      ),
      n3('狗', 'gǒu', ['小狗；忠犬', 'dog; zodiac Dog'], 'phono-semantic', ['犭', '句'], '猴',
        ['甲骨文象形初文作「犬」；战国秦汉《说文》小篆以「犬」加「句」声造「狗」，本义幼犬，后成为犬类通称。', 'Shang Oracle used pictograph 犬; Qin-Han Seal added phonetic 句 to form 狗 (originally puppy, later everyday dog).'],
        make3Ancient('狗',
          ['M36 18 L14 40 M20 22 Q36 52 28 84 L18 78 M34 46 L14 68', 'M60 16 L46 42 M54 30 L84 30 L80 84 L68 78 M52 50 L70 50 L68 70 L54 70 Z']
        )
      ),
      n3('猪', 'zhū', ['家猪；丰年猪', 'pig; zodiac Pig'], 'phono-semantic', ['犭', '者'], '狗',
        ['甲骨文象形初文作「豕/彘」；《说文》小篆作「豬」（豕+者声），后改从反犬旁「犭」，象征富足安乐。', 'Shang Oracle drew pictograph 豕; Shuowen Seal wrote 豬 (pig 豕 + 者), symbolizing warmth and household plenty.'],
        make3Ancient('猪',
          ['M36 18 L14 40 M20 22 Q36 52 28 84 L18 78 M34 46 L14 68', 'M50 30 L78 30 M64 16 L64 46 M44 46 L86 46 M82 24 Q64 52 44 66 M54 58 L80 58 L78 84 L56 84 Z M56 71 L78 71'],
          { trad: '豬' }
        )
      ),
      n3('箭', 'jiàn', ['羽箭；光阴似箭', 'arrow; arrow-bamboo'], 'phono-semantic', ['⺮', '前'], '铁',
        ['商周以象形字「矢」表箭；《说文》小篆「箭」（竹+前声）本义制箭用的箭竹，秦汉以后逐渐代「矢」表箭矢。', 'Shang-Zhou used pictograph 矢; Shuowen Seal 箭 (bamboo 竹 + 前) originally meant arrow-bamboo before becoming the standard word for arrow.'],
        make3Ancient('箭',
          ['M30 14 L20 32 M28 24 L46 24 M36 24 L40 34', 'M62 14 L52 32 M60 24 L82 24 M68 24 L72 34', 'M36 36 L42 42 M64 36 L58 42 M20 46 L80 46 M26 54 L48 54 L48 86 M26 54 L26 86 M26 66 L48 66 M26 76 L48 76 M62 56 L62 76 M76 52 L76 86 L66 80']
        )
      ),
      n3('词', 'cí', ['宋词；词语', 'lyric verse (ci); word'], 'phono-semantic', ['讠', '司'], '红',
        ['《说文》小篆「詞」左从言「言」，右以「司」表声，意为由心发声的辞令，宋代演为配乐填词的文学瑰宝「宋词」。', 'Shuowen Seal 詞 pairs speech (言) with phonetic 司 — expressive diction that flowered into Song Dynasty lyric poetry (Song Ci).'],
        make3Ancient('词',
          ['M28 16 L34 24 M16 32 L42 32 M20 44 L38 44 M20 56 L38 56 M20 66 L38 66 L36 84 L22 84 Z', 'M50 22 L84 22 L84 84 L74 78 M52 40 L76 40 M54 54 L74 54 L72 72 L56 72 Z'],
          { trad: '詞' }
        )
      ),
    ],
  },

  // 5. Traditional Medicine, Four Arts & Virtues (12 chars)
  {
    id: 'family-seal-medicine-arts',
    rootComponent: '药',
    category: 'human',
    title: bi('小篆岐黄文房 · 药墨棋谦（三体）', 'Qin-Han Seal Medicine & Scholar Arts (3-Stage)'),
    subtitle: bi('药、脉、健、疗、补、眠、棋、墨、纸、戏、谦、诚——汉代本草医道、造纸制墨与君子修身', 'Herbal medicine, pulse, weiqi, ink, paper, opera & modesty from Qin-Han Seal onward'),
    accentColor: '#1F4E43',
    nodes: [
      n3('药', 'yào', ['草药；良药', 'herbal medicine; remedy'], 'phono-semantic', ['艹', '约'], null,
        ['《说文》小篆「藥」上为百草「艸」，下为「樂」（奏乐愉悦兼表声）：草木调治病痛，令身心重获安乐。', 'Shuowen Seal 藥 places herbs (艸) over music/joy (樂) — healing herbs restoring harmony and well-being.'],
        make3Ancient('药',
          ['M22 20 L78 20 M36 12 L36 28 M64 12 L64 28', 'M42 34 L58 34 L56 54 L44 54 Z M26 36 L18 52 L34 52 M74 36 L66 52 L82 52', 'M22 64 L78 64 M50 56 L50 88 M50 66 L22 86 M50 66 L78 86'],
          { trad: '藥' }
        )
      ),
      n3('脉', 'mài', ['经脉；把脉', 'pulse; blood vessel; meridian'], 'phono-semantic', ['月', '永'], '药',
        ['《说文》小篆左为身体肉旁「肉（月）」，右象水流分叉的「永/𠂢」：血气循经络如川流奔涌，故中医诊「脉」。', 'Shuowen Seal pairs flesh/body (月) with branching currents (永) — vital blood and qi coursing like rivers through the pulse.'],
        make3Ancient('脉',
          ['M20 20 L38 20 L38 84 L30 78 M20 20 Q20 66 14 86 M20 42 L38 42 M20 60 L38 60', 'M62 16 L68 24 M52 34 L72 34 L72 86 L62 80 M46 54 L62 54 L46 78 M84 44 L72 58 M72 60 L86 84']
        )
      ),
      n3('健', 'jiàn', ['健康；强健', 'healthy; vigorous; strong'], 'phono-semantic', ['亻', '建'], '脉',
        ['《说文》小篆左为人旁「亻」，右以「建」（筑立稳固）表声兼意，形容体魄刚强稳健、生机勃勃。', 'Shuowen Seal pairs person (亻) with build/establish (建) — strong, resilient vitality of body and spirit.'],
        make3Ancient('健',
          ['M30 16 Q22 44 14 58 M24 40 L24 86', 'M56 26 L82 26 L80 46 L54 46 M50 36 L86 36 M54 56 L82 56 M50 68 L84 68 M68 16 L68 78', 'M34 40 L46 40 L38 56 L46 56 Q44 74 34 84 M34 66 Q50 82 86 84']
        )
      ),
      n3('疗', 'liáo', ['治疗；食疗', 'heal; treat; therapy'], 'phono-semantic', ['疒', '了'], '健',
        ['《说文》小篆「療」外为病床「疒」，内以「尞」表声，本义治病调理，引申为食疗与心灵疗愈。', 'Shuowen Seal 療 frames phonetic 尞 inside the sickbed radical (疒) — nursing illness back to health.'],
        make3Ancient('疗',
          ['M50 12 L54 20 M24 22 L82 22 M26 22 Q24 62 16 86 M14 38 L22 46 M14 64 L24 56', 'M38 36 L78 36 M58 26 Q48 44 34 54 M58 38 Q70 46 84 54 M44 52 L72 52 L70 68 L46 68 Z M58 68 L58 86 L48 80 M44 74 L34 84 M72 74 L82 84'],
          { trad: '療' }
        )
      ),
      n3('补', 'bǔ', ['滋补；修补', 'mend; nourish; supplement'], 'phono-semantic', ['衤', '卜'], '疗',
        ['《说文》小篆「補」左从衣衫「衣」，右以「甫/卜」表声，本义缝补破衣，中医引申为滋补元气。', 'Shuowen Seal 補 pairs garment (衣) with a phonetic — originally mending clothes, extended in TCM to replenishing vital energy.'],
        make3Ancient('补',
          ['M28 16 L34 24 M16 36 L40 36 L14 66 M30 48 L30 86 M30 48 L44 58', 'M56 16 L56 86 M56 46 L82 60']
        )
      ),
      n3('眠', 'mián', ['睡眠；春眠', 'sleep; slumber'], 'phono-semantic', ['目', '民'], '补',
        ['《说文》小篆左为眼睛「目」，右以「民」表声，双目轻阖安然入睡，如孟浩然名句“春眠不觉晓”。', 'Shuowen Seal pairs eye (目) with phonetic 民 — eyes gently closed in deep restful sleep.'],
        make3Ancient('眠',
          ['M18 22 L38 22 L38 80 L18 80 Z M18 40 L38 40 M18 60 L38 60', 'M48 22 L82 22 L80 40 L48 40 M48 22 L48 84 L66 74 M48 56 L84 56 M66 40 Q72 72 86 86']
        )
      ),
      n3('棋', 'qí', ['围棋；象棋', 'chess; Weiqi (Go)'], 'phono-semantic', ['木', '其'], '药',
        ['《说文》小篆左从木质棋盘「木」，右以「其」表声，黑白子落木枰，承载中国千年战略智慧“琴棋书画”。', 'Shuowen Seal pairs wood (木) with phonetic 其 — wooden boards for Weiqi (Go) and Xiangqi, one of the Four Scholarly Arts.'],
        make3Ancient('棋',
          ['M16 42 L40 42 M28 16 L28 86 M28 42 L14 72 M28 46 L40 62', 'M46 28 L82 28 M54 18 L54 68 M74 18 L74 68 M54 42 L74 42 M54 54 L74 54 M44 68 L86 68 M58 72 L46 86 M70 72 L84 86']
        )
      ),
      n3('墨', 'mò', ['徽墨；水墨', 'inkstick; calligraphy ink'], 'compound', ['黑', '土'], '棋',
        ['《说文》小篆上为松烟熏黑的「黑」，下为压制成锭的「土」：采松烟调胶入模成墨，绘就传世水墨丹青。', 'Shuowen Seal places black soot (黑) above molded clay/earth (土) — pine-soot inksticks ground on inkstones for brushwork.'],
        make3Ancient('墨',
          ['M26 16 L74 16 L70 42 L30 42 Z M50 16 L50 58 M34 28 L42 34 M66 28 L58 34 M28 50 L72 50 M20 58 L80 58', 'M24 64 L18 72 M40 64 L42 72 M58 64 L60 72 M76 64 L82 72', 'M28 78 L72 78 M50 70 L50 88 M18 88 L82 88']
        )
      ),
      n3('纸', 'zhǐ', ['宣纸；造纸', 'paper; Xuan paper'], 'phono-semantic', ['纟', '氏'], '墨',
        ['《说文》小篆「紙」左从漂絮丝绵「糸」，右以「氏」表声，记录东汉蔡伦改进造纸术、惠泽世界文明的里程碑。', 'Shuowen Seal 紙 pairs silk/plant fiber (糸) with phonetic 氏 — capturing the Han invention of papermaking that transformed world literacy.'],
        make3Ancient('纸',
          ['M30 18 L16 36 L36 36 L16 54 L38 52 M28 56 L28 84 M18 66 L14 80 M36 66 L40 78', 'M78 18 Q64 24 50 28 M50 28 L50 82 L68 72 M50 52 L84 48 M64 26 Q70 68 86 86'],
          { trad: '紙' }
        )
      ),
      n3('戏', 'xì', ['京剧；戏曲', 'opera; drama; play'], 'phono-semantic', ['又', '戈'], '棋',
        ['《说文》小篆「戲」左为声旁「虍豆」，右为兵器「戈」，本义古代军中挥戈角力演武，后演为唱念做打的中华戏曲。', 'Shuowen Seal 戲 combined phonetic 虍/豆 with halberd (戈) — ancient martial pageants that evolved into classical Chinese opera.'],
        make3Ancient('戏',
          ['M20 20 L48 20 M20 20 Q20 58 14 82 M28 32 L46 32 M28 46 L46 46 L44 62 L30 62 Z M24 78 L50 74', 'M52 40 L86 36 M64 16 Q72 62 86 86 M82 48 Q70 72 54 86'],
          { trad: '戲' }
        )
      ),
      n3('谦', 'qiān', ['谦虚；谦逊', 'modest; humble'], 'phono-semantic', ['讠', '兼'], '墨',
        ['《说文》小篆「謙」左为言辞「言」，右以「兼」（手秉双禾）表声：言辞逊让、兼容众长即为君子之谦。', 'Shuowen Seal 謙 pairs speech (言) with phonetic 兼 (holding two stalks) — humble words open to learning from others.'],
        make3Ancient('谦',
          ['M26 16 L32 24 M14 32 L40 32 M18 44 L36 44 M18 56 L36 56 M18 66 L36 66 L34 84 L20 84 Z', 'M54 16 L60 24 M76 16 L70 24 M46 30 L84 30 M48 42 L80 42 L78 60 L48 60 M44 51 L86 51 M58 30 L58 86 M70 30 L70 86 M58 62 L44 82 M70 62 L86 82'],
          { trad: '謙' }
        )
      ),
      n3('诚', 'chéng', ['真诚；诚信', 'sincere; honest; true'], 'phono-semantic', ['讠', '成'], '谦',
        ['《说文》小篆「誠」左从言语「言」，右以「成」（成就）表声兼意：言出必成、表里如一，方为至诚。', 'Shuowen Seal 誠 pairs speech (言) with accomplish (成) — sincerity where words are faithfully fulfilled in deeds.'],
        make3Ancient('诚',
          ['M26 16 L32 24 M14 32 L40 32 M18 44 L36 44 M18 56 L36 56 M18 66 L36 66 L34 84 L20 84 Z', 'M46 32 L84 32 M48 32 Q48 64 40 84 M48 52 L64 52 L60 76 M64 16 Q72 58 86 84 M80 44 Q68 70 52 84'],
          { trad: '誠' }
        )
      ),
    ],
  },

  // 6. Emotions, Mind, Wine & Destiny (12 chars)
  {
    id: 'family-seal-emotions',
    rootComponent: '感',
    category: 'human',
    title: bi('小篆情怀心境 · 感笑醉缘（三体）', 'Qin-Han Seal Emotions & Destiny (3-Stage)'),
    subtitle: bi('感、悟、悲、欢、笑、泪、醒、醉、愁、盼、恩、缘——秦汉小篆定型的细腻心绪、雅兴与缘分文化', 'Feeling, insight, joy, laughter, tears, wine & fateful affinity from Qin-Han Seal onward'),
    accentColor: '#8B3A2A',
    nodes: [
      n3('感', 'gǎn', ['感受；感动', 'feel; be moved; gratitude'], 'phono-semantic', ['咸', '心'], null,
        ['战国简帛与《说文》小篆上为「咸」（全皆、兼表声），下为「心」：外物触动内心深处，生发共鸣与感动。', 'Warring States slips & Shuowen Seal place phonetic 咸 above heart (心) — when the outer world moves the whole heart.'],
        make3Ancient('感',
          ['M24 22 L76 22 M26 22 Q24 50 16 62 M34 34 L54 34 M34 42 L52 42 L50 56 L36 56 Z M56 14 Q66 44 82 60 M76 32 Q66 48 56 58', 'M22 72 L16 82 M36 68 Q44 86 76 86 L78 76 M52 66 L58 74 M74 68 L84 80']
        )
      ),
      n3('悟', 'wù', ['领悟；觉悟', 'realize; awaken; insight'], 'phono-semantic', ['忄', '吾'], '感',
        ['《说文》小篆左为竖心「心（忄）」，右为「吾」（我自己，兼表声）：反观内心、与真实的自我相遇即为「悟」。', 'Shuowen Seal pairs heart (忄) with “self / I” (吾) — awakening when the mind meets its own true self.'],
        make3Ancient('悟',
          ['M18 36 L14 52 M34 36 L40 46 M26 16 L26 86', 'M48 22 L80 22 M62 22 L58 50 M50 36 L76 36 L74 50 M42 50 L86 50 M50 60 L78 60 L76 84 L52 84 Z']
        )
      ),
      n3('悲', 'bēi', ['悲伤；慈悲', 'sorrow; compassion'], 'phono-semantic', ['非', '心'], '感',
        ['《说文》小篆上为相背之「非」（兼表声），下为「心」：心愿违背、事与愿违生悲，由此体恤众生而成“慈悲”。', 'Shuowen Seal places opposing wings (非) above heart (心) — sorrow when things part ways, deepening into compassion (慈悲).'],
        make3Ancient('悲',
          ['M40 16 L40 58 M20 26 L40 26 M20 38 L40 38 M18 52 L40 48', 'M60 16 L60 58 M60 26 L80 26 M60 38 L80 38 M60 50 L82 50', 'M22 72 L16 82 M36 68 Q44 86 76 86 L78 76 M52 66 L58 74 M74 68 L84 80']
        )
      ),
      n3('欢', 'huān', ['欢喜；团欢', 'joyful; happy; welcome'], 'phono-semantic', ['又', '欠'], '悲',
        ['《说文》小篆「歡」右为张口喜笑的「欠」，左为神鸟「雚」表声，形容眉开眼笑、满心欢畅。', 'Shuowen Seal 歡 pairs phonetic 雚 with an open-mouthed expression (欠) — exuberant joy and warm welcome.'],
        make3Ancient('欢',
          ['M16 20 L48 20 M24 14 L24 26 M40 14 L40 26 M18 32 L30 32 L30 42 L18 42 Z M34 32 L46 32 L46 42 L34 42 Z M20 50 L46 50 M22 50 L22 84 M22 62 L44 62 M22 74 L44 74', 'M64 16 L54 40 M60 32 L84 32 L78 46 M66 44 Q64 70 50 86 M66 58 L86 86'],
          { trad: '歡' }
        )
      ),
      n3('笑', 'xiào', ['微笑；欢笑', 'smile; laugh'], 'phono-semantic', ['⺮', '夭'], '欢',
        ['《说文》小篆上为轻盈修「竹」，下为俯首弯眉之「夭」：如春风拂竹、眉眼弯弯，轻快传神。', 'Shuowen Seal places slender bamboo (竹) above a gently bending figure (夭) — eyes curving like wind-swept bamboo leaves in laughter.'],
        make3Ancient('笑',
          ['M30 14 L20 34 M28 24 L46 24 M36 24 L40 34', 'M62 14 L52 34 M60 24 L82 24 M68 24 L72 34', 'M68 42 Q50 48 30 50 M20 62 L80 62 M50 48 Q46 74 20 88 M50 62 Q64 78 82 88']
        )
      ),
      n3('泪', 'lèi', ['眼泪；热泪', 'teardrop; tears'], 'compound', ['氵', '目'], '悲',
        ['《说文》小篆作「淚」（水+戾声），后世更造出极富直觉的会意字「泪」：水（氵）从眼中（目）滑落。', 'Shuowen Seal wrote 淚 (water + 戾); later 泪 created an unmistakable compound — water (氵) falling beside the eye (目).'],
        make3Ancient('泪',
          ['M22 20 Q16 38 24 54 Q30 68 18 84', 'M46 22 L80 22 L80 82 L46 82 Z M46 42 L80 42 M46 62 L80 62'],
          { trad: '淚' }
        )
      ),
      n3('醒', 'xǐng', ['清醒；觉醒', 'sober up; wake; awaken'], 'phono-semantic', ['酉', '星'], '悟',
        ['《说文》小篆左为酒坛「酉」，右以星光澄明之「星」表声兼意：酒意消散如星月朗照，头脑复归清醒。', 'Shuowen Seal pairs wine jar (酉) with clear starlight (星) — sobering up into crisp wakefulness.'],
        make3Ancient('醒',
          ['M16 22 L44 22 M18 34 L42 34 L42 82 L18 82 Z M26 22 L26 56 M34 22 L34 56 M18 68 L42 68', 'M54 20 L80 20 L78 44 L56 44 Z M56 32 L78 32 M56 50 L48 64 M54 60 L82 60 M52 72 L80 72 M46 84 L86 84 M67 46 L67 84']
        )
      ),
      n3('醉', 'zuì', ['陶醉；微醺', 'drunk; enchanted; absorbed'], 'phono-semantic', ['酉', '卒'], '醒',
        ['《说文》小篆左为盛酒之「酉」，右为「卒」（终极/限度，兼表声），本义饮酒尽兴，引申为陶醉于山水艺术。', 'Shuowen Seal pairs wine jar (酉) with phonetic 卒 (reaching one’s limit) — pleasantly tipsy or enchanted by beauty.'],
        make3Ancient('醉',
          ['M16 22 L44 22 M18 34 L42 34 L42 82 L18 82 Z M26 22 L26 56 M34 22 L34 56 M18 68 L42 68', 'M64 14 L68 22 M48 28 L84 28 M56 32 L46 52 M56 42 L64 50 M74 32 L66 50 M74 42 L84 52 M46 66 L86 66 M66 52 L66 86']
        )
      ),
      n3('愁', 'chóu', ['乡愁；秋愁', 'melancholy; longing; worry'], 'phono-semantic', ['秋', '心'], '悲',
        ['《说文》小篆上为肃杀凋零的「秋」（兼表声），下为「心」：秋风落叶触动心弦，造就中国诗词独有的「秋心为愁」。', 'Shuowen Seal places autumn (秋) right over heart (心) — an autumn heart capturing China’s classic poetic melancholy.'],
        make3Ancient('愁',
          ['M40 16 Q28 22 18 24 M16 36 L44 36 M30 22 L30 60 M30 36 L16 54 M30 38 L42 50', 'M54 28 L58 38 M80 26 L74 38 M66 16 Q66 48 48 60 M66 42 L84 58', 'M22 72 L16 82 M36 68 Q44 86 76 86 L78 76 M52 66 L58 74 M74 68 L84 80']
        )
      ),
      n3('盼', 'pàn', ['期盼；顾盼', 'look forward to; gaze'], 'phono-semantic', ['目', '分'], '愁',
        ['《说文》小篆左为明眸「目」，右以「分」（黑白分明兼表声），《诗经》“美目盼兮”，引申为翘首期盼。', 'Shuowen Seal pairs eye (目) with clear distinction (分) — bright, expressive eyes looking eagerly ahead.'],
        make3Ancient('盼',
          ['M18 22 L38 22 L38 80 L18 80 Z M18 40 L38 40 M18 60 L38 60', 'M58 20 Q50 38 42 50 M70 20 Q78 38 86 50 M48 48 L80 48 L74 84 L64 78 M62 48 Q58 72 44 86']
        )
      ),
      n3('恩', 'ēn', ['恩情；感恩', 'kindness; grace; gratitude'], 'phono-semantic', ['因', '心'], '感',
        ['《说文》小篆上为有所倚靠之「因」（兼表声），下为「心」：铭记他人惠爱在心，即为「恩」。', 'Shuowen Seal places phonetic 因 (relying upon) above heart (心) — holding another’s kindness close in one’s heart.'],
        make3Ancient('恩',
          ['M24 18 L76 18 L76 60 L24 60 Z M34 36 L66 36 M50 24 Q46 46 32 54 M50 40 L68 54', 'M22 72 L16 82 M36 68 Q44 86 76 86 L78 76 M52 66 L58 74 M74 68 L84 80']
        )
      ),
      n3('缘', 'yuán', ['缘分；结缘', 'destiny; affinity; rim'], 'phono-semantic', ['纟', '彖'], '恩',
        ['《说文》小篆「緣」左为丝线「糸」，右以「彖」表声：本义衣襟滚边丝线，因如无形红线牵系彼此而升华为「缘分」。', 'Shuowen Seal 緣 pairs silk thread (糸) with phonetic 彖 — originally silk hem-stitching, blooming into destiny’s invisible thread (yuánfèn).'],
        make3Ancient('缘',
          ['M30 18 L16 36 L36 36 L16 54 L38 52 M28 56 L28 84 M18 66 L14 80 M36 66 L40 78', 'M56 16 L76 16 L72 34 M48 34 L82 34 M64 34 L46 50 M56 44 Q72 60 66 86 L56 80 M60 52 L44 68 M64 62 L44 82 M84 46 L70 58 M68 62 L86 84'],
          { trad: '緣' }
        )
      ),
    ],
  },
];
