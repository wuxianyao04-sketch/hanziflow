// Realm 1 Expansion: 天地与自然 (+2 Galleries × 16 Curated Characters = 32 Characters)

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

export const NATURE_GALLERIES_EXTRA = [
  {
    id: 'gallery-seasons-flora',
    realm: 'nature',
    coverChar: '桃',
    accentColor: '#A83324',
    title: bi('百果嘉木与时令物候', 'Orchards, Willows & Seasonal Signs'),
    subtitle: bi('桃李芬芳、折柳送别、白露秋霜与长虹朝霞——古人读懂四季轮转的诗意密码', 'Peach blossoms, parting willows, autumn frost, and rainbows — nature’s seasonal cues in Chinese poetry'),
    curatorialNote: bi(
      '在二十四节气与唐诗宋词中，一棵柳树、一枝桂花、一滴朝露都自带情感温度。「桃李」象征师恩满门，「折柳」承载古道送别的依依不舍，「白露」「霜降」则直接成为节气之名。这卷展厅带您读懂刻在汉字里的中华物候美学。',
      'Across China’s 24 Solar Terms and classical verse, every tree and weather shift carries emotional resonance: peaches and plums honor teachers (桃李), breaking a willow branch bids travelers farewell (折柳), and dew and frost name entire seasons.'
    ),
    entries: [
      entry(
        '桃', 'táo', ['桃花；寿桃', 'peach; peach blossom'], 'phono-semantic', ['木', '兆'],
        ['从「木」表果木，右「兆」表声亦含“繁多盛开”之意；中国是桃树的原产地，已有三千余年栽培史。', 'Tree radical 木 + phonetic 兆. Native to China for over 3,000 years, the peach tree blooms brilliantly every spring.'],
        ['陶渊明《桃花源记》塑造了中国人心中最美的「世外桃源」；民俗中仙桃象征健康长寿，长辈祝寿常吃「寿桃」，春节古俗亦挂「桃符」驱邪祈福。', 'Tao Yuanming’s “Peach Blossom Spring” (世外桃源) is China’s Shangri-La; peaches also symbolize longevity (寿桃) and inspired New Year couplets (桃符).'],
        ['李', '花', '春', '寿'],
        ['世外桃源', 'shì wài táo yuán', '远离尘嚣、宁静祥和的理想家园', 'Peach Blossom Spring — an idyllic haven of peace']
      ),
      entry(
        '李', 'lǐ', ['李子；桃李', 'plum; surname Li'], 'compound', ['木', '子'],
        ['上为「木」，下为「子（果实）」——木下结满累累果实，既是最常见的大姓之一，也是早春盛开的清雅果树。', 'Tree (木) over child/fruit (子) — a fruit-laden tree, and today one of the world’s most common surnames!'],
        ['成语「桃李满天下」用春风中竞相盛放的桃树与李树比喻老师培养的优秀学生遍布四海；诗仙「李白」亦姓李。', '“Peaches and plums filling the world” (桃李满天下) honors a beloved teacher whose students thrive everywhere — and Tang poet Li Bai shares this surname.'],
        ['桃', '果', '师', '木'],
        ['桃李满天下', 'táo lǐ mǎn tiān xià', '赞美良师教导有方，培养出的学生遍布各地', 'Students blooming everywhere like peaches and plums']
      ),
      entry(
        '梨', 'lí', ['梨子；梨园', 'pear; opera troupe'], 'phono-semantic', ['利', '木'],
        ['下为「木」表果木，上「利」表声；清甜多汁的白梨在中国传统饮食中既是秋季润肺佳果，也藏着一段温情礼俗。', 'Wood radical 木 below + phonetic 利 above — crisp autumn pears prized for soothing the throat in traditional wellness.'],
        ['“孔融让梨”是家喻户晓的谦让美德故事；此外唐玄宗曾在皇家「梨园」排演乐舞，中国传统戏曲界至今仍雅称「梨园」！', 'Young Kong Rong yielding the bigger pear teaches modesty — and because Emperor Xuanzong trained musicians in a Pear Garden (梨园), Chinese opera is still called “Liyuan”!'],
        ['桃', '果', '戏', '谦'],
        ['孔融让梨', 'kǒng róng ràng lí', '年幼的孔融把大梨让给哥哥，成为谦让友爱的典范', 'Kong Rong yields the larger pear — timeless courtesy']
      ),
      entry(
        '枣', 'zǎo', ['红枣；枣树', 'jujube; Chinese red date'], 'compound', ['朿', '朿'],
        ['由两个「朿（带刺的树）」上下重叠而成（古写作「棗」），直观描绘枝干多刺、秋日挂满红果的枣树。', 'Originally two thorny trees (朿) stacked vertically — capturing the spiky branches of the autumn jujube tree.'],
        ['红枣甘甜温补，是腊八粥、粽子与养生茶的灵魂食材；婚礼上常将红枣与花生、桂圆、莲子同放，借谐音祝福新人「早生贵子」。', 'Sweet red jujubes enrich tea and festive congee; at weddings, 枣 (zǎo) puns with 早 (“early”) to bless newlyweds with joy and family.'],
        ['甜', '果', '茶', '喜'],
        ['囫囵吞枣', 'hú lún tūn zǎo', '不加咀嚼整个吞下红枣，比喻学习不加思考、一知半解', 'Swallowing a jujube whole — learning without digesting']
      ),
      entry(
        '瓜', 'guā', ['瓜果；甜瓜', 'melon; gourd'], 'pictograph', ['瓜'],
        ['甲骨文与小篆生动画出两根弯曲缠绕的藤蔓之间，垂挂着一枚圆润饱满的大瓜果！', 'Ancient 瓜 sketched a plump melon hanging snugly between two curling vine tendrils!'],
        ['中国古代农书称瓜类绵延多籽，成语「瓜瓞绵绵」常用于祝福家族繁荣绵长；现代中文网络流行语「吃瓜」则风趣地形容轻松围观趣闻。', 'Vines heavy with melons symbolize thriving continuity — while modern Chinese slang playfully calls watching lighthearted drama “eating melon” (吃瓜)!'],
        ['果', '豆', '田', '夏'],
        ['种瓜得瓜', 'zhòng guā dé guā', '种下什么就收获什么，说明付出与回报的自然因果', 'Plant melons and reap melons — you reap what you sow']
      ),
      entry(
        '豆', 'dòu', ['豆类；高足礼器', 'bean; ancient stemmed vessel'], 'pictograph', ['一', '口', '丷'],
        ['甲骨文的「豆」原本并不是大豆，而是一件有着圆盘、高柄与底座的古代盛食物礼器！后来才借指颗粒饱满的豆类作物。', 'Surprise! Oracle Bone 豆 was originally a stemmed ritual serving platter — only later borrowed to name beans and soybeans!'],
        ['中国人用黄豆发明了「豆腐」「豆浆」「酱油」，成为享誉世界的东方植物蛋白瑰宝；唐诗“红豆生南国”更把红豆化作相思信物。', 'China transformed soybeans into tofu (豆腐), soy milk, and soy sauce — while Wang Wei’s poem turned red beans (红豆) into a symbol of longing.'],
        ['米', '食', '礼', '思'],
        ['青梅竹马', 'qīng méi zhú mǎ', '两小无猜的童年挚友，与红豆相思共构古典纯真情意', 'Childhood sweethearts growing up in innocence']
      ),
      entry(
        '麦', 'mài', ['小麦；麦浪', 'wheat; barley'], 'pictograph', ['丰', '夂'],
        ['繁体「麥」上为迎风摇曳的麦穗「來」，下为「夂（行来）」——古人传说是远方传入中原的嘉谷，故名“来麦”。', 'Traditional 麥 paired bearded wheat stalks over “arriving” — recalling how wheat traveled along ancient Eurasian routes into China!'],
        ['中国饮食素有“南米北麦”格局：北方以小麦面粉幻化出饺子、拉面、馒头、煎饼等千变万化的面食艺术，二十四节气中更有「小满」「芒种」与之呼应。', 'China’s food map pairs “southern rice” with “northern wheat” — wheat flour fuels dumplings, hand-pulled noodles, and steamed buns across northern China.'],
        ['米', '禾', '农', '丰'],
        ['麦穗两岐', 'mài suì liǎng qí', '一株麦秆长出两只饱满麦穗，古代视作丰年祥瑞', 'Two full ears on one wheat stalk — an omen of plenty']
      ),
      entry(
        '桑', 'sāng', ['桑树；桑梓', 'mulberry tree; homeland'], 'compound', ['又', '木'],
        ['上部三个「又（三只巧手）」，下部一棵「木」——人们伸出双手采摘满树嫩绿桑叶喂蚕，画面感扑面而来！', 'Three nimble hands (又 × 3) reaching into a tree (木) — harvesting tender mulberry leaves to feed silkworms!'],
        ['古代农家房前屋后常种桑树与梓树，因此「桑梓」成为故乡的雅称；“采桑织丝”更是丝绸文明与田园诗画最经典的温柔注脚。', 'Villages planted mulberry (桑) and catalpa (梓) around homes, making 桑梓 a poetic name for one’s beloved hometown!'],
        ['丝', '木', '乡', '田'],
        ['沧海桑田', 'cāng hǎi sāng tián', '大海变为桑田，比喻岁月沧桑与世界巨变', 'Seas turning into mulberry fields — vast transformation']
      ),
      entry(
        '麻', 'má', ['苎麻；麻布；芝麻', 'hemp; linen; sesame'], 'compound', ['广', '林'],
        ['广字头「广（敞棚屋檐）」下晾晒着成束剥开的「林（两株麻茎）」——生动记录了古人在屋檐下沤麻剥纤维织布的工艺！', 'Shelter roof (广) shading bundles of split plant stalks (林) — an ancient workshop drying hemp fibers to weave linen!'],
        ['在棉花普及之前，“丝麻”撑起了中国人几千年的衣裳（贵族穿丝、平民穿麻布）；现代饮食中「麻辣」（花椒之麻配辣椒之辣）更是川菜享誉全球的味觉名片。', 'Before cotton, hemp linen clothed everyday China. Today, 麻辣 (tingling Sichuan peppercorn + chili) is one of Chinese cuisine’s most iconic flavors!'],
        ['丝', '衣', '林', '味'],
        ['快刀斩乱麻', 'kuài dāo zhǎn luàn má', '用锋利快刀利落斩断纠缠麻团，喻果断解决复杂难题', 'Cutting tangled hemp with a sharp blade — decisive action']
      ),
      entry(
        '桂', 'guì', ['桂花；折桂', 'osmanthus; laurel'], 'phono-semantic', ['木', '圭'],
        ['从「木」表常绿香木，右「圭（古代双玉礼器）」表声亦显清贵；金秋八月细密小花绽放，十里飘香。', 'Wood radical 木 + phonetic 圭 (a ceremonial jade tablet) — evergreen trees bursting with sweet golden blossoms every autumn.'],
        ['中秋神话中月宫长着一棵高大「月桂树」，于是赏月饮桂花酒、吃桂花糕成为秋日雅俗；科举夺魁亦雅称「蟾宫折桂」。', 'Legend places an osmanthus tree on the moon, linking osmanthus tea and cakes with Mid-Autumn Festival; winning top honors is called “plucking the osmanthus” (折桂).'],
        ['月', '秋', '香', '酒'],
        ['蟾宫折桂', 'chán gōng zhé guì', '传说登上月宫采折桂枝，比喻考试金榜题名、大获成功', 'Plucking osmanthus in the Moon Palace — top academic honor']
      ),
      entry(
        '柳', 'liǔ', ['柳树；折柳', 'willow tree'], 'phono-semantic', ['木', '卯'],
        ['从「木」表树木，右「卯」表声；垂柳依依临水而立，早春最先吐出鹅黄嫩芽，报知春归。', 'Wood radical 木 + phonetic 卯 — graceful weeping willows dipping emerald branches into spring ponds and rivers.'],
        ['「柳」与「留（挽留）」谐音！自汉唐起，亲友长亭送别时常折下一枝柳条相赠，表达不舍挽留之情，化作中国古典诗词最动人的「折柳送别」意象。', 'Because 柳 (liǔ) puns with 留 (“stay”), ancient friends snapped a willow twig at farewells to say “I wish you could stay” — a beloved motif in Tang poetry!'],
        ['木', '春', '桥', '离'],
        ['柳暗花明', 'liǔ àn huā míng', '穿过深绿柳荫忽见鲜花盛开，喻困境中迎来转机希望', 'Dark willows open onto bright flowers — light after hardship']
      ),
      entry(
        '莲', 'lián', ['莲花；莲子', 'lotus blossom; lotus seed'], 'phono-semantic', ['艹', '连'],
        ['草字头「艹」表水生植物，下「连」表声兼喻花果相连（莲蓬满载莲子）；与「荷」同指夏日清莲，尤重花实之韵。', 'Plant radical 艹 + 连 (phonetic, and “linked/continuous” like lotus seeds nestled inside one pod).'],
        ['莲子与藕丝在民俗中象征“连生贵子”“藕断丝连”；在东方美学与佛教艺术中，莲台更是清净、觉悟与和平的象征。', 'Lotus seeds symbolize continuity, while the lotus throne in Eastern art and architecture stands for clarity, calm, and awakening.'],
        ['荷', '花', '水', '清'],
        ['步步生莲', 'bù bù shēng lián', '形容女子步履轻盈曼妙，或清雅高洁之姿', 'Lotuses blooming beneath every graceful step']
      ),
      entry(
        '露', 'lù', ['露水；白露', 'dew; reveal'], 'phono-semantic', ['雨', '路'],
        ['雨字头「雨」表水汽凝结，下「路」表声——清晨凝结在路旁草叶尖上的晶莹水珠即是「露」。', 'Rain radical 雨 + phonetic 路 — glistening morning dew beads resting on roadside grass and leaves.'],
        ['二十四节气中有「白露」「寒露」两节，精准刻画秋夜渐凉、水汽凝露的细微变化；“白露为霜”更出自《诗经·蒹葭》千古名篇。', 'Two of the 24 Solar Terms — White Dew (白露) and Cold Dew (寒露) — track autumn’s cooling nights down to the droplet.'],
        ['雨', '霜', '秋', '草'],
        ['白露为霜', 'bái lù wéi shuāng', '出自《诗经》，描绘深秋清露凝霜的朦胧诗境', 'White dew turning to frost — lyrical verse from the Book of Songs']
      ),
      entry(
        '霜', 'shuāng', ['秋霜；风霜', 'frost'], 'phono-semantic', ['雨', '相'],
        ['雨字头「雨」表自然气象，下「相」表声；深秋凌晨气温降至冰点，近地水汽凝成洁白薄晶体即为「霜」。', 'Rain/weather radical 雨 + phonetic 相 — crisp white frost dusting autumn rooftops and maple leaves at dawn.'],
        ['李白名句“床前明月光，疑是地上霜”几乎是每个中文学习者会背的第一首唐诗；“霜叶红于二月花”更赞美经霜枫叶愈发绚烂。', 'Li Bai’s “Before my bed a pool of moonlight — I thought it was frost on the ground” is often the very first Chinese poem learners memorize!'],
        ['露', '雪', '月', '秋'],
        ['傲雪凌霜', 'ào xuě líng shuāng', '无畏严霜白雪挺立绽放，赞美坚强不屈的品格', 'Standing proud against frost and snow']
      ),
      entry(
        '虹', 'hóng', ['彩虹；长虹', 'rainbow'], 'phono-semantic', ['虫', '工'],
        ['左为「虫（古指龙蛇灵物）」，右「工」表声亦像横跨天地之桥！古人想象雨后天边弯弓般绚丽的彩虹，是一条俯身饮水的神龙！', 'Creature radical 虫 (ancient dragon/serpent) + phonetic 工: ancient Chinese imagined the rainbow as a luminous sky-dragon arching down to drink after rain!'],
        ['正因这份瑰丽想象，「虹」带虫字旁！成语「气贯长虹」形容豪情如彩虹直冲云霄，现代拱桥亦常被诗意赞为「长虹卧波」。', 'That mythical “sky dragon” explains why rainbow carries the 虫 radical! Today, sweeping stone bridges are poetically called “rainbows resting on waves.”'],
        ['雨', '云', '龙', '桥'],
        ['气贯长虹', 'qì guàn cháng hóng', '精神浩然正气如彩虹贯通长空，形容志向宏伟', 'Spirit soaring high enough to pierce a rainbow']
      ),
      entry(
        '霞', 'xiá', ['朝霞；晚霞', 'rosy clouds; sunset glow'], 'phono-semantic', ['雨', '叚'],
        ['雨字头「雨」表天象云气，下「叚」表声兼有红色远光之意——日出日落时被阳光染成绯红金紫的漫天云彩即为「霞」。', 'Weather radical 雨 + phonetic 叚 — clouds brushed crimson and gold at sunrise (朝霞) and sunset (晚霞).'],
        ['王勃千古绝句“落霞与孤鹜齐飞，秋水共长天一色”令「霞」成为中国古典色彩美学巅峰；明代大旅行家「徐霞客」亦以霞为号。', 'Poet Wang Bo’s “Sunset clouds fly beside a lone wild duck” made 霞 an icon of Chinese color aesthetics — and explorer Xu Xiake named himself “Guest of the Rosy Clouds.”'],
        ['云', '日', '红', '彩'],
        ['落霞孤鹜', 'luò xiá gū wù', '出自《滕王阁序》，描绘江天晚霞开阔壮美的绝世画境', 'Sunset glow and lone wild duck — breathtaking autumn horizon']
      ),
    ],
  },

  {
    id: 'gallery-geography-history',
    realm: 'nature',
    coverChar: '江',
    accentColor: '#264573',
    title: bi('神州江山与朝代文脉', 'Rivers, Peaks & Dynastic Heritage'),
    subtitle: bi('从江河湖海到秦汉唐宋，一卷汉字勾勒中华地理格局与三千年文明脉络', 'From the Yangtze and Five Peaks to Qin, Han, Tang & Song — China’s geography and history in 16 characters'),
    curatorialNote: bi(
      '读懂中国历史与武侠文化，离不开山川地理与朝代名号：古人称长江为「江」、黄河为「河」，称山川之外的民间自由天地为「江湖」；而「周、秦、汉、唐、宋」不仅串联起朝代更迭，至今仍活在「汉语」「汉服」「唐人街」「宋瓷」等日常词中。',
      'Chinese geography and history live right inside everyday vocabulary: 江湖 (“rivers and lakes”) names the romantic world of martial arts, while 周, 秦, 汉, 唐, and 宋 still shine in 汉语 (Chinese language), 唐人街 (Chinatown), and Song porcelain.'
    ),
    entries: [
      entry(
        '江', 'jiāng', ['长江；江山', 'great river; Yangtze'], 'phono-semantic', ['氵', '工'],
        ['三点水「氵」表滔滔大水，右「工」表声；上古汉语中「江」专指亚洲第一长河——长江，与专指黄河的「河」遥相呼应。', 'Water radical 氵 + phonetic 工. In antiquity, 江 specifically named the mighty Yangtze River, mirroring 河 for the Yellow River.'],
        ['中文里「江山」代指壮丽国土，「江南」（长江下游南岸）则因小桥流水、才子佳人与丝茶繁盛，成为东方温柔诗意生活的代名词。', '江山 (“rivers and mountains”) means the realm, while 江南 (Jiangnan, south of the Yangtze) evokes misty water towns, silk, and scholarly grace.'],
        ['河', '湖', '山', '水'],
        ['江山如画', 'jiāng shān rú huà', '祖国大好河山秀丽壮阔，宛如一幅丹青长卷', 'Rivers and mountains as splendid as a painted scroll']
      ),
      entry(
        '湖', 'hú', ['湖泊；江湖', 'lake; jianghu'], 'phono-semantic', ['氵', '胡'],
        ['三点水「氵」表宽阔水域，右「胡」表声；杭州西湖、洞庭湖与太湖自古便是文人泛舟赋诗的胜地。', 'Water radical 氵 + phonetic 胡 — naming serene inland waters like Hangzhou’s West Lake and Lake Tai.'],
        ['外国人看中国武侠电影必遇的神奇词汇就是「江湖」（字面：江河与湖泊）！它源于庄子“相忘于江湖”，指远离朝堂束缚、凭侠义与本事闯荡的自由人间。', 'Every fan of Chinese martial-arts cinema meets 江湖 (“rivers and lakes”) — a poetic realm beyond official courts where wanderers live by honor and skill!'],
        ['江', '水', '海', '武'],
        ['五湖四海', 'wǔ hú sì hǎi', '指全国各地乃至世界各地，体现宽广包容胸怀', 'Five lakes and four seas — people from every corner of the world']
      ),
      entry(
        '海', 'hǎi', ['大海；海量', 'sea; ocean; vast'], 'phono-semantic', ['氵', '每'],
        ['三点水「氵」表水域，右「每」既表声又含深邃广博、孕育万物之意——百川归聚、深广无涯即是「海」。', 'Water radical 氵 + phonetic 每 (also echoing depth and abundance) — where all rivers meet in vast expanse.'],
        ['成语「海纳百川」以大海包容千条江河比喻胸怀宽广、兼收并蓄；“海上生明月，天涯共此时”更寄托跨越重洋的思念。', '“The sea embraces a hundred rivers” (海纳百川) is China’s signature metaphor for open-mindedness and welcoming diverse ideas.'],
        ['水', '江', '湖', '船'],
        ['海纳百川', 'hǎi nà bǎi chuān', '大海容纳百条河流，赞美博大包容的格局与气度', 'The ocean receives a hundred rivers — boundless openness']
      ),
      entry(
        '岳', 'yuè', ['五岳；高山', 'lofty sacred mountain'], 'compound', ['丘', '山'],
        ['上为高土坡「丘」，下为群峰「山」——巍峨高耸、俯瞰众山的雄伟名山即为「岳」（繁体写作「嶽」）。', 'Hill/mound (丘) stacked atop mountain (山) — towering peaks rising above all surrounding ranges.'],
        ['中国自古尊崇「五岳」（东岳泰山、西岳华山、南岳衡山、北岳恒山、中岳嵩山），其中泰山更是古人祈愿国泰民安的精神圣山；妻子父母亦尊称「岳父岳母」。', 'China’s “Five Great Mountains” (五岳) — led by Mount Tai — are cultural landmarks of endurance; by respectful extension, one’s father-in-law is called 岳父!'],
        ['山', '峰', '岭', '松'],
        ['五岳独尊', 'wǔ yuè dú zūn', '赞誉东岳泰山气势雄浑，位列五岳之首', 'Mount Tai reigning supreme among the Five Great Mountains']
      ),
      entry(
        '岭', 'lǐng', ['山岭；秦岭', 'mountain ridge; pass'], 'phono-semantic', ['山', '令'],
        ['从「山」表山势，右「令」表声；本义指顶部有古道可行走翻越的连绵高大山脊。', 'Mountain radical 山 + phonetic 令 — a high ridge crossed by ancient mountain passes.'],
        ['横贯中国中部的「秦岭」是划分中国南北气候与稻麦饮食的天然地理界线；苏轼诗句“横看成岭侧成峰”更道出换角度看世界的哲理。', 'The Qinling Mountains (秦岭) naturally divide China’s northern wheat and southern rice regions; Su Shi’s verse “a ridge from the front, a peak from the side” teaches perspective.'],
        ['山', '峰', '岳', '路'],
        ['崇山峻岭', 'chóng shān jùn lǐng', '层峦叠嶂、高大险峻的连绵群山', 'Lofty mountains and steep ridges']
      ),
      entry(
        '峰', 'fēng', ['山峰；巅峰', 'peak; summit'], 'phono-semantic', ['山', '夆'],
        ['山字旁「山」表山岳，右「夆」表声；特指拔地而起、尖耸入云的山顶，引申为人生或艺术的最高境界「巅峰」「高峰」。', 'Mountain radical 山 + phonetic 夆 — a sharp summit piercing the clouds, metaphorically the pinnacle of mastery (巅峰).'],
        ['“会当凌绝顶，一览众山小”与「登峰造极」都寄托着中国人敢于攀登高峰、精益求精的进取精神。', 'Du Fu’s dream of standing on the highest summit and “reaching the peak” (登峰造极) express the timeless drive for excellence.'],
        ['山', '岳', '岭', '云'],
        ['登峰造极', 'dēng fēng zào jí', '攀登到山峰最高处，比喻学问或技艺达到炉火纯青的巅峰', 'Scaling the very summit — pinnacle of mastery']
      ),
      entry(
        '溪', 'xī', ['溪流；山溪', 'mountain brook; creek'], 'phono-semantic', ['氵', '奚'],
        ['三点水「氵」表清流，右「奚」表声；专指山谷石间淙淙流淌的清浅小河，是山水画与田园诗中最灵动的景致。', 'Water radical 氵 + phonetic 奚 — a clear, babbling brook winding through mountain valleys.'],
        ['“明月松间照，清泉石上流”般的山溪意境代表中国文人向往的清幽慢生活；“不积小流，无以成江海”更借小溪喻积累。', 'Babbling mountain creeks anchor serene ink landscapes — and remind us that mighty oceans grow from humble streams.'],
        ['水', '泉', '山', '河'],
        ['溪水潺潺', 'xī shuǐ chán chán', '山间清溪轻柔流淌的悦耳声韵与清新画面', 'Clear mountain creek murmuring softly']
      ),
      entry(
        '京', 'jīng', ['京城；北京', 'capital city; Beijing'], 'pictograph', ['亠', '口', '小'],
        ['甲骨文画着一座矗立在人工高土台上的宏伟高大建筑，本义为“高大丘台”，因古代王都多建于高地，遂成为「京城」「北京」「南京」。', 'Oracle Bone 京 sketched a grand tower built atop an elevated terrace — hence “capital city”, naming Beijing (北京, Northern Capital) and Nanjing (南京).'],
        ['作为文化地标，「京」孕育出国粹「京剧」、韵味十足的「京腔」以及故宫、天坛、颐和园等世界遗产建筑群。', 'Beyond Beijing, 京 names Peking Opera (京剧) and echoes across East Asia in Tokyo (东京) and Kyoto (京都)!'],
        ['城', '宫', '国', '戏'],
        ['京韵国粹', 'jīng yùn guó cuì', '以京剧与传统京味文化为代表的中华艺术瑰宝', 'Capital melodies and national artistic heritage']
      ),
      entry(
        '州', 'zhōu', ['九州；神州', 'prefecture; Nine Provinces'], 'pictograph', ['川', '丶'],
        ['甲骨文在蜿蜒流淌的江河「川」中点出几块露出水面的高爽陆地（沙洲），先民傍水而居形成聚落，后演变为行政区划「州」。', 'Oracle Bone 州 dotted dry islands amid flowing rivers (川) — fertile riverbanks where early settlements grew into provinces.'],
        ['传说大禹治水后将天下划为「九州」，因此「九州」「神州」成为中华大地充满诗意的历史雅称；杭州、苏州、广州等名城皆带此字。', 'Legend says Yu the Great divided ancient China into Nine Provinces (九州 / 神州). Famous cities like Hangzhou (杭州) and Suzhou (苏州) keep this ancient root alive.'],
        ['川', '江', '城', '国'],
        ['神州大地', 'shén zhōu dà dì', '对广袤壮美中华大地的深情雅称', 'The vast and storied land of China']
      ),
      entry(
        '秦', 'qín', ['秦朝；秦岭', 'Qin Dynasty'], 'phono-semantic', ['春', '禾'],
        ['古文字由双手持杵舂捣与丰美庄稼「禾」组成，本指关中盛产良谷的沃土，后成为中国历史上首个大一统王朝「秦朝」之名！', 'Ancient 秦 combined hands threshing rich grain (禾) — naming the fertile Guanzhong homeland of China’s first unified empire!'],
        ['公元前 221 年秦始皇统一六国，推行“书同文（小篆）、车同轨、统一度量衡”并连接万里长城；西方语言中“China”一词的主流考据也认为源自「秦（Qin）」！', 'In 221 BCE, the Qin unified China, standardized writing (Small Seal) and weights, linked the Great Wall, and — according to leading scholarship — gave the world the name “China”!'],
        ['汉', '城', '书', '周'],
        ['秦砖汉瓦', 'qín zhuān hàn wǎ', '泛指秦汉时期古朴精美的建筑构件与灿烂历史遗存', 'Qin bricks and Han tiles — enduring relics of classical China']
      ),
      entry(
        '汉', 'hàn', ['汉朝；汉语；汉字', 'Han Dynasty; Chinese language'], 'phono-semantic', ['氵', '又'],
        ['繁体「漢」从三点水「氵」，本义是流经陕西湖北的「汉水（汉江）」；刘邦曾受封汉王，建立强盛的「汉朝」，由此光耀千古。', 'Water radical 氵 originally named the Han River — where founder Liu Bang began the brilliant Han Dynasty (202 BCE – 220 CE).'],
        ['汉朝长达四百年，开辟丝绸之路、奠定文化认同，今天全世界的「汉语」「汉字」「汉族」「汉服」皆因汉代辉煌而得名！', 'Four centuries of Han brilliance opened the Silk Road and shaped Chinese identity — giving us 汉字 (Hanzi), 汉语 (Chinese language), and 汉服 (Hanfu robes)!'],
        ['唐', '秦', '字', '语'],
        ['星汉灿烂', 'xīng hàn càn làn', '曹操名句，“星汉”即银河，形容星空璀璨或文明辉煌', 'The Milky Way gleaming brilliantly across the sky']
      ),
      entry(
        '唐', 'táng', ['唐朝；唐诗；唐人街', 'Tang Dynasty; Tang poetry'], 'phono-semantic', ['广', '口'],
        ['古文字从「口」与「庚」声，原为上古部族与古国名；公元 618 年建立的「唐朝」开放包容、万国来朝，成为中华文明最璀璨的黄金时代。', 'An ancient realm name immortalized by the Tang Dynasty (618–907 CE) — China’s cosmopolitan golden age of poetry, art, and Silk Road exchange.'],
        ['因盛唐国际声望远播海外，世界各地的华人社区至今仍温暖地称作「唐人街（Chinatown）」，而「唐诗」「唐三彩」更是世界文化明珠。', 'Tang China was so famed abroad that Chinatowns worldwide are still called 唐人街 (“Streets of the Tang People”), and Tang poetry remains timeless!'],
        ['汉', '宋', '诗', '瓷'],
        ['盛唐气象', 'shèng táng qì xiàng', '形容唐代开放自信、恢宏烂漫的文化与艺术风貌', 'The open, radiant spirit of the High Tang']
      ),
      entry(
        '宋', 'sòng', ['宋朝；宋词；宋体', 'Song Dynasty; Song aesthetics'], 'compound', ['宀', '木'],
        ['屋顶「宀」下立着挺拔栋梁之「木」，本义为古代木构居所与周代宋国名，后因文治昌盛、美学雅致绝伦的「宋朝」蜚声世界。', 'Roof (宀) over timber (木) — originally a stately timber dwelling, made famous by the refined Song Dynasty (960–1279 CE).'],
        ['宋代诞生了活字印刷、指南针航海、青瓷名窑与婉约豪放的「宋词」；今天电脑排版最经典的衬线中文字体「宋体」亦源出宋代雕版印刷！', 'Song China gifted the world movable-type printing, magnetic compasses, celadon porcelain, ci lyrics — and even “Songti” (宋体), the classic Chinese serif font!'],
        ['唐', '词', '瓷', '纸'],
        ['风雅宋韵', 'fēng yǎ sòng yùn', '宋代文人点茶插花、清雅克制的东方极简美学气韵', 'The refined, minimalist elegance of Song culture']
      ),
      entry(
        '周', 'zhōu', ['周朝；周全；周期', 'Zhou Dynasty; complete; cycle'], 'pictograph', ['冂', '吉'],
        ['甲骨文画着一块方整田地里密密麻麻种满庄稼，本义为“稠密、周全”，后为确立礼乐制度长达八百年的「周朝」之名！', 'Oracle Bone 周 sketched a neat field densely planted with crops (“thorough/complete”) — naming the 800-year Zhou Dynasty that founded Chinese ritual and music!'],
        ['西周铸造的青铜器铭文（金文）是汉字演变的重要里程碑；《周易（易经）》与礼乐文化更深刻奠定了中华文明数千年的精神基石。', 'Zhou bronze inscriptions mark a vital chapter of Hanzi evolution, and the Book of Changes (《周易》) shaped Chinese philosophy for millennia.'],
        ['礼', '鼎', '钟', '史'],
        ['周而复始', 'zhōu ér fù shǐ', '循环往复、生生不息，呼应东方自然循环时间观', 'Completing the cycle and beginning anew']
      ),
      entry(
        '史', 'shǐ', ['历史；史官', 'history; historian'], 'compound', ['中', '又'],
        ['甲骨文画着一只右手「又」高举着一块刻字竹板或计数简册「中」——古代专职记录国政大事的官吏即是「史」，后引申为「历史」。', 'Oracle Bone 史 drew a right hand (又) holding up a tally board or bamboo record — literally the ancient court scribe recording history!'],
        ['中国拥有绵延三千年从未中断的修史传统，司马迁《史记》更被鲁迅誉为“史家之绝唱，无韵之离骚”，教会后人以史为鉴、温故知新。', 'China keeps an unbroken 3,000-year historical record, crowned by Sima Qian’s Records of the Grand Historian (《史记》) — teaching humanity to learn from the past.'],
        ['古', '书', '文', '镜'],
        ['以史为鉴', 'yǐ shǐ wéi jiàn', '把历史兴衰当作明镜，汲取智慧、启迪未来', 'Taking history as a mirror to guide the future']
      ),
      entry(
        '古', 'gǔ', ['古代；古人；古今', 'ancient; antiquity'], 'compound', ['十', '口'],
        ['上为「十（代代相传）」，下为「口（口耳相传）」——东汉《说文解字》巧解：“从十口，识前言者也”，历经十代口耳相传的往事即是「古」！', 'Ten (十) over mouth (口): Shuowen Jiezi explains it memorably as “stories passed down through ten generations of mouths” — antiquity!'],
        ['中国人极重「古今」对话：称赞传统韵味说「古色古香」，鼓励学习方法说「温故知新」「博古通今」，从传统中汲取面向未来的灵感。', 'Chinese loves bridging past and present: “warm up the old to understand the new” (温故知新) and “learned in antiquity, fluent in today” (博古通今).'],
        ['史', '文', '琴', '诗'],
        ['博古通今', 'bó gǔ tōng jīn', '既通晓古代历史典籍，又洞悉当代社会新知', 'Well-versed in antiquity and fluent in the modern world']
      ),
    ],
  },
];
