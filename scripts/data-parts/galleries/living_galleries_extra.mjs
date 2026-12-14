// Realm 2 Expansion: 衣食与器物 (+2 Galleries × 16 Curated Characters = 32 Characters)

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

export const LIVING_GALLERIES_EXTRA = [
  {
    id: 'gallery-colors-elements',
    realm: 'living',
    coverChar: '青',
    accentColor: '#1F4E43',
    title: bi('中国传统色与金石五行', 'Traditional Colors & Five Elements'),
    subtitle: bi('朱红、天青、素白、玄黑与金银铜铁——藏在矿物、草木与丝绸里的东方色彩观', 'Cinnabar red, celadon qing, pure silk white, bronze & gold — China’s color palette from minerals and silk'),
    curatorialNote: bi(
      '为什么中文里「红、绿、紫、素」都带绞丝旁「纟」？因为古人通过草木浸染丝帛来命名色彩！而「青」既指春天草木之绿、晴空碧水之蓝，又指墨黑乌发，与中国哲学「青赤黄白黑」五正色及五行方位深深相连。',
      'Why do 红 (red), 绿 (green), 紫 (purple), and 素 (plain white) all carry the silk radical 纟? Because ancient China named hues by dyeing silk! Alongside 金银铜铁 (metals) and China’s Five Orthodox Colors (青赤黄白黑), these characters reveal an entire aesthetic universe.'
    ),
    entries: [
      entry(
        '红', 'hóng', ['红色；喜庆；红火', 'red; crimson; festive'], 'phono-semantic', ['纟', '工'],
        ['绞丝旁「纟」表染丝织物，右「工」表声；上古本指浅粉红丝帛，后来取代「赤」「朱」成为最核心的中华喜庆之色。', 'Silk radical 纟 + phonetic 工 — originally pale rosy silk, later becoming China’s universal character for vibrant red.'],
        ['红灯笼、红春联、结婚红嫁衣、压岁「红包」——在中华文化中，红色绝非危险警示，而是热烈、团圆、吉祥与兴旺的生命色彩！', 'Red lanterns, wedding robes, New Year couplets, and red envelopes (红包): in Chinese culture, red radiates joy, warmth, and good fortune rather than danger!'],
        ['朱', '福', '喜', '丝'],
        ['开门红', 'kāi mén hóng', '一开局就顺遂红火、取得好彩头', 'Opening the door to red — an auspicious start']
      ),
      entry(
        '朱', 'zhū', ['朱红；朱砂', 'vermilion; cinnabar'], 'ideograph', ['木', '一'],
        ['甲骨文在树木「木」的树干正中加上一个圆点（指事符号），原指红心松柏的树干心材，后专指明艳典雅的中国正红「朱砂色」。', 'Oracle Bone 朱 marks the heartwood inside a tree trunk (木) — becoming the classic name for luminous cinnabar vermilion.'],
        ['故宫朱门、宣纸画卷上点睛的「朱印（印泥）」，用的正是经千年不褪色的天然朱砂红，堪称最具东方辨识度的国色之一。', 'The Forbidden City’s vermilion gates (朱门) and crimson ink-seal stamps on calligraphy owe their unfading radiance to cinnabar (朱砂).'],
        ['红', '丹', '印', '木'],
        ['近朱者赤', 'jìn zhū zhě chì', '靠近朱砂就会染上红色，比喻良师益友对人的积极熏陶', 'Near vermilion one turns red — good company shapes character']
      ),
      entry(
        '丹', 'dān', ['丹红；丹青；赤诚', 'cinnabar; painting; sincere'], 'pictograph', ['冂', '一', '丶'],
        ['甲骨文画出一方开采矿石的矿井轮廓，正中一点代表珍贵的红色朱砂矿石！由天然矿物颜料引申出「丹青（国画）」与「丹心（赤诚之心）」。', 'Oracle Bone 丹 drew a mine shaft with a single dot of red cinnabar ore inside! Used as pigment, 丹 + 青 literally came to mean “Chinese painting” (丹青).'],
        ['文天祥千古名句“留取丹心照汗青”以朱砂般鲜红的「丹心」喻赤诚报国之志；中国传统绘画亦雅称「丹青」（朱红与石青两种不褪矿物色）。', 'Because cinnabar red (丹) and mineral blue-green (青) never fade, 丹青 became the poetic name for painting — and 丹心 means an unwaveringly sincere heart.'],
        ['朱', '青', '画', '心'],
        ['妙手丹青', 'miào shǒu dān qīng', '赞美画家丹青技艺精湛绝伦，笔下生辉', 'Wondrous brush of cinnabar and azure — a master painter']
      ),
      entry(
        '青', 'qīng', ['青绿；天青；青春', 'verdant green-blue; youth'], 'compound', ['生', '月'],
        ['上部为破土生长的嫩芽「生」，下部原为开采蓝绿颜料的「丹（矿井）」，会意草木萌发与天然矿物交融的清朗青色。', 'Sprouting life (生) above a mineral pigment well (丹/月) — uniting spring’s fresh shoots with mineral azure-green!'],
        ['「青」是最具东方诗意的色彩词，跨越绿、蓝、黑三界：青草（绿）、青天（蓝）、青丝（黑发）、青花瓷与「青春」（如春草萌发的美好年华）！', 'One of Chinese’s most poetic words, 青 spans green (青草 grass), blue (青天 sky), and lustrous black (青丝 hair) — and names “youth” (青春, verdant spring)!'],
        ['丹', '瓷', '春', '草'],
        ['青出于蓝', 'qīng chū yú lán', '靛青染料从蓝草中提炼却比蓝草更深湛，比喻学生超越老师', 'Indigo comes from the blue plant yet runs deeper — the student surpasses the master']
      ),
      entry(
        '蓝', 'lán', ['蓝色；蓝草', 'blue; indigo plant'], 'phono-semantic', ['艹', '监'],
        ['草字头「艹」揭开了秘密：「蓝」原本是一种用来提取天然靛蓝染料的植物（蓝草），右/下「监」表声，后来才演变为颜色词！', 'Notice the plant radical 艹! 蓝 was originally the indigo plant used to dye cloth blue — only later becoming the color word “blue” itself!'],
        ['传统非遗「蓝印花布」正以天然蓝草手工浸染而成，蓝底白花朴素清新；了解「蓝 = 植物」后，成语「青出于蓝」的字面逻辑豁然开朗！', 'Traditional indigo-dyed calico cloth (蓝印花布) comes directly from this plant — and knowing 蓝 is a plant makes the idiom 青出于蓝 crystal clear!'],
        ['青', '草', '绿', '丝'],
        ['蓝田生玉', 'lán tián shēng yù', '名产美玉的蓝田孕育良玉，比喻良好家风或学府培育英才', 'Fine jade born in Lantian — noble heritage nurturing talent']
      ),
      entry(
        '绿', 'lǜ', ['绿色；翠绿', 'green; verdant'], 'phono-semantic', ['纟', '录'],
        ['绞丝旁「纟」表染色丝帛，右「录」表声；本指由青黄二色交织浸染而成的青绿色丝绸，清新生机扑面而来。', 'Silk radical 纟 + phonetic 录 — originally silk dyed lush green by blending blue and yellow botanical dyes.'],
        ['王安石“春风又绿江南岸”把颜色词「绿」炼作动词（吹绿），成为中国诗歌推敲用字（炼字）的千古佳话。', 'Poet Wang Anshi famously turned 绿 into a verb — “Spring breeze greens the south bank again” — the most celebrated single-character edit in Chinese poetry!'],
        ['青', '碧', '草', '春'],
        ['绿水青山', 'lǜ shuǐ qīng shān', '澄澈江水与苍翠群山，象征人与自然和谐永续的生态之美', 'Lucid waters and lush mountains']
      ),
      entry(
        '碧', 'bì', ['碧玉；碧绿', 'jade green; clear blue-green'], 'phono-semantic', ['王', '白', '石'],
        ['由「王（玉）」「石」与表声的「白」合成，本义就是色泽青翠晶莹的天然碧玉石，引申为清澈见底的碧水与碧空。', 'Combines jade (王), stone (石), and phonetic 白 — literally lustrous green-blue jasper/jade, extending to crystal water and clear sky.'],
        ['贺知章名句“碧玉妆成一树高”以碧玉比喻早春垂柳，“接天莲叶无穷碧”更将夏日西湖荷塘的通透绿意写到极致。', 'Poets invoke 碧 for luminous, jewel-like green — from willow trees “dressed in green jade” to West Lake’s endless summer lotus ponds.'],
        ['玉', '绿', '荷', '柳'],
        ['碧水蓝天', 'bì shuǐ lán tiān', '如美玉般澄澈的湖水与湛蓝晴空', 'Jade-clear waters beneath azure skies']
      ),
      entry(
        '黄', 'huáng', ['黄色；黄河；炎黄', 'yellow; imperial gold'], 'pictograph', ['廿', '由', '八'],
        ['甲骨文画着一个人腰间佩挂一块璀璨玉佩（原象佩玉光辉），后借指中华文明发祥地黄土高原与黄河的温暖大地色。', 'Oracle Bone 黄 pictured a figure wearing a glowing jade pendant — later naming the warm earth color of the Yellow River and Loess Plateau.'],
        ['在五行方位中，黄居中土、尊贵无匹，因此故宫琉璃瓦用明黄，中华民族亲切自称「炎黄子孙」（炎帝与黄帝的后代）。', 'In Five Elements cosmology, yellow anchors the Center and Earth — crowning the Forbidden City’s golden roofs and naming China’s mythic ancestor, the Yellow Emperor (黄帝).'],
        ['金', '河', '地', '中'],
        ['炎黄子孙', 'yán huáng zǐ sūn', '中华儿女对共同人文始祖炎帝与黄帝的深情自称', 'Descendants of Emperors Yan and Huang']
      ),
      entry(
        '金', 'jīn', ['黄金；金属；五行之金', 'gold; metal; Five Elements'], 'phono-semantic', ['人', '王', '丷'],
        ['金文上部像遮盖的伞盖「亼（今声）」，下部是「土」中闪闪发亮的两粒金属矿砂！作偏旁简化为「钅」，衍生出银、铜、铁、钟、镜等器物字。', 'Bronze script 金 tucked gleaming nuggets of ore beneath earth (土) and a roof (今, sound). As left radical 钅, it unlocks nearly every metal and tool character!'],
        ['「金」位列五行（金木水火土），既指珍贵黄金，也在汉语中代表至高珍重与诚信：「一诺千金」「真金不怕火炼」「金玉良言」。', 'One of the Five Elements, 金 stands for value and tested integrity: “a promise worth a thousand pieces of gold” (一诺千金).'],
        ['银', '铜', '铁', '玉'],
        ['一诺千金', 'yī nuò qiān jīn', '许下的诺言重如千两黄金，赞美极重诚信守约', 'A single promise worth a thousand pieces of gold']
      ),
      entry(
        '银', 'yín', ['白银；银河', 'silver; Milky Way'], 'phono-semantic', ['钅', '艮'],
        ['金字旁「钅」表金属，右「艮」表声；色泽洁白温润、延展细腻，是中国明清数百年间重要的流通货币与精巧首饰材料。', 'Metal radical 钅 + phonetic 艮 — gleaming white silver, serving for centuries as Chinese currency and artisan jewelry.'],
        ['中国人抬头仰望夜空，把漫天星带浪漫地称为「银河（银色星河）」；苗族银饰更以繁复精美的手工锻造工艺惊艳世界。', 'Looking up at the night sky, Chinese poetically calls the Milky Way the “Silver River” (银河), while Miao silver craftsmanship dazzles with intricate artistry.'],
        ['金', '月', '星', '河'],
        ['银装素裹', 'yín zhuāng sù guǒ', '白雪皑皑如披上银白素衣，形容北国冬日晶莹盛景', 'Draped in gleaming silver and pure white snow']
      ),
      entry(
        '铜', 'tóng', ['青铜；铜镜', 'bronze; copper'], 'phono-semantic', ['钅', '同'],
        ['金字旁「钅」表金属，右「同」表声兼喻“可与锡铅熔合调配”；中国商周时期璀璨的青铜礼器文明正以此为基。', 'Metal radical 钅 + phonetic 同 (“together/alloyed”) — copper alloyed with tin into Shang–Zhou bronze.'],
        ['后母戊鼎、四羊方尊、曾侯乙编钟与古铜镜，让中国「青铜时代」达到世界铸造艺术顶峰，青铜器上铸刻的「金文」正是汉字五体演变第二阶段！', 'Shang–Zhou bronzes — cauldrons, bells, and mirrors — carry Bronze Script (金文), the second major stage of Hanzi’s 5-stage evolution!'],
        ['金', '鼎', '钟', '镜'],
        ['铜墙铁壁', 'tóng qiáng tiě bì', '如青铜筑墙、精铁为壁般坚不可摧的防线与意志', 'Walls of bronze and ramparts of iron — unshakable strength']
      ),
      entry(
        '铁', 'tiě', ['钢铁；高铁；铁心', 'iron; steel; resolute'], 'phono-semantic', ['钅', '失'],
        ['金字旁「钅」表金属，右「失」表声（繁体「鐵」）；从战国农具铁犁到今日飞驰神州的「高铁」「地铁」，铁器深刻改变了生活与交通。', 'Metal radical 钅 + phonetic 失 — from Warring States iron plows to today’s high-speed rail (高铁) and subways (地铁).'],
        ['成语「铁杵磨成针」讲述诗仙李白童年受老妪磨铁棒启发而发奋苦读的故事，让坚硬的「铁」成为恒心与毅力的象征。', 'The legend of young Li Bai seeing an old woman grind an iron bar into a needle (铁杵磨成针) turned iron into an emblem of tireless perseverance.'],
        ['金', '铜', '车', '剑'],
        ['铁杵磨成针', 'tiě chǔ mó chéng zhēn', '只要功夫深，粗铁棒也能磨成绣花针，劝学恒心名言', 'Grinding an iron pestle into a needle — patience conquers all']
      ),
      entry(
        '白', 'bái', ['白色；明白；留白', 'white; clear; blank space'], 'pictograph', ['白'],
        ['甲骨文像一轮初升光芒四射的太阳或一颗洁白饱满的米粒，引申出纯净洁白、明亮清晰（「明白」「白天」）与质朴直爽（「白话」「坦白」）。', 'Oracle Bone 白 sketched a radiant rising orb or husked grain — extending from “white” to “clear” (明白) and “plainspoken” (白话).'],
        ['中国画最高级的技法之一叫「留白」——故意在宣纸上留下大片空白，反而化作烟波浩渺的江水云海，给观者留下无穷想象空间！', 'One of Chinese art’s highest secrets is 留白 (“leaving white space”): untouched paper becomes mist, water, and sky, inviting the viewer’s imagination to breathe!'],
        ['黑', '素', '明', '画'],
        ['虚室生白', 'xū shì shēng bái', '出自《庄子》，心境空明澄净便能生发纯粹智慧与光明', 'An uncluttered chamber fills with clear light']
      ),
      entry(
        '素', 'sù', ['本色；素雅；素食', 'undyed silk; plain; vegetarian'], 'compound', ['丰', '糸'],
        ['上部像垂悬的生丝，下部是丝线「糸」——本义为未经染色、保持天然洁白柔泽的生丝，引申出清雅朴实与事物本真。', 'Hanging raw silk threads over 糸 (fine silk) — literally pure, undyed silk, evolving into understated elegance and authenticity.'],
        ['「素雅」「素净」精准捕捉了宋瓷、宣纸与茶席推崇的极简留白之美；传统饮食中的「素食」也体现慈悲与清淡养生观念。', '素雅 (“pure and understated”) captures the quiet beauty of Song ceramics and tea rooms, while 素食 names China’s rich vegetarian culinary heritage.'],
        ['白', '丝', '茶', '静'],
        ['素履以往', 'sù lǚ yǐ wǎng', '脚踏朴素简履从容前行，喻不慕浮华、初心不改', 'Walking forward in simple shoes — true to one’s plain beginnings']
      ),
      entry(
        '黑', 'hēi', ['黑色；墨黑', 'black; dark'], 'pictograph', ['黑'],
        ['甲骨文画着烟囱口（上部「囱」）下方燃着炉火「灬（火）」——柴火浓烟长年累月把烟囱熏得乌黑，构字画面极其写实！', 'Oracle Bone 黑 showed a chimney window blackened by rising soot from flames (灬) burning right below — vivid everyday realism!'],
        ['在五行中「黑（玄）」对应北方与水；围棋黑白落子、太极阴阳双鱼、宣纸白底黑墨，黑与白的极简对话正是东方美学的灵魂底色。', 'Paired with white, black powers China’s most iconic visual contrasts: black-and-white Go stones, Yin-Yang harmony, and black ink flowing over white Xuan paper.'],
        ['白', '墨', '火', '棋'],
        ['黑白分明', 'hēi bái fēn míng', '如同黑墨落白纸般清晰锐利，比喻是非原则清清楚楚', 'As clear-cut as black and white']
      ),
      entry(
        '紫', 'zǐ', ['紫色；紫禁城', 'purple; imperial violet'], 'phono-semantic', ['此', '糸'],
        ['下部为丝帛「糸」，上「此」表声；古代以珍稀紫草反复浸染丝绸方得深沉尊贵的蓝红间色，历来象征祥瑞与高雅。', 'Silk radical 糸 below + phonetic 此 above — a rare, costly dye obtained from gromwell roots, prized for dignity and auspiciousness.'],
        ['老子骑青牛出函谷关时传说“紫气东来”，故宫也因天上「紫微星」而得名「紫禁城」；宜兴「紫砂壶」更是中国茶道至宝！', 'Legend says purple clouds heralded Laozi’s arrival (“Purple Qi from the East”); Beijing’s Forbidden City is literally the “Purple Forbidden City” (紫禁城), and Yixing purple-clay teapots (紫砂壶) are tea lovers’ treasures!'],
        ['丝', '宫', '茶', '道'],
        ['紫气东来', 'zǐ qì dōng lái', '传说吉祥紫云从东方飘来，最典雅的祝福吉语之一', 'Auspicious purple clouds arriving from the East']
      ),
    ],
  },

  {
    id: 'gallery-ancient-tools',
    realm: 'living',
    coverChar: '册',
    accentColor: '#6D4C3D',
    title: bi('度量简册与上古器用', 'Bamboo Scrolls, Measures & Daily Tools'),
    subtitle: bi('一卷编绳竹「册」、一口乡里古「井」、一把尺与斗——触摸三千年前的烟火器物', 'Bound bamboo scrolls (册), village wells (井), tea pots (壶), and measures (尺, 寸, 斗) frozen in pictographs'),
    curatorialNote: bi(
      '汉字是最忠实的历史博物馆。这一卷专门收入散落在 HSK 3.0 中的珍贵器物与生活象形字：绳编竹片成「册」、木框护水成「井」、双手掬米成「斗」、指量手腕成「寸」。每一个字都在轻声讲述古人如何读书、打水、丈量与安顿日常。',
      'Characters act as an archaeological gallery. Bound bamboo strips became 册, a wooden well-frame became 井, a ladle measuring grain became 斗, and a thumb-width from the wrist pulse became 寸. Each glyph preserves how ancient Chinese read, measured, and crafted daily life.'
    ),
    entries: [
      entry(
        '册', 'cè', ['书册；画册', 'volume; bound book'], 'pictograph', ['册'],
        ['甲骨文精准画出几根长短齐整的竖直竹片，中间用一条熟牛皮绳穿编成卷！这是中国最早的“书”——竹简编册的绝妙象形！', 'Oracle Bone 册 draws vertical bamboo slips lashed together by a leather cord — China’s earliest book frozen in five clean strokes!'],
        ['成语「韦编三绝」讲述孔子反复研读《周易》竟把穿竹简的皮绳磨断三次；今天「相册」「画册」「注册」仍保留着这卷古书的身影。', 'Confucius reportedly read the Book of Changes so devotedly that the leather binding of his bamboo 册 snapped three times (韦编三绝)!'],
        ['书', '竹', '史', '字'],
        ['韦编三绝', 'wéi biān sān jué', '反复研读经典把编竹简的皮绳磨断三次，赞美勤学不倦', 'Breaking the bamboo-book bindings thrice through devoted study']
      ),
      entry(
        '井', 'jǐng', ['水井；市井；井然', 'water well; orderly'], 'pictograph', ['井'],
        ['甲骨文俯瞰画出四根交叉卡紧的方形木头井栏，防止打水者跌落——极简四画，却构成了农耕村落最核心的公共空间！', 'Oracle Bone 井 offers a top-down sketch of four interlocking timber beams framing a village water well!'],
        ['古人围井而居、在井旁交换物产，由此诞生「市井（热闹民间生活）」与「背井离乡」；井栏横平竖直更衍生出「井井有条」。', 'Villagers gathered and traded around the well — giving Chinese 市井 (bustling neighborhood life), 背井离乡 (leaving home), and 井井有条 (neat as a well-frame).'],
        ['水', '乡', '田', '家'],
        ['井井有条', 'jǐng jǐng yǒu tiáo', '像方正井栏般层次分明、条理清晰毫不杂乱', 'Neat, orderly, and well-arranged']
      ),
      entry(
        '壶', 'hú', ['茶壶；酒壶', 'pot; kettle; flask'], 'pictograph', ['士', '冖', '业'],
        ['甲骨文对称画出一只带盖子、细长颈、圆鼓大腹、配双耳的古代青铜或陶制盛酒盛水大壶，造型典雅端庄。', 'Oracle Bone 壶 symmetrically outlined a lidded, slender-necked, round-bellied vessel for wine or boiling tea water.'],
        ['从赏月品茗的宜兴紫砂「茶壶」，到古代文人雅集投箭入壶的优雅游戏「投壶」，「壶」盛满了中华待客与雅聚的温热气息。', 'From Yixing clay teapots to “pitch-pot” (投壶), an ancient banquet game of tossing arrows into a narrow vase, 壶 brims with hospitality.'],
        ['茶', '酒', '陶', '瓷'],
        ['冰心玉壶', 'bīng xīn yù hú', '唐诗名句“一片冰心在玉壶”，比喻内心晶莹纯洁、清廉坦荡', 'A crystal-pure heart held within a jade pitcher']
      ),
      entry(
        '帆', 'fān', ['船帆；扬帆', 'sail; set sail'], 'phono-semantic', ['巾', '凡'],
        ['左为布帛「巾」，右「凡」表声；挂在木船桅杆上借清风鼓满前行的宽大布帆，是中国古代水运与远洋航海的动力之翼。', 'Cloth radical 巾 + phonetic 凡 — a broad woven sail catching the wind above river junks and ocean ships.'],
        ['李白豪迈高歌“长风破浪会有时，直挂云帆济沧海”，把升起白帆远航化作无畏风浪、奔赴理想的青春象征。', 'Li Bai’s famous line “Hoist cloud-white sails to cross the vast sea” made 帆 a timeless symbol of courage and setting out on new adventures.'],
        ['船', '舟', '风', '海'],
        ['扬帆起航', 'yáng fān qǐ háng', '升起风帆满怀信心踏上崭新征程', 'Hoisting sails to embark on a new voyage']
      ),
      entry(
        '尺', 'chǐ', ['尺子；尺度', 'chi (Chinese foot); ruler'], 'ideograph', ['尸', '乙'],
        ['古文字像一只舒展张开的大拇指与食指/中指——先民最初正是用张开手掌的一拃来丈量长度，由此造出中国传统长度单位「尺」！', 'Ancient 尺 sketched an open hand span — early Chinese measured length with outstretched thumb and fingers!'],
        ['从物理丈量延伸出人际与处事的「尺度」「分寸」；成语「咫尺天涯」感叹距离近在几尺却仿佛隔着天边，极富戏剧张力。', 'From physical length, 尺 evolved into judgment and proportion (尺度), while “inches apart yet worlds away” (咫尺天涯) captures poignant distance.'],
        ['寸', '规', '矩', '手'],
        ['百尺竿头', 'bǎi chǐ gān tóu', '已站在百尺高竿顶仍鼓励更进一步，喻永不自满', 'Atop a hundred-foot pole — striving higher still']
      ),
      entry(
        '寸', 'cùn', ['一寸；分寸', 'cun (Chinese inch); tact'], 'ideograph', ['一', '亅', '丶'],
        ['在右手「又」的手腕下方一寸脉搏处点上一短横指事符号！这正是中医切脉的「寸口」位置，一尺等于十寸。', 'Adds an indicator dot right on the wrist pulse below the hand (又) — the exact spot where Chinese medicine takes the pulse (寸口)!'],
        ['中文里极高情商的词叫「分寸」——说话办事像拿捏寸尺般恰到好处、不过度也不欠缺；唐诗“谁言寸草心”更以寸草喻子女感恩之心。', 'Having 分寸 (literally “parts and inches”) means knowing the exact tactful balance in speech and behavior — one of Chinese society’s highest social graces.'],
        ['尺', '脉', '手', '光'],
        ['寸草春晖', 'cùn cǎo chūn huī', '小草微心难报三春暖阳，感念父母深厚养育恩情', 'Tiny grass repaying spring sunlight — gratitude to parents']
      ),
      entry(
        '斤', 'jīn', ['市斤；斧斤', 'jin (500g); ancient axe'], 'pictograph', ['斤'],
        ['甲骨文画出一把弯柄宽刃的古代伐木石斧或青铜斧！后来因古代重量单位与斧头制式相关，演变为中国菜市场天天使用的重量单位「斤（500克）」！', 'Oracle Bone 斤 drew a curved-handle woodcutter’s axe! Today it is the everyday Chinese market weight (1 jin = 500g) — and acts as a tool radical in 新 (new) and 断 (cut)!'],
        ['到中国逛菜市场或水果摊，标价几乎都按「一斤（500g）」而非公斤计算；记住这个字，既懂生活又看懂「斧、斩、断」的造字根源！', 'At any Chinese produce market, fruit and veggies are priced per 斤 (500g). Knowing its axe origin also unlocks 断 (sever) and 新 (freshly hewn wood -> new)!'],
        ['斗', '尺', '寸', '木'],
        ['斤斤计较', 'jīn jīn jì jiào', '像称重般连极微小得失都反复算计，劝人豁达大度', 'Haggling over every tiny ounce — advising generosity']
      ),
      entry(
        '斗', 'dǒu', ['北斗；量斗', 'ladle; dipper; Big Dipper'], 'pictograph', ['斗'],
        ['甲骨文画着一把长柄深槽的古代舀酒量米木勺！古人抬头看见北方夜空七颗亮星恰如这把勺子，遂命名为「北斗七星」！', 'Oracle Bone 斗 drew a long-handled grain scoop and wine ladle! Seeing the same shape in the northern sky, astronomers named it the “Northern Dipper” (北斗)!'],
        ['「北斗七星」数千年来为旅人与航海者指明北方，今天中国自主研发的全球卫星导航系统也诗意地命名为「北斗（BeiDou）」！', 'For millennia the Big Dipper (北斗) guided travelers — today China’s global satellite navigation system proudly carries this 3,000-year-old pictograph’s name!'],
        ['星', '斤', '米', '北'],
        ['才高八斗', 'cái gāo bā dǒu', '赞美才华横溢（典出谢灵运赞曹植独占天下八斗文才）', 'Eight dippers of talent — extraordinary literary brilliance']
      ),
      entry(
        '卜', 'bǔ', ['占卜；未卜先知', 'divination; oracle crack'], 'pictograph', ['丨', '丶'],
        ['甲骨文正是最直白的象形：用火灼烧龟甲兽骨后，表面崩裂开来的一纵一斜两条裂纹（“卜”声也模拟骨甲清脆爆裂之音）！', 'Oracle Bone 卜 literally draws the T-shaped crack branching across a heated tortoise shell — and its ancient pronunciation even imitated the “pop!” of the cracking bone!'],
        ['正是三千多年前商王的每一次「占卜」与刻辞记录，才让我们得以看见汉字最早的成熟体系——「甲骨文」！', 'Without Shang diviners heating shells (卜) and carving questions beside the cracks, Oracle Bone script — Hanzi’s earliest chapter — might never have survived!'],
        ['龟', '兆', '文', '史'],
        ['未卜先知', 'wèi bǔ xiān zhī', '无需占卜便已洞察先机，形容极具远见与判断力', 'Foreseeing outcomes with keen insight']
      ),
      entry(
        '兆', 'zhào', ['征兆；预兆', 'omen; sign; trillion'], 'pictograph', ['儿', '丷'],
        ['与「卜」一脉相承：画着灼烧龟甲后左右对称延展的多道细密龟裂纹路，古人通过观察裂纹走向判断吉凶预兆，故称「兆头」「征兆」。', 'Directly paired with 卜: symmetric branching cracks spreading across an oracle tortoise shell, read as omens (征兆 / 好兆头).'],
        ['“瑞雪兆丰年”里的「兆」意为预示好消息；后来「兆」又成为超大数字单位（百万/万亿），从上古占卜一路走进现代计算机科学（兆字节 MB）！', 'From “snow heralds a good harvest” (瑞雪兆丰年) to modern computing’s “megabyte” (兆字节), an ancient oracle crack now measures digital data!'],
        ['卜', '龟', '吉', '雪'],
        ['瑞雪兆丰年', 'ruì xuě zhào fēng nián', '冬日好雪预示来年丰收的美好兆头', 'Timely snow foretells a bountiful harvest']
      ),
      entry(
        '主', 'zhǔ', ['灯芯；主人；主导', 'lamp flame; host; master'], 'pictograph', ['丶', '王'],
        ['甲骨文画着一只高足油灯底座「王」，顶端那一点「丶」正是一簇明亮摇曳的灯火！因为一灯照亮满室、众人目光汇聚于此，引申为「主人」「核心」！', 'Oracle Bone 主 drew a pedestal oil lamp topped by a glowing flame dot (丶)! Because the central lamp anchors the whole room, it evolved into “host” and “main”!'],
        ['待客称「主人」、客随主便，坚持立场称「主张」「自主」——记住顶上那一点灯火，绝不会再把「主」「王」「玉」写混！', 'Remember the glowing lamp flame on top (主) vs. jade’s side dot (玉) vs. plain 王 (king) — you’ll never mix up these three classic look-alikes again!'],
        ['灯', '王', '玉', '客'],
        ['反客为主', 'fǎn kè wéi zhǔ', '由被动做客转变为主动掌局，三十六计经典谋略之一', 'Turning from guest into host — seizing the initiative']
      ),
      entry(
        '子', 'zǐ', ['孩童；君子；孔子', 'child; master; seed'], 'pictograph', ['子'],
        ['甲骨文画出一个圆圆小脑袋、高举双臂舞动、下身裹在温暖襁褓里的可爱婴儿！它是「好、孝、字、学」等高频文化字的核心部件。', 'Oracle Bone 子 sketches a cheerful baby with round head, waving arms, and legs tucked in swaddling — powering 好, 孝, 字, and 学!'],
        ['奇妙的是，古人把「子」也用作对德高望重哲人的最高尊称：孔子、老子、孟子、庄子、孙子，还称品德高尚者为「君子」！', 'Remarkably, 子 also served as China’s highest title of philosophical honor: Confucius (孔子), Laozi (老子), Sunzi (孙子), and the noble person (君子)!'],
        ['好', '孝', '字', '女'],
        ['谦谦君子', 'qiān qiān jūn zǐ', '温润谦和、内外兼修的中国传统理想人格', 'A modest, principled person of noble character']
      ),
      entry(
        '川', 'chuān', ['河流；四川；平川', 'river; stream; plain'], 'pictograph', ['川'],
        ['甲骨文只用三道并排蜿蜒流动的清澈水波线条，便把大河奔流不息的气势定格在纸上！', 'Oracle Bone 川 captures a rushing river in three parallel flowing strokes — pure calligraphic movement!'],
        ['“天府之国”「四川」因境内四路江川汇流而得名，孕育出川菜、熊猫故乡与变脸川剧；孔子临河感叹“逝者如斯夫”，成语「川流不息」亦出自此象。', 'Sichuan (四川, “Four Rivers”) — home of pandas and vibrant cuisine — takes its name from this glyph, while 川流不息 paints an unbroken flow of life.'],
        ['水', '州', '江', '海'],
        ['川流不息', 'chuān liú bù xī', '像江河水流般绵延不断，形容行人车马或文化传承络绎不绝', 'Flowing ceaselessly like a great river']
      ),
      entry(
        '丘', 'qiū', ['山丘；丘陵', 'hill; mound'], 'pictograph', ['丘'],
        ['甲骨文画着两座并排起伏的圆润小土山，连着下方水平大地线——比巍峨三峰「山」更柔和亲切的自然土丘。', 'Oracle Bone 丘 sketches two gentle rolling hillocks resting on a flat horizon — softer and lower than three-peaked 山.'],
        ['圣人孔子名「丘」、字仲尼，传说因出生时头顶微凹似尼丘山而得名；成语「胸有丘壑」更以山水沟壑比喻艺术家或智者深邃辽阔的格局。', 'Confucius’s personal name was Qiu (孔丘), and “holding hills and valleys within one’s chest” (胸有丘壑) praises deep vision and artistic breadth.'],
        ['山', '岳', '地', '子'],
        ['胸有丘壑', 'xiōng yǒu qiū hè', '心怀山水画卷般深远见识与宽广格局', 'Hills and valleys within the heart — deep vision and artistry']
      ),
      entry(
        '工', 'gōng', ['工匠；工艺；工作', 'craft; artisan; work'], 'pictograph', ['工'],
        ['甲骨文画着古代木匠或建筑师手持的方形曲尺/夯土工具，简洁对称的三画成为「匠心、工艺与技艺」的根基。', 'Oracle Bone 工 drew an ancient carpenter’s square or tamping tool — three crisp strokes anchoring craft, engineering, and skill.'],
        ['古代将社会职业统称“士农工商”，「工匠精神」赞美世代手艺人对一木一瓷一针一线精益求精、不急不躁的专注态度。', 'Classical society listed artisans (工) among its four pillars; “craftsman spirit” (工匠精神) celebrates quiet devotion to perfecting every detail.'],
        ['艺', '巧', '规', '矩'],
        ['巧夺天工', 'qiǎo duó tiān gōng', '人工技艺精妙绝伦，甚至胜过大自然鬼斧神工', 'Human craft so exquisite it rivals nature itself']
      ),
      entry(
        '巾', 'jīn', ['丝巾；手巾；巾帼', 'cloth; scarf; kerchief'], 'pictograph', ['巾'],
        ['甲骨文画出一块折叠垂挂在腰带上的方形织布或佩巾；作偏旁统领帆、帘、幕、幅、帽、席等一大批纺织生活汉字！', 'Oracle Bone 巾 sketched a folded cloth kerchief hanging neatly from a belt — heading textile words like sail (帆), curtain (帘), and banner.'],
        ['古人把女性佩戴的优雅发巾与发饰合称「巾帼」，由此诞生赞美杰出女性的豪迈成语「巾帼英雄」「巾帼不让须眉」！', 'Because ancient women wore decorative silk head-scarves (巾帼), the phrase 巾帼英雄 (“heroines of the scarf”) celebrates brilliant women throughout Chinese history!'],
        ['帆', '丝', '衣', '女'],
        ['巾帼英雄', 'jīn guó yīng xióng', '赞颂如花木兰般勇敢聪慧、建功立业的杰出女性', 'Heroines of extraordinary courage and wisdom']
      ),
    ],
  },
];
