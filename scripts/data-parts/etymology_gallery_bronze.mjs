// 47 Authentic 4-Stage Zhou Bronze Evolutions (Bronze -> Seal -> Clerical -> Regular)
// Strictly dated: earliest solid attestation in Western/Eastern Zhou Bronze (《殷周金文集成》), NEVER fabricating Oracle Bone!

import { bi, BRONZE_CITATION, make4Ancient } from './etymology_helpers.mjs';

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

export const GALLERY_BRONZE_FAMILIES = [
  // 1. State, Rivers, Law & Strategy (12 chars)
  {
    id: 'family-bronze-state-law',
    rootComponent: '秦',
    category: 'human',
    title: bi('金文邦治 · 秦汉城律（四体）', 'Zhou Bronze Statecraft · Qin, Han & Law (4-Stage)'),
    subtitle: bi('秦、汉、城、地、江、海、律、规、矩、将、帅、策——确凿始见周代青铜铭文，不伪造甲骨文', 'Qin, Han, city, earth, rivers, law, compass & strategy — attested from Zhou Bronze onward'),
    accentColor: '#264573',
    nodes: [
      n4('秦', 'qín', ['秦朝；盛产稻禾之地', 'Qin dynasty; lush grain land'], 'compound', ['三', '人', '禾'], null,
        ['西周金文绘双手举杵舂打饱满谷穗「禾」，象征关中丰饶的稻禾之乡，后成为一统六国的秦朝国号。', 'Western Zhou Bronze shows twin hands pounding ripe grain (禾) — symbolizing the fertile Guanzhong plain and the Qin dynasty.'],
        make4Ancient('秦',
          ['M28 24 L72 24 M34 36 L66 36 M22 48 L78 48', 'M50 14 Q36 42 18 62 M50 38 Q64 50 82 62', 'M62 56 Q48 62 34 64 M28 72 L72 72 M50 62 L50 88 M50 74 L30 86 M50 74 L70 86'],
          ['M26 22 L74 22 M32 34 L68 34 M20 46 L80 46', 'M50 14 Q38 42 18 64 M50 38 Q64 52 82 64', 'M64 56 Q48 62 34 64 M28 72 L72 72 M50 62 L50 88 M50 74 L30 86 M50 74 L70 86']
        )
      ),
      n4('汉', 'hàn', ['汉朝；汉水', 'Han dynasty; Han River'], 'phono-semantic', ['氵', '又'], '秦',
        ['西周金文「漢」左为流水「水」，右为声旁「难省」，本义是奔流不息的汉水，后衍为汉朝、汉语与汉字之名。', 'Western Zhou Bronze 漢 pairs flowing water (水) with a phonetic — originally the Han River, giving its name to the Han dynasty and Hanzi.'],
        make4Ancient('汉',
          ['M22 22 Q16 38 24 52 Q30 66 20 84 M14 34 Q20 42 14 52 M30 34 Q24 42 30 52', 'M42 26 L80 26 M52 18 L52 34 M70 18 L70 34', 'M44 40 L78 40 L76 56 L46 56 Z M42 66 L80 66 M61 36 L61 72 Q52 82 40 86 M61 72 L82 86'],
          ['M20 20 Q16 38 22 52 Q28 66 18 84', 'M42 24 L80 24 M52 16 L52 34 M70 16 L70 34', 'M44 40 L78 40 L76 56 L46 56 Z M40 66 L82 66 M60 36 L60 72 Q52 82 38 86 M60 72 L84 86'],
          { trad: '漢' }
        )
      ),
      n4('城', 'chéng', ['城墙；城市', 'city wall; city'], 'phono-semantic', ['土', '成'], '秦',
        ['西周金文左为夯筑土台「土」，右为「成」（斧钺守卫兼表声），本义筑土为墙以守卫都邑。', 'Western Zhou Bronze pairs packed earth (土) with 成 (halberd defense + sound) — earthen walls built to protect a city.'],
        make4Ancient('城',
          ['M16 44 L38 44 M27 24 L27 72 M14 74 L40 68', 'M46 32 L82 32 M48 32 Q48 64 40 82 M48 52 L64 52 L60 76', 'M64 16 Q72 56 84 82 M78 44 Q68 68 54 84'],
          ['M16 44 L38 44 M27 22 L27 72 M14 74 L40 68', 'M46 30 L84 30 M48 30 Q48 64 38 84 M48 52 L64 52 L60 78', 'M64 14 Q72 56 86 84 M80 44 Q68 68 54 84']
        )
      ),
      n4('地', 'dì', ['大地；土地', 'earth; ground; land'], 'phono-semantic', ['土', '也'], '城',
        ['战国金文与秦简始见「地」，左为「土」表大地沃壤，右「也」表声，与「天」相对构成天地宇宙观。', 'Attested from Zhou/Warring States scripts: earth (土) + phonetic 也 — paired with Heaven (天) as the cosmic ground beneath us.'],
        make4Ancient('地',
          ['M16 44 L38 44 M27 22 L27 72 M14 74 L40 68', 'M42 46 L82 34 L76 62 M64 20 L64 68 M48 30 L48 76 Q48 84 84 84 L84 72'],
          ['M16 44 L38 44 M27 22 L27 72 M14 74 L40 68', 'M42 48 L84 34 L78 64 M64 18 L64 68 M48 28 L48 76 Q48 84 86 84 L86 72']
        )
      ),
      n4('江', 'jiāng', ['长江；大江', 'great river; Yangtze'], 'phono-semantic', ['氵', '工'], '汉',
        ['东周金文与战国简帛左从流水「水」，右以「工」表声，古代专指奔腾东去的长江。', 'Attested from Zhou Bronze/slips: flowing water (水) + phonetic 工 — originally the proper name of the mighty Yangtze River.'],
        make4Ancient('江',
          ['M26 20 Q20 38 28 54 Q34 68 22 84 M16 32 Q22 40 16 50 M34 32 Q28 40 34 50', 'M46 30 L82 30 M64 30 L64 76 M42 76 L86 76'],
          ['M24 20 Q18 38 26 54 Q32 68 20 84', 'M46 30 L82 30 M64 30 L64 78 M40 78 L86 78']
        )
      ),
      n4('海', 'hǎi', ['大海；四海', 'sea; ocean'], 'phono-semantic', ['氵', '每'], '江',
        ['西周金文左为百川归汇之「水」，右以「每」表声，形容众水汇聚、幽深浩瀚的大海。', 'Western Zhou Bronze combines flowing water (水) with phonetic 每 — the vast ocean where all rivers converge.'],
        make4Ancient('海',
          ['M22 20 Q16 38 24 54 Q30 68 18 84', 'M52 16 L40 36 M48 28 L82 28', 'M46 40 L76 40 L72 78 L42 78 Z M38 58 L84 58 M58 46 L62 52 M56 66 L60 72'],
          ['M20 20 Q16 38 22 54 Q28 68 18 84', 'M52 14 L40 36 M46 26 L84 26', 'M46 40 L76 40 L72 80 L42 80 Z M36 58 L86 58 M58 46 L62 52 M56 66 L60 72']
        )
      ),
      n4('律', 'lǜ', ['音律；法律', 'musical pitch; law; rhythm'], 'phono-semantic', ['彳', '聿'], '秦',
        ['东周金文与小篆左为行路「彳」，右为执笔书写「聿」：本义为校正乐音的十二竹管音律，引申为准则法律。', 'Zhou Bronze/Seal pairs stepping (彳) with writing brush (聿) — originally standardized musical pitch pipes, later laws and discipline.'],
        make4Ancient('律',
          ['M30 20 L16 38 M32 40 L14 60 M24 50 L24 84', 'M46 28 L78 28 L76 48 L46 48 M40 38 L84 38 M46 60 L78 60 M42 72 L82 72 M62 16 L62 86'],
          ['M30 18 L16 38 M32 40 L14 60 M24 50 L24 86', 'M46 26 L78 26 L76 48 L46 48 M38 38 L86 38 M46 60 L78 60 M40 72 L84 72 M62 14 L62 88']
        )
      ),
      n4('规', 'guī', ['圆规；规矩', 'compass; rule; regulation'], 'compound', ['夫', '见'], '律',
        ['西周/东周金文「規」左为成年匠师「夫」，右为凝神审视「见」，手持圆规度画正圆，与「矩」并称规矩。', 'Zhou Bronze 規 combines a master craftsman (夫) with careful seeing (见) — drawing a true circle with a compass.'],
        make4Ancient('规',
          ['M20 34 L44 34 M16 52 L48 52 M32 18 Q32 58 18 82 M32 56 L46 78', 'M54 22 L80 22 L80 56 L54 56 Z M54 34 L80 34 M54 46 L80 46 M62 58 Q56 76 46 84 M70 58 L70 80 Q70 86 86 86'],
          ['M20 32 L44 32 M16 52 L48 52 M32 16 Q32 58 16 84 M32 56 L46 78', 'M54 20 L80 20 L80 56 L54 56 Z M54 32 L80 32 M54 44 L80 44 M62 58 Q56 76 46 86 M70 58 L70 82 Q70 86 86 86'],
          { trad: '規' }
        )
      ),
      n4('矩', 'jǔ', ['曲尺；方正', 'carpenter’s square; rectitude'], 'compound', ['矢', '巨'], '规',
        ['西周金文初文作「巨」（人手持直角曲尺），后加「矢」表度直：曲尺画方，与圆规合称“没有规矩，不成方圆”。', 'Zhou Bronze’s root 巨 drew a hand holding a right-angle square, later paired with arrow (矢) for straightness — the square that draws true angles.'],
        make4Ancient('矩',
          ['M28 18 L18 38 M24 32 L44 32 M16 52 L46 52 M32 32 Q30 62 18 82 M32 56 L44 76', 'M54 22 L84 22 M54 22 L54 80 L84 80 M54 42 L78 42 L78 62 L54 62'],
          ['M28 16 L18 38 M24 32 L44 32 M16 52 L46 52 M32 32 Q30 62 16 84 M32 56 L44 76', 'M52 22 L84 22 M52 22 L52 82 L86 82 M52 42 L78 42 L78 62 L52 62']
        )
      ),
      n4('将', 'jiāng', ['将领；扶持', 'general; lead; support'], 'phono-semantic', ['丬', '夕', '寸'], '律',
        ['西周金文「將」绘手持鲜肉「肉+寸」奉于几案「爿」旁，本义扶持奉进，引申为统领军队的将帅。', 'Western Zhou Bronze 將 depicts hands (寸) presenting meat beside a wooden table (爿) — leading and supporting, later meaning general.'],
        make4Ancient('将',
          ['M28 18 L28 84 M16 30 L28 38 M16 62 L28 52', 'M54 18 L44 34 L72 34 L46 52 M52 38 L62 46', 'M42 62 L84 62 M70 50 L70 84 L60 78 M52 68 L58 76'],
          ['M28 16 L28 86 M16 28 L28 38 M16 64 L28 52', 'M54 16 L44 34 L74 34 L46 52 M52 38 L62 46', 'M40 62 L86 62 M72 48 L72 86 L60 78 M52 68 L58 76'],
          { trad: '將' }
        )
      ),
      n4('帅', 'shuài', ['统帅；英俊', 'commander; handsome'], 'compound', ['丨', '巾'], '将',
        ['西周金文「帥」左为高丘营垒「垖」，右为军旗佩巾「巾」，本义佩巾与统率三军的主帅。', 'Western Zhou Bronze 帥 combines the army camp radical with a cloth banner (巾) — the commanding leader of troops.'],
        make4Ancient('帅',
          ['M26 20 L26 82 M26 26 Q42 28 42 40 Q42 48 26 50 M26 54 Q44 56 44 68 Q44 76 26 78', 'M52 34 L82 34 L82 72 M52 34 L52 72 M67 18 L67 86'],
          ['M26 18 L26 84 M26 24 L42 24 L42 44 L26 44 M26 52 L42 52 L42 74 L26 74', 'M50 32 L84 32 L84 74 M50 32 L50 74 M67 16 L67 88'],
          { trad: '帥' }
        )
      ),
      n4('策', 'cè', ['竹策；计策', 'bamboo slip; strategy'], 'phono-semantic', ['⺮', '朿'], '将',
        ['西周金文与小篆上为「竹」，下为带刺木枝「朿」：本义是带刺竹马鞭与编连书写的竹简，引申为治国兵法之策。', 'Zhou Bronze/Seal pairs bamboo (竹) with thorn-tip (朿) — originally a bamboo riding whip and bound bamboo chronicles, hence “strategy”.'],
        make4Ancient('策',
          ['M30 16 L20 34 M28 26 L44 26 M36 26 L40 36', 'M62 16 L52 34 M60 26 L80 26 M68 26 L72 36', 'M28 46 L72 46 M28 58 L72 58 L70 74 M28 58 L28 74 M50 38 L50 86 M50 62 L24 84 M50 62 L76 84'],
          ['M30 14 L20 34 M28 24 L46 24 M36 26 L40 36', 'M62 14 L52 34 M60 24 L82 24 M68 26 L72 36', 'M26 46 L74 46 M28 58 L72 58 L70 76 M28 58 L28 76 M50 38 L50 88 M50 62 L22 84 M50 62 L78 84']
        )
      ),
    ],
  },

  // 2. Festivals, Seasons, Farming & Cuisine (11 chars)
  {
    id: 'family-bronze-fest-flora',
    rootComponent: '寿',
    category: 'nature',
    title: bi('金文岁物 · 寿节耕鲜（四体）', 'Zhou Bronze Seasons · Longevity & Harvest (4-Stage)'),
    subtitle: bi('寿、祥、节、露、霜、麻、柳、耕、味、鲜、温——西周铭文与古礼中的岁时祝颂与农桑滋味', 'Longevity, auspiciousness, bamboo节, dew, frost, hemp, willow & harvest flavors from Zhou Bronze onward'),
    accentColor: '#9A6324',
    nodes: [
      n4('寿', 'shòu', ['长寿；祝寿', 'longevity; long life'], 'phono-semantic', ['三', '寸'], null,
        ['西周青铜礼器铭文最高频吉语「眉寿万年」即作「壽」，绘曲折延绵的田畴与老者祝颂，寓意岁月绵长。', 'The most famous blessing cast on Western Zhou bronze vessels (“longevity for ten thousand years”), depicting long curving furrows of time.'],
        make4Ancient('寿',
          ['M26 24 L74 24 M50 14 L50 38 M22 38 L78 38', 'M26 48 Q50 42 74 48 Q50 56 26 60 Q50 66 74 62', 'M24 72 L76 72 M58 64 L58 86 M36 78 L46 84'],
          ['M24 22 L76 22 M50 14 L50 38 M20 38 L80 38', 'M26 48 Q50 42 74 48 Q50 56 26 60 Q50 66 74 62', 'M22 72 L78 72 M60 64 L60 88 M36 78 L46 84'],
          { trad: '壽' }
        )
      ),
      n4('祥', 'xiáng', ['吉祥；祥瑞', 'auspicious; lucky'], 'phono-semantic', ['礻', '羊'], '寿',
        ['周代金文左为祭祀神案「示」，右为温顺美善之「羊」（兼表声），本义吉凶征兆，后专指美好吉庆的祥瑞。', 'Zhou Bronze pairs the ritual altar (示) with auspicious sheep (羊) — a blessed omen of peace and good fortune.'],
        make4Ancient('祥',
          ['M20 26 L40 26 M16 42 L44 42 M30 26 L30 82 M20 56 L14 72 M40 56 L44 70', 'M56 16 L64 26 M78 16 L70 26 M50 32 L84 32 M52 48 L82 48 M46 64 L86 64 M67 32 L67 86'],
          ['M24 18 L34 26 M16 38 L40 38 L16 68 M30 48 L30 84 M30 48 L42 58', 'M56 16 L64 26 M80 16 L72 26 M50 32 L84 32 M52 48 L82 48 M46 64 L86 64 M67 32 L67 88']
        )
      ),
      n4('节', 'jié', ['竹节；节气', 'bamboo joint; festival; term'], 'phono-semantic', ['艹', '卩'], '寿',
        ['西周至战国金文「節」上为竹「竹」，下为「即」，本义竹竿分节，引申为二十四节气、节日与节操。', 'Zhou Bronze 節 combines bamboo (竹) with 即 — the rhythmic joints of bamboo, inspiring China’s 24 solar terms and festivals.'],
        make4Ancient('节',
          ['M30 16 L20 34 M28 26 L44 26', 'M62 16 L52 34 M60 26 L80 26', 'M24 44 L48 44 L46 66 L24 66 Z M24 55 L46 55 M24 44 L24 84 L48 76', 'M58 44 L80 44 L78 72 L68 68 M58 44 L58 86'],
          ['M30 14 L20 34 M28 24 L46 24', 'M62 14 L52 34 M60 24 L82 24', 'M24 42 L48 42 L46 66 L24 66 Z M24 54 L46 54 M24 42 L24 86 L48 76', 'M58 42 L80 42 L78 72 L68 68 M58 42 L58 88'],
          { trad: '節' }
        )
      ),
      n4('露', 'lù', ['白露；甘露', 'dew; reveal'], 'phono-semantic', ['雨', '路'], '节',
        ['周代金文上为天降细雨「雨」，下为「路」表声，描绘清晨凝结在草叶与路畔的晶莹露珠。', 'Zhou Bronze places rain (雨) above phonetic 路 — morning dew glistening along the path and grass blades.'],
        make4Ancient('露',
          ['M24 18 L76 18 M20 26 L80 26 L78 40 M20 26 L20 40 M50 18 L50 42 M32 32 L38 36 M62 32 L68 36', 'M22 48 L42 48 L40 62 L24 62 Z M32 62 L32 82 M20 82 L44 76', 'M62 46 L52 60 L78 60 L50 74 M58 54 L82 74 M56 74 L78 74 L76 86 L58 86 Z'],
          ['M22 16 L78 16 M18 26 L82 26 L80 40 M18 26 L18 40 M50 16 L50 42 M30 32 L38 36 M62 32 L70 36', 'M22 48 L42 48 L40 62 L24 62 Z M32 62 L32 82 M18 82 L44 76', 'M62 46 L50 60 L78 60 L48 74 M58 54 L84 74 M56 74 L78 74 L76 86 L58 86 Z']
        )
      ),
      n4('霜', 'shuāng', ['秋霜；霜降', 'frost; rime'], 'phono-semantic', ['雨', '相'], '露',
        ['周代金文与《说文》小篆上为天象「雨」，下为「相」表声，深秋寒夜水汽凝结成白色秋霜。', 'Zhou Bronze & Shuowen Seal place rain (雨) above phonetic 相 — white autumn frost crystallizing overnight.'],
        make4Ancient('霜',
          ['M24 18 L76 18 M20 26 L80 26 L78 40 M20 26 L20 40 M50 18 L50 42 M32 32 L38 36 M62 32 L68 36', 'M20 56 L46 56 M34 46 L34 84 M34 56 L18 78 M34 58 L46 72', 'M54 48 L78 48 L78 84 L54 84 Z M54 60 L78 60 M54 72 L78 72'],
          ['M22 16 L78 16 M18 26 L82 26 L80 40 M18 26 L18 40 M50 16 L50 42 M30 32 L38 36 M62 32 L70 36', 'M18 56 L46 56 M34 46 L34 86 M34 56 L18 78 M34 58 L46 72', 'M54 48 L78 48 L78 84 L54 84 Z M54 60 L78 60 M54 72 L78 72']
        )
      ),
      n4('麻', 'má', ['大麻；麻布', 'hemp; linen; numb'], 'compound', ['广', '林'], '节',
        ['西周金文与小篆绘在檐廊「广」下晾晒剥制的成束麻纤维「林/𣏟」，展现古代织造麻布的日常劳作。', 'Zhou Bronze & Seal show bundles of peeled hemp fibers drying under a shed roof (广) — ancient linen craftsmanship.'],
        make4Ancient('麻',
          ['M48 14 L52 22 M22 24 L80 24 M24 24 Q22 60 16 84', 'M32 48 L52 48 M42 34 L42 82 M42 50 L30 74 M42 52 L52 68', 'M58 48 L80 48 M68 34 L68 82 M68 50 L56 74 M68 52 L82 74'],
          ['M48 14 L52 22 M20 24 L82 24 M22 24 Q20 62 14 86', 'M30 48 L52 48 M42 34 L42 84 M42 50 L28 74 M42 52 L52 68', 'M58 48 L82 48 M70 34 L70 84 M70 50 L56 74 M70 52 L84 74']
        )
      ),
      n4('柳', 'liǔ', ['杨柳；折柳', 'willow tree'], 'phono-semantic', ['木', '卯'], '麻',
        ['西周金文左从「木」，右以「卯」（门扇对开之形）表声，枝条垂拂春风，成为古人折柳送别的文化意象。', 'Western Zhou Bronze pairs tree (木) with phonetic 卯 — the graceful willow whose branches were snapped as a farewell token.'],
        make4Ancient('柳',
          ['M16 42 L40 42 M28 18 L28 84 M28 42 L14 72 M28 46 L40 62', 'M58 24 L46 32 L46 72 L58 64 M58 34 L58 76', 'M68 28 L84 28 L82 68 L74 64 M68 28 L68 84'],
          ['M16 42 L40 42 M28 16 L28 86 M28 42 L14 72 M28 46 L40 62', 'M58 22 L46 32 L46 72 L58 64 M58 32 L58 78', 'M68 28 L84 28 L82 68 L74 64 M68 28 L68 86']
        )
      ),
      n4('耕', 'gēng', ['耕作；春耕', 'plow; till the soil'], 'compound', ['耒', '井'], '麻',
        ['周代金文与小篆左为双齿木犁「耒」，右为井田「井」（兼表声），勾勒古代农人扶犁翻土的春耕图景。', 'Zhou Bronze & Seal pair the forked wooden plow (耒) with a well-field grid (井) — tilling orderly farmland in spring.'],
        make4Ancient('耕',
          ['M20 26 L44 26 M20 40 L44 40 M16 54 L48 54 M32 16 L32 84 M32 54 L16 78 M32 56 L46 72', 'M52 38 L84 38 M50 58 L86 58 M60 20 Q60 66 52 84 M76 18 L76 86'],
          ['M18 26 L44 26 M18 40 L44 40 M14 54 L48 54 M32 14 L32 86 M32 54 L14 78 M32 56 L46 72', 'M52 38 L84 38 M50 58 L86 58 M60 18 Q60 66 50 86 M76 16 L76 88']
        )
      ),
      n4('味', 'wèi', ['滋味；五味', 'taste; flavor; savor'], 'phono-semantic', ['口', '未'], '耕',
        ['周代金文左为品尝之「口」，右为枝叶丰茂的「未」（兼表声），引申为酸甜苦辣咸五味调和。', 'Zhou Bronze pairs mouth (口) with phonetic 未 (lush branches) — savoring the five flavors of Chinese cuisine.'],
        make4Ancient('味',
          ['M18 32 L38 32 L36 62 L20 62 Z', 'M48 34 L78 34 M42 52 L84 52 M63 16 L63 84 M63 52 L42 78 M63 52 L84 78'],
          ['M16 32 L38 32 L36 64 L18 64 Z', 'M48 34 L78 34 M42 52 L84 52 M63 14 L63 86 M63 52 L40 80 M63 52 L86 80']
        )
      ),
      n4('鲜', 'xiān', ['鲜美；新鲜', 'fresh; delicious (umami)'], 'compound', ['鱼', '羊'], '味',
        ['西周金文与小篆左为水中游「鱼」，右为肥美「羊」：鱼羊同烹之鲜美，造就中餐独特的「鲜」味哲学。', 'Zhou Bronze & Seal unite fish (鱼) and lamb (羊) — the classic culinary union that defines Chinese umami freshness (鲜).'],
        make4Ancient('鲜',
          ['M28 18 L18 34 L40 34 M20 36 L44 36 L42 64 L22 64 Z M32 36 L32 64 M22 50 L42 50 M16 76 L46 72', 'M58 18 L66 28 M80 18 L72 28 M52 34 L84 34 M54 50 L82 50 M48 66 L86 66 M68 34 L68 86'],
          ['M28 16 L18 34 L40 34 M20 36 L44 36 L42 64 L22 64 Z M32 36 L32 64 M22 50 L42 50 M16 74 L22 82 M26 74 L30 82 M36 74 L40 82 M44 74 L48 82', 'M58 16 L66 28 M82 16 L72 28 M52 34 L84 34 M54 50 L82 50 M48 66 L86 66 M68 34 L68 88'],
          { trad: '鮮' }
        )
      ),
      n4('温', 'wēn', ['温暖；温和', 'warm; gentle; temper'], 'phono-semantic', ['氵', '昷'], '味',
        ['西周金文「溫」左为流水「水」，右为给器皿「皿」中囚人/食物送暖之形，本义温暖和煦，引申为温润如玉。', 'Western Zhou Bronze 溫 combines water (水) with warming a vessel (皿) — gentle warmth of water and temperament.'],
        make4Ancient('温',
          ['M22 20 Q16 38 24 54 Q30 68 18 84', 'M44 22 L78 22 L76 50 L46 50 Z M46 36 L76 36', 'M42 60 L80 60 L78 80 L44 80 Z M54 60 L54 80 M66 60 L66 80 M38 82 L84 82'],
          ['M20 20 Q16 38 22 54 Q28 68 18 84', 'M44 22 L78 22 L76 50 L46 50 Z M46 36 L76 36', 'M42 60 L80 60 L78 82 L44 82 Z M54 60 L54 82 M66 60 L66 82 M36 82 L86 82']
        )
      ),
    ],
  },

  // 3. Crafts, Bronze, Measures, Trade & Kinship (11 chars)
  {
    id: 'family-bronze-craft-trade',
    rootComponent: '钟',
    category: 'object',
    title: bi('金文百工 · 钟剑尺爱（四体）', 'Zhou Bronze Craft & Trade · Bell, Sword & Care (4-Stage)'),
    subtitle: bi('陶、钟、剑、铜、素、寸、尺、货、路、爱、亲——周代礼乐青铜、度量衡与人间行路情谊', 'Pottery, bronze bells, swords, silk, measures, trade roads & affection attested from Zhou Bronze'),
    accentColor: '#5C4A28',
    nodes: [
      n4('钟', 'zhōng', ['编钟；时钟', 'bronze bell; clock'], 'phono-semantic', ['钅', '中'], null,
        ['西周金文「鐘」左为青铜金属「金」，右以「童/重」表声，本指宗庙礼乐演奏的青铜编钟。', 'Western Zhou Bronze 鐘 pairs bronze metal (金) with a phonetic — the tuned bronze chime bells of ritual court music.'],
        make4Ancient('钟',
          ['M30 16 L16 38 M30 16 L44 36 M22 38 L38 38 M20 52 L40 52 M30 38 L30 78 M16 80 L44 74', 'M52 24 L82 24 L78 52 L56 52 Z M67 16 L67 84 M50 66 L84 66 M48 80 L86 80'],
          ['M30 16 L16 38 M30 16 L44 36 M22 38 L38 38 M20 52 L40 52 M30 38 L30 78 M16 80 L44 74', 'M52 24 L82 24 L78 52 L56 52 Z M67 14 L67 86 M50 66 L84 66 M48 82 L86 82'],
          { trad: '鐘' }
        )
      ),
      n4('铜', 'tóng', ['青铜；红铜', 'bronze; copper'], 'phono-semantic', ['钅', '同'], '钟',
        ['东周金文与小篆左从金属「金」，右以「同」表声，特指与锡铅熔合铸鼎铸钟的青铜与赤铜。', 'Zhou Bronze & Seal pair metal (金) with phonetic 同 — copper and the bronze alloy that defined early Chinese civilization.'],
        make4Ancient('铜',
          ['M30 16 L16 38 M30 16 L44 36 M22 38 L38 38 M20 52 L40 52 M30 38 L30 78 M16 80 L44 74', 'M50 22 L84 22 L84 82 M50 22 L50 82 M56 38 L78 38 M58 52 L76 52 L74 70 L60 70 Z'],
          ['M30 16 L16 38 M30 16 L44 36 M22 38 L38 38 M20 52 L40 52 M30 38 L30 78 M16 80 L44 74', 'M50 20 L84 20 L84 84 M50 20 L50 84 M56 38 L78 38 M58 52 L76 52 L74 70 L60 70 Z'],
          { trad: '銅' }
        )
      ),
      n4('剑', 'jiàn', ['宝剑；剑道', 'double-edged sword'], 'phono-semantic', ['佥', '刂'], '铜',
        ['东周青铜剑铭文「劍」右为利刃「刀」，左为声旁「佥」，描绘双面开刃的君子佩剑。', 'Eastern Zhou bronze sword inscriptions show blade (刀) beside phonetic 佥 — the double-edged gentleman’s sword.'],
        make4Ancient('剑',
          ['M40 16 L16 42 M40 16 L62 40 M28 42 L52 42 M26 56 L54 56 M34 46 L26 78 M46 46 L56 76', 'M72 28 L72 68 M84 16 L84 84 L74 78'],
          ['M40 14 L16 42 M40 14 L62 40 M28 42 L52 42 M26 56 L54 56 M34 46 L24 80 M46 46 L58 78', 'M72 26 L72 68 M84 14 L84 86 L74 78'],
          { trad: '劍' }
        )
      ),
      n4('陶', 'táo', ['陶器；陶冶', 'pottery; ceramic; cultivate'], 'phono-semantic', ['阝', '匋'], '钟',
        ['西周金文右作「匋」（窑包「勹」内烧制瓦罐「缶」），后加山丘「阝」表倚山建窑烧陶。', 'Western Zhou Bronze 匋 depicts firing an earthen vessel (缶) inside a domed kiln (勹), later adding hillside (阝) for hillside pottery kilns.'],
        make4Ancient('陶',
          ['M22 20 L22 84 M22 24 Q36 28 34 40 Q28 48 22 48 Q38 56 34 70 L22 70', 'M56 16 L44 34 M52 26 L84 26 L80 82 L68 78', 'M48 44 L72 44 M46 58 L74 58 M60 36 L60 74 M48 64 L48 76 L72 76 L72 64'],
          ['M22 18 L22 86 M22 22 L36 22 L28 44 Q38 56 34 70 L22 68', 'M56 16 L44 34 M52 26 L84 26 L80 84 L68 78', 'M48 44 L72 44 M46 58 L74 58 M60 36 L60 76 M48 64 L48 76 L72 76 L72 64']
        )
      ),
      n4('素', 'sù', ['素白；朴素', 'undyed silk; plain; pure'], 'compound', ['丰', '糸'], '陶',
        ['西周金文绘低垂飘散的洁白生丝「垂+糸」，本义未经染色的本色丝绸，引申为朴素本真。', 'Western Zhou Bronze depicts hanging strands of pure, undyed raw silk — giving rise to “plain, pure, unadorned”.'],
        make4Ancient('素',
          ['M26 24 L74 24 M30 34 L70 34 M18 44 L82 44 M50 14 L50 44', 'M48 48 L34 60 L60 60 L34 72 L68 70 M50 72 L50 86 M36 78 L24 86 M64 78 L76 86'],
          ['M26 22 L74 22 M30 34 L70 34 M18 44 L82 44 M50 14 L50 44', 'M48 48 L34 60 L62 60 L34 72 L68 70 M50 72 L50 88 M36 78 L22 86 M64 78 L78 86']
        )
      ),
      n4('寸', 'cùn', ['一寸；分寸', 'inch (cun); proper measure'], 'ideograph', ['寸'], '钟',
        ['战国金文与秦小篆在手掌「又」的腕脉下方加一短横指事，标记中医诊脉的“寸口”距离，引申为「分寸」。', 'Zhou Bronze & Seal mark a short bar just below the hand (又) — the pulse-taking spot (cunkou), defining the inch and “sense of measure”.'],
        make4Ancient('寸',
          ['M24 38 L80 38', 'M62 18 L62 84 L48 76', 'M34 52 L46 62'],
          ['M20 38 L82 38', 'M64 16 L64 86 L48 76', 'M34 52 L46 64']
        )
      ),
      n4('尺', 'chǐ', ['一尺；尺规', 'Chinese foot (chi); ruler'], 'ideograph', ['尸', '乙'], '寸',
        ['西周金文与小篆以张开大拇指与中指一拃之距（或「尸」下加指示记号「乙」）表一尺长度，与「寸」合称尺寸。', 'Zhou Bronze & Seal mark a body/hand-span measurement — ancient China’s practical foot unit paired with 寸 (inch).'],
        make4Ancient('尺',
          ['M26 22 L74 22 L70 46 L26 46', 'M26 22 Q26 62 16 84', 'M42 46 Q58 68 84 84'],
          ['M26 20 L74 20 L70 46 L26 46', 'M26 20 Q26 64 14 86', 'M42 46 Q58 70 86 86']
        )
      ),
      n4('货', 'huò', ['货物；货币', 'goods; currency; trade'], 'phono-semantic', ['化', '贝'], '寸',
        ['战国金文与小篆上为交换变化之「化」（兼表声），下为货币海贝「贝」：以贝换物、流通交易即为「货」。', 'Zhou Bronze & Seal place exchange/change (化) above cowrie money (贝) — goods and currency circulating in trade.'],
        make4Ancient('货',
          ['M36 16 L18 36 M28 28 L28 48 M54 18 L54 44 Q54 48 80 48 M76 22 L54 36', 'M32 54 L68 54 L66 76 L34 76 Z M34 65 L66 65 M42 78 L30 88 M58 78 L70 88'],
          ['M36 16 L18 36 M28 28 L28 48 M54 16 L54 44 Q54 48 80 48 M78 22 L54 36', 'M32 54 L68 54 L66 76 L34 76 Z M34 65 L66 65 M42 78 L28 88 M58 78 L72 88'],
          { trad: '貨' }
        )
      ),
      n4('路', 'lù', ['道路；丝路', 'road; path; route'], 'phono-semantic', ['足', '各'], '货',
        ['西周金文左为行脚「足」，右为「各」（脚印到达门口，兼表声）：众人往来踏出的通途便是「路」。', 'Western Zhou Bronze pairs foot (足) with arriving footsteps (各) — a beaten path carved by travelers.'],
        make4Ancient('路',
          ['M20 22 L40 22 L38 42 L22 42 Z M30 42 L30 78 M30 56 L42 56 M20 56 L20 80 M14 82 L44 74', 'M60 18 L48 38 L78 38 L46 58 M54 32 L84 58 M52 64 L78 64 L76 84 L54 84 Z'],
          ['M20 20 L40 20 L38 42 L22 42 Z M30 42 L30 78 M30 56 L42 56 M20 54 L20 80 M14 82 L44 74', 'M60 16 L46 38 L78 38 L46 58 M54 30 L86 58 M52 64 L78 64 L76 84 L54 84 Z']
        )
      ),
      n4('爱', 'ài', ['仁爱；关爱', 'love; cherish; affection'], 'compound', ['爫', '冖', '友'], '路',
        ['东周金文与战国简帛「愛」将一颗真「心」藏于回首张口之人与缓步「夊」之中，意为依恋不舍；简体将「心」化为「友」。', 'Zhou Bronze & bamboo slips place heart (心) inside a yearning traveler pausing to look back; simplified 爱 replaces 心 with 友 (friend).'],
        make4Ancient('爱',
          ['M68 14 Q48 20 24 22 M28 26 L34 34 M48 24 L52 32 M72 24 L64 34', 'M20 38 L80 38 M20 38 L16 48 M80 38 L76 48', 'M26 52 L22 60 M36 50 Q44 62 66 62 M50 48 L56 54 M70 50 L78 58', 'M44 64 L28 76 M44 68 L68 68 L30 86 M40 72 L76 86'],
          ['M68 14 Q48 20 24 22 M28 26 L34 34 M48 24 L52 32 M72 24 L64 34', 'M20 38 L80 38 M20 38 L16 48 M80 38 L76 48', 'M26 52 L20 60 M36 50 Q44 62 66 62 M50 48 L56 54 M70 50 L78 58', 'M44 64 L28 76 M44 68 L68 68 L28 86 M40 72 L78 86'],
          { trad: '愛' }
        )
      ),
      n4('亲', 'qīn', ['亲人；亲近', 'kin; parents; close; kiss'], 'phono-semantic', ['立', '木'], '爱',
        ['西周金文「親」左为「亲/辛木」表声，右为相望之「见」：时常相见、最亲近的骨肉至亲。', 'Western Zhou Bronze 親 pairs a phonetic with seeing (见) — the loved ones you see most closely and often.'],
        make4Ancient('亲',
          ['M30 16 L36 22 M18 28 L46 28 M24 30 L28 42 M40 30 L36 42 M16 44 L48 44 M20 56 L44 56 M32 44 L32 82 M24 66 L16 78 M40 66 L46 76', 'M54 22 L80 22 L80 56 L54 56 Z M62 58 Q56 76 46 84 M70 58 L70 80 Q70 86 86 86'],
          ['M30 16 L36 22 M18 28 L46 28 M24 30 L28 42 M40 30 L36 42 M16 44 L48 44 M20 56 L44 56 M32 44 L32 84 M24 66 L16 78 M40 66 L46 76', 'M54 20 L80 20 L80 56 L54 56 Z M62 58 Q56 76 46 86 M70 58 L70 82 Q70 86 86 86'],
          { trad: '親' }
        )
      ),
    ],
  },

  // 4. Arts, Philosophy, Yin-Yang, Mind & Medicine (13 chars)
  {
    id: 'family-bronze-arts-mind',
    rootComponent: '诗',
    category: 'human',
    title: bi('金文雅乐 · 诗琴阴阳（四体）', 'Zhou Bronze Arts & Mind · Poetry, Qin & Yin-Yang (4-Stage)'),
    subtitle: bi('诗、歌、琴、笔、智、静、阴、阳、听、息、志、勇、医——西周至东周金文中的雅乐智慧与身心之道', 'Poetry, song, qin, brush, wisdom, stillness, Yin-Yang & medicine attested from Zhou Bronze'),
    accentColor: '#1F4E43',
    nodes: [
      n4('诗', 'shī', ['诗歌；《诗经》', 'poetry; verse'], 'phono-semantic', ['讠', '寺'], null,
        ['周代金文与战国简帛「詩」左从言「言」，右以「寺」（本义志向/官署）表声：《毛诗序》言“诗者，志之所之也”。', 'Zhou Bronze & slips combine speech (言) with 寺/之 (where the heart goes) — “Poetry is where the heart’s intent travels.”'],
        make4Ancient('诗',
          ['M28 18 L34 26 M16 32 L44 32 M20 44 L40 44 M20 56 L40 56 M20 66 L40 66 L38 82 L22 82 Z', 'M52 32 L80 32 M66 16 L66 46 M46 46 L86 46 M48 62 L84 62 M74 50 L74 84 L64 78 M56 68 L62 76'],
          ['M28 16 L34 24 M16 32 L44 32 M20 44 L40 44 M20 56 L40 56 M20 66 L40 66 L38 84 L22 84 Z', 'M52 30 L80 30 M66 14 L66 46 M46 46 L86 46 M48 62 L84 62 M74 48 L74 86 L64 78 M56 68 L62 76'],
          { trad: '詩' }
        )
      ),
      n4('歌', 'gē', ['歌曲；高歌', 'song; sing'], 'phono-semantic', ['哥', '欠'], '诗',
        ['东周金文与小篆右为张口长舒之「欠」，左为叠「可」而成的「哥」（古义即歌），描绘引吭高歌的姿态。', 'Zhou Bronze & Seal pair an open-mouthed singer (欠) with 哥 (originally meaning chant/song) — lifting the voice in melody.'],
        make4Ancient('歌',
          ['M16 22 L48 22 M40 22 L40 46 M20 32 L34 32 L34 42 L20 42 Z', 'M14 54 L50 54 M42 54 L42 84 M20 64 L34 64 L34 74 L20 74 Z', 'M64 16 L54 40 M60 32 L84 32 L78 46 M66 44 Q64 70 50 84 M66 58 L84 84'],
          ['M16 20 L48 20 M40 20 L40 46 M20 30 L34 30 L34 42 L20 42 Z', 'M14 54 L50 54 M42 54 L42 86 M20 64 L34 64 L34 74 L20 74 Z', 'M64 14 L54 40 M60 32 L84 32 L78 46 M66 44 Q64 70 48 86 M66 58 L86 86']
        )
      ),
      n4('琴', 'qín', ['古琴；琴瑟', 'guqin zither; string instrument'], 'pictograph', ['王', '王', '今'], '诗',
        ['周代金文作「珡」，对称双「王」形实为古琴面板上的弦轸与徽位，后加「今」表声，位列文人“琴棋书画”之首。', 'Zhou Bronze 珡 symmetrically depicts the strings and inlaid studs of the ancient guqin zither, later adding phonetic 今.'],
        make4Ancient('琴',
          ['M22 22 L46 22 M24 34 L44 34 M20 46 L48 46 M34 22 L34 46', 'M54 22 L78 22 M56 34 L76 34 M52 46 L80 46 M66 22 L66 46', 'M50 52 L20 72 M50 52 L80 72 M42 66 L58 66 M34 74 L68 74 L56 88'],
          ['M22 20 L46 20 M24 32 L44 32 M20 44 L48 44 M34 20 L34 44', 'M54 20 L78 20 M56 32 L76 32 M52 44 L80 44 M66 20 L66 44', 'M50 50 L18 72 M50 50 L82 72 M42 64 L58 64 M32 74 L70 74 L56 88']
        )
      ),
      n4('笔', 'bǐ', ['毛笔；书法', 'writing brush; pen'], 'compound', ['⺮', '毛'], '琴',
        ['初文「聿」（手执毛笔书写）早在商周已有，战国秦汉加竹管「竹」作「筆」；简体「笔」直取竹管加兽毛，妙绝古今。', 'Archaic 聿 showed a hand holding a brush; Zhou/Qin added bamboo (竹) for 筆, while simplified 笔 cleanly fuses bamboo + hair (毛).'],
        make4Ancient('笔',
          ['M30 16 L20 34 M28 26 L44 26', 'M62 16 L52 34 M60 26 L80 26', 'M30 42 L72 42 L70 58 L30 58 M22 50 L80 50 M30 68 L72 68 M24 78 L78 78 M50 34 L50 88'],
          ['M30 14 L20 34 M28 24 L46 24', 'M62 14 L52 34 M60 24 L82 24', 'M30 42 L72 42 L70 58 L30 58 M20 50 L82 50 M30 68 L72 68 M24 78 L78 78 M50 32 L50 88'],
          { trad: '筆' }
        )
      ),
      n4('智', 'zhì', ['智慧；明智', 'wisdom; intelligence'], 'compound', ['知', '日'], '诗',
        ['西周金文在「知」（出口如矢般迅敏）下加「白/日」，以敏锐明澈的洞察力诠释「智慧」。', 'Western Zhou Bronze places clarity/sun (日/白) below knowing (知 — speech swift as an arrow) — luminous wisdom.'],
        make4Ancient('智',
          ['M28 16 L18 32 M24 26 L46 26 M16 40 L48 40 M34 26 Q32 48 18 58 M34 42 L48 54', 'M56 26 L80 26 L78 52 L58 52 Z', 'M32 62 L68 62 L66 86 L34 86 Z M34 74 L66 74'],
          ['M28 14 L18 32 M24 26 L46 26 M16 40 L48 40 M34 26 Q32 48 16 58 M34 42 L48 54', 'M56 24 L80 24 L78 52 L58 52 Z', 'M30 60 L70 60 L68 86 L32 86 Z M32 73 L68 73']
        )
      ),
      n4('静', 'jìng', ['安静；宁静', 'still; calm; serene'], 'phono-semantic', ['青', '争'], '智',
        ['西周青铜铭文高频词「靜」，左为润泽澄明之「青」，右以「争」表声，本义色彩调和与心境澄澈安宁。', 'High-frequency Western Zhou Bronze glyph 靜 pairs luminous blue-green (青) with phonetic 争 — harmonious clarity and inner stillness.'],
        make4Ancient('静',
          ['M22 24 L46 24 M24 34 L44 34 M16 44 L48 44 M34 16 L34 44 M22 52 L44 52 L44 82 M22 52 L22 84 M22 62 L44 62 M22 72 L44 72', 'M64 16 L54 30 L76 30 L68 42 M54 44 L80 44 L78 68 L54 68 M50 56 L86 56 M68 44 L68 84 L58 78'],
          ['M22 22 L46 22 M24 34 L44 34 M16 44 L48 44 M34 14 L34 44 M22 52 L44 52 L44 84 M22 52 L22 84 M22 62 L44 62 M22 72 L44 72', 'M64 14 L54 30 L78 30 L68 42 M54 42 L80 42 L78 68 L54 68 M48 56 L86 56 M68 42 L68 86 L58 78']
        )
      ),
      n4('阴', 'yīn', ['阴阳；山北', 'Yin; shade; moon'], 'phono-semantic', ['阝', '月'], '静',
        ['西周金文「陰」左为山丘「阝」，右为云雾遮蔽之「侌」，本义山北背阴之处；简体巧用「月」对应阳之「日」。', 'Western Zhou Bronze 陰 pairs hillside (阝) with shadowed clouds (侌) — the shaded north slope; simplified 阴 pairs Moon (月) opposite Yang’s Sun (日).'],
        make4Ancient('阴',
          ['M22 20 L22 84 M22 24 L36 24 L28 46 Q38 58 34 70 L22 68', 'M64 16 L44 36 M64 16 L84 36 M54 36 L74 36 M50 48 L78 48', 'M48 60 L80 60 M60 60 L50 80 L80 78 M74 70 L84 84'],
          ['M22 18 L22 86 M22 22 L36 22 L28 46 Q38 58 34 70 L22 68', 'M64 14 L44 36 M64 14 L86 36 M54 36 L74 36 M50 48 L78 48', 'M48 60 L80 60 M60 60 L48 80 L82 78 M74 70 L86 84'],
          { trad: '陰' }
        )
      ),
      n4('阳', 'yáng', ['阳光；阴阳', 'Yang; sunlight; south slope'], 'phono-semantic', ['阝', '日'], '阴',
        ['西周金文「陽」左为山坡「阝」，右为「昜」（太阳升上祭台光芒照耀），本义山南向阳面，与「阴」共构太极哲学。', 'Western Zhou Bronze 陽 pairs hillside (阝) with rising solar rays (昜) — the sunlit south slope, Yang to Yin’s shade.'],
        make4Ancient('阳',
          ['M22 20 L22 84 M22 24 L36 24 L28 46 Q38 58 34 70 L22 68', 'M52 20 L78 20 L76 42 L54 42 Z M54 31 L76 31', 'M44 50 L84 50 M56 50 L44 66 M56 58 L82 58 L76 84 L66 78 M62 58 L50 78 M72 58 L60 84'],
          ['M22 18 L22 86 M22 22 L36 22 L28 46 Q38 58 34 70 L22 68', 'M52 18 L78 18 L76 42 L54 42 Z M54 30 L76 30', 'M44 50 L86 50 M56 50 L44 66 M56 58 L82 58 L76 86 L66 78 M62 58 L50 78 M72 58 L60 84'],
          { trad: '陽' }
        )
      ),
      n4('听', 'tīng', ['聆听；听见', 'listen; hear; heed'], 'phono-semantic', ['口', '斤'], '静',
        ['西周金文「聽」由「耳」「口」「壬/悳（直心）」合意：用耳倾听、用心领会；简体「听」采用古代简笔异体。', 'Western Zhou Bronze 聽 united ear (耳), upright attention (直), and heart (心) — true listening with the whole mind.'],
        make4Ancient('听',
          ['M16 22 L42 22 M22 22 L22 72 M36 22 L36 82 M22 38 L36 38 M22 54 L36 54 M16 74 L42 66', 'M48 22 L82 22 M64 16 L64 32 M50 36 L80 36 L78 50 L52 50 Z M48 64 Q56 82 82 82 M64 62 L68 70'],
          ['M16 20 L42 20 M22 20 L22 72 M36 20 L36 84 M22 38 L36 38 M22 54 L36 54 M14 74 L42 66', 'M48 20 L84 20 M64 14 L64 32 M50 36 L80 36 L78 52 L52 52 Z M46 64 Q56 84 84 84 M64 62 L68 70'],
          { trad: '聽' }
        )
      ),
      n4('息', 'xī', ['呼吸；安息', 'breath; rest; cease'], 'compound', ['自', '心'], '听',
        ['西周金文上为鼻子象形「自」，下为跳动之「心」：气息经鼻进出、与心跳同频，本义呼吸，引申为休息与生生不息。', 'Western Zhou Bronze places nose (自) above heart (心) — breath flowing in rhythm with the heartbeat, meaning breath and rest.'],
        make4Ancient('息',
          ['M50 14 L44 24 M32 24 L68 24 L68 60 L32 60 Z M32 36 L68 36 M32 48 L68 48', 'M24 72 L18 82 M36 68 Q44 86 74 86 L76 76 M52 66 L58 74 M74 68 L84 80'],
          ['M50 12 L44 22 M30 22 L70 22 L70 60 L30 60 Z M30 35 L70 35 M30 48 L70 48', 'M22 72 L16 82 M34 68 Q44 86 76 86 L78 76 M52 66 L58 74 M74 68 L86 80']
        )
      ),
      n4('志', 'zhì', ['志向；立志', 'aspiration; resolve; record'], 'compound', ['士', '心'], '息',
        ['西周金文上为行走前进的「之（止）」，下为「心」：心之所向、坚定前行即为「志」。', 'Western Zhou Bronze places advancing footstep (之) above heart (心) — “where the heart resolves to go”.'],
        make4Ancient('志',
          ['M22 32 L78 32 M50 16 L50 50 M28 50 L72 50', 'M24 70 L18 82 M36 66 Q44 84 74 84 L76 74 M52 64 L58 72 M74 66 L84 78'],
          ['M20 32 L80 32 M50 14 L50 50 M26 50 L74 50', 'M22 70 L16 82 M34 66 Q44 86 76 86 L78 76 M52 64 L58 72 M74 66 L86 78']
        )
      ),
      n4('勇', 'yǒng', ['勇敢；智勇', 'brave; courageous'], 'phono-semantic', ['甬', '力'], '志',
        ['东周金文与小篆上为涌动钟形「甬」（兼表声），下为筋力「力」：气血上涌、奋力直前即为「勇」。', 'Zhou Bronze & Seal place surging/bell-shaped 甬 above strength (力) — courage surging forward with vigor.'],
        make4Ancient('勇',
          ['M30 18 L68 18 L52 28 M26 32 L74 32 L72 58 L28 58 Z M28 45 L72 45 M50 32 L50 58', 'M24 70 L78 70 L72 86 L62 80 M52 62 Q46 78 24 86'],
          ['M28 16 L70 16 L52 28 M26 32 L74 32 L72 58 L28 58 Z M28 45 L72 45 M50 32 L50 58', 'M22 70 L80 70 L74 86 L62 80 M52 62 Q46 78 22 88']
        )
      ),
      n4('医', 'yī', ['中医；行医', 'medicine; doctor; heal'], 'compound', ['匚', '矢'], '息',
        ['周代金文与小篆「醫」由盛箭器「医」、手执器械「殳」与药酒「酉」合意，治伤调药兼施；简体取左上本字「医」。', 'Zhou Bronze & Seal 醫 united arrow-case (医), surgical hand (殳), and medicinal wine (酉) — treating wounds and brewing remedies.'],
        make4Ancient('医',
          ['M20 20 L48 20 M20 20 L20 50 L48 50 M30 26 L26 36 M28 32 L44 32 M36 26 L36 46', 'M58 20 L58 34 L76 34 M58 42 L78 42 L58 54 M62 44 L80 54', 'M26 60 L74 60 M32 66 L68 66 L66 86 L34 86 Z M44 60 L44 74 M56 60 L56 74 M34 78 L66 78'],
          ['M18 18 L48 18 M18 18 L18 50 L48 50 M30 24 L26 36 M28 32 L44 32 M36 24 L36 46', 'M58 18 L58 34 L78 34 M58 42 L78 42 L58 54 M62 44 L82 54', 'M24 60 L76 60 M32 66 L68 66 L66 88 L34 88 Z M44 60 L44 74 M56 60 L56 74 M34 78 L66 78'],
          { trad: '醫' }
        )
      ),
    ],
  },
];
