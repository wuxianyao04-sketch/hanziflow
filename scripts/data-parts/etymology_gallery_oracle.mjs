// 23 Authentic 5-Stage Shang Oracle Bone Evolutions completing Culture Micro-Gallery Oracle-attested chars.
// Every character here is solidly attested in 《甲骨文合集》 & 《殷周金文集成》.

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

export const GALLERY_ORACLE_FAMILIES = [
  {
    id: 'family-oracle-dynasty-rite',
    rootComponent: '帝',
    category: 'human',
    title: bi('商周王邦 · 帝商周宝', 'Shang-Zhou Realm · Sovereign & State'),
    subtitle: bi('帝、皇、唐、周、商、宋、官、师、客、旅、民、宝——殷商卜辞高频见的王朝、邦国与宗庙大字', 'Sovereign, Shang, Zhou, Tang, Song, officials, armies & treasure — core Shang Oracle statecraft'),
    accentColor: '#A83324',
    nodes: [
      n5('帝', 'dì', ['上帝；帝王', 'supreme deity; emperor'], 'pictograph', ['帝'], null,
        ['甲骨文象束木祭天之柴坛或花蒂辐射之形，商代卜辞尊称至上天神为「帝/上帝」，后演为帝王之称。', 'Shang Oracle Bone depicts a bound wooden sky-altar (or radiating calyx), naming the supreme Shang sky deity before signifying emperor.'],
        make5Ancient('帝',
          ['M28 24 L72 24', 'M50 18 L50 86', 'M32 42 L68 42', 'M34 24 L50 56 L66 24', 'M30 82 L50 56 L70 82'],
          ['M26 22 L74 22', 'M50 16 L50 86', 'M34 22 L50 50 L66 22', 'M28 50 L72 50', 'M32 54 L32 82 M68 54 L68 82'],
          ['M44 14 L56 22', 'M24 28 L76 28', 'M34 30 L42 46 M66 30 L58 46', 'M22 48 L78 48 Q78 58 72 62', 'M32 62 L68 62 L68 80 M50 50 L50 88']
        )
      ),
      n5('皇', 'huáng', ['辉煌；皇冠', 'august; radiant sovereign'], 'pictograph', ['白', '王'], '帝',
        ['甲骨文上部象太阳或王冠上光芒四射的华饰，下部为端坐之「王」，本义为辉煌盛大。', 'Shang Oracle Bone crowns the king glyph (王) with rays of solar brilliance — originally meaning radiant and august.'],
        make5Ancient('皇',
          ['M36 22 L42 36 M50 14 L50 36 M64 22 L58 36', 'M32 36 Q50 52 68 36', 'M28 60 L72 60 M50 48 L50 84 M22 84 L78 84'],
          ['M36 20 L44 36 M50 14 L50 36 M64 20 L56 36', 'M32 38 Q50 52 68 38', 'M28 58 L72 58 M34 70 L66 70 M50 50 L50 84 M22 84 L78 84'],
          ['M50 14 L44 24', 'M32 24 L68 24 L66 48 L34 48 Z M34 36 L66 36', 'M28 58 L72 58 M32 70 L68 70 M50 58 L50 84 M20 84 L80 84']
        )
      ),
      n5('商', 'shāng', ['殷商；商贸', 'Shang dynasty; commerce'], 'compound', ['立', '口'], '帝',
        ['甲骨文上为刑具/权杖「辛」，下为宗庙台基「丙」与「口」，本为殷商王朝本名；商亡后遗民善经商，遂称「商人」。', 'Shang Oracle Bone shows ceremonial authority above a temple plinth (丙) — the Shang dynasty’s own name; Shang descendants later became famous merchants.'],
        make5Ancient('商',
          ['M38 14 L50 28 L62 14 M50 14 L50 38 M32 30 L68 30', 'M24 44 L76 44 M28 44 L28 84 M72 44 L72 84', 'M38 56 L62 56 L60 76 L40 76 Z'],
          ['M46 14 L54 22 M26 28 L74 28', 'M36 28 L44 42 M64 28 L56 42', 'M24 44 L76 44 L76 84 M24 44 L24 84', 'M38 58 L62 58 L60 76 L40 76 Z'],
          ['M46 14 L54 22 M22 26 L78 26', 'M36 28 L44 42 M64 28 L56 42', 'M24 44 L76 44 L76 86 M24 44 L24 86', 'M38 58 L62 58 L60 76 L40 76 Z']
        )
      ),
      n5('周', 'zhōu', ['周朝；周密', 'Zhou dynasty; complete'], 'pictograph', ['冂', '土', '口'], '商',
        ['甲骨文象方格田野中密布禾苗或美玉之形，本义周密丰饶，殷墟卜辞高频用以称呼西方的「周」方国。', 'Shang Oracle Bone depicts a grid of fertile cultivated fields studded with crops — meaning dense/complete and naming the western Zhou state.'],
        make5Ancient('周',
          ['M24 20 L76 20 L76 80 L24 80 Z', 'M50 20 L50 80 M24 50 L76 50', 'M36 34 L38 38 M64 34 L62 38 M36 66 L38 70 M64 66 L62 70'],
          ['M24 20 L76 20 L76 82 M24 20 L24 82', 'M34 34 L66 34 M50 24 L50 50 M32 50 L68 50', 'M36 60 L64 60 L62 78 L38 78 Z'],
          ['M24 18 L76 18 L76 86 M24 18 L24 86', 'M34 34 L66 34 M50 24 L50 50 M30 50 L70 50', 'M36 60 L64 60 L62 78 L38 78 Z']
        )
      ),
      n5('唐', 'táng', ['大唐；商汤', 'Tang; grand & open'], 'compound', ['广', '口'], '商',
        ['甲骨文象手执礼器「庚」与「口」，殷墟卜辞常称开国商汤为「大唐」，后成为盛唐国号。', 'Shang Oracle Bone depicts a ceremonial pestle/chime above a mouth (口), naming Shang founder Tang before inspiring the Tang Dynasty.'],
        make5Ancient('唐',
          ['M32 16 L68 16 M50 16 L50 54', 'M28 32 L72 32 M32 46 L68 46', 'M36 60 L64 60 L62 82 L38 82 Z'],
          ['M46 14 L52 22 M22 24 L78 24 M24 24 Q22 60 16 84', 'M36 36 L72 36 L70 54 L36 54 M32 45 L78 45 M54 28 L54 62', 'M38 66 L70 66 L68 84 L40 84 Z'],
          ['M48 14 L52 22 M24 24 L78 24 M26 24 Q24 62 16 86', 'M36 36 L72 36 L70 56 L36 56 M32 46 L78 46 M54 28 L54 64', 'M38 68 L70 68 L68 86 L40 86 Z']
        )
      ),
      n5('宋', 'sòng', ['宋朝；定居', 'Song dynasty; dwell'], 'compound', ['宀', '木'], '周',
        ['甲骨文为屋宇「宀」下立大「木」，意为构木为室而居；亦为商族故地宋国及后世宋朝之名。', 'Shang Oracle Bone places timber (木) beneath a roof (宀) — dwelling in a timber house, naming the ancient Song heartland and Song Dynasty.'],
        make5Ancient('宋',
          ['M22 36 L50 16 L78 36 M22 36 L22 48 M78 36 L78 48', 'M50 38 L50 86 M30 56 L70 56 M50 58 L30 82 M50 58 L70 82'],
          ['M50 14 L50 24 M20 26 L80 26 M20 26 L20 40 M80 26 L80 40', 'M50 34 L50 86 M26 54 L74 54 M50 56 L26 82 M50 56 L74 82'],
          ['M50 14 L50 24 M20 26 L80 26 Q20 36 20 42 M80 26 Q80 36 80 42', 'M50 34 L50 88 M24 54 L76 54 M50 54 Q36 72 22 84 M50 54 Q64 72 78 84']
        )
      ),
      n5('官', 'guān', ['官署；官员', 'official; government hall'], 'compound', ['宀', '吕'], '帝',
        ['甲骨文象屋顶「宀」下有阶梯土堆「阜」或连室之形，本义为公家馆舍与治事官署。', 'Shang Oracle Bone shows terraced halls under a roof (宀) — originally a public government office or residence.'],
        make5Ancient('官',
          ['M20 34 L50 14 L80 34 M20 34 L20 46 M80 34 L80 46', 'M42 40 L42 84', 'M42 44 Q64 46 64 56 Q64 64 42 66', 'M42 66 Q64 68 64 78 Q64 84 42 84'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 38 M80 24 L80 38', 'M36 38 L36 84', 'M36 40 L68 40 L68 56 L36 56', 'M36 64 L70 64 L70 82 L36 82'],
          ['M50 14 L50 22 M20 26 L80 26 M20 26 L20 38 M80 26 L80 38', 'M34 38 L34 86', 'M34 40 L68 40 L68 56 L34 56', 'M34 64 L72 64 L72 82 L34 82']
        )
      ),
      n5('师', 'shī', ['军队；老师', 'army; master; teacher'], 'pictograph', ['丨', '巾'], '官',
        ['甲骨文作「阜/垖」象高丘驻军营垒之形，本义为军队编制，由军中执礼教导之长引申为「老师」。', 'Shang Oracle Bone depicts a fortified hillside camp (垖) — originally an army division, later extending to military/scholarly master (teacher).'],
        make5Ancient('师',
          ['M36 18 L36 84', 'M36 24 Q64 26 62 38 Q60 48 36 48', 'M36 52 Q66 54 64 68 Q62 78 36 78'],
          ['M26 20 L26 82 M26 26 Q42 28 42 40 Q42 48 26 50 M26 54 Q44 56 44 68 Q44 76 26 78', 'M52 22 L82 22 M67 22 L67 84 M54 42 L80 42 L80 70 M54 42 L54 70'],
          ['M26 18 L26 84 M26 24 L42 24 L42 44 L26 44 M26 52 L42 52 L42 74 L26 74', 'M50 22 L84 22 M67 22 L67 86 M52 44 L82 44 L82 72 M52 44 L52 72'],
          { trad: '師' }
        )
      ),
      n5('旅', 'lǚ', ['军旅；旅行', 'troops; journey; travel'], 'compound', ['方', '从'], '师',
        ['甲骨文绘飘扬军旗「㫃」下两人并肩随行，本义五百人一旅之师，引申为结伴远行与旅行。', 'Shang Oracle Bone shows two people marching beneath a fluttering banner — originally a 500-man troop, later meaning journey/travel.'],
        make5Ancient('旅',
          ['M34 16 L34 84', 'M34 22 Q56 16 74 26', 'M48 44 Q42 62 38 78 M48 56 L56 76', 'M68 44 Q62 62 58 78 M68 56 L76 76'],
          ['M28 16 L28 84 M28 24 Q50 18 76 28', 'M46 44 Q40 62 34 80 M46 56 L54 78', 'M68 44 Q62 62 56 80 M68 56 L78 78'],
          ['M28 16 L32 24 M16 32 L44 32 M30 32 Q28 64 16 84 M30 48 L44 48 L40 82', 'M58 18 L48 38 M52 34 L82 34', 'M54 46 L76 46 M60 46 L60 84 M62 56 L82 82']
        )
      ),
      n5('客', 'kè', ['宾客；客人', 'guest; visitor'], 'phono-semantic', ['宀', '各'], '官',
        ['甲骨文上为房屋「宀」，下为「各」（脚印走向门口），描绘远道迈步入户的来客。', 'Shang Oracle Bone combines roof (宀) with footstep approaching an entry (各) — a guest arriving at the door.'],
        make5Ancient('客',
          ['M22 32 L50 14 L78 32 M22 32 L22 44 M78 32 L78 44', 'M48 36 L36 52 L62 52 L34 68 M44 46 L68 66', 'M36 70 L64 70 L62 86 L38 86 Z'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 38 M80 24 L80 38', 'M46 34 L34 50 L64 50 L30 68 M42 46 L72 68', 'M36 72 L64 72 L62 86 L38 86 Z'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 38 M80 24 L80 38', 'M46 34 L34 50 L64 50 L28 68 M40 46 L74 68', 'M34 72 L66 72 L64 86 L36 86 Z']
        )
      ),
      n5('民', 'mín', ['人民；民众', 'people; citizenry'], 'pictograph', ['民'], '帝',
        ['甲骨文象一只眼睛上方垂落尖针或幼芽之形（学界有刺目服役与草木萌生二说），西周以后成为「人民」的庄重总称。', 'Attested in Shang Oracle Bone and Zhou Bronze as an eye beneath a pointed blade/sprout, evolving into the dignified collective term for the people.'],
        make5Ancient('民',
          ['M30 44 Q50 28 70 44 Q50 60 30 44 Z', 'M50 16 L50 56', 'M46 58 Q54 78 72 84'],
          ['M28 24 L70 24 L66 44 L28 44', 'M28 24 L28 82 L48 72', 'M28 56 L72 56 M50 44 Q58 72 78 84'],
          ['M26 22 L72 22 L68 42 L26 42', 'M26 22 L26 84 L48 74', 'M26 56 L76 56 M50 42 Q58 72 80 84']
        )
      ),
      n5('宝', 'bǎo', ['珍宝；国宝', 'treasure; precious'], 'compound', ['宀', '玉'], '帝',
        ['甲骨文屋顶「宀」内同时藏有美玉「玉」与海贝「贝」，满屋玉贝即为「宝」；简体回归玉在屋下。', 'Shang Oracle Bone stores both jade (玉) and cowrie shells (贝) beneath a roof (宀); simplified 宝 highlights jade under a roof.'],
        make5Ancient('宝',
          ['M20 34 L50 14 L80 34 M20 34 L20 48 M80 34 L80 48', 'M36 42 L36 80 M28 50 L44 50 M28 62 L44 62 M28 74 L44 74', 'M56 46 Q66 42 72 56 Q66 74 56 70 Z M60 72 L56 82 M68 72 L72 82'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 38 M80 24 L80 38', 'M34 38 L34 78 M26 46 L42 46 M26 58 L42 58 M26 70 L42 70', 'M54 40 L74 40 L72 68 L56 68 Z M58 72 L52 84 M70 72 L76 84'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 38 M80 24 L80 38', 'M34 36 L34 58 M26 42 L42 42 M26 50 L42 50 M26 58 L42 58', 'M54 36 L74 36 M64 36 L64 58 M54 58 L74 58', 'M34 64 L68 64 L66 78 L36 78 Z M42 80 L34 88 M60 80 L68 88'],
          { trad: '寶' }
        )
      ),
    ],
  },

  {
    id: 'family-oracle-nature-life',
    rootComponent: '岳',
    category: 'nature',
    title: bi('山岳丰康 · 虹寒庆养', 'Peaks & Abundance · Rainbow, Hearth & Harvest'),
    subtitle: bi('岳、虹、苗、香、寒、巾、蛇、庆、康、养、离——商代甲骨文中栩栩如生的自然物象与节庆礼俗', 'Sacred peaks, rainbow, seedlings, fragrance, winter shelter, celebration & abundance in Shang Oracle Bone'),
    accentColor: '#1F4E43',
    nodes: [
      n5('岳', 'yuè', ['五岳；高山', 'sacred mountain; peak'], 'pictograph', ['丘', '山'], null,
        ['甲骨文在群峰「山」上绘出巍峨双角形，商王常举行盛大祭礼祷告河神与「岳」神。', 'Shang Oracle Bone crowns a mountain with a towering horned crest — the sacred peak deity frequently invoked in Shang royal rites.'],
        make5Ancient('岳',
          ['M34 18 Q42 36 50 38 Q58 36 66 18', 'M50 22 L50 64', 'M22 52 L22 82 L78 82 L78 52 M50 44 L50 82'],
          ['M32 22 L32 52 M68 22 L68 52 M24 52 L76 52 M50 18 L50 52', 'M22 60 L22 84 L78 84 L78 60 M50 54 L50 84'],
          ['M30 22 L66 18 M30 22 L30 50 M48 34 L72 34 M66 34 L66 50 M20 50 L80 50', 'M24 62 L24 84 L76 84 L76 62 M50 54 L50 84']
        )
      ),
      n5('虹', 'hóng', ['彩虹；长虹', 'rainbow'], 'phono-semantic', ['虫', '工'], '岳',
        ['甲骨文绘作拱跨天空、两端各有龙首的弧形巨龙，卜辞载「有出虹自北，饮于河」，生动展现古人的天象想象。', 'Shang Oracle Bone draws a two-headed arched sky-dragon — Oracle inscriptions literally describe a rainbow “drinking from the Yellow River”.'],
        make5Ancient('虹',
          ['M20 74 Q50 16 80 74', 'M14 68 L26 68 L22 82 Z', 'M74 68 L86 68 L78 82 Z', 'M28 58 Q50 28 72 58'],
          ['M20 72 Q50 20 80 72', 'M16 70 Q22 82 28 72', 'M72 72 Q78 82 84 70', 'M44 52 L56 52 M50 52 L50 76 M42 76 L58 76'],
          ['M20 34 L44 34 L42 54 L22 54 Z M32 18 L32 76 M18 80 L46 72', 'M54 32 L82 32 M68 32 L68 78 M50 78 L86 78']
        )
      ),
      n5('苗', 'miáo', ['禾苗；幼苗', 'sprout; seedling'], 'compound', ['艹', '田'], '岳',
        ['甲骨文清晰绘出方格农田「田」上方长出嫩绿草芽「艸」，一望即知田间新苗。', 'Shang Oracle Bone clearly depicts tender grass shoots (艸) rising straight out of a gridded farm field (田).'],
        make5Ancient('苗',
          ['M34 38 L34 18 M26 26 L34 32 L42 26', 'M66 38 L66 18 M58 26 L66 32 L74 26', 'M24 46 L76 46 L76 84 L24 84 Z M50 46 L50 84 M24 65 L76 65'],
          ['M22 30 L78 30 M36 18 L36 38 M64 18 L64 38', 'M24 46 L76 46 L76 84 L24 84 Z M50 46 L50 84 M24 65 L76 65'],
          ['M20 30 L80 30 M36 16 L36 38 M64 16 L64 38', 'M24 46 L76 46 L76 84 L24 84 Z M50 46 L50 84 M24 65 L76 65']
        )
      ),
      n5('香', 'xiāng', ['香气；芬芳', 'fragrant; incense'], 'compound', ['禾', '日'], '苗',
        ['甲骨文上为成熟谷穗「黍/禾」，下为甜美之「甘/口」，本义是新米蒸熟后扑鼻的谷物芬芳。', 'Shang Oracle Bone places ripe millet (黍/禾) above sweet taste (甘/口) — originally the aroma of freshly steamed harvest grain.'],
        make5Ancient('香',
          ['M50 14 L50 52 M32 24 L50 32 L68 24 M30 42 L50 36 L70 42', 'M32 58 L68 58 L66 84 L34 84 Z M42 70 L58 70'],
          ['M62 16 Q46 22 32 24 M50 22 L50 54 M24 38 L76 38 M50 38 L26 54 M50 38 L74 54', 'M32 60 L68 60 L66 84 L34 84 Z M34 72 L66 72'],
          ['M64 14 Q46 22 30 24 M50 22 L50 54 M22 38 L78 38 M50 38 L24 54 M50 38 L76 54', 'M32 60 L68 60 L66 86 L34 86 Z M34 72 L66 72']
        )
      ),
      n5('寒', 'hán', ['寒冷；寒冬', 'cold; winter chill'], 'compound', ['宀', '人', '冫'], '岳',
        ['甲骨文绘人在屋宇「宀」中，周身裹满干草抵御严寒，下方更有两块冰凌「冫」，画面感极强。', 'Shang Oracle Bone shows a person inside a house (宀) packed in insulating straw above twin ice crystals (冫) — vivid winter cold.'],
        make5Ancient('寒',
          ['M20 32 L50 14 L80 32 M20 32 L20 44 M80 32 L80 44', 'M28 44 L40 44 M60 44 L72 44 M28 58 L40 58 M60 58 L72 58', 'M50 36 L50 64 M50 52 L36 68 M50 52 L64 68', 'M42 74 L54 78 M40 84 L58 88'],
          ['M50 14 L50 20 M20 22 L80 22 M20 22 L20 34 M80 22 L80 34', 'M28 36 L72 36 M28 48 L72 48 M40 30 L40 58 M60 30 L60 58 M20 58 L80 58', 'M44 58 L24 76 M56 58 L76 76', 'M44 70 L54 74 M42 80 L58 86'],
          ['M50 12 L50 20 M20 22 L80 22 M20 22 L20 34 M80 22 L80 34', 'M28 36 L72 36 M28 46 L72 46 M40 28 L40 56 M60 28 L60 56 M18 56 L82 56', 'M42 56 L22 76 M58 56 L78 76', 'M44 70 L54 74 M42 80 L58 86']
        )
      ),
      n5('巾', 'jīn', ['佩巾；毛巾', 'scarf; cloth; towel'], 'pictograph', ['巾'], '寒',
        ['甲骨文象悬垂于腰带之下的整幅织布佩巾，线条简约直观，后来用作众多纺织品汉字的形旁。', 'Shang Oracle Bone draws a cloth scarf hanging symmetrically from a belt — later the semantic radical for textiles and banners.'],
        make5Ancient('巾',
          ['M26 30 L74 30', 'M26 30 Q24 54 28 70', 'M74 30 Q76 54 72 70', 'M50 16 L50 86'],
          ['M26 32 L74 32 L74 68 M26 32 L26 68', 'M50 16 L50 86'],
          ['M26 32 L74 32 L74 72 M26 32 L26 72', 'M50 16 L50 88']
        )
      ),
      n5('蛇', 'shé', ['长蛇；蜿蜒', 'snake; serpent'], 'phono-semantic', ['虫', '它'], '岳',
        ['甲骨文本字作「它」，绘大头长尾、曲身蜿蜒的毒蛇，古人相见常问「无它乎？」（没遇到蛇吧，即无恙否）。', 'Shang Oracle Bone’s primary glyph 它 drew a wide-headed coiled serpent — ancient greetings asked “no snake?” meaning “are you well?”.'],
        make5Ancient('蛇',
          ['M44 20 Q56 14 62 26 Q56 36 44 32 Z', 'M50 34 Q30 50 56 64 Q72 74 44 84'],
          ['M42 20 Q56 16 60 28 Q52 36 42 32 Z', 'M50 34 Q28 48 54 64 Q70 76 42 84'],
          ['M18 36 L42 36 L40 56 L20 56 Z M30 18 L30 78 M16 82 L44 72', 'M68 18 L68 26 M50 28 L84 28 M50 28 L50 38 M84 28 L84 38 M60 44 L60 76 Q60 84 82 84 M80 50 L60 64']
        )
      ),
      n5('庆', 'qìng', ['庆贺；喜庆', 'celebrate; congratulate'], 'compound', ['广', '大'], '岳',
        ['甲骨文作「慶」，绘一只雄鹿躯体中藏着一颗「心」，古人以珍贵鹿皮作贺礼，怀诚心道贺即为「庆」。', 'Shang Oracle Bone 慶 placed a heart (心) inside a deer — offering a prized deerskin with sincere joy to congratulate someone.'],
        make5Ancient('庆',
          ['M36 16 L46 28 M64 16 L54 28', 'M36 28 L64 28 L60 48 L40 48 Z', 'M38 56 Q50 70 64 58 M50 54 L50 68', 'M36 70 L28 86 M64 70 L72 86'],
          ['M48 14 L52 22 M22 24 L78 24 M24 24 Q22 58 16 84', 'M34 34 L72 34 L70 48 L34 48', 'M36 58 Q50 70 68 62 M50 54 L50 66', 'M40 72 L66 72 L36 86 M44 74 L74 86'],
          ['M48 14 L52 22 M22 24 L78 24 M24 24 Q22 60 16 86', 'M34 34 L74 34 L72 48 L34 48', 'M36 56 Q52 68 70 60 M50 54 L50 64', 'M40 72 L68 72 L34 86 M44 74 L76 86'],
          { trad: '慶' }
        )
      ),
      n5('康', 'kāng', ['安康；丰康', 'health; peaceful abundance'], 'pictograph', ['广', '隶'], '香',
        ['甲骨文作「庚」旁洒满谷粒，象双手持杵舂谷脱糠，丰收安足而后身心安康。', 'Shang Oracle Bone shows grain kernels falling from a winnowing/pounding rack — harvest plenty brought peace and good health (康).'],
        make5Ancient('康',
          ['M34 18 L66 18 M50 18 L50 72', 'M28 38 L72 38 M32 54 L68 54', 'M22 68 L26 74 M34 76 L38 82 M66 68 L62 74 M74 76 L70 82'],
          ['M48 14 L52 22 M22 24 L78 24 M24 24 Q22 60 16 84', 'M36 34 L72 34 L70 54 L36 54 M32 44 L78 44 M54 28 L54 84', 'M36 64 L44 70 M32 80 L46 74 M72 64 L62 70 M60 72 L78 82'],
          ['M48 14 L52 22 M22 24 L78 24 M24 24 Q22 60 16 86', 'M36 34 L72 34 L70 54 L36 54 M30 44 L78 44 M54 28 L54 86', 'M36 64 L44 70 M32 80 L46 74 M74 64 L62 70 M60 72 L78 84']
        )
      ),
      n5('养', 'yǎng', ['养育；养生', 'nurture; raise; cultivate'], 'compound', ['羊', '介'], '康',
        ['甲骨文象牧人手持牧鞭放牧肥「羊」，后改从「食」，由放牧牲畜引申为养育与养生。', 'Shang Oracle Bone shows a hand holding a herdsman’s staff tending a sheep (羊) — extending from herding to nurturing life.'],
        make5Ancient('养',
          ['M34 18 Q42 28 50 28 Q58 28 66 18', 'M32 34 L68 34 M50 28 L50 56', 'M30 78 L50 62 L70 78 M58 52 L74 70'],
          ['M36 16 L44 24 M64 16 L56 24 M28 28 L72 28 M30 38 L70 38 M22 48 L78 48 M50 24 L50 52', 'M50 54 L26 68 M50 54 L74 68 M36 66 L64 66 L62 84 L38 84 Z'],
          ['M36 14 L44 22 M64 14 L56 22 M28 26 L72 26 M30 36 L70 36 M22 46 L78 46 M50 22 L50 50', 'M50 52 L24 68 M50 52 L76 68 M36 64 L64 64 L62 86 L38 86 Z'],
          { trad: '養' }
        )
      ),
      n5('离', 'lí', ['离别；八卦离', 'parting; depart; fire trigram'], 'pictograph', ['亠', '凶', '禸'], '庆',
        ['甲骨文绘长柄捕鸟毕网兜住一只羽禽，本义捕鸟/黄鹂，借指依依别离与《易经》火象「离」卦。', 'Shang Oracle Bone depicts a long-handled bird net catching a songbird — later loaned for parting and the Fire trigram (离).'],
        make5Ancient('离',
          ['M36 18 L64 18 L58 40 L42 40 Z M50 18 L50 40', 'M50 40 L50 84 M34 52 Q50 64 66 52', 'M30 68 Q50 78 70 68'],
          ['M48 14 L52 20 M24 24 L76 24', 'M32 32 L68 50 M68 32 L32 50 M26 32 L26 52 L74 52 L74 32', 'M22 60 L78 60 L76 86 M22 60 L22 86 M50 54 L42 74 L60 72'],
          ['M48 14 L52 20 M22 24 L78 24', 'M32 32 L68 50 M68 32 L32 50 M26 30 L26 52 L74 52 L74 30', 'M22 60 L78 60 L76 86 M22 60 L22 86 M50 54 L42 74 L60 72'],
          { trad: '離' }
        )
      ),
    ],
  },
];
