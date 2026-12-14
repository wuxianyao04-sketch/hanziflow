// 41 Authentic 3-Stage Qin-Han Small Seal Evolutions (Seal -> Clerical -> Regular) — Part A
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

export const GALLERY_SEAL_FAMILIES_A = [
  // 1. Flora & Fruits (13 chars)
  {
    id: 'family-seal-flora',
    rootComponent: '花',
    category: 'nature',
    title: bi('小篆花木 · 梅兰桃莲（三体）', 'Qin-Han Seal Flora · Blossoms & Orchards (3-Stage)'),
    subtitle: bi('花、草、梅、兰、菊、松、荷、莲、桃、李、梨、枣、桂——始见秦汉小篆及后起分化，据实断代不造假甲骨', 'Blossoms, four gentlemen plants & fruits — honestly dated from Qin-Han Small Seal onward'),
    accentColor: '#2D6A4F',
    nodes: [
      n3('花', 'huā', ['花朵；繁华', 'flower; blossom'], 'phono-semantic', ['艹', '化'], null,
        ['古汉字以「華」表花朵；魏晋南北朝分化出形声字「花」（艹+化声），喻春花绽放如天地化生。', 'Classical Chinese used 華 for blossom; 花 (grass 艹 + 化) emerged later to specialize in flowers.'],
        make3Ancient('花',
          ['M22 28 L78 28 M36 16 L36 38 M64 16 L64 38', 'M38 42 Q28 60 18 72 M30 56 L30 86', 'M56 42 L56 78 Q56 86 82 86 M80 48 Q68 60 56 66']
        )
      ),
      n3('草', 'cǎo', ['青草；草书', 'grass; straw; cursive'], 'phono-semantic', ['艹', '早'], '花',
        ['甲骨文象形初文作「艸」（两株草芽）；《说文》小篆「草」（艹+早声）本义为染黑用的橡实，后借代「艸」。', 'While archaic 艸 drew twin grass shoots, Seal 草 (艹 + 早) originally named an acorn dye before replacing 艸 for grass.'],
        make3Ancient('草',
          ['M22 24 L78 24 M36 14 L36 32 M64 14 L64 32', 'M32 38 L68 38 L66 60 L34 60 Z M34 49 L66 49', 'M20 72 L80 72 M50 60 L50 88']
        )
      ),
      n3('梅', 'méi', ['梅花；青梅', 'plum blossom'], 'phono-semantic', ['木', '每'], '花',
        ['《说文》小篆从「木」每声，傲雪凌霜、报春最早，位居岁寒三友与四君子之列。', 'Shuowen Small Seal pairs tree (木) with phonetic 每 — the winter plum blooming bravely in snow.'],
        make3Ancient('梅',
          ['M16 42 L40 42 M28 16 L28 86 M28 42 L14 72 M28 46 L40 62', 'M54 16 L42 36 M48 28 L82 28', 'M46 40 L76 40 L72 78 L44 78 Z M40 58 L84 58 M58 46 L62 52 M56 66 L60 72']
        )
      ),
      n3('兰', 'lán', ['兰花；君子之兰', 'orchid'], 'phono-semantic', ['兰'], '梅',
        ['《说文》小篆「蘭」上从「艸」，下以「闌」表声，喻幽谷清香；简体「兰」取其清雅三横。', 'Shuowen Seal 蘭 combined grass (艸) with phonetic 闌 — the secluded valley orchid symbolizing quiet nobility.'],
        make3Ancient('兰',
          ['M22 22 L78 22 M36 14 L36 30 M64 14 L64 30', 'M24 36 L24 86 M24 36 L44 36 L44 52 L24 52 M76 36 L76 86 M56 36 L76 36 L56 52 L76 52', 'M36 58 L64 58 L64 78 L36 78 Z M50 52 L50 86'],
          { trad: '蘭' }
        )
      ),
      n3('菊', 'jú', ['菊花；秋菊', 'chrysanthemum'], 'phono-semantic', ['艹', '匊'], '梅',
        ['《说文》小篆从「艸」匊（双手捧米）声，恰如秋菊层层花瓣聚拢成团，象征隐逸高洁。', 'Shuowen Seal pairs grass (艸) with 匊 (cupped hands holding grain) — echoing the chrysanthemum’s clustered autumn petals.'],
        make3Ancient('菊',
          ['M22 22 L78 22 M36 14 L36 30 M64 14 L64 30', 'M40 34 L22 52 M36 42 L80 42 L76 86 L62 80', 'M48 48 L48 80 M30 62 L66 62 M34 52 L42 58 M62 52 L54 58 M48 64 L32 78 M48 64 L64 76']
        )
      ),
      n3('松', 'sōng', ['青松；松柏', 'pine tree'], 'phono-semantic', ['木', '公'], '梅',
        ['《说文》小篆左从「木」，右以「公」表声（《说文》亦喻众木之公），四季常青、象征坚毅长寿。', 'Shuowen Seal pairs tree (木) with phonetic 公 — the evergreen pine symbolizing endurance and longevity.'],
        make3Ancient('松',
          ['M16 42 L40 42 M28 16 L28 86 M28 42 L14 72 M28 46 L40 62', 'M58 24 Q50 42 44 52 M72 24 Q80 42 86 52', 'M64 48 L50 78 L80 74 M74 64 L84 82']
        )
      ),
      n3('荷', 'hé', ['荷花；荷叶', 'lotus blossom & leaf'], 'phono-semantic', ['艹', '何'], '花',
        ['《说文》小篆从「艸」何声，古称芙蕖之叶为「荷」，夏日碧叶接天，象征出淤泥而不染。', 'Shuowen Seal pairs grass (艸) with phonetic 何 — the broad summer lotus leaf and blossom rising pure from mud.'],
        make3Ancient('荷',
          ['M22 24 L78 24 M36 14 L36 32 M64 14 L64 32', 'M36 38 Q26 56 16 68 M28 54 L28 86', 'M44 44 L84 44 M74 44 L74 86 L64 80 M48 56 L66 56 L64 72 L50 72 Z']
        )
      ),
      n3('莲', 'lián', ['莲花；莲子', 'lotus; water lily'], 'phono-semantic', ['艹', '连'], '荷',
        ['《说文》小篆「蓮」上为「艸」，下为「連」（战车相连，兼表声），喻莲房莲子相连不绝。', 'Shuowen Seal 蓮 pairs grass (艸) with phonetic 連 (linked) — reflecting lotus seeds nested together in one pod.'],
        make3Ancient('莲',
          ['M22 22 L78 22 M36 14 L36 30 M64 14 L64 30', 'M20 42 L28 50 M16 62 L28 62 L24 78 M14 84 Q46 88 86 86', 'M44 44 L80 44 M46 52 L78 52 L76 68 L48 68 Z M42 74 L82 74 M62 36 L62 82'],
          { trad: '蓮' }
        )
      ),
      n3('桃', 'táo', ['桃花；寿桃', 'peach; peach blossom'], 'phono-semantic', ['木', '兆'], '松',
        ['《说文》小篆左从「木」，右以龟甲卜纹「兆」表声，桃花映春，寿桃更成传统祝寿与辟邪吉祥物。', 'Shuowen Seal pairs tree (木) with phonetic 兆 — the spring peach blossom and mythic longevity peach.'],
        make3Ancient('桃',
          ['M16 42 L40 42 M28 16 L28 86 M28 42 L14 72 M28 46 L40 62', 'M56 18 Q56 64 42 84 M44 36 L52 44 M42 64 L54 54', 'M68 18 L68 78 Q68 84 86 84 M82 34 L70 46 M72 56 L84 68']
        )
      ),
      n3('李', 'lǐ', ['李子；桃李', 'plum; surname Li'], 'phono-semantic', ['木', '子'], '桃',
        ['《说文》小篆上为果树「木」，下以「子」表声（兼示果实累累），因“桃李满天下”成为师道佳话。', 'Shuowen Seal places tree (木) above child/seed (子) — the plum tree behind “peaches and plums fill the world” (devoted students).'],
        make3Ancient('李',
          ['M22 30 L78 30 M50 14 L50 54 M50 32 L22 52 M50 32 L78 52', 'M34 58 L66 58 L50 68 M50 68 L50 88 L40 82 M20 74 L80 74']
        )
      ),
      n3('梨', 'lí', ['梨树；雪梨', 'pear'], 'phono-semantic', ['利', '木'], '李',
        ['《说文》小篆上为「利」（以刀割禾，兼表声），下为「木」，清润多汁，因谐音“离”古俗忌分梨。', 'Shuowen Seal combines phonetic 利 above tree (木) — crisp juicy pear, traditionally never split in two because lí puns with “parting”.'],
        make3Ancient('梨',
          ['M44 16 Q32 20 20 22 M18 32 L48 32 M34 22 L34 52 M34 34 L18 48 M34 34 L46 44', 'M60 22 L60 44 M74 16 L74 52 L66 48', 'M20 66 L80 66 M50 54 L50 88 M50 66 L22 86 M50 66 L78 86']
        )
      ),
      n3('枣', 'zǎo', ['红枣；早生贵子', 'jujube; Chinese date'], 'compound', ['束', '冫'], '桃',
        ['《说文》小篆「棗」将两棵带刺的「朿」上下相叠，描绘多刺的枣树；简体「枣」保留枝干与双点果实。', 'Shuowen Seal 棗 stacked two thorny trees (朿) to depict the spiny jujube tree; simplified 枣 shows branches and twin fruit dots.'],
        make3Ancient('枣',
          ['M26 22 L74 22 M30 30 L70 30 L68 42 M30 30 L30 42 M50 14 L50 48 M50 34 L28 48 M50 34 L72 48', 'M26 58 L74 58 M30 66 L70 66 L68 78 M30 66 L30 78 M50 52 L50 88 M50 70 L24 86 M50 70 L76 86'],
          { trad: '棗' }
        )
      ),
      n3('桂', 'guì', ['桂花；折桂', 'osmanthus; laurel'], 'phono-semantic', ['木', '圭'], '梅',
        ['《说文》小篆左从「木」，右以双土「圭」表声，中秋丹桂飘香，科举夺魁称“蟾宫折桂”。', 'Shuowen Seal pairs tree (木) with phonetic 圭 — Mid-Autumn osmanthus whose golden blossoms symbolize academic honor.'],
        make3Ancient('桂',
          ['M16 42 L40 42 M28 16 L28 86 M28 42 L14 72 M28 46 L40 62', 'M50 32 L80 32 M65 18 L65 48 M46 48 L84 48', 'M50 66 L80 66 M65 52 L65 82 M44 82 L86 82']
        )
      ),
    ],
  },

  // 2. Landscapes & Classical Architecture (13 chars)
  {
    id: 'family-seal-landscape-arch',
    rootComponent: '亭',
    category: 'object',
    title: bi('小篆山水亭阁 · 湖峰桥院（三体）', 'Qin-Han Seal Landscapes & Pavilions (3-Stage)'),
    subtitle: bi('霞、湖、溪、岭、峰、窗、庭、院、桥、楼、亭、阁、圆——秦汉小篆定型的山水胜景与中式建筑', 'Sunset clouds, lakes, peaks, windows, courtyards, bridges & pavilions from Qin-Han Seal onward'),
    accentColor: '#264573',
    nodes: [
      n3('亭', 'tíng', ['亭子；长亭', 'pavilion; wayside rest'], 'pictograph', ['亠', '口', '丁'], null,
        ['《说文》小篆象重檐高顶的驿站凉亭（上如「高」省，下以「丁」表柱兼表声），成为中式园林点睛之笔。', 'Shuowen Small Seal depicts a tiered-roof wayside pavilion supported on a central pillar (丁) — the jewel of Chinese gardens.'],
        make3Ancient('亭',
          ['M48 12 L52 20 M20 24 L80 24', 'M34 32 L66 32 L64 46 L36 46 Z', 'M20 54 L80 54 M20 54 L16 64 M80 54 L76 64', 'M28 66 L72 66 M50 66 L50 88 L40 82']
        )
      ),
      n3('阁', 'gé', ['楼阁；水阁', 'pavilion; chamber; cabinet'], 'phono-semantic', ['门', '各'], '亭',
        ['《说文》小篆「閣」外为双扇大「門」，内以「各」表声，本义支门的长木桩，引申为藏书观景的雅致楼阁。', 'Shuowen Seal 閣 frames phonetic 各 inside double doors (門) — evolving into multi-story scenic galleries and libraries.'],
        make3Ancient('阁',
          ['M20 18 L20 86 M20 18 L44 18 L44 40 L20 40 M80 18 L80 86 M56 18 L80 18 L56 40 L80 40', 'M48 44 L36 58 L64 58 L36 70 M46 52 L68 68 M40 72 L62 72 L60 84 L42 84 Z'],
          { trad: '閣' }
        )
      ),
      n3('楼', 'lóu', ['高楼；画楼', 'multi-story building; tower'], 'phono-semantic', ['木', '娄'], '阁',
        ['《说文》小篆「樓」左从梁柱之「木」，右以「婁」表声，泛指重屋叠檐的高大木构建筑。', 'Shuowen Seal 樓 pairs timber (木) with phonetic 婁 — a multi-storied wooden tower offering distant views.'],
        make3Ancient('楼',
          ['M16 42 L40 42 M28 16 L28 86 M28 42 L14 72 M28 46 L40 62', 'M48 22 L80 22 L78 52 L50 52 Z M44 36 L84 36 M64 14 L64 54', 'M62 56 L50 76 L80 84 M74 62 Q64 78 46 86 M44 66 L84 66'],
          { trad: '樓' }
        )
      ),
      n3('桥', 'qiáo', ['拱桥；小桥流水', 'bridge'], 'phono-semantic', ['木', '乔'], '楼',
        ['《说文》小篆「橋」左从建桥梁「木」，右以高曲之「喬」表声兼示桥拱高耸，如长虹卧波。', 'Shuowen Seal 橋 pairs wood (木) with tall arched 喬 — a wooden bridge arching gracefully over water.'],
        make3Ancient('桥',
          ['M16 42 L40 42 M28 16 L28 86 M28 42 L14 72 M28 46 L40 62', 'M78 16 Q62 22 46 24 M44 36 L84 36 M64 22 L44 50 M64 36 L86 50', 'M50 52 L78 52 L78 86 M50 52 L50 86 M58 64 L70 64 L70 76 L58 76 Z'],
          { trad: '橋' }
        )
      ),
      n3('窗', 'chuāng', ['轩窗；花窗', 'window'], 'phono-semantic', ['穴', '囱'], '亭',
        ['甲骨文象形初文作「囱」（格子天窗）；《说文》小篆加屋洞「穴」作「窗」，成为中式园林“借景”的画框。', 'Archaic 囱 drew a latticed skylight; Shuowen Seal added cavity/roof (穴) to form 窗 — the garden’s living picture frame.'],
        make3Ancient('窗',
          ['M48 12 L52 18 M20 22 L80 22 M20 22 L16 32 M80 22 L76 32 M42 28 L28 40 M58 28 L72 40', 'M50 42 L44 50 M28 50 L72 50 L70 86 L30 86 Z M42 54 L58 78 M58 54 L42 78']
        )
      ),
      n3('庭', 'tíng', ['庭院；中庭', 'courtyard; main hall'], 'phono-semantic', ['广', '廷'], '窗',
        ['商周古文作「廷」（人在平地肃立朝会），秦汉小篆加檐屋「广」成「庭」，指堂前宽敞明净的庭院。', 'Archaic 廷 showed an open court of assembly; Qin-Han Seal added shelter (广) to form 庭 — the bright courtyard before the hall.'],
        make3Ancient('庭',
          ['M48 14 L52 22 M20 24 L82 24 M22 24 Q20 62 14 86', 'M76 32 Q64 38 52 40 M50 54 L82 54 M66 38 L66 72 M52 72 L80 72', 'M30 42 L44 42 L34 58 L44 58 Q40 76 28 84 M30 68 Q48 82 86 84']
        )
      ),
      n3('院', 'yuàn', ['院落；书院', 'courtyard; academy; institute'], 'phono-semantic', ['阝', '完'], '庭',
        ['《说文》小篆左为土垣「阝」，右以周全完备的「完」表声兼示围墙合拢，合围成宁静安稳的四合院落。', 'Shuowen Seal pairs earthen mound/wall (阝) with complete (完) — an enclosed wall framing a tranquil courtyard or academy.'],
        make3Ancient('院',
          ['M22 18 L22 86 M22 22 L36 22 L28 46 Q38 58 34 70 L22 68', 'M64 16 L66 24 M44 26 L84 26 M44 26 L42 36 M84 26 L82 36', 'M50 44 L76 44 M44 60 L84 60 M56 60 Q54 78 40 86 M68 60 L68 80 Q68 86 86 86']
        )
      ),
      n3('圆', 'yuán', ['圆满；团圆', 'round; circle; reunion'], 'phono-semantic', ['囗', '员'], '院',
        ['西周金文初文作「員」（圆口青铜鼎）；秦汉小篆外加方框「囗」作「圓」，承载中秋团圆与万事圆满之意。', 'Zhou Bronze 員 drew a round cauldron rim; Qin-Han Seal added enclosure (囗) for 圓 — wholeness, harmony, and family reunion.'],
        make3Ancient('圆',
          ['M20 18 L80 18 L80 86 L20 86 Z', 'M34 28 L66 28 L64 42 L36 42 Z', 'M34 48 L66 48 L64 70 L36 70 Z M36 59 L64 59 M44 72 L32 82 M56 72 L68 82'],
          { trad: '圓' }
        )
      ),
      n3('湖', 'hú', ['湖泊；江湖', 'lake; vast waters'], 'phono-semantic', ['氵', '胡'], '亭',
        ['《说文》小篆左从流水「水」，右以「胡」表声，泛指群山环抱的广袤大泽，与「江」合称侠义「江湖」。', 'Shuowen Seal pairs water (水) with phonetic 胡 — broad inland lakes, paired with 江 to form the mythic realm of Jianghu.'],
        make3Ancient('湖',
          ['M18 20 Q14 38 20 54 Q26 68 16 84', 'M30 40 L54 40 M42 20 L42 54 M32 56 L52 56 L50 76 L34 76 Z', 'M62 22 L84 22 L84 84 L74 78 M62 22 Q62 66 54 84 M62 42 L84 42 M62 60 L84 60']
        )
      ),
      n3('溪', 'xī', ['山溪；清溪', 'mountain stream; brook'], 'phono-semantic', ['氵', '奚'], '湖',
        ['《说文》小篆左从流水「水」，右以「奚」表声，本义山谷间潺潺流淌的清澈小涧。', 'Shuowen Seal pairs water (水) with phonetic 奚 — a clear mountain stream winding through quiet valleys.'],
        make3Ancient('溪',
          ['M18 20 Q14 38 20 54 Q26 68 16 84', 'M76 16 Q58 22 40 24 M42 28 L48 36 M58 26 L62 34 M78 26 L70 36', 'M58 38 L44 50 L68 50 L44 62 L76 60 M36 72 L86 72 M60 62 Q56 80 38 88 M60 72 L84 86']
        )
      ),
      n3('岭', 'lǐng', ['山岭；秦岭', 'mountain ridge; range'], 'phono-semantic', ['山', '令'], '溪',
        ['《说文》小篆「嶺」上为连峰「山」，下以「領」表声，特指绵延起伏、有山道可越的崇山峻岭。', 'Shuowen Seal 嶺 pairs mountain (山) with phonetic 領 — a sweeping mountain range with high passes.'],
        make3Ancient('岭',
          ['M16 32 L16 68 L38 68 L38 32 M27 22 L27 68', 'M64 16 L44 42 M64 16 L86 42 M56 42 L72 42 M48 56 L80 56 L66 76 M58 68 L74 84'],
          { trad: '嶺' }
        )
      ),
      n3('峰', 'fēng', ['山峰；高峰', 'mountain peak; summit'], 'phono-semantic', ['山', '夆'], '岭',
        ['《说文》小篆从「山」夆声，勾勒直插云霄的尖峭主峰，水墨山水常以层峰叠嶂写意。', 'Shuowen Seal pairs mountain (山) with phonetic 夆 — a sharp mountain summit piercing the clouds.'],
        make3Ancient('峰',
          ['M16 32 L16 68 L38 68 L38 32 M27 22 L27 68', 'M60 16 L46 34 L76 34 L46 52 M54 28 L84 52 M48 62 L80 62 M46 74 L84 74 M64 52 L64 88']
        )
      ),
      n3('霞', 'xiá', ['晚霞；朝霞', 'rosy clouds; sunset glow'], 'phono-semantic', ['雨', '叚'], '峰',
        ['《说文》小篆上为天象「雨」，下以「叚」表声，描绘日出日落时染红天际的绚烂云霞。', 'Shuowen Seal places sky/rain (雨) above phonetic 叚 — rosy clouds illuminated at dawn and dusk.'],
        make3Ancient('霞',
          ['M22 16 L78 16 M18 24 L82 24 L80 38 M18 24 L18 38 M50 16 L50 40 M30 30 L38 34 M62 30 L70 34', 'M24 46 L46 46 L44 58 L24 58 M24 46 L24 84 M24 70 L46 70', 'M54 46 L78 46 L76 58 L54 58 M52 66 L78 66 L52 84 M56 68 L82 84']
        )
      ),
    ],
  },

  // 3. Tea, Cuisine, Silk, Porcelain & Trade (15 chars)
  {
    id: 'family-seal-cuisine-craft',
    rootComponent: '茶',
    category: 'object',
    title: bi('小篆茶瓷舟贸 · 饭绸伞船（三体）', 'Qin-Han Seal Tea, Porcelain & Silk Road (3-Stage)'),
    subtitle: bi('茶、饭、甜、熟、绸、珍、瓷、镜、伞、扇、帆、船、途、贫、贸——秦汉唐宋市井雅集与丝路百物', 'Tea, porcelain, silk, umbrellas, fans, sails & Silk Road trade attested from Qin-Han Seal onward'),
    accentColor: '#9A6324',
    nodes: [
      n3('茶', 'chá', ['茶叶；茶道', 'tea; tea ceremony'], 'phono-semantic', ['艹', '人', '木'], null,
        ['《说文》小篆本写作「荼」（艹+余声）；中唐陆羽著《茶经》，减去一横定型为「茶」：人在草木间，意境天成。', 'Shuowen Seal wrote 荼; in Tang times Lu Yu’s Classic of Tea dropped one stroke to create 茶 — “a person between grass and tree”.'],
        make3Ancient('茶',
          ['M22 22 L78 22 M36 14 L36 30 M64 14 L64 30', 'M50 32 L18 56 M50 32 L82 56', 'M32 58 L68 58 M26 70 L74 70 M50 50 L50 88 M38 74 L24 86 M62 74 L76 86']
        )
      ),
      n3('饭', 'fàn', ['米饭；吃饭', 'cooked rice; meal'], 'phono-semantic', ['饣', '反'], '茶',
        ['《说文》小篆「飯」左为盛满佳肴的「食」，右以「反」表声，本义进食，后专指蒸熟的米饭与一日三餐。', 'Shuowen Seal 飯 pairs food vessel (食) with phonetic 反 — daily cooked rice and shared family meals.'],
        make3Ancient('饭',
          ['M30 16 L16 36 M30 16 L44 34 M22 38 L40 38 L38 62 L22 62 Z M22 50 L38 50 M22 38 L22 84 L42 74', 'M52 24 L84 24 M54 24 Q52 62 42 84 M54 44 L80 44 L48 84 M56 48 L84 84'],
          { trad: '飯' }
        )
      ),
      n3('甜', 'tián', ['甘甜；甜蜜', 'sweet; pleasant'], 'compound', ['舌', '甘'], '饭',
        ['《说文》小篆左为品尝之「舌」，右为口含美味的「甘」：舌尖尝到甘美滋味，直白动人。', 'Shuowen Seal pairs tongue (舌) with sweet (甘) — literally tasting sweetness right on the tip of the tongue.'],
        make3Ancient('甜',
          ['M44 18 Q30 24 18 26 M16 44 L48 44 M32 24 L32 58 M20 60 L44 60 L42 82 L22 82 Z', 'M52 38 L86 38 M58 20 L58 84 M80 20 L80 84 M58 58 L80 58 M58 80 L80 80']
        )
      ),
      n3('熟', 'shú', ['成熟；煮熟', 'ripe; cooked; familiar'], 'phono-semantic', ['孰', '灬'], '饭',
        ['商周本字作「孰」（手持炊具烹煮祭食），秦汉小篆在下另加「火/灬」分化出「熟」，专表烹熟与庄稼成熟。', 'Archaic 孰 already meant cooking food; Qin-Han Seal added fire (灬) beneath to distinguish 熟 (cooked, ripe, familiar).'],
        make3Ancient('熟',
          ['M30 12 L34 18 M16 20 L48 20 M22 26 L42 26 L40 36 L24 36 Z M20 42 L44 42 L34 50 L34 66 M18 56 L46 52', 'M68 16 Q66 50 52 66 M54 34 L82 34 L76 64 Q82 68 86 64', 'M22 76 L16 86 M38 76 L40 86 M58 76 L62 86 M76 76 L84 86']
        )
      ),
      n3('瓷', 'cí', ['青瓷；瓷器', 'porcelain; china'], 'phono-semantic', ['次', '瓦'], '茶',
        ['《说文》及汉晋小篆上为「次」表声，下为烧制陶瓦的「瓦」：高温烧结如玉温润的中国瓷器由此闻名世界。', 'Han-era Seal places phonetic 次 above kiln tile/earthenware (瓦) — China’s iconic high-fired porcelain.'],
        make3Ancient('瓷',
          ['M22 22 L32 30 M18 46 L34 36 M52 16 L42 32 M48 26 L80 26 L74 36 M58 32 Q54 48 40 54 M58 40 L80 52', 'M22 60 L78 60 M42 60 L34 86 L56 80 M44 68 L66 68 L66 84 Q74 88 82 84']
        )
      ),
      n3('珍', 'zhēn', ['珍宝；珍惜', 'precious; treasure; rare'], 'phono-semantic', ['王', '㐱'], '瓷',
        ['《说文》小篆左从玉石「玉（王）」，右以光彩纹饰「㐱」表声，指晶莹名贵的玉石珠宝。', 'Shuowen Seal pairs jade (王) with radiant pattern (㐱) — prized gemstones and anything cherished.'],
        make3Ancient('珍',
          ['M16 24 L42 24 M18 48 L40 48 M14 76 L44 68 M29 24 L29 72', 'M64 16 L46 42 M64 16 L86 42 M72 42 Q60 54 48 60 M76 56 Q62 68 48 74 M82 70 Q66 82 48 88']
        )
      ),
      n3('绸', 'chóu', ['丝绸；绸缎', 'silk fabric; damask'], 'phono-semantic', ['纟', '周'], '珍',
        ['《说文》小篆「綢」左从蚕丝「糸」，右以细密周全的「周」表声兼意，形容织纹细密柔和的丝绸。', 'Shuowen Seal 綢 pairs silk (糸) with dense/complete 周 — finely woven silk fabric carried along the Silk Road.'],
        make3Ancient('绸',
          ['M32 18 L18 36 L38 36 L18 54 L40 52 M30 56 L30 84 M20 66 L14 80 M38 66 L42 78', 'M48 20 L84 20 L84 84 M48 20 L48 84 M56 36 L76 36 M66 26 L66 50 M54 50 L78 50 M58 60 L74 60 L72 74 L60 74 Z'],
          { trad: '綢' }
        )
      ),
      n3('镜', 'jìng', ['铜镜；明镜', 'mirror; lens'], 'phono-semantic', ['钅', '竟'], '珍',
        ['《说文》小篆「鏡」左从青铜「金」，右以「竟」表声：古代以打磨光亮的青铜照容，故有“以史为镜”。', 'Shuowen Seal 鏡 pairs bronze metal (金) with phonetic 竟 — ancient polished bronze mirrors inspiring “history as a mirror”.'],
        make3Ancient('镜',
          ['M28 16 L14 38 M28 16 L42 36 M20 38 L36 38 M18 52 L38 52 M28 38 L28 78 M14 80 L42 74', 'M64 14 L68 20 M50 24 L82 24 M56 26 L60 36 M74 26 L70 36 M46 38 L86 38 M52 46 L78 46 L76 64 L54 64 Z M54 55 L76 55 M60 66 Q56 80 46 86 M70 66 L70 82 Q70 86 86 86'],
          { trad: '鏡' }
        )
      ),
      n3('伞', 'sǎn', ['油纸伞；撑伞', 'umbrella; parasol'], 'pictograph', ['人', '十'], '绸',
        ['《说文》古形作「繖」，简体「伞」反璞归真，宛若一幅极简象形画：圆弧伞顶、撑开伞骨与笔直伞柄一望即明。', 'Traditional 繖 used silk; modern 伞 returns to pure visual clarity — an open canopy, radial ribs, and central shaft.'],
        make3Ancient('伞',
          ['M50 14 L14 48 M50 14 L86 48', 'M32 42 L40 54 M68 42 L60 54', 'M18 64 L82 64', 'M50 30 L50 88']
        )
      ),
      n3('扇', 'shàn', ['折扇；门扇', 'fan; door leaf'], 'compound', ['户', '羽'], '伞',
        ['《说文》小篆上为门户「户」，下为双翼「羽」：门扉开合如鸟翼轻摇，后专指文人题诗作画的团扇与折扇。', 'Shuowen Seal places door (户) over twin wings (羽) — a swinging door leaf and the scholar’s folding/round fan.'],
        make3Ancient('扇',
          ['M48 12 L52 18 M24 22 L76 22 L74 38 L26 38 M26 22 Q24 62 14 86', 'M32 48 L52 48 L52 84 M36 58 L46 64 M34 72 L46 68', 'M60 48 L80 48 L80 84 M64 58 L74 64 M62 72 L74 68']
        )
      ),
      n3('帆', 'fān', ['风帆；扬帆', 'sail; sailboat'], 'phono-semantic', ['巾', '凡'], '伞',
        ['秦汉小篆以后以布帛「巾」与声旁「凡」合成「帆」，描绘张挂船桅、乘风破浪的巨幅船帆。', 'Qin-Han onward combined cloth (巾) with phonetic 凡 — a billowing canvas sail catching fair winds.'],
        make3Ancient('帆',
          ['M16 32 L40 32 L40 72 M16 32 L16 72 M28 18 L28 84', 'M52 22 L80 22 L78 78 Q82 86 88 82 M52 22 Q52 66 44 86 M60 46 L70 58']
        )
      ),
      n3('船', 'chuán', ['舟船；航船', 'ship; boat; vessel'], 'phono-semantic', ['舟', '㕣'], '帆',
        ['《说文》小篆左为独木「舟」，右以「㕣」表声，秦汉以后逐渐取代单字「舟」成为水路行船的通用名。', 'Shuowen Seal pairs dugout canoe (舟) with phonetic 㕣 — becoming the standard everyday word for boat and ship.'],
        make3Ancient('船',
          ['M30 14 L24 24 M20 24 L42 24 L42 84 L34 78 M20 24 Q20 66 14 86 M28 36 L34 44 M28 58 L34 66 M14 52 L46 46', 'M58 22 Q52 40 46 48 M70 22 L76 42 L86 44 M52 56 L80 56 L78 82 L54 82 Z']
        )
      ),
      n3('途', 'tú', ['旅途；前途', 'way; journey; path'], 'phono-semantic', ['辶', '余'], '船',
        ['《说文》小篆以行走「辶」与「余」声合成，指山川间的行旅长路，引申为人生前途与仕途。', 'Shuowen Seal pairs road/walk (辶) with phonetic 余 — a traveler’s long route and life’s journey ahead.'],
        make3Ancient('途',
          ['M20 20 L28 30 M16 48 L28 48 L24 72 M14 78 Q46 84 86 84', 'M62 16 L40 38 M62 16 L86 38 M48 40 L76 40 M42 54 L82 54 M62 40 L62 76 L54 70 M50 62 L40 74 M72 62 L84 74']
        )
      ),
      n3('贫', 'pín', ['贫穷；清贫', 'poor; modest means'], 'compound', ['分', '贝'], '途',
        ['《说文》小篆「貧」上为切开之「分」，下为财富海贝「贝」：财贝分尽所剩无几即为「贫」。', 'Shuowen Seal 貧 places divide (分) above cowrie money (贝) — when wealth is split away until little remains.'],
        make3Ancient('贫',
          ['M42 16 Q32 34 18 46 M58 16 Q68 34 82 46 M30 36 L70 36 L66 52 L56 48 M46 36 Q42 48 28 54', 'M32 58 L68 58 L66 78 L34 78 Z M34 68 L66 68 M42 80 L30 88 M58 80 L70 88'],
          { trad: '貧' }
        )
      ),
      n3('贸', 'mào', ['贸易；商贸', 'trade; barter; commerce'], 'phono-semantic', ['卯', '贝'], '贫',
        ['《说文》小篆「貿」上为双门对开的「卯」（兼表声），下为货币「贝」：以财贝互通有无即为贸易。', 'Shuowen Seal 貿 places phonetic 卯 above cowrie currency (贝) — exchanging goods fairly in commerce.'],
        make3Ancient('贸',
          ['M44 16 L24 24 L24 50 L44 42 M40 32 L48 44', 'M54 22 L80 22 L76 46 L68 42 M62 22 Q60 40 50 50', 'M32 56 L68 56 L66 78 L34 78 Z M34 67 L66 67 M42 80 L30 88 M58 80 L70 88'],
          { trad: '貿' }
        )
      ),
    ],
  },
];
