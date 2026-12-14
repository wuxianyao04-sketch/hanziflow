// Realm 4 Expansion: 哲思与雅意 (+2 Galleries × 16 Curated Characters = 32 Characters)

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

export const SPIRIT_GALLERIES_EXTRA = [
  {
    id: 'gallery-numbers-cosmos',
    realm: 'spirit',
    coverChar: '阴',
    accentColor: '#1F4E43',
    title: bi('阴阳时空与数字密码', 'Yin-Yang, Directions & Number Lore'),
    subtitle: bi('一至十的谐音民俗、东西南北的四方秩序，以及山影日光化出的「阴」「阳」哲学', 'Lucky numbers 1–10, the four cardinal directions, and sunlit/shaded slopes that birthed Yin & Yang'),
    curatorialNote: bi(
      '为什么中国人偏爱「六、八、九」却在楼层或礼数中避开「四」？为什么「东西」合起来竟指物品？为什么「阴阳」二字竟然带着「月」和「日」？这卷展厅用 16 个高频基础字，为您揭开中国数字文化、空间观与阴阳哲学的迷人源头。',
      'Why are 6, 8, and 9 cherished while 4 is avoided? Why does “east-west” (东西) mean “thing”? And why do Yin (阴) and Yang (阳) contain moon (月) and sun (日)? These 16 foundational characters unlock China’s cultural code of numbers, space, and balance.'
    ),
    entries: [
      entry(
        '一', 'yī', ['数字一；合一；专一', 'one; unity; wholehearted'], 'ideograph', ['一'],
        ['以最纯粹的一道水平横画指代数字「1」与万物开端；老子《道德经》开宗明义：“道生一，一生二，二生三，三生万物。”', 'A single crisp horizontal stroke denoting “1” and cosmic origin — as Laozi wrote: “The Dao gives birth to One, One to Two, Two to Three, and Three to all things.”'],
        ['中文里「一」不仅计数，更象征完整与专注：「一心一意」「始终如一」「天人合一」，一横虽简却藏万千气象。', 'Beyond counting, 一 embodies wholeness and focus: “one heart, one mind” (一心一意) and “unity with nature” (天人合一).'],
        ['二', '三', '道', '十'],
        ['一心一意', 'yī xīn yī yì', '全心全意、专注投入而不三心二意', 'With one heart and undivided devotion']
      ),
      entry(
        '二', 'èr', ['数字二；成双', 'two; pair'], 'ideograph', ['一', '一'],
        ['上下两道平行横画直观表示数字「2」，古代亦借两横象征苍「天」与大「地」相呼应（如「仁 = 亻 + 二」）。', 'Two parallel strokes for “2” — also evoking Heaven above and Earth below, and human pairing as in 仁 (benevolence).'],
        ['中国传统审美极重成双成对：门贴两幅对联、婚礼贴「双喜」、拜年送礼喜双数，寓意好事成双、彼此呼应。', 'Chinese aesthetics cherish pairs: twin doorway couplets, “double happiness” (囍), and even-numbered gifts for auspicious occasions.'],
        ['一', '三', '仁', '双'],
        ['独一无二', 'dú yī wú èr', '世间唯一、没有第二个可比拟，赞美独特珍贵', 'One of a kind — without a second equal']
      ),
      entry(
        '三', 'sān', ['数字三；多数', 'three; many'], 'ideograph', ['一', '一', '一'],
        ['三道横画既表数字「3」，在汉字与古诗文中更常代表“极多、反复”（如「森」「众」「品」「三思而后行」）。', 'Three horizontal bars for “3” — and across Hanzi and idioms, three frequently signifies “abundance” (森, 众, 品) or “careful repetition.”'],
        ['中国文化充满「三」的经典组合：「岁寒三友（松竹梅）」「三思而后行」「三人行必有我师」，构筑了极稳固的东方美学结构。', 'Three anchors timeless triads: Three Friends of Winter (pine, bamboo, plum), “think thrice before acting” (三思而后行), and Confucius’s “When three walk together.”'],
        ['一', '二', '森', '众'],
        ['三思而后行', 'sān sī ér hòu xíng', '反复慎重思考后再付诸行动，稳重明智的处事法则', 'Think thrice before you act']
      ),
      entry(
        '四', 'sì', ['数字四；四方；四季', 'four; four seasons'], 'ideograph', ['囗', '儿'],
        ['甲骨文原本画四道横画，后来为避免与「三」混淆，演变为对称稳固的四方轮廓「四」。', 'Oracle Bone 四 originally used four stacked bars; to stay distinct from 三, it evolved into a balanced four-sided frame.'],
        ['跨文化必知小常识：因「四（sì）」与「死（sǐ）」声母韵母相近，部分医院或电梯会跳过 4 层；但在成语中「四」常表完备盛大，如「四季」「四海」「文房四宝」！', 'Key cultural tip: because 四 (sì) sounds close to 死 (sǐ, death), some buildings skip floor 4 — yet in classic culture, four shines in 四季 (Four Seasons) and 文房四宝 (Four Treasures)!'],
        ['五', '季', '海', '宝'],
        ['四海之内皆兄弟', 'sì hǎi zhī nèi jiē xiōng dì', '出自《论语》，天下各地之人皆可像兄弟般友好相待', 'Within the four seas, all people are brothers and sisters']
      ),
      entry(
        '五', 'wǔ', ['数字五；五行；五味', 'five; Five Elements'], 'ideograph', ['二', '乂'],
        ['甲骨文在上下两横（天地）之间画一个交叉的「✕」，象征天地阴阳交汇居中，定型为居中之数「五」！', 'Oracle Bone 五 placed a crossing ✕ between Heaven and Earth — symbolizing dynamic balance right at the center!'],
        ['「五」是中华文明体系的黄金骨架：「五行（金木水火土）」「五音（宫商角徵羽）」「五味（酸甜苦辣咸）」「五岳」「五福临门」！', 'Five structures classical Chinese thought: Five Elements (五行), Five Musical Notes (五音), Five Flavors (五味), Five Great Mountains (五岳), and Five Blessings (五福)!'],
        ['金', '木', '福', '岳'],
        ['五光十色', 'wǔ guāng shí sè', '色彩缤纷绚丽、丰富多姿的生动景象', 'Dazzling with myriad colors and lights']
      ),
      entry(
        '六', 'liù', ['数字六；六顺', 'six; smooth luck'], 'ideograph', ['亠', '八'],
        ['甲骨文像一座屋顶尖尖的茅草小屋轮廓，借作数字「6」；因与「流、顺」意象相连，自古便是中国人极喜爱的吉祥数！', 'Oracle Bone 六 resembled a pitched hut roof borrowed for the number 6 — long treasured as an auspicious digit!'],
        ['成语「六六大顺」祝福万事顺遂畅通；古代儒家培养全才亦讲「六艺（礼乐射御书数）」，现代年轻人夸人操作精彩更爱说“666”！', '“Six-six great smoothness” (六六大顺) wishes effortless good fortune; classical education taught the Six Arts (六艺), and modern Chinese slang cheers “666” for “awesome!”'],
        ['八', '九', '吉', '祥'],
        ['六六大顺', 'liù liù dà shùn', '祝愿事业生活一路顺风、顺顺利利', 'Everything going doubly smooth and fortunate']
      ),
      entry(
        '七', 'qī', ['数字七；七夕', 'seven; Qixi Festival'], 'ideograph', ['一', '乚'],
        ['甲骨文是一纵一横的「十」字切割形（本义为“切断”，后加刀作「切」），假借为数字「7」。', 'Oracle Bone 七 drew a clean cross-cut (later giving rise to 切, “cut”) and was borrowed for the number 7.'],
        ['农历七月初七是浪漫的「七夕节」（牛郎织女鹊桥相会）；古典文学中更有「七步成诗」「竹林七贤」「七绝七律」等风雅佳话。', 'The 7th night of the 7th lunar month is Qixi (七夕), China’s star-crossed lovers’ festival — alongside the Seven Sages of the Bamboo Grove and seven-syllable Tang verse!'],
        ['星', '月', '诗', '竹'],
        ['七窍玲珑', 'qī qiào líng lóng', '形容心思剔透灵敏、聪明机智', 'A crystal-clear, brilliantly perceptive mind']
      ),
      entry(
        '八', 'bā', ['数字八；发财；八方', 'eight; prosperity'], 'ideograph', ['丿', '捺'],
        ['一撇一捺向左右自然分开，本义就是“分开、分别”（如「分 = 八 + 刀」），同时表示数字「8」。', 'Two strokes parting cleanly left and right — originally “divide” (as seen atop 分), and the digit 8!'],
        ['「八」是当代中国最受欢迎的幸运数字！因在粤语与多地方言中「八（bā）」与「发（fā，发财发达）」谐音，2008 年北京奥运会开幕式特意选在 8 月 8 日晚 8 时！', 'Eight is China’s luckiest number because 八 (bā) echoes 发 (fā, prosper/thrive) — that’s why the 2008 Beijing Olympics opened on 8/8/2008 at 8:08 PM!'],
        ['六', '九', '财', '吉'],
        ['四通八达', 'sì tōng bā dá', '道路向四面八方畅通无阻，交通极其便利', 'Roads radiating smoothly in every direction']
      ),
      entry(
        '九', 'jiǔ', ['数字九；长久；至尊', 'nine; enduring; supreme'], 'pictograph', ['丿', '乙'],
        ['甲骨文画出一只弯曲伸展的手臂与手肘轮廓，假借作最大的一位奇数「9」，在《易经》中象征阳气圆满至极！', 'Oracle Bone 九 traced a bent arm and elbow, borrowed for 9 — the highest single digit, symbolizing supreme fullness in the Book of Changes!'],
        ['因「九（jiǔ）」与「久（长长久久）」完全同音，九月九日重阳节成为敬老长寿节，情人节送 99 朵花寓意天长地久；故宫大门门钉也是尊贵的纵九横九！', 'Because 九 (jiǔ) is homophonous with 久 (“everlasting”), Double Ninth honors elders, 99 roses promise eternal love, and Forbidden City gates boast 9×9 golden studs!'],
        ['十', '州', '寿', '宫'],
        ['一言九鼎', 'yī yán jiǔ dǐng', '九为极数，比喻承诺极其庄重可靠', 'A promise weighty as nine royal bronze tripods']
      ),
      entry(
        '十', 'shí', ['数字十；十全十美', 'ten; complete perfection'], 'ideograph', ['一', '丨'],
        ['甲骨文是一根笔直竖画（后中间添点拉长成十字交叉），象征四方上下完备齐全，成为十进制进位基石与“圆满”象征。', 'Oracle Bone 十 evolved from a vertical tally needle into a balanced cross — marking base-10 completion and perfection!'],
        ['成语「十全十美」「十足」「十年树木」都把「十」视作圆满刻度；中国古代更最早成熟运用十进制计数法，让中文数字读写逻辑无比清晰！', '“Ten-out-of-ten perfection” (十全十美) celebrates completeness — and China’s crystal-clear base-10 system makes learning Chinese numbers remarkably logical for foreigners!'],
        ['一', '九', '圆', '满'],
        ['十全十美', 'shí quán shí měi', '各方面都圆满周全、毫无缺憾的美好状态', 'Complete and flawless in every way']
      ),
      entry(
        '东', 'dōng', ['东方；房东；东西', 'east; host; thing'], 'compound', ['木', '日'],
        ['繁体「東」极富诗意：一轮旭日「日」正从大树「木」的枝干后冉冉升起！太阳升起的方向就是「东方」！', 'Traditional 東 paints a sunrise (日) climbing right behind a tree (木) — the direction where day begins: East!'],
        ['为什么中文管物品叫「东西（东+西）」？流传最广的趣解是古代长安城设「东市」与「西市」两大商市，去买日用百货简称为“买东西”！此外主人也尊称「东道主」。', 'Why does “East-West” (东西) mean “thing”? Popular lore traces it to Chang’an’s famous East and West Markets — shopping for goods literally meant “buying east-west”!'],
        ['西', '南', '北', '日'],
        ['紫气东来', 'zǐ qì dōng lái', '东方象征朝气与新生，寓意祥瑞福气随晨光而来', 'Auspicious energy rising from the East']
      ),
      entry(
        '南', 'nán', ['南方；指南针', 'south; compass'], 'pictograph', ['十', '冂', '羊'],
        ['甲骨文画出一件悬挂敲击的古代青铜钟铃或钟形乐器（原指南方部落特色乐器），后专指面向太阳最温暖的「南方」。', 'Oracle Bone 南 sketched a suspended bell-like instrument from southern regions, becoming the warm cardinal direction “South.”'],
        ['中国古代房屋与皇家宫殿讲究「坐北朝南」以采纳冬日暖阳；中国四大发明之一的「指南针（司南）」更以指向南方而得名，引领大航海时代！', 'Traditional Chinese homes face South (坐北朝南) to welcome winter sun, and China’s ancient magnetic compass is literally the “South-pointing needle” (指南针)!'],
        ['北', '东', '西', '江'],
        ['寿比南山', 'shòu bǐ nán shān', '祝愿长辈如终南山般健康长寿、稳健安泰', 'May your longevity rival the Southern Mountains']
      ),
      entry(
        '西', 'xī', ['西方；东西', 'west'], 'pictograph', ['西'],
        ['甲骨文巧妙画出一只圆圆编织的小鸟巢！太阳落山时百鸟飞回树巢歇息，古人便用“鸟归巢之时”指代日落方向——「西方」！', 'Oracle Bone 西 sketched a woven bird’s nest! When the sun sinks low, birds return to their nests — giving Chinese a poetic pictograph for “West”!'],
        ['汉唐「西域」连接丝绸之路，《西游记》讲述玄奘西行取经传奇，杭州「西湖」名扬天下；东西方文化交流亦常简称为「中西合璧」。', 'From the Silk Road’s Western Regions (西域) and Journey to the West (《西游记》) to East-meets-West fusion (中西合璧), 西 links China with the wider world.'],
        ['东', '南', '北', '鸟'],
        ['中西合璧', 'zhōng xī hé bì', '像两块美玉相合般融汇中华与西方文化之精华', 'Blending the finest of Chinese and Western culture like twin jades']
      ),
      entry(
        '北', 'běi', ['北方；北京；北斗', 'north; turn back'], 'compound', ['匕', '匕'],
        ['甲骨文画着两个人背靠背站立（原本是「背」字的初文）！因古人建房坐北朝南，身后背对的方向正是寒冷的「北方」！', 'Oracle Bone 北 drew two people standing back-to-back (the original character for “back”, 背)! Because houses faced the warm sun south, behind your back lay the “North”!'],
        ['理解“背对阳光 = 北”，瞬间就能把「北京」「北斗」「江南江北」与「背（下面加肉月旁）」串联成清晰记忆！', 'Knowing “back to the sun = North” connects Beijing (北京), the Big Dipper (北斗), and 背 (“back” = 北 + flesh ⺼) in one memorable stroke!'],
        ['南', '东', '京', '斗'],
        ['南辕北辙', 'nán yuán běi zhé', '想去南方却驾车往北走，比喻行动与目标完全背道而驰', 'Driving north when aiming south — action contradicting one’s goal']
      ),
      entry(
        '阴', 'yīn', ['阴凉；阴阳；光阴', 'Yin; shade; lunar'], 'phono-semantic', ['阝', '月'],
        ['左耳旁「阝（阜，山坡）」配右「月（繁体侌为云气遮日）」——原指山体背对阳光的北坡（山之阴），引申为柔和、静谧、月夜与万物中的「阴」！', 'Hill radical 阝 + moon 月 (traditional 侌 = clouds veiling the sun) — originally the cool, shaded north side of a mountain, growing into Yin!'],
        ['东方哲学里的「阴阳」绝非“好与坏”，而是相辅相成、彼此转化的两面：昼与夜、动与静、刚与柔，合抱太极，生生不息！', 'Crucial insight for international learners: Yin and Yang are NEVER “bad vs. good” — they are complementary halves (rest & action, cool & warm, moon & sun) creating dynamic harmony!'],
        ['阳', '月', '道', '静'],
        ['一寸光阴一寸金', 'yī cùn guāng yīn yī cùn jīn', '日光与阴影交替化作珍贵时间，劝人惜时', 'Every passing shadow of time is precious as gold']
      ),
      entry(
        '阳', 'yáng', ['阳光；阴阳；重阳', 'Yang; sunlight; warm'], 'phono-semantic', ['阝', '日'],
        ['左耳旁「阝（山坡）」配右「日（旭日照耀）」——原指山体面向阳光温暖明亮的南坡（山之阳），引申为「阳光」、开朗与万物生发的「阳」！', 'Hill radical 阝 + sun 日 — originally the warm, sunlit south slope of a mountain, blossoming into sunlight (阳光) and Yang!'],
        ['看中国古地名超有趣：「洛阳」位于洛水北岸（水之北向阳），「衡阳」位于衡山南麓（山之南向阳）！农历九月九日两阳相重称「重阳节」。', 'Fun Chinese geography secret: cities ending in 阳 — like Luoyang (洛阳) and Hengyang (衡阳) — sit on the sunny side of a river or mountain!'],
        ['阴', '日', '光', '山'],
        ['阳光明媚', 'yáng guāng míng mèi', '春日暖阳柔和明朗，形容天气晴好、心情舒畅', 'Bright, warm, and radiant sunshine']
      ),
    ],
  },

  {
    id: 'gallery-emotions-destiny',
    realm: 'spirit',
    coverChar: '缘',
    accentColor: '#A83324',
    title: bi('人生百味与情思意境', 'Human Emotions, Dreams & Destiny'),
    subtitle: bi('悲欢离合、醉梦醒愁与妙不可言的「缘」——走进中国诗词与日常人情的情感宇宙', 'Joy, parting, dreams, gratitude, and Yuanfen (缘) — the emotional soul of Chinese poetry and life'),
    curatorialNote: bi(
      '苏轼写“人有悲欢离合，月有阴晴圆缺”，道尽中国人对人生起伏的温柔接纳。这卷展厅收录 16 个最能打动外国学习者的情感与心志汉字：既有难以直译的东方概念「缘（缘分）」「恩」「愁」，也有充满诗意的「笑、梦、醒、醉、志、勇」。',
      'Poet Su Shi wrote that human life, like the moon, moves through joy and sorrow, meeting and parting (悲欢离合). These 16 characters illuminate China’s emotional world — including untranslatable gems like 缘 (serendipitous destiny), 恩 (deep gratitude), and 愁 (autumn heartache).'
    ),
    entries: [
      entry(
        '乐', 'lè', ['快乐；音乐；乐善', 'joy; music; delight'], 'pictograph', ['乐'],
        ['繁体「樂」活灵活现画出一件安装在木架「木」上的丝弦「幺」古代乐器！聆听优美「音乐（yuè）」自然让人心生「快乐（lè）」，一字两音道破音律疗愈人心！', 'Traditional 樂 drew silk strings stretched across a wooden musical stand! Listening to music (yuè) naturally brings joy (lè) — one pictograph, two timeless meanings!'],
        ['记住“听音乐（yuè）让人快乐（lè）”，就再也不会混淆这对高频多音字！“知足常乐”“助人为乐”更体现了中国人朴素温暖的幸福观。', 'Remember “music (yuè) brings joy (lè)” to master this famous polyphone instantly! “Finding joy in helping others” (助人为乐) captures everyday Chinese warmth.'],
        ['喜', '歌', '琴', '欢'],
        ['助人为乐', 'zhù rén wéi lè', '把真诚帮助他人当作人生最大的快乐', 'Finding pure joy in helping others']
      ),
      entry(
        '悲', 'bēi', ['悲伤；慈悲', 'sorrow; compassion'], 'phono-semantic', ['非', '心'],
        ['上为「非（违背、分离，兼表声）」，下为「心」——心意相违、亲友别离时涌上心头的沉痛酸楚，即为「悲」。', '非 (“contrary/apart” + sound) over heart (心) — the ache of the heart when reality runs counter to our wishes.'],
        ['中国文化不单将「悲」看作悲伤，更升华出博大悲悯的「慈悲」（体谅众生疾苦），在「悲欢离合」中体会对相聚更深沉的珍惜。', 'Beyond sadness, 悲 rises into boundless compassion (慈悲) — empathy that feels another’s pain and makes every reunion more precious.'],
        ['欢', '离', '心', '泪'],
        ['悲欢离合', 'bēi huān lí hé', '人生中悲伤欢喜、别离团聚的自然起伏，出自苏轼《水调歌头》', 'Joys and sorrows, partings and reunions']
      ),
      entry(
        '欢', 'huān', ['欢喜；欢迎；欢聚', 'joyful; welcome; cheer'], 'phono-semantic', ['又', '欠'],
        ['繁体「歡」右部为张口高歌大笑的「欠」，左部原为喜鹊啼鸣之象——欢呼雀跃、笑迎远客，充满热烈的喜悦！', 'Traditional 歡 paired a joyful singing bird with 欠 (opening the mouth in laughter and song) — vibrant delight and warm welcome!'],
        ['走在中国街头与校园，最常听见的一句礼貌迎客语就是「欢迎光临 / 欢迎来到中国！」——把「欢」与「迎」合璧，传递满腔热忱。', 'One of the warmest greetings you hear everywhere in China is 欢迎 (“joyfully welcome!”) — turning arrival into instant celebration.'],
        ['喜', '乐', '悲', '宾'],
        ['欢聚一堂', 'huān jù yī táng', '亲朋挚友欢欢喜喜汇聚在同一厅堂共享佳节', 'Gathering joyfully together under one roof']
      ),
      entry(
        '离', 'lí', ['离别；离开；分离', 'parting; depart; leave'], 'phono-semantic', ['亠', '凶', '禸'],
        ['古文字原像色彩明丽的黄鹂飞鸟（离鸟），因鸟儿展翅飞离树枝，后专指亲友挥手「离别」与空间「距离」。', 'Originally a bright oriole taking wing from its branch — evolving into bittersweet farewells (离别) and distance (距离).'],
        ['唐诗中最动人的篇章近半是“送别诗”（如“海内存知己，天涯若比邻”），用真挚祝愿化解「离愁」，让每一次告别都充满重逢期许。', 'Nearly half of Tang poetry’s greatest gems are farewell poems — transforming parting sorrow (离愁) into timeless promises of friendship across miles.'],
        ['合', '柳', '悲', '友'],
        ['海内存知己，天涯若比邻', 'hǎi nèi cún zhī jǐ, tiān yá ruò bǐ lín', '王勃名句：只要四海之内有知音，远隔天涯也宛如近邻', 'With a true friend in the world, the ends of the earth feel next door']
      ),
      entry(
        '合', 'hé', ['相合；合作；团合', 'unite; close; cooperate'], 'compound', ['人', '一', '口'],
        ['甲骨文上像一个倒扣的器皿盖子「亼」，下像与之严丝合缝扣在一起的器口「口」——盖与盒精准吻合，引申为「合作」「融合」「合家欢乐」！', 'Oracle Bone 合 drew a snug lid (亼) fitting seamlessly onto a container mouth (口) — evolving into “fit”, “cooperate” (合作), and “family reunion” (合家)!'],
        ['与同音的「和（和谐）」相映成趣：中国人常讲「志同道合」「合作共赢」「百年好合」，强调彼此契合、携手并进。', 'Twin to harmonious 和, 合 powers “like-minded partners” (志同道合), “win-win cooperation” (合作共赢), and the wedding blessing “a century of harmony” (百年好合).'],
        ['离', '和', '圆', '家'],
        ['志同道合', 'zhì tóng dào hé', '理想志向一致、人生道路契合的挚友伙伴', 'Kindred spirits sharing the same ideals and path']
      ),
      entry(
        '笑', 'xiào', ['微笑；欢笑', 'smile; laugh'], 'compound', ['⺮', '夭'],
        ['上为竹字头「⺮（笑弯的双眼宛如翠竹轻摇）」，下为「夭（俯身轻快晃动之态）」——眉眼弯弯、喜悦绽放，充满灵动美感！', 'Bamboo leaves (⺮) — curving like crinkled happy eyes — above a swaying figure (夭): joy bursting into a bright smile!'],
        ['无论「微笑」的从容温润，还是「笑口常开」的豁达开朗，在中华待人接物中，一个真诚的微笑永远是化解隔阂最快的世界语言。', 'From serene smiles (微笑) to the blessing “may smiles always brighten your face” (笑口常开), warmth begins with a smile.'],
        ['泪', '欢', '乐', '竹'],
        ['笑口常开', 'xiào kǒu cháng kāi', '常常面带舒心微笑、保持乐观豁达的好心态', 'May your face always blossom with laughter']
      ),
      entry(
        '泪', 'lèi', ['眼泪；热泪', 'tears'], 'compound', ['氵', '目'],
        ['左为三点水「氵」，右为眼睛「目」——从眼眶中悄然滑落的晶莹水珠即是「泪」，一眼秒懂的超直观会意字！', 'Water droplets (氵) flowing right beside an eye (目) — one of the clearest, most instantly readable compound characters in Chinese!'],
        ['中文里的眼泪不止代表伤痛，也表达真挚喜悦与感动：「喜极而泣」「热泪盈眶」「感人肺腑」，赞美真情流露。', 'Tears in Chinese express not only grief, but deep gratitude and overwhelming joy — “tears of joy” (喜极而泣) and “warm tears brimming” (热泪盈眶).'],
        ['目', '水', '笑', '感'],
        ['热泪盈眶', 'rè lèi yíng kuàng', '因深受感动或极度喜悦，温热泪水涌满眼眶', 'Eyes brimming with warm tears of emotion']
      ),
      entry(
        '梦', 'mèng', ['梦想；美梦', 'dream; aspiration'], 'compound', ['林', '夕'],
        ['甲骨文画着一个人躺在床上、夜晚揉着朦胧双眼沉入梦乡；现代楷书上作「林（原为眉目朦胧之象）」，下为夜月「夕」，极具诗意！', 'Oracle Bone 梦 showed a sleeper resting on a bed under the evening moon (夕); modern 梦 places hazy canopy over dusk (夕)!'],
        ['「庄周梦蝶」（庄子梦见自己化作翩翩蝴蝶，醒来思考是庄周梦蝶还是蝶梦庄周）是中国哲学最浪漫的寓言；今日「梦想」则激励每个人勇敢追梦。', 'Zhuangzi’s Butterfly Dream (庄周梦蝶) — wondering whether he dreamed of being a butterfly or the butterfly dreams of him — is China’s most poetic philosophical fable!'],
        ['醒', '眠', '月', '想'],
        ['庄周梦蝶', 'zhuāng zhōu mèng dié', '出自《庄子》，探讨物我合一与想象自由的东方哲思寓言', 'Zhuangzi dreaming he is a butterfly — classic Daoist fable']
      ),
      entry(
        '醒', 'xǐng', ['清醒；觉醒；苏醒', 'wake up; sober; awaken'], 'phono-semantic', ['酉', '星'],
        ['左为酒坛「酉」，右「星」表声——原义是“醉酒之后头脑重新变得如星光般清澈清明”，后泛指从沉睡中「醒来」与精神「觉醒」！', 'Wine jar radical 酉 + phonetic 星 (“star”) — originally sobering up from wine until the mind clears like starlight, now waking up and awakening!'],
        ['对比「醉（酒坛+卒）」与「醒（酒坛+星）」一起学，能帮外国人一下子记住为什么「醒」竟然带着酒字旁「酉」！', 'Studying 醉 (drunk) and 醒 (sober/awake) side by side immediately answers every learner’s favorite riddle: why does “wake up” contain the wine jar radical 酉!'],
        ['醉', '酒', '梦', '悟'],
        ['如梦初醒', 'rú mèng chū xǐng', '仿佛刚从迷梦中苏醒过来，形容忽然看清真相、豁然清醒', 'As if freshly awakened from a dream — sudden clarity']
      ),
      entry(
        '醉', 'zuì', ['陶醉；微醺；醉心', 'intoxicated; enchanted'], 'phono-semantic', ['酉', '卒'],
        ['左为古代酒坛「酉」，右「卒（终了、到达限度，兼表声）」——饮酒到达微醺尽兴之境即为「醉」。', 'Wine amphora 酉 + phonetic 卒 (“reaching the limit”) — pleasantly tippled, or deeply enchanted by beauty!'],
        ['宋代欧阳修《醉翁亭记》千古名言“醉翁之意不在酒，在乎山水之间也”！在中文里「陶醉」「沉醉」最常用来形容沉醉于美景、音乐与诗书之中。', 'Ouyang Xiu’s famous line “The Old Drunkard’s heart is not in the wine, but among the mountains and streams” turned 陶醉 (“intoxicated”) into pure aesthetic rapture!'],
        ['醒', '酒', '亭', '诗'],
        ['醉翁之意不在酒', 'zuì wēng zhī yì bù zài jiǔ', '原指陶醉于山水雅趣，现常喻表面言行之外另有真正用意', 'The old drinker’s heart lies not in the wine — hidden true intent']
      ),
      entry(
        '愁', 'chóu', ['乡愁；忧愁；秋思', 'worry; melancholy; homesickness'], 'compound', ['秋', '心'],
        ['上为万物萧瑟、落叶纷飞的「秋」，下为柔软敏感的「心」——秋风起时涌上心头的淡淡忧思与思乡之情，堪称最绝美的诗意会意字！', 'Autumn (秋) resting right on top of the heart (心) — the quiet, poetic ache that stirs when autumn winds blow! Arguably Hanzi’s most lyrical compound!'],
        ['从李清照“才下眉头，却上心头”的婉约相思，到余光中《乡愁》绵长深沉的故土眷恋，一个「秋 + 心」让所有学习者瞬间读懂东方诗情！', 'From Song poet Li Qingzhao to modern “homesickness” (乡愁), seeing “autumn on the heart” instantly unlocks Chinese poetic sensitivity for learners worldwide!'],
        ['秋', '心', '思', '乡'],
        ['借酒消愁', 'jiè jiǔ xiāo chóu', '古典诗词常见意象，如李白“举杯消愁愁更愁”', 'Trying to drown autumn heartache in wine']
      ),
      entry(
        '盼', 'pàn', ['期盼；盼望；顾盼', 'long for; look forward to'], 'phono-semantic', ['目', '分'],
        ['左为眼睛「目」，右「分」表声亦寓“黑白分明、眼波顾盼生辉”，引申为翘首远望、满怀热切地「期盼」「盼望」！', 'Eye radical 目 + phonetic 分 (“clear contrast” — bright, expressive eyes) — gazing eagerly toward someone or something hoped for!'],
        ['《诗经》“巧笑倩兮，美目盼兮”赋予这个字灵动明媚之美；游子归家前亲人的翘首「期盼」，更让它满溢温情。', 'Immortalized in the Book of Songs for “bright, sparkling eyes” (美目盼兮), 盼 glows with hopeful anticipation for loved ones’ return.'],
        ['目', '望', '思', '圆'],
        ['翘首以盼', 'qiáo shǒu yǐ pàn', '抬起头满怀期待地盼望喜讯或亲友到来', 'Looking up in eager, hopeful anticipation']
      ),
      entry(
        '恩', 'ēn', ['恩情；感恩', 'grace; kindness; gratitude'], 'phono-semantic', ['因', '心'],
        ['上为「因（因果、由来，兼表声）」，下为「心」——把别人对自己的关爱与帮助深深铭记在心里，即是「恩」！', '因 (“cause/reason” + sound) over heart (心) — remembering the kindness that brought you here deep inside your heart!'],
        ['「感恩」是中华伦理中最温暖的底色之一：铭记父母养育之恩、师长教诲之恩与挚友相助之恩，“滴水之恩，当涌泉相报”家喻户晓。', 'Gratitude (感恩) is a cherished Chinese virtue, captured in the beloved saying: “Repay a drop of kindness with a gushing spring” (滴水之恩，涌泉相报).'],
        ['心', '感', '泉', '孝'],
        ['滴水之恩，涌泉相报', 'dī shuǐ zhī ēn, yǒng quán xiāng bào', '受人点滴相助，心中常怀加倍回馈的感恩情义', 'Repay a single drop of kindness with a gushing mountain spring']
      ),
      entry(
        '缘', 'yuán', ['缘分；机缘；结缘', 'Yuanfen (serendipitous bond)'], 'phono-semantic', ['纟', '彖'],
        ['绞丝旁「纟」原指衣服边缘精致的滚边丝线，右「彖」表声；因丝线巧妙串联牵引，延伸出最具东方浪漫色彩的「缘分」！', 'Silk thread radical 纟 + phonetic 彖 — originally the stitched trim binding a robe’s edge, metaphorically the invisible silk thread linking two people’s lives!'],
        ['「缘分（Yuanfen）」几乎无法用单个英文词精准翻译：它介于命运与巧合之间，意味着茫茫人海中彼此相遇相知、一见如故的美妙契机——“有缘千里来相会”！', 'Yuanfen (缘分) is one of China’s most beloved untranslatable ideas — a serendipitous, meaningful bond bringing two people together across thousands of miles!'],
        ['丝', '友', '情', '爱'],
        ['有缘千里来相会', 'yǒu yuán qiān lǐ lái xiāng huì', '只要彼此有缘分，哪怕相隔千里也终会温暖相遇', 'Bound by yuanfen, people meet even across a thousand miles']
      ),
      entry(
        '志', 'zhì', ['志向；志气；励志', 'aspiration; resolve; ideal'], 'phono-semantic', ['士', '心'],
        ['上部原为脚趾向前迈步的「止（后写为『士』，兼表声）」，下部为「心」——心之所向、脚步坚定奔赴的目标，就是「志」！', 'Originally a stepping foot (止 -> 士) above the heart (心) — literally “where the heart walks”: your aspiration, purpose, and resolve!'],
        ['中国古人读书先「立志」：“有志者，事竟成”鼓励每个人树立清晰远大的梦想；“志同道合”则是寻找人生同行者的最高默契。', '“Where there is a steadfast will (志), the goal succeeds” (有志者事竟成) — Chinese education begins by helping learners discover their heart’s direction.'],
        ['心', '勇', '合', '梦'],
        ['有志者，事竟成', 'yǒu zhì zhě, shì jìng chéng', '怀抱坚定志向并踏实坚持的人，终将达成目标', 'Where there is a resolute heart, success follows']
      ),
      entry(
        '勇', 'yǒng', ['勇敢；勇气；勇毅', 'brave; courageous; valor'], 'phono-semantic', ['甬', '力'],
        ['上「甬」既表声亦含“泉涌奋发”之势，下为「力（力量）」——内心涌起澎湃无畏的力量，敢于迎难而上，即是「勇」！', '甬 (phonetic, and “welling upward”) over strength (力) — inner courage surging up to face any challenge!'],
        ['儒家将「智、仁、勇」并称“天下三达德”，强调真正的「勇」不是鲁莽逞强，而是“知耻近乎勇”与“见义勇为”的担当气概。', 'Confucian classics rank Wisdom (智), Benevolence (仁), and Courage (勇) as the three universal virtues — pairing bravery with empathy and clear judgment.'],
        ['志', '义', '智', '武'],
        ['勇往直前', 'yǒng wǎng zhí qián', '无畏艰难险阻、坚定乐观地一路向前迈进', 'Pressing bravely straight ahead without fear']
      ),
    ],
  },
];
