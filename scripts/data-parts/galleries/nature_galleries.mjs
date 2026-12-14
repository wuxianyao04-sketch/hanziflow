// Realm 1: 天地与自然 (Nature & Seasons) — 3 Galleries × 16 Curated Characters = 48 Characters

function bi(zh, en) {
  return { zh, en };
}

function entry(char, pinyin, meaning, formation, components, etymologyBrief, cultureInsight, relatedChars, idiom) {
  const obj = {
    char,
    pinyin,
    meaning: bi(meaning[0], meaning[1]),
    formation,
    components,
    etymologyBrief: bi(etymologyBrief[0], etymologyBrief[1]),
    cultureInsight: bi(cultureInsight[0], cultureInsight[1]),
    relatedChars,
  };
  if (idiom) {
    obj.idiom = {
      phrase: idiom[0],
      pinyin: idiom[1],
      meaning: bi(idiom[2], idiom[3]),
    };
  }
  return obj;
}

export const NATURE_GALLERIES = [
  {
    id: 'gallery-festivals',
    realm: 'nature',
    coverChar: '福',
    accentColor: '#A83324',
    title: bi('岁时节令与吉祥民俗', 'Festivals, Seasons & Auspicious Lore'),
    subtitle: bi('从春节倒贴“福”字到中秋望月，读懂中国人顺应天时的节日美学', 'From upside-down 福 at New Year to Mid-Autumn moons — how characters encode seasonal ritual'),
    curatorialNote: bi(
      '中国传统节日并非抽象的日历标记，而是古人顺应太阳周期、月亮盈亏与农耕节气的生命仪式。从祭天祈福的「福」与「礼」，到承载团圆期盼的「年」「月」「圆」，每一个汉字都是打开中华民俗的一把钥匙。',
      'Traditional Chinese festivals are living calendars rooted in solar terms, lunar phases, and harvests. From ritual blessings (福, 吉) to reunion symbols (年, 月, 圆), each character unlocks a custom still practiced across Chinese households today.'
    ),
    entries: [
      entry(
        '福', 'fú', ['福气；幸福', 'blessing; good fortune'], 'phono-semantic', ['礻', '畐'],
        ['左为祭祀神案「礻（示）」，右「畐」像双手捧着饱满酒坛，本义为以美酒祭天祈求丰足与庇佑。', 'Combines the altar radical 礻 with 畐 (a brimming wine vessel) — originally offering wine at an altar to pray for abundance.'],
        ['春节门窗常将红纸「福」字倒贴：汉语中「倒」与「到」谐音，寓意“福气来到家门”。古人称长寿、富贵、康宁、好德、善终为“五福”。', 'During Lunar New Year, red 福 squares are pasted upside down because “upside down” (dào) puns with “arrived” (dào): “Fortune has arrived!”'],
        ['吉', '祥', '寿', '礼'],
        ['五福临门', 'wǔ fú lín mén', '五种福气齐聚家门，最常见的新春吉语', 'May the five blessings enter your home']
      ),
      entry(
        '春', 'chūn', ['春季；生机', 'spring; vitality'], 'compound', ['三', '人', '日'],
        ['古文字由草木「艸」、破土嫩芽「屯」与下方太阳「日」组成，描绘冬去春来、暖阳催发万物的图景。', 'Ancient 春 depicted sprouting plants warmed by the sun (日) below — nature waking up after winter.'],
        ['中国最隆重的传统节日「春节」得名于此。贴春联、吃年夜饭、守岁辞旧迎新，寄托对一年生机勃发的期盼。', 'China’s biggest holiday, Spring Festival (春节), celebrates renewal with red couplets, reunion dinners, and staying up to welcome the new year.'],
        ['秋', '冬', '年', '日'],
        ['春暖花开', 'chūn nuǎn huā kāi', '春风和暖、百花盛放，也喻美好时光到来', 'Warm spring days when flowers bloom']
      ),
      entry(
        '年', 'nián', ['年份；过年', 'year; New Year'], 'compound', ['禾', '千'],
        ['甲骨文画着一个人弯腰背负沉甸甸的「禾（稻谷）」回家，本义为“谷物成熟”，一年一熟遂引申为时间单位「年」。', 'Oracle Bone 年 showed a person carrying harvested grain (禾) on their back. Because grain ripens once a cycle, “harvest” became “year”.'],
        ['「过年」承载着农耕文明庆丰收与全家团圆的双重温情；民间还有“年兽怕红、怕火光与爆竹声”的传说，解释了贴红纸与放鞭炮的由来。', 'Celebrating New Year (过年) honors both harvest and family reunion; folklore of the Nian beast explains why red decorations and firecrackers ward off bad luck.'],
        ['岁', '禾', '丰', '福'],
        ['瑞雪兆丰年', 'ruì xuě zhào fēng nián', '冬季好雪预示来年五谷丰登', 'A timely snow promises a bountiful year']
      ),
      entry(
        '月', 'yuè', ['月亮；月份', 'moon; lunar month'], 'pictograph', ['月'],
        ['甲骨文直接勾勒夜空中一弯新月；古人观测月相由亏转盈的周期制定阴历，因此兼指天体与「月份」。', 'Oracle Bone 月 sketches a crescent moon. Watching its 29.5-day wax-and-wane cycle gave Chinese its lunar months.'],
        ['农历八月十五中秋节，赏满月、分食圆形月饼象征阖家团圆；远隔千里的亲友也常借“共赏一轮明月”寄托思念。', 'At Mid-Autumn Festival, families share round mooncakes under the full moon — a timeless emblem of reunion even across oceans.'],
        ['圆', '明', '星', '秋'],
        ['花好月圆', 'huā hǎo yuè yuán', '鲜花盛开、明月圆满，常用于祝福新婚与团聚', 'Blooming flowers and full moon — perfect harmony']
      ),
      entry(
        '灯', 'dēng', ['灯火；花灯', 'lantern; lamp'], 'phono-semantic', ['火', '丁'],
        ['从「火」表光焰，右「丁」表声（繁体「燈」从登声），本指古代盛油燃芯的高足灯盏。', 'Fire (火) gives the meaning of light, while 丁 (traditional 登) hints at the sound — originally a pedestal oil lamp.'],
        ['正月十五元宵节又称「灯节」，街头悬挂彩灯、猜灯谜。红灯笼象征兴旺、光明与团圆，是中华节庆最具辨识度的视觉符号。', 'Lantern Festival (元宵节) closes New Year celebrations with glowing paper lanterns and riddles. Red lanterns symbolize warmth and prosperity.'],
        ['火', '光', '节', '庆'],
        ['张灯结彩', 'zhāng dēng jié cǎi', '挂起花灯、系上彩绸，形容节日喜庆盛景', 'Hung with lanterns and colored silk banners']
      ),
      entry(
        '龙', 'lóng', ['神龙；祥瑞', 'dragon; auspicious spirit'], 'pictograph', ['龙'],
        ['甲骨文「龙」呈蜿蜒腾飞之躯，头上顶着华丽王冠「辛」，是融合多种自然灵物想象而成的图腾象形字。', 'Oracle Bone 龙 curls like a soaring serpent wearing an ornate crown — a composite mythic totem rather than any single animal.'],
        ['与西方喷火恶龙截然不同，中国龙司掌云雨、护佑农耕，象征力量、智慧与祥瑞。端午赛龙舟与春节舞龙是海内外华人共同的文化印记。', 'Unlike fire-breathing Western dragons, the Chinese dragon governs rain, rivers, and good fortune — celebrated in Dragon Boat races and lion-and-dragon dances.'],
        ['云', '雨', '祥', '凤'],
        ['龙马精神', 'lóng mǎ jīng shén', '如神龙骏马般昂扬饱满的精神气概', 'Vigorous spirit of the dragon and steed']
      ),
      entry(
        '喜', 'xǐ', ['喜悦；喜事', 'joy; celebration'], 'compound', ['壴', '口'],
        ['上部「壴」是一面插着羽饰的古代立鼓，下部「口」是欢笑歌唱的嘴——击鼓欢歌，直观会意“喜悦”。', 'Top 壴 depicts a plumed drum; bottom 口 is a smiling, singing mouth — drumming and singing together express pure joy.'],
        ['中国传统婚礼常用两个「喜」字并连成「囍（双喜）」，剪成红纸贴于门窗器物，寓意新郎新娘两家同喜、成双成对。', 'At Chinese weddings, two 喜 characters fuse into “double happiness” (囍), cut in crimson paper to bless the couple with shared joy.'],
        ['庆', '福', '鼓', '乐'],
        ['喜气洋洋', 'xǐ qì yáng yáng', '满面笑容、充满欢欣吉祥的气氛', 'Brimming with festive cheer']
      ),
      entry(
        '寿', 'shòu', ['长寿；寿辰', 'longevity; birthday'], 'phono-semantic', ['士', '寸'],
        ['繁体「壽」从「老」省，下有绵延曲折的田畴线条与「口」「寸」，象征生命如沃土长河般绵长不绝。', 'Traditional 壽 combines “elder” with winding furrowed fields, picturing a life stretching long and fertile like endless farmland.'],
        ['长辈过生日称为「贺寿」，礼俗中常以长寿面（面条不断）、寿桃（仙桃寓意）及松鹤图寄托健康长寿的祝愿。', 'Elders’ birthdays feature uncut “longevity noodles” (长寿面), peach-shaped buns, and pine-and-crane art wishing a long, healthy life.'],
        ['福', '松', '岁', '孝'],
        ['松鹤延年', 'sōng hè yán nián', '以常青松树与仙鹤祝愿长者健康长寿', 'Long life like evergreen pines and cranes']
      ),
      entry(
        '吉', 'jí', ['吉利；善美', 'auspicious; lucky'], 'compound', ['士', '口'],
        ['古字上部像立于神坛的礼兵器或祭器，下部为「口」，表示在宗庙前诵读祈福祝词，引申为吉祥顺遂。', 'Ancient 吉 paired a ceremonial blade or stand over 口 (mouth) — chanting sacred blessings at an ancestral shrine.'],
        ['中文祝福极重「吉」字：大吉大利、吉祥如意。传统数字文化中也借谐音求吉，如「八（发）」「六（顺）」广受欢迎。', 'Chinese greetings prize auspiciousness (吉祥). Even everyday numbers carry lucky wordplay, like 8 (prosperity) and 6 (smooth sailing).'],
        ['祥', '福', '喜', '礼'],
        ['吉祥如意', 'jí xiáng rú yì', '事事顺心吉祥，中国最经典的通用祝语', 'Good fortune and all your wishes fulfilled']
      ),
      entry(
        '祥', 'xiáng', ['祥瑞；安和', 'auspicious omen; harmony'], 'phono-semantic', ['礻', '羊'],
        ['从祭祀示字旁「礻」与「羊」：古代「羊」既表音，也代表温顺肥美、用于祭礼的佳品，故引申为上天赐予的吉兆。', 'Altar radical 礻 paired with 羊 (sheep — both phonetic and a prized offering), denoting heaven-sent auspiciousness.'],
        ['「祥云」纹样贯穿中国建筑、丝绸与现代奥运火炬设计，寄寓和平安宁；「慈祥」则用来形容长辈温和宽厚的神态。', 'Auspicious cloud motifs (祥云) adorn temples, silk robes, and modern design alike, while 慈祥 warmly describes a kindly elder.'],
        ['吉', '羊', '福', '云'],
        ['龙凤呈祥', 'lóng fèng chéng xiáng', '龙与凤交相辉映，象征喜庆吉兆与美满', 'Dragon and phoenix bringing auspicious harmony']
      ),
      entry(
        '庆', 'qìng', ['庆贺；节庆', 'celebrate; congratulate'], 'compound', ['广', '大'],
        ['繁体「慶」由「鹿」「心」「夂（行）」合成：古人登门祝贺常献上珍贵鹿皮表达诚挚心意，本义即怀诚心前往祝贺。', 'Traditional 慶 combined deer, heart, and walking — bringing a valued deerskin gift with a sincere heart to congratulate someone.'],
        ['从家族喜事的「庆生」「庆贺」到全民同欢的「国庆」「节庆」，「庆」体现出中国文化强调“独乐不如众乐”的共享精神。', 'Whether celebrating a birthday (庆生) or a national holiday (节庆), 庆 reflects the Chinese spirit of sharing joy together.'],
        ['喜', '节', '礼', '宾'],
        ['普天同庆', 'pǔ tiān tóng qìng', '天下人共同欢庆盛大喜事', 'Universal celebration across the land']
      ),
      entry(
        '圆', 'yuán', ['圆形；圆满', 'round; complete; reunion'], 'phono-semantic', ['囗', '员'],
        ['外框「囗」描绘封闭轮廓，内「员（繁体員）」本像圆口鼎器并兼表音，引申为周全、完满与团聚。', 'Outer enclosure 囗 frames 员 (originally a round-mouthed cauldron), giving both geometric “roundness” and “wholeness”.'],
        ['「圆」是中国人最偏爱的美学与情感意象：除夕围坐「圆桌」、元宵吃「汤圆」、中秋赏「圆月」，皆以形寄意“团团圆圆”。', 'Circles anchor Chinese togetherness: round dining tables, glutinous rice balls (汤圆), and the full moon all embody family reunion (团圆).'],
        ['月', '家', '和', '国'],
        ['破镜重圆', 'pò jìng chóng yuán', '比喻失散或决裂的亲人伴侣重新团聚', 'A broken mirror made whole again — reunion after separation']
      ),
      entry(
        '节', 'jié', ['竹节；节气；节日', 'bamboo joint; solar term; festival'], 'phono-semantic', ['艹', '即'],
        ['繁体「節」从竹字头「⺮」，本义是竹竿上一节一节的分界，后引申为时间的节点（节气、节日）与人的操守（气节）。', 'Traditional 節 had the bamboo radical ⺮: the distinct joints along a bamboo stalk naturally inspired time milestones (festivals, solar terms) and moral integrity.'],
        ['中国古代将太阳周年轨迹分为「二十四节气」，精准指导农事与养生；做人讲「气节」、处事讲「节制」，皆脱胎于竹子的节律之美。', 'China’s 24 Solar Terms (二十四节气) guide farming and seasonal diet, while “bamboo joints” also inspired the ideal of upright integrity (气节).'],
        ['竹', '春', '秋', '岁'],
        ['高风亮节', 'gāo fēng liàng jié', '如翠竹般清高纯洁的品德与操守', 'Lofty character and steadfast integrity']
      ),
      entry(
        '岁', 'suì', ['年岁；岁时', 'year of age; passing time'], 'phono-semantic', ['山', '夕'],
        ['繁体「歲」从「步」与「戌（古代收割大斧）」，原指木星（岁星）十二年周天运行与秋收周期，故称一年为「一岁」。', 'Traditional 歲 combined footsteps and a harvest axe, tracking Jupiter’s orbit and the harvest cycle to mark each passing year.'],
        ['除夕夜全家不睡称「守岁」，长辈给晚辈的红包称「压岁钱」，寓意以长辈的福泽压住邪祟、护佑孩子平安长一岁。', 'On New Year’s Eve families stay awake to “guard the year” (守岁), and elders give red envelopes called “year-pressing money” (压岁钱) to bless children.'],
        ['年', '寿', '春', '冬'],
        ['岁寒三友', 'suì hán sān yǒu', '严冬不凋的松、竹、梅，象征逆境中的坚韧情谊', 'Three Friends of Winter: pine, bamboo, and plum']
      ),
      entry(
        '秋', 'qiū', ['秋季；丰收', 'autumn; harvest'], 'compound', ['禾', '火'],
        ['左为成熟庄稼「禾」，右为「火」：甲骨文原像庄稼与蟋蟀/火炙，后定型为秋日阳光与烘烤谷物之象，象征金黄丰收季。', 'Pairs ripe grain (禾) with fire (火) — invoking autumn’s golden warmth and the drying of harvested crops.'],
        ['中文里“秋”兼具丰收的喜悦（金秋）与清雅的诗意（秋思）。农历八月十五「中秋节」正居秋季正中，是仅次于春节的团圆大节。', 'Autumn in Chinese blends golden harvest abundance with poetic reflection, culminating in the Mid-Autumn Festival (中秋节).'],
        ['春', '冬', '禾', '月'],
        ['一叶知秋', 'yī yè zhī qiū', '看见一片落叶便知秋至，喻从细微迹象预见大势', 'One falling leaf heralds autumn']
      ),
      entry(
        '冬', 'dōng', ['冬季；岁终', 'winter; year-end'], 'compound', ['夂', '冫'],
        ['甲骨文「冬」像一根两端打结的绳索，本义就是“终结”（一年的尽头）；后在下方添两点寒冰「冫」，专指万物蛰藏的冬季。', 'Oracle Bone 冬 drew a rope knotted at both ends meaning “end” (of the year); two ice drops (冫) were added below to mean winter.'],
        ['冬至素有“冬至大如年”之说，北方吃饺子、南方吃汤圆。中华养生观讲究“冬藏”，鼓励在寒冬蓄养精力、静待春生。', 'Winter Solstice (冬至) is celebrated almost like New Year — dumplings in the north, sweet rice balls in the south — honoring winter’s quiet rest.'],
        ['雪', '春', '岁', '年'],
        ['冬去春来', 'dōng qù chūn lái', '寒冬消散、暖春归来，喻困境终将转为生机', 'Winter departs and spring returns']
      ),
    ],
  },

  {
    id: 'gallery-cosmos',
    realm: 'nature',
    coverChar: '山',
    accentColor: '#264573',
    title: bi('山水气象与天地宇宙', 'Mountains, Waters & the Cosmos'),
    subtitle: bi('古人仰观天文、俯察地理，将日月山川与风雨雷火凝成象形基石', 'Looking up at sun, stars, and rain, and down at mountains and rivers — nature’s foundational pictographs'),
    curatorialNote: bi(
      '汉字最初诞生于古人对自然界最直观的凝视。三峰耸立成「山」，蜿蜒清流化「水」，日月交辉为「明」。这批自然象形字不仅构成了绝大多数汉字的偏旁根基，更孕育了中国山水画与“天人合一”的宇宙观。',
      'Chinese writing began with close observation of nature: three peaks became 山, flowing currents became 水, sun and moon merged into 明. These root pictographs form the building blocks of thousands of characters and shaped China’s “harmony with nature” worldview.'
    ),
    entries: [
      entry(
        '天', 'tiān', ['天空；自然规律', 'sky; heaven; nature'], 'ideograph', ['一', '大'],
        ['甲骨文在张臂站立的人形「大」的头顶画一个圆点或一横，指明“人头顶之上”的苍穹，后引申为自然与天道。', 'Oracle Bone 天 places a mark directly above a standing person (大), pointing to the vast sky overhead — later expanding to “nature” and “cosmos”.'],
        ['中国传统哲学核心理念「天人合一」，并非主张征服自然，而是强调人类生活、建筑与农耕应当顺应自然节律、与天地共生。', 'The core Chinese ideal “Heaven and humanity in unity” (天人合一) emphasizes living in rhythm with nature rather than conquering it.'],
        ['地', '日', '星', '道'],
        ['天人合一', 'tiān rén hé yī', '人与自然和谐共生的中华哲学核心理念', 'Harmony between humanity and nature']
      ),
      entry(
        '地', 'dì', ['大地；土地', 'earth; land; place'], 'phono-semantic', ['土', '也'],
        ['从「土」表大地沃土，右「也」表声；古人以「天」为阳、覆于上，以「地」为阴、载于下，天地相合化生万物。', 'Earth radical 土 supplies the meaning while 也 hints at the sound. Paired with 天 (sky), 地 represents the nurturing earth beneath our feet.'],
        ['《易经》有言“地势坤，君子以厚德载物”，以大地包容万物、默默滋养的品格比喻宽广胸怀，成为清华校训与国人修身格言。', 'The Book of Changes praises the earth for carrying all things with quiet generosity (厚德载物) — a beloved Chinese ideal of character.'],
        ['天', '山', '田', '德'],
        ['脚踏实地', 'jiǎo tà shí dì', '双脚稳稳踩在坚实的土地上，喻做事踏实稳健', 'Feet planted on solid ground — practical and down-to-earth']
      ),
      entry(
        '日', 'rì', ['太阳；白昼', 'sun; day'], 'pictograph', ['日'],
        ['甲骨文是一轮圆日与中心光点；历经小篆、隶书拉直后成为端正长方形，是表示时间、光亮与气候汉字的核心母字。', 'Oracle Bone 日 sketched a round sun with a glowing dot inside; clerical brush strokes gradually squared it into a neat rectangle.'],
        ['从「早」（太阳升上草木）、「明」（日月同辉）到「时」「春」，「日」作为意符串起中国人的昼夜作息与四季观念。', 'As a building block in 早 (early), 明 (bright), and 春 (spring), 日 threads sunlight and time throughout the Chinese lexicon.'],
        ['月', '明', '光', '春'],
        ['日新月异', 'rì xīn yuè yì', '每天都在更新，每月都有新变化，形容发展极快', 'Renewed each day, transformed each month']
      ),
      entry(
        '山', 'shān', ['山峰；山岳', 'mountain; peak'], 'pictograph', ['山'],
        ['甲骨文直观画出三座高低错落的连绵山峰，线条高度提炼，是外国人一眼就能看懂的最经典象形字之一。', 'Oracle Bone 山 draws three linked mountain peaks — one of the most instantly recognizable pictographs for learners worldwide.'],
        ['孔子说“仁者乐山，智者乐水”。中国传统「山水画」不只描绘风景，更以留白与层峦寄托文人静穆超然的精神境界。', 'Confucius linked mountains with calm benevolence and water with wisdom. Traditional “mountain-water” (山水) ink paintings express inner serenity.'],
        ['水', '云', '松', '画'],
        ['仁者乐山', 'rén zhě yào shān', '仁厚之人如高山般沉稳敦厚，故喜爱山岳之静美', 'The benevolent delight in mountains']
      ),
      entry(
        '水', 'shuǐ', ['水流；江河', 'water; river'], 'pictograph', ['水'],
        ['甲骨文描绘一条蜿蜒流淌的溪流与两岸飞溅的水花；作左偏旁时简化为优雅的三点水「氵」，衍生出数百个水部汉字。', 'Oracle Bone 水 traced a winding stream flanked by splashing droplets; on the left of compounds it condenses into the 3-drop radical 氵.'],
        ['老子《道德经》赞颂“上善若水”——水滋养万物而不争高低，柔弱却能穿石，代表了中国哲学推崇的谦逊与韧性。', 'Laozi praised water as the highest virtue (上善若水): it nourishes all life without competing, and its gentleness overcomes the hardest rock.'],
        ['河', '泉', '山', '道'],
        ['上善若水', 'shàng shàn ruò shuǐ', '最高境界的善如同水一样润泽万物、不争高下', 'The highest goodness is like water']
      ),
      entry(
        '河', 'hé', ['河流；黄河', 'river; Yellow River'], 'phono-semantic', ['氵', '可'],
        ['左为三点水「氵」表水流，右「可」提示古音。上古汉语中「河」最初专指中华民族母亲河——黄河，后来才泛指一切河流。', 'Water radical 氵 + phonetic 可. In ancient Chinese, 河 originally referred specifically to the Yellow River before generalizing to all rivers.'],
        ['黄河与长江共同滋养了中华文明，汉语中以「山河」代指祖国疆域，以「银河」浪漫命名璀璨的夜空星河。', 'Paired with 山, 山河 (“mountains and rivers”) means one’s homeland, while 银河 (“Silver River”) is China’s poetic name for the Milky Way.'],
        ['水', '泉', '山', '国'],
        ['饮水思源', 'yǐn shuǐ sī yuán', '喝水时铭记水源出处，喻不忘恩情与根本', 'When drinking water, remember its source']
      ),
      entry(
        '泉', 'quán', ['泉水；源头', 'mountain spring; source'], 'pictograph', ['白', '水'],
        ['甲骨文画着石洞崖口流出汩汩清泉的形态；后因楷化上似「白」、下作「水」，生动保留了“清白之水涌出”的画面感。', 'Oracle Bone 泉 drew clear water gushing from a rocky cliff mouth; modern 楷书 stylized it as 白 (clear/white) above 水 (water).'],
        ['古人品茶极重名泉（如济南趵突泉、杭州虎跑泉），认为好茶必配活泉；「文思泉涌」则以奔流山泉形容灵感源源不绝。', 'Traditional tea connoisseurs prized famous mountain springs to brew fine tea, and “thoughts gushing like a spring” (文思泉涌) praises vivid inspiration.'],
        ['水', '茶', '山', '河'],
        ['文思泉涌', 'wén sī quán yǒng', '写作灵感如清泉般源源不断地涌现', 'Literary inspiration welling up like a spring']
      ),
      entry(
        '风', 'fēng', ['清风；风俗；气度', 'wind; custom; style'], 'phono-semantic', ['几', '虫'],
        ['甲骨文「风」借用华丽长尾的「凤（神鸟）」表意，因古人想象巨鸟振翅而生风；繁体「風」从凡声、虫意，意为风动虫生。', 'Oracle Bone 风 borrowed the plumed phoenix (凤), imagining giant wings stirring the breeze; later 虫 linked warm winds with awakening creatures.'],
        ['在中文里「风」不止是气流，更是美学与社会氛围：「风景」是自然画卷，「风俗」是地方礼仪，「风度」则是人的优雅气韵。', 'Beyond air in motion, 风 names atmosphere and grace: 风景 (scenery), 风俗 (local customs), and 风度 (poised bearing).'],
        ['云', '雨', '龙', '雅'],
        ['春风化雨', 'chūn fēng huà yǔ', '如和煦春风与润物细雨，常用来赞美良师教诲', 'Spring breeze and gentle rain — nurturing teaching']
      ),
      entry(
        '云', 'yún', ['云彩；云雾', 'cloud; mist'], 'pictograph', ['二', '厶'],
        ['甲骨文上画水平天际线，下画卷曲升腾的云气；后人为区分「云（说）」，加上雨字头造「雲」，现代简化字恢复了古体「云」。', 'Oracle Bone 云 sketched curling vapor rising beneath the sky line. Traditional 雲 added rain (雨) above; modern simplified 云 restores the ancient form!'],
        ['「祥云」是吉祥与仙气的传统纹饰，中国山水画亦靠“云雾留白”营造虚实相生、意境悠远的东方空间美学。', 'Stylized “auspicious clouds” (祥云) symbolize good fortune, while drifting mist in ink paintings creates poetic breathing room (留白).'],
        ['雨', '风', '山', '祥'],
        ['行云流水', 'xíng yún liú shuǐ', '如飘行云彩与流淌江水般自然洒脱，常赞书法文风', 'Flowing effortlessly like drifting clouds and running water']
      ),
      entry(
        '雨', 'yǔ', ['雨水；降雨', 'rain'], 'pictograph', ['一', '冂', '丨'],
        ['甲骨文上端一横象征天宇云层，下方垂落点点晶莹雨滴，构图宛如窗外看雨。它是云、雪、雷、露等气象字的共同部首。', 'Oracle Bone 雨 hangs glistening raindrops beneath a horizontal cloud bar — serving as the top radical for snow (雪), thunder (雷), and dew.'],
        ['中华农耕文化对好雨充满感恩：杜甫“好雨知时节”家喻户晓，二十四节气中更有「雨水」「谷雨」两个专为农事降雨命名的节气。', 'China’s agrarian heritage celebrates timely rain: two of the 24 Solar Terms — Rain Water (雨水) and Grain Rain (谷雨) — honor it directly.'],
        ['云', '雪', '雷', '水'],
        ['未雨绸缪', 'wèi yǔ chóu móu', '趁天未下雨先修补门窗，比喻凡事提前做好准备', 'Mend the roof before the rain — prepare in advance']
      ),
      entry(
        '雪', 'xuě', ['白雪；雪花', 'snow'], 'compound', ['雨', '彐'],
        ['上为雨字头「雨」，下「彐」是手形（繁体「雪」原从「彗」扫帚），会意“凝结成片、可以手捧清扫的冬日雨花”。', 'Rain (雨) above a stylized hand/broom (彐) — winter precipitation solid enough to sweep or scoop by hand.'],
        ['古人称“瑞雪兆丰年”，因厚雪既能为冬小麦保温又能冻死虫害；文人雅士更有踏雪寻梅、煮雪烹茶的浪漫传统。', 'Farmers welcomed winter snow for insulating wheat and curbing pests, while poets cherished “seeking plum blossoms in the snow” (踏雪寻梅).'],
        ['冬', '雨', '梅', '年'],
        ['雪中送炭', 'xuě zhōng sòng tàn', '大雪天送去暖炭，比喻在他人最困难时及时相助', 'Sending charcoal in the snow — timely help in hardship']
      ),
      entry(
        '雷', 'léi', ['雷鸣；惊雷', 'thunder'], 'phono-semantic', ['雨', '田'],
        ['古字在雨云之下画着闪电连接旋转车轮（象征轰隆雷声），后规整化作「雨」下加「田」（古「畾」省形），极富听觉想象力。', 'Ancient 雷 drew lightning linking rolling wheels beneath rain clouds to evoke booming thunder — later stylized as 雨 over 田.'],
        ['二十四节气中的「惊蛰」意为春雷惊醒冬眠百虫，标志着大地复苏、春耕全面启动，体现了古人对自然声息的敏锐感知。', 'The solar term “Awakening of Insects” (惊蛰) marks the first spring thunder waking hibernating life and signaling spring plowing.'],
        ['雨', '云', '春', '风'],
        ['雷厉风行', 'léi lì fēng xíng', '如响雷疾风般果断迅速，形容执行力极强', 'As swift and decisive as thunder and wind']
      ),
      entry(
        '星', 'xīng', ['星辰；繁星', 'star; constellation'], 'phono-semantic', ['日', '生'],
        ['甲骨文画着三颗闪耀圆点「晶」代表满天繁星，下加「生」表声；后简化为一「日」一「生」，保留了发光天体的本意。', 'Oracle Bone 星 sketched three twinkling orbs (晶) for a starry sky, plus phonetic 生 — later simplified to 日 over 生.'],
        ['中国古代天文学将星空划分为「二十八宿」与「北斗七星」，牛郎织女星的神话更催生了浪漫的「七夕节」。', 'Ancient Chinese astronomers mapped the sky into 28 Lunar Mansions and the Big Dipper; the Cowherd and Weaver Girl stars inspired Qixi, China’s Valentine’s Day.'],
        ['月', '日', '天', '光'],
        ['星罗棋布', 'xīng luó qí bù', '像天上繁星与棋盘棋子般密集而有秩序地分布', 'Scattered like stars in the sky and stones on a Go board']
      ),
      entry(
        '光', 'guāng', ['光芒；光阴', 'light; radiance; time'], 'compound', ['小', '兀'],
        ['甲骨文画着一个跪坐的人「儿」，头顶高高燃起熊熊「火」焰，照亮四方——以“人举火把”的画面直观造出「光」。', 'Oracle Bone 光 shows a kneeling figure carrying a bright flame (火) overhead — literally a torchbearer illuminating the dark.'],
        ['中文里的「光阴」借太阳（光）与日影（阴）的流转来表达时间，提醒人们珍惜韶华；「风光」则结合清风与阳光，形容美景。', 'The poetic word 光阴 (“light and shadow”) means passing time — urging learners to treasure every fleeting moment.'],
        ['火', '明', '日', '星'],
        ['一寸光阴一寸金', 'yī cùn guāng yīn yī cùn jīn', '一寸时光珍贵如黄金，劝人惜时勤学', 'An inch of time is worth an inch of gold']
      ),
      entry(
        '明', 'míng', ['明亮；明白', 'bright; clear; understand'], 'compound', ['日', '月'],
        ['左边是白昼闪耀的「日」，右边是夜晚皎洁的「月」：日月交相辉映，天地一片通明，是最具东方浪漫气质的会意字之一。', 'Sun (日) and Moon (月) shining side by side — illuminating both day and night to express “bright”, “clear”, and “tomorrow”.'],
        ['从看得见的「明亮」自然引申出思维的通透——「明白」（理解）与「聪明」（耳聪目明），体现汉字从具象自然走向抽象智慧的跃迁。', 'From visible light (明亮), 明 blossoms into mental clarity (明白, understand) and wisdom (聪明) — showing how concrete images build abstract ideas.'],
        ['日', '月', '光', '清'],
        ['光明磊落', 'guāng míng lěi luò', '胸怀坦荡如日月朗照，毫无私心隐瞒', 'Open and aboveboard, radiant like sun and moon']
      ),
      entry(
        '火', 'huǒ', ['火焰；热情', 'fire; flame; warmth'], 'pictograph', ['火'],
        ['甲骨文描绘熊熊向上跃动的火舌与四散火星；处于汉字底部时常化作四点底「灬」（如热、烹、煮），保留炽热之意。', 'Oracle Bone 火 sketches leaping flames and rising sparks; at the bottom of characters like 热 or 煮, it transforms into four dots 灬.'],
        ['火在中华文化中代表文明火种、灶台烟火与节庆兴旺。「红红火火」是人们最常用来祝愿生活与事业兴隆的温暖词语。', 'Fire symbolizes hearth, cuisine, and flourishing life — the vivid idiom 红红火火 (“bright red and blazing”) wishes a thriving, joyful life.'],
        ['灯', '光', '熟', '风'],
        ['薪火相传', 'xīn huǒ xiāng chuán', '柴火燃烧不断传递，比喻师道、技艺与文化代代相承', 'Passing the torch of knowledge from generation to generation']
      ),
    ],
  },

  {
    id: 'gallery-flora',
    realm: 'nature',
    coverChar: '木',
    accentColor: '#1F4E43',
    title: bi('草木花果与田园诗意', 'Trees, Blossoms & Pastoral Poetics'),
    subtitle: bi('从一木成林到“梅兰竹菊”四君子，草木意象映照中国人的精神品格', 'From 木→林→森 to the “Four Gentlemen” blossoms — how flora mirrors Chinese character ideals'),
    curatorialNote: bi(
      '中国人看草木，不止见其形，更寄其志。「木、林、森」展现直观的会意逻辑，「休」画下劳作后倚树纳凉的田园温情，而「梅、兰、竹、菊、松、荷」更在千年诗画中被赋予高洁、坚韧与清雅的人格象征。',
      'Chinese culture reads human character in plants. 木→林→森 teaches compound logic at a glance, 休 sketches a traveler resting under a tree, and pine, bamboo, plum, orchid, chrysanthemum, and lotus embody timeless moral virtues.'
    ),
    entries: [
      entry(
        '木', 'mù', ['树木；木材', 'tree; wood'], 'pictograph', ['木'],
        ['甲骨文完整画出向上伸展的枝桠、挺直树干与向下扎入泥土的树根，是汉字中最具生成力的自然母字之一。', 'Oracle Bone 木 draws a complete tree: spreading crown, straight trunk, and roots gripping soil — one of Hanzi’s most productive roots.'],
        ['传统中国建筑以「木构」闻名于世，巧用榫卯不用一钉便能巍立千年；五行学说中「木」对应东方与春季，象征生发成长。', 'Traditional Chinese architecture excels in timber joinery (榫卯) without nails; in Five Elements philosophy, Wood represents East, Spring, and growth.'],
        ['林', '森', '本', '休'],
        ['十年树木，百年树人', 'shí nián shù mù, bǎi nián shù rén', '种树需十年成材，育人更需长远耕耘', 'It takes ten years to grow a tree, a hundred to nurture a person']
      ),
      entry(
        '林', 'lín', ['树林；荟萃', 'woods; grove'], 'compound', ['木', '木'],
        ['两棵「木」并肩而立，以部件叠加直观会意成片树林，展示了汉字“重复表多”的构字智慧。', 'Two trees (木 + 木) standing side by side — a classic example of how repeating a character signals abundance.'],
        ['古人把幽静典雅的私家宅园称为「园林」（如苏州园林），讲究“虽由人作，宛自天开”；人才或典籍荟萃之处亦雅称「艺林」「儒林」。', 'Classical Chinese gardens are called 园林 (“walled groves”), crafted to bring mountain-and-forest serenity into daily courtyard life.'],
        ['木', '森', '竹', '松'],
        ['独木不成林', 'dú mù bù chéng lín', '一棵树无法组成森林，强调团结协作的力量', 'A single tree does not make a forest']
      ),
      entry(
        '森', 'sēn', ['森林；繁密', 'dense forest; lush'], 'compound', ['木', '木', '木'],
        ['三棵「木」成品字形叠立，在汉字中「三」常代表极多，由此生动呈现层林叠翠、幽深茂密的森林景象。', 'Three trees (木) stacked in a pyramid — in Chinese symbolism, “three” often stands for “many”, picturing a vast, deep forest.'],
        ['同类三叠构字还有「众（三人）」「品（三口）」「晶（三日）」，记住这一规律能让学习者举一反三、轻松掌握一批高频会意字。', 'Recognizing this “triple = multitude” pattern unlocks sibling compounds like 众 (crowd), 品 (taste/quality), and 晶 (sparkling).'],
        ['木', '林', '众', '品'],
        ['森罗万象', 'sēn luó wàn xiàng', '天地间万事万物如繁茂森林般包罗万象', 'All myriad phenomena arrayed like a vast forest']
      ),
      entry(
        '本', 'běn', ['根本；书本', 'root; origin; book'], 'ideograph', ['木', '一'],
        ['在「木」的树根位置加上一短横指事符号，精准指向树根所在，本义为草木之根，引申为事物的「根本」与「书本」。', 'Places a short indicator bar at the base of 木 to point directly at the roots — evolving from “tree root” to “foundation” and “book”.'],
        ['中国人极重「饮水思源」「不忘本」；做人讲「以诚为本」，治国讲「以民为本」，一个「本」字道出中华文化追本溯源的思维方式。', '“Never forget your roots” (不忘本) and “people-centered” (以民为本) reflect how deeply Chinese thought values solid foundations.'],
        ['木', '末', '书', '纸'],
        ['循本溯源', 'xún běn sù yuán', '顺着树根与水流追寻事物的起源与本质', 'Trace a matter back to its root and source']
      ),
      entry(
        '休', 'xiū', ['休息；停歇', 'rest; pause'], 'compound', ['亻', '木'],
        ['左为站立之人「亻」，右为大树「木」：一个人在炎炎夏日倚靠树荫歇脚纳凉，堪称最具画面感的会意字。', 'A person (亻) leaning against a shade tree (木) — perhaps the most memorable compound character for beginners worldwide.'],
        ['从田间小憩引申出劳逸结合的生活哲学：「休养生息」指战乱或劳累后让人与自然恢复元气，体现张弛有度的东方智慧。', 'Beyond simple rest, the classical phrase 休养生息 teaches allowing people and nature time to recover and flourish.'],
        ['人', '木', '茶', '静'],
        ['休戚与共', 'xiū qī yǔ gòng', '欢乐与忧患共同承担，形容彼此命运紧密相连', 'Sharing both joy and hardship together']
      ),
      entry(
        '果', 'guǒ', ['果实；结果', 'fruit; result'], 'pictograph', ['田', '木'],
        ['甲骨文在「木」的树梢画出圆润饱满的果实，后来上端规整为「田」形，依然保留“树上结满果子”的生动意象。', 'Oracle Bone 果 drew round fruits hanging atop a tree (木); later stylized into 田 over 木, it still pictures “fruit on a tree”.'],
        ['由“开花结果”的自然规律引申出抽象因果观：「因果」「结果」「硕果累累」，让外国人瞬间明白植物生长如何化为哲学词汇。', 'Just as blossoms yield fruit, 果 grew into “outcome” (结果) and “cause and effect” (因果) — turning botany into everyday logic.'],
        ['木', '花', '丰', '熟'],
        ['硕果累累', 'shuò guǒ léi léi', '枝头挂满丰硕果实，比喻学习或事业取得丰厚成果', 'Boughs heavy with rich fruit — abundant achievements']
      ),
      entry(
        '花', 'huā', ['花朵；华美', 'flower; blossom'], 'phono-semantic', ['艹', '化'],
        ['草字头「艹」表植物，下「化」既表声亦含“草木孕育变化而绽放”之意（古写作「華」）。', 'Grass radical 艹 for plants + 化 for sound and “transformation” — the moment a plant transforms into bloom.'],
        ['中国传统有“十二月花神”与赏花雅俗：春赏牡丹桃李、夏赏荷花、秋赏桂菊、冬赏寒梅；「中华」的「华」正源于繁花绽放之象。', 'Each season has signature flowers in China — peonies in spring, lotus in summer, osmanthus and chrysanthemums in autumn, plum in winter.'],
        ['草', '梅', '兰', '荷'],
        ['锦上添花', 'jǐn shàng tiān huā', '在华美织锦上再绣鲜花，比喻好上加好', 'Embroidering flowers on fine brocade — perfection upon perfection']
      ),
      entry(
        '草', 'cǎo', ['青草；草书', 'grass; cursive script'], 'phono-semantic', ['艹', '早'],
        ['上为两株嫩草象形「艹（艸）」，下「早」表声；本义为草本植物，也是汉字中数量极庞大的植物部首之源。', 'Top 艹 pictographs twin blades of grass; bottom 早 supplies the sound. 艹 heads hundreds of botanical and herbal characters.'],
        ['白居易“野火烧不尽，春风吹又生”赋予小草顽强生命力；书法中的「草书」则借草木随风舒展之态，形容行云流水的写意笔法。', 'Poet Bai Juyi praised grass for springing back after wildfire; in calligraphy, “grass script” (草书) captures its free, windswept fluidity.'],
        ['花', '茶', '苗', '书'],
        ['草长莺飞', 'cǎo zhǎng yīng fēi', '春草抽芽、黄莺飞舞的江南暮春明媚景致', 'Grass growing and orioles flying in vibrant spring']
      ),
      entry(
        '竹', 'zhú', ['竹子；竹简', 'bamboo'], 'pictograph', ['竹'],
        ['甲骨文活灵活现画出两根带有下垂竹叶的细长竹枝；作上偏旁时写成竹字头「⺮」，派生出笔、笛、简、笑等文化常用字。', 'Oracle Bone 竹 sketches two slender stalks with drooping leaves; as top radical ⺮ it appears in brush (笔), flute, and ancient book slips (简).'],
        ['在造纸术发明前，古人把文字写在「竹简」上；竹子中空有节、四季常青，位列“梅兰竹菊”四君子，象征虚心、气节与挺拔。', 'Before paper, Chinese classics were written on bound bamboo slips (竹简). Hollow inside yet jointed and upright, bamboo symbolizes humility and integrity.'],
        ['节', '笔', '松', '梅'],
        ['胸有成竹', 'xiōng yǒu chéng zhú', '画竹前心中已有完整竹影，喻做事胸有成竹、早有把握', 'Having a complete bamboo in mind before lifting the brush — well prepared']
      ),
      entry(
        '梅', 'méi', ['梅花；傲雪', 'plum blossom'], 'phono-semantic', ['木', '每'],
        ['从「木」表果木花树，右「每」表声并含“繁茂多花”之意。梅原产中国，既赏其清雅花姿，亦食青梅酿酒。', 'Wood radical 木 + phonetic 每. Native to China, plum trees are prized both for winter blossoms and tart fruit.'],
        ['梅花在严寒冰雪中凌寒独放，位居“岁寒三友”与“花中四君子”之首，是中国文化中不畏逆境、清香自持的精神图腾。', 'Blooming amidst snow when other plants sleep, the plum blossom heads China’s “Four Gentlemen” as an icon of quiet courage in adversity.'],
        ['雪', '松', '竹', '兰'],
        ['梅花香自苦寒来', 'méi huā xiāng zì kǔ hán lái', '梅花的清香历经严寒磨砺而成，励志名句', 'Plum blossom fragrance comes from enduring bitter winter cold']
      ),
      entry(
        '兰', 'lán', ['兰花；雅洁', 'orchid; elegance'], 'compound', ['丷', '三'],
        ['繁体「蘭」从草字头「艹」，下「闌」表声；特指生于深山幽谷、叶片修长、清香淡雅的中国春兰与蕙兰。', 'Traditional 蘭 pairs grass radical 艹 with phonetic 闌, referring to China’s fragrant woodland orchids.'],
        ['孔子盛赞“芝兰生于深林，不以无人而不芳”。兰花位列“四君子”，象征不慕浮华的淡泊品格与志同道合的挚友情谊（金兰之交）。', 'Confucius admired wild orchids for spreading fragrance even unseen — making 兰 an emblem of understated grace and devoted friendship (金兰).'],
        ['梅', '竹', '菊', '香'],
        ['义结金兰', 'yì jié jīn lán', '像黄金般坚固、兰花般芬芳的深厚结拜情谊', 'Sworn friends bound as firm as gold and fragrant as orchids']
      ),
      entry(
        '菊', 'jú', ['菊花；高洁', 'chrysanthemum'], 'phono-semantic', ['艹', '匊'],
        ['草字头「艹」表植物，下「匊」像双手捧米成团并表声，形象描绘菊花花瓣簇拥成球、重重叠叠的丰美花型。', 'Grass radical 艹 + 匊 (two hands cupping grains), evoking chrysanthemum petals clustered tightly into a full sphere.'],
        ['陶渊明“采菊东篱下，悠然见南山”使菊花成为隐逸淡泊的化身；农历九月初九重阳节，中国有赏菊、饮菊花茶、登高敬老的习俗。', 'Immortalized by poet Tao Yuanming, chrysanthemums bloom in crisp autumn and star in Double Ninth Festival (重阳节) chrysanthemum tea and mountain walks.'],
        ['秋', '兰', '梅', '茶'],
        ['秋菊傲霜', 'qiū jú ào shuāng', '秋日菊花无畏寒霜绽放，赞美坚贞不屈的品格', 'Autumn chrysanthemums braving the frost']
      ),
      entry(
        '松', 'sōng', ['松树；常青', 'pine tree; evergreen'], 'phono-semantic', ['木', '公'],
        ['从「木」表乔木，右「公」表声亦寓“百木之长、尊贵公爵”之意；枝干苍劲、针叶凌冬不落。', 'Tree radical 木 + 公 (phonetic, and playfully “duke among trees”) — a gnarled, evergreen conifer thriving on rocky peaks.'],
        ['黄山迎客松是中华好客精神的经典意象；松树寿命动辄数百年，与竹、梅并称「岁寒三友」，也常入画为长辈祝寿。', 'Mount Huangshan’s Welcoming Pine embodies hospitality, while pines’ centuries-long green needles symbolize longevity and steadfastness.'],
        ['竹', '梅', '寿', '山'],
        ['青松不老', 'qīng sōng bù lǎo', '如苍翠古松般常青不衰，祝愿青春常在或健康长寿', 'Evergreen and ageless like an ancient pine']
      ),
      entry(
        '禾', 'hé', ['禾苗；谷物', 'grain plant; cereal'], 'pictograph', ['禾'],
        ['甲骨文在「木」的顶端添上一撇弯曲下垂的沉甸甸谷穗，一眼便能区分普通树木「木」与低头成熟的庄稼「禾」。', 'Oracle Bone 禾 adds a drooping, heavy ear of grain atop 木 — instantly distinguishing grain crops from wild trees.'],
        ['作为农耕文明的核心母字，「禾」衍生出「和（人人有粮）」「秋（谷熟）」「年（背谷）」「香（稻米芬芳）」等一连串充满烟火气的汉字。', 'This agrarian root powers a whole family of warm cultural words: 和 (harmony), 秋 (autumn), 年 (year), and 香 (fragrance).'],
        ['木', '苗', '和', '农'],
        ['风调雨顺', 'fēng tiáo yǔ shùn', '风雨适时、五谷丰登的美好农耕祈愿', 'Favorable winds and timely rain for a rich harvest']
      ),
      entry(
        '苗', 'miáo', ['秧苗；希望', 'seedling; sprout'], 'compound', ['艹', '田'],
        ['上面是鲜嫩绿芽「艹」，下面是方整农田「田」——田间破土而出的幼苗，构字直白而充满生机。', 'Fresh green shoots (艹) rising straight out of a tilled field (田) — a clear, lively picture of new life.'],
        ['古人留下“揠苗助长”的经典寓言，提醒学习与成长必须尊重自然规律、循序渐进，切忌急功近利。', 'The famous Chinese fable “pulling up seedlings to help them grow” (揠苗助长) warns that real learning takes patience, never shortcuts.'],
        ['田', '禾', '草', '农'],
        ['揠苗助长', 'yà miáo zhù zhǎng', '强行拔高秧苗反而使其枯死，比喻急于求成违背规律', 'Pulling up shoots to make them grow — rushing ruins growth']
      ),
      entry(
        '荷', 'hé', ['荷花；莲荷', 'lotus'], 'phono-semantic', ['艹', '何'],
        ['草字头「艹」表植物，下「何」表声；夏日水面亭亭玉立的荷花与圆润荷叶，为中国古典园林增添清凉诗意。', 'Plant radical 艹 + phonetic 何, naming the summer lotus rising gracefully above tranquil ponds.'],
        ['宋代周敦颐《爱莲说》赞其“出淤泥而不染，濯清涟而不妖”，荷花因此成为君子洁身自好、品格清廉的象征；且因“荷”与“和”同音，常寓和美。', 'Celebrated for “rising from mud unstained” (出淤泥而不染), the lotus symbolizes moral purity; since 荷 sounds like 和, it also stands for harmony.'],
        ['花', '水', '和', '清'],
        ['出淤泥而不染', 'chū yū ní ér bù rǎn', '生于污泥却洁净无瑕，比喻身处复杂环境仍守高洁品格', 'Rising pure and unstained from the mud']
      ),
    ],
  },
];
