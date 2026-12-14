// Realm 4: 哲思与雅意 (Philosophy, Literati Arts & Mind-Body) — 3 Galleries × 16 Curated Characters = 48 Characters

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

export const SPIRIT_GALLERIES = [
  {
    id: 'gallery-philosophy',
    realm: 'spirit',
    coverChar: '和',
    accentColor: '#1F4E43',
    title: bi('东方哲学与君子品格', 'Eastern Philosophy & Virtue'),
    subtitle: bi('读懂「道、德、和、仁、义、礼、智、信」，把握理解中国思想世界的八把钥匙', 'Dao, De, Harmony, Benevolence, Ritual & Trust — the foundational characters of Chinese thought'),
    curatorialNote: bi(
      '想要真正读懂中国人的处世逻辑与价值底色，绕不开儒家“仁义礼智信”与道家“道法自然”。令人惊叹的是，这些深邃的哲学概念都生长自极朴素的日常画面：二人相亲为「仁」，禾苗入口为「和」，人言无欺为「信」，直心而行为「德」。',
      'To understand Chinese values, start with the characters themselves: benevolence (仁) is two people standing together, harmony (和) is grain shared at every mouth, trust (信) is a person standing by their word, and virtue (德) is walking with an upright heart.'
    ),
    entries: [
      entry(
        '道', 'dào', ['道路；规律；道家', 'the Way (Dao); road; principle'], 'compound', ['辶', '首'],
        ['外为道路行走「辶」，内为人的头颅「首」——人迈步走在宽阔大路上，本义为道路，后升华为万物运行的根本规律「道」。', 'Walking radical 辶 paired with 首 (head/leading) — a path walked purposefully, elevating from “road” to “the Way” governing the cosmos.'],
        ['老子《道德经》将「道」推向世界哲学殿堂，英语直接音译为 Dao / Tao；从「茶道」「书道」到日常「知道」「道理」，它无处不在。', 'Immortalized in Laozi’s Daodejing (borrowed into English as Dao/Tao), 道 lives in daily words too — from 茶道 (way of tea) to 知道 (know) and 道理 (reason).'],
        ['德', '行', '天', '水'],
        ['道法自然', 'dào fǎ zì rán', '万事万物之道顺应自然本真规律，道家核心智慧', 'The Way follows the natural order']
      ),
      entry(
        '德', 'dé', ['品德；德行', 'virtue; moral character'], 'compound', ['彳', '十', '目', '心'],
        ['古文字由「彳（行走）」「直（目视端正）」与「心」构成——眼睛看得端正、心里想得坦荡、脚下走得正直，就是「德」！', 'Combines footsteps (彳), straight gaze (直/十+目), and heart (心) — walking straight with clear eyes and an upright heart defines virtue!'],
        ['儒家与道家皆重「德」：个人修养称「美德」，受人感恩称「恩德」，厚德载物更强调高尚品德能够涵容万物、赢得长久信赖。', 'Both Confucian and Daoist traditions anchor character in 德 — from everyday “virtue” (美德) to the ideal of carrying the world with generous integrity (厚德载物).'],
        ['道', '仁', '心', '正'],
        ['厚德载物', 'hòu dé zài wù', '以深厚宽广的品德包容滋养万物，出自《易经》', 'Carry the world with deep, generous virtue']
      ),
      entry(
        '和', 'hé', ['和谐；温和；共同', 'harmony; peace; gentle'], 'phono-semantic', ['禾', '口'],
        ['左为庄稼「禾」，右为「口」：原指音乐唱和与五味调和，也被诗意解读为“人人有粮入口、丰衣足食则天下安宁”。', 'Grain (禾) beside mouth (口): originally musical and culinary harmony, also memorably read as “when every mouth has grain, peace flourishes.”'],
        ['“和而不同”是中华外交与人际交往的最高智慧：不强求千篇一律，而是在尊重彼此文化差异的基础上求同存异、美美与共。', '“Harmony without uniformity” (和而不同) is a cornerstone Chinese ideal — respecting differences while living together warmly.'],
        ['禾', '中', '贵', '礼'],
        ['和而不同', 'hé ér bù tóng', '君子在尊重差异的前提下和谐共处，而非盲目附和', 'Harmony in diversity']
      ),
      entry(
        '仁', 'rén', ['仁爱；仁厚', 'benevolence; humaneness'], 'compound', ['亻', '二'],
        ['左为单人旁「亻」，右为数字「二」：一个人独处无所谓伦理，两个人相遇相处，懂得设身处地关爱他人，便是「仁」！', 'Person (亻) + two (二): ethics begins the moment two people meet — treating another human with empathy and care is 仁!'],
        ['「仁」是孔子思想的绝对核心，即“己所不欲，勿施于人”。它把抽象道德拉回最朴素的同理心，跨越两千多年依然闪耀人性光辉。', 'The very heart of Confucius’s teaching — summed up in the Silver Rule: “Do not impose on others what you yourself do not desire.”'],
        ['人', '义', '礼', '爱'],
        ['仁者爱人', 'rén zhě ài rén', '怀有仁德之心的人发自内心地关爱尊重他人', 'The benevolent genuinely love and care for people']
      ),
      entry(
        '义', 'yì', ['道义；义气；意义', 'righteousness; loyalty; meaning'], 'compound', ['丶', '乂'],
        ['繁体「義」上为温顺祥美的「羊」，下为手持礼器仪仗的「我」——以端正庄重的仪态坚守公道与尊严，即为「义」。', 'Traditional 義 placed auspicious sheep (羊) above 我 (originally a ceremonial halberd) — upholding dignity, fairness, and moral courage.'],
        ['中文里「义」既有大是大非的「正义」，也有朋友间雪中送炭的「情义」「义气」；古典小说《三国演义》正以忠义精神震撼古今。', '义 spans civic justice (正义) and steadfast friendship (情义), immortalized in the epic Romance of the Three Kingdoms.'],
        ['仁', '信', '忠', '羊'],
        ['见义勇为', 'jiàn yì yǒng wéi', '看见合乎正义的事勇敢挺身而出、扶危济困', 'Acting courageously for what is right']
      ),
      entry(
        '礼', 'lǐ', ['礼仪；礼物', 'ritual; etiquette; gift'], 'phono-semantic', ['礻', '乚'],
        ['繁体「禮」左为祭祀神案「礻」，右「豊」是盛满双串美玉的高足礼器；简化字「礼」清晰保留核心祭祀意符「礻」。', 'Traditional 禮 paired the altar radical 礻 with a ritual vessel holding twin jade strings; modern 礼 preserves 礻 for reverence and courtesy.'],
        ['中国素称「礼仪之邦」：「礼」从古代祭祀演变为日常温润的分寸感——双手递茶、礼让长者、往来赠礼，皆以「礼」传递尊重。', 'Known as the “Land of Etiquette” (礼仪之邦), China weaves 礼 into daily grace — pouring tea with both hands, yielding to elders, and thoughtful gifting.'],
        ['福', '玉', '宾', '谦'],
        ['礼尚往来', 'lǐ shàng wǎng lái', '礼节讲究彼此真诚回馈、相互尊重', 'Courtesy calls for warm reciprocity']
      ),
      entry(
        '智', 'zhì', ['智慧；明智', 'wisdom; insight'], 'phono-semantic', ['知', '日'],
        ['上为「知（如箭矢般迅捷说中要害）」，下为明亮的「日（太阳）」——既有渊博学识，又如白昼阳光般洞明通透，方为「智」。', 'Knowledge (知: swift as an arrow) shining above the sun (日) — wisdom is knowledge illuminated by clear judgment.'],
        ['中文细腻区分「聪明（机敏）」与「智慧（长远格局与善意）」：“智者乐水”赞美智慧如水流般灵动变通、润泽他人。', 'Chinese distinguishes quick cleverness (聪明) from deeper wisdom (智慧) — compared by Confucius to water for its adaptability and clarity.'],
        ['知', '日', '明', '悟'],
        ['大智若愚', 'dà zhì ruò yú', '真正拥有大智慧的人谦逊内敛、不炫耀锋芒', 'True wisdom appears unassuming and humble']
      ),
      entry(
        '信', 'xìn', ['诚信；书信；信任', 'trust; honesty; letter'], 'compound', ['亻', '言'],
        ['左为「亻（人）」，右为「言（话语）」：一个人说出口的话能够站得住脚、言出必行，正是「信」最震撼人心的构字哲学！', 'Person (亻) standing right beside their words (言): keeping your word defines trust, honesty, and credibility — unforgettable visual ethics!'],
        ['孔子说“人而无信，不知其可也”。由「诚信」进一步延伸出传递可靠消息的「书信」「微信（WeChat）」，让古老汉字活在指尖。', 'Confucius taught that a person cannot stand without trust (信). Today the same character powers modern life in “letter” (书信) and WeChat (微信)!'],
        ['人', '言', '诚', '鼎'],
        ['言而有信', 'yán ér yǒu xìn', '说话算数、恪守承诺，做人与合作之根本', 'True to one’s word']
      ),
      entry(
        '谦', 'qiān', ['谦虚；谦和', 'humble; modest'], 'phono-semantic', ['讠', '兼'],
        ['言字旁「讠」表谈吐风度，右「兼」表声亦含“广纳众长、兼容并蓄”之意——说话不自满、虚心听取他人之长即为「谦」。', 'Speech radical 讠 + 兼 (phonetic, and “holding multiple views together”) — speaking without arrogance while staying open to others.'],
        ['「谦虚」是理解中国人交际方式的关键密码：面对称赞时常说“哪里哪里，过奖了”，并非不自信，而是尊重对方、留有进步空间的修养。', 'Modesty (谦虚) decodes Chinese conversation: responding “Not at all, you flatter me” to praise isn’t false modesty — it expresses grace and a desire to keep growing.'],
        ['言', '礼', '竹', '诚'],
        ['谦谦君子', 'qiān qiān jūn zǐ', '谦逊温和、彬彬有礼而有深厚涵养的君子', 'A humble, gracious person of noble character']
      ),
      entry(
        '诚', 'chéng', ['真诚；诚实', 'sincere; honest'], 'phono-semantic', ['讠', '成'],
        ['左为言字旁「讠」，右为「成（实现、兑现）」：话语说得出更能做得到、化为真实行动，便是「诚」。', 'Speech radical 讠 + 成 (“accomplish/realize”) — sincerity means words that genuinely become reality.'],
        ['《中庸》云“诚者，天之道也”。中国文化相信真诚最能打动人心，「精诚所至，金石为开」鼓励人以赤诚之心对待友谊与事业。', 'The Doctrine of the Mean calls sincerity the way of Heaven — reflected in “utter sincerity can even split metal and stone” (精诚所至，金石为开).'],
        ['信', '言', '善', '心'],
        ['精诚所至，金石为开', 'jīng chéng suǒ zhì, jīn shí wéi kāi', '极其真诚的努力足以感化一切、攻克最难的障碍', 'Utter sincerity moves even metal and stone']
      ),
      entry(
        '善', 'shàn', ['善良；善于', 'kind; good; skilled'], 'compound', ['羊', '口'],
        ['上部为吉祥温顺的「羊」，下部古写作两个「言」字（后简为「口」），原指温和吉祥的话语与美好品德，引申为「善良」「擅长」。', 'Auspicious sheep (羊) over gentle words (言/口) — originally kind, harmonious speech, expanding into moral goodness (善良) and skill (善于).'],
        ['启蒙经典《三字经》开篇第一句便是“人之初，性本善”，寄托中华文化对人性向善的温暖信念与乐观期许。', 'China’s classic children’s primer opens with “At birth, human nature is fundamentally good” (人之初，性本善) — an enduring vote of faith in humanity.'],
        ['羊', '德', '仁', '美'],
        ['与人为善', 'yǔ rén wéi shàn', '怀着善意待人处事、乐于成人之美', 'Treating others with warmth and goodwill']
      ),
      entry(
        '正', 'zhèng', ['端正；公正', 'upright; straight; just'], 'compound', ['一', '止'],
        ['甲骨文上端是一座方城（后简为一横「一」），下方是一只朝目标直行的脚掌「止」——径直迈步不偏不倚，引申为「端正」「正义」。', 'Oracle Bone 正 showed a foot (止) marching straight toward a destination (一) — “straight and unswerving”, evolving into uprightness and justice.'],
        ['传统书法评判字骨讲究“心正则笔正”；由于「正」恰好 5 画且横竖分明，中国人在生活中也习惯用写「正」字来清晰计数！', 'Calligraphers say “an upright heart makes upright brushwork.” Because 正 has exactly 5 crisp strokes, Chinese people also use it as their universal tally mark!'],
        ['中', '直', '德', '义'],
        ['堂堂正正', 'táng táng zhèng zhèng', '光明磊落、端正大方，毫无虚伪做作', 'Upright, open, and honorable']
      ),
      entry(
        '中', 'zhōng', ['中心；中和；中国', 'center; balance; China'], 'pictograph', ['口', '丨'],
        ['甲骨文画着一根直立旗杆插在广场中央，上下飘动旗帜以观测风向、召集众人，本义即“中央、正中”。', 'Oracle Bone 中 planted a banner pole right at the center of a square to read the wind and rally the people — literally “center”.'],
        ['「中」不仅组成「中国（中央之国）」，更代表儒家「中庸」智慧：不偏激、不走极端，在动态平衡中寻找恰到好处的「中和」之美。', 'Beyond naming China (中国), 中 embodies the philosophical ideal of balance (中庸) — avoiding extremes to find poised equilibrium.'],
        ['国', '和', '正', '道'],
        ['允执厥中', 'yǔn zhí jué zhōng', '处事始终秉持公正平和、不偏不倚的中正之道', 'Holding faithfully to the balanced middle path']
      ),
      entry(
        '忠', 'zhōng', ['忠诚；忠厚', 'loyal; devoted'], 'phono-semantic', ['中', '心'],
        ['上「中」既表声亦指“不偏不倚”，下「心」表内心——心居正中、不怀二心、尽心竭力做好本分，正是「忠」的本义！', 'Center (中) over heart (心) — keeping one’s heart centered, wholehearted, and true without wavering.'],
        ['古代士人解读“尽己之谓忠”：不仅是对国家与朋友的忠诚，更是对自己所热爱之事与内心良知的全心投入。', 'Classics define 忠 as “giving one’s whole heart” — devotion not just to country or friends, but to one’s conscience and calling.'],
        ['中', '心', '信', '孝'],
        ['忠言逆耳', 'zhōng yán nì ěr', '出于真心诚意的劝告虽听起来不顺耳，却最有益于成长', 'Honest advice may sting the ear, yet serves us best']
      ),
      entry(
        '孝', 'xiào', ['孝顺；孝敬', 'filial devotion; respect elders'], 'compound', ['耂', '子'],
        ['上部为年迈长者「老」省形，下部为年轻孩儿「子」——子女弯腰搀扶、承托起年长父母的温情画面，一目了然！', 'An elder (老) supported gently from below by a child (子) — one of the most moving family pictograms in the entire language.'],
        ['「孝」是中国家庭代际温情的纽带，强调的不只是物质奉养，更是「敬」与「陪伴」：常回家看看、听长辈聊聊家常，就是最暖的孝心。', 'Filial care (孝) binds Chinese generations together — emphasizing not only supporting aging parents, but genuine respect, listening, and companionship.'],
        ['父', '母', '亲', '家'],
        ['百善孝为先', 'bǎi shàn xiào wéi xiān', '在诸多美德中，感恩孝敬父母长辈排在最前面', 'Among all virtues, gratitude to parents comes first']
      ),
      entry(
        '静', 'jìng', ['宁静；静心', 'tranquil; still; calm'], 'phono-semantic', ['青', '争'],
        ['左为清雅「青」表声亦含澄澈之美，右「争」原指细心梳理、平息纷扰——让喧嚣归于澄明安宁，即是「静」。', 'Verdant clarity (青, sound & nuance) + 争 (calming tangle) — settling outward noise into clear, unruffled serenity.'],
        ['诸葛亮家训名句“非淡泊无以明志，非宁静无以致远”影响深远；无论品茶、练书法还是打太极，中国文化都推崇以「静」生慧。', 'Zhuge Liang’s letter to his son taught: “Without tranquility, one cannot reach far” (宁静致远) — stillness nurtures clarity in tea, calligraphy, and Taiji.'],
        ['安', '心', '悟', '清'],
        ['宁静致远', 'níng jìng zhì yuǎn', '唯有内心平静专注，才能思考深远、走得长远', 'Through inner stillness, one travels far']
      ),
    ],
  },

  {
    id: 'gallery-arts',
    realm: 'spirit',
    coverChar: '文',
    accentColor: '#264573',
    title: bi('礼乐书画与文房雅意', 'Calligraphy, Poetry & Literati Arts'),
    subtitle: bi('笔墨纸印间流淌三千年文脉，琴棋书画诗词戏曲织就东方审美殿堂', 'Brush, ink, paper, seals, music, Go, poetry, and opera — the aesthetic soul of Chinese civilization'),
    curatorialNote: bi(
      '汉字本身就是一门流动的视觉艺术。古代文人以「琴棋书画」涵养心性，以「笔墨纸砚」挥洒丹青，以「诗词歌舞戏」抒发悲欢。走入这方文房展厅，可以看见中华艺术如何把文字、线条、音韵与留白融为一体。',
      'Chinese characters are living art. Traditional scholars cultivated the mind through the Four Arts — zither (琴), Go (棋), calligraphy (书), and painting (画) — wielding brush, ink, paper, and crimson seals (笔墨纸印) to turn thought into visual poetry.'
    ),
    entries: [
      entry(
        '文', 'wén', ['纹理；文字；文化', 'pattern; script; culture'], 'pictograph', ['文'],
        ['甲骨文画着一个张臂站立的人，胸口绘有精美对称的彩绘纹饰——最初意为「花纹、纹理」，后升华为记录人类智慧的「文字」与「文化」。', 'Oracle Bone 文 sketched a standing figure wearing ornate painted patterns across the chest — evolving from “pattern” to “writing” and “culture” (文化).'],
        ['中文里「文明」是文化如日月朗照，「文学」是文字织就的艺术。一个「文」字将人类最早的审美纹饰与整个民族的精神传承相连。', '文 connects humanity’s earliest love of pattern to civilization (文明), literature (文学), and culture (文化) — art and literacy born from one root.'],
        ['字', '书', '画', '艺'],
        ['温文尔雅', 'wēn wén ěr yǎ', '谈吐温和、举止文雅有礼的君子风度', 'Gentle, cultured, and refined in manner']
      ),
      entry(
        '字', 'zì', ['汉字；名字', 'character; writing; courtesy name'], 'compound', ['宀', '子'],
        ['屋顶「宀」下生养着孩童「子」：本义是“生儿育女、繁衍滋生”；东汉许慎《说文解字》解释：独体象形为「文」，组合滋生出千千万万合体汉字为「字」！', 'A child (子) nurtured beneath a roof (宀): originally “bearing offspring”, applied to writing because simple pictographs (文) multiply into compound characters (字)!'],
        ['学完「文」与「字」，你便读懂了汉代文字学巨著《说文解字》的书名奥秘——先解独体「文」，再析合体「字」，整个汉字宇宙豁然开朗！', 'Together, 文 (simple pictographs) and 字 (derived compounds) explain why China’s first great dictionary is titled Shuowen Jiezi (《说文解字》)!'],
        ['文', '书', '家', '笔'],
        ['字字珠玑', 'zì zì zhū jī', '每个字都如珍珠美玉般精炼闪光，赞美诗文精妙', 'Every single character gleams like a pearl']
      ),
      entry(
        '书', 'shū', ['书写；书法；书籍', 'write; calligraphy; book'], 'compound', ['乛', '丨'],
        ['繁体「書」上为「聿（手握毛笔）」，下为「曰（言语）」——用手执笔把言语记录下来即是「书」，衍生出「书法」与「书籍」。', 'Traditional 書 placed a hand holding a brush (聿) over speech (曰) — turning spoken words into lasting script, books, and calligraphy (书法).'],
        ['中国「书法」被誉为“无言的诗，无形的舞”，篆隶楷行草五体各有筋骨神韵，不仅是记录工具，更是修身养性的国粹艺术。', 'Chinese calligraphy (书法) is hailed as “silent poetry and wordless dance” — where every brushstroke reveals the writer’s breath, rhythm, and temperament.'],
        ['笔', '墨', '纸', '画'],
        ['博览群书', 'bó lǎn qún shū', '广泛涉猎各类经典书籍，开阔眼界与胸襟', 'Widely read across myriad books']
      ),
      entry(
        '画', 'huà', ['绘画；画卷', 'paint; painting'], 'compound', ['一', '田', '凵'],
        ['繁体「畫」上为手执画笔「聿」，下为纵横有致的疆界「田」——持笔勾勒出万物轮廓与边界即为「画」。', 'Traditional 畫 showed a brush (聿) tracing crisp boundaries around a field (田) — outlining forms into a picture.'],
        ['中国传统「国画」讲究“书画同源”与“诗中有画，画中有诗”：不追求西方透视写实，而重水墨留白与传神写意。', 'Traditional Chinese ink painting (国画) shares brush technique with calligraphy, valuing expressive spirit (写意) and poetic empty space (留白) over photographic realism.'],
        ['书', '墨', '山', '诗'],
        ['诗情画意', 'shī qíng huà yì', '如古典诗词般富于情致、如水墨丹青般美妙动人', 'Filled with poetic feeling and painterly grace']
      ),
      entry(
        '诗', 'shī', ['诗歌；唐诗', 'poetry; verse'], 'phono-semantic', ['讠', '寺'],
        ['左为言字旁「讠」，右「寺」表声亦联想到“心中所志”——《尚书》说“诗言志”，用凝练优美的韵律语言抒发心声即是「诗」。', 'Speech radical 讠 + phonetic 寺 — ancient classics define 诗 as “words expressing the heart’s deepest aspirations.”'],
        ['中国是诗的国度：从三千年前的《诗经》，到李白、杜甫、王维群星璀璨的「唐诗」，寥寥二十字便能定格山河岁月与人间悲欢。', 'From the 3,000-year-old Book of Songs to Tang masterpieces by Li Bai and Du Fu, Chinese poetry distills whole worlds into just 20 syllables.'],
        ['词', '歌', '画', '月'],
        ['诗中有画', 'shī zhōng yǒu huà', '苏轼盛赞王维诗作意境如画，读诗便如赏水墨长卷', 'A painting lives inside every line of the poem']
      ),
      entry(
        '词', 'cí', ['宋词；词语', 'ci lyric poetry; word'], 'phono-semantic', ['讠', '司'],
        ['言字旁「讠」表语言文辞，右「司」表声；既指现代汉语的「词语」，更专指中国文学史上可配乐歌唱的璀璨文体「宋词」。', 'Speech radical 讠 + phonetic 司 — meaning both modern “word/phrase” and the lyrical, musical “Song ci” poetry genre.'],
        ['宋代苏轼、李清照、辛弃疾把长短错落的「词」推向高峰，既有“明月几时有”的豪放旷达，也有“知否知否”的婉约深情。', 'Song Dynasty ci poets like Su Shi and Li Qingzhao wrote unequal-length lines set to melodies — ranging from sweeping heroism to tender reflection.'],
        ['诗', '歌', '言', '语'],
        ['妙语连珠', 'miào yǔ lián zhū', '精妙风趣的词句如串串珍珠般接连而出', 'Brilliant turns of phrase flowing like a string of pearls']
      ),
      entry(
        '歌', 'gē', ['歌曲；歌唱', 'song; sing'], 'phono-semantic', ['哥', '欠'],
        ['右部「欠」原像一个人张大嘴巴舒展呼气高歌的侧影，左「哥」表声——放声吟唱，寄托人类最本真的欢欣与思念。', 'Right component 欠 sketches a person opening their mouth to exhale in song; left 哥 provides the sound.'],
        ['中国拥有五十六个民族绚丽多姿的民歌传统（如《茉莉花》享誉全球），古人更讲究“诗乐一体”，好诗原本都是可以吟唱的歌！', 'China’s 56 ethnic groups preserve rich folk song traditions (like Jasmine Flower 《茉莉花》), and ancient Chinese poems were originally sung aloud.'],
        ['舞', '诗', '琴', '戏'],
        ['载歌载舞', 'zài gē zài wǔ', '一边欢快歌唱一边翩翩起舞，洋溢热烈节庆氛围', 'Singing and dancing together in joyful celebration']
      ),
      entry(
        '舞', 'wǔ', ['舞蹈；飞舞', 'dance; flourish'], 'pictograph', ['⺮', '舛'],
        ['甲骨文传神画出一个舒展双臂、两手各握羽毛或彩绸翩翩起舞的人形，后来下方添上双足「舛」强调轻盈舞步！', 'Oracle Bone 舞 sketched a dancer with outstretched arms holding flowing plumes or silk ribbons; two nimble feet (舛) were added below!'],
        ['从敦煌飞天长袖善舞到春节腾跃的「舞龙舞狮」，再到书法家笔下“龙飞凤舞”的线条韵律，「舞」贯通了中华舞台与视觉美学。', 'From Dunhuang’s silk-ribbon celestial dancers to festive dragon and lion dances, 舞 even describes lively brushstrokes dancing across paper!'],
        ['歌', '鼓', '戏', '龙'],
        ['龙飞凤舞', 'lóng fēi fèng wǔ', '形容书法笔势奔放潇洒，或山势蜿蜒灵动', 'Soaring like a dragon and dancing like a phoenix']
      ),
      entry(
        '琴', 'qín', ['古琴；琴弦', 'guqin zither; musical instrument'], 'phono-semantic', ['王', '王', '今'],
        ['上部两个「王」实为两排美玉琴徽与丝弦的象形，下部「今」表声——原指拥有三千多年历史的中国七弦「古琴」。', 'Two jade-inlaid soundboards/strings (王 + 王) over phonetic 今 — originally the 3,000-year-old seven-stringed guqin zither.'],
        ['“伯牙绝弦”的「知音」故事正因古琴而生：高山流水遇知音，让古琴成为高洁友谊与文人雅士修心第一乐器（琴棋书画之首）。', 'The legend of Bo Ya playing the guqin for his sole soulmate Zhong Ziqi gave Chinese the word 知音 (“one who knows the tone” — true kindred spirit).'],
        ['棋', '书', '画', '玉'],
        ['高山流水', 'gāo shān liú shuǐ', '源自伯牙子期古琴佳话，比喻乐曲精妙或难觅知音', 'High mountains and flowing waters — soulmate understanding']
      ),
      entry(
        '棋', 'qí', ['围棋；象棋', 'chess; Go (Weiqi)'], 'phono-semantic', ['木', '其'],
        ['左为「木」表木质棋盘与棋子，右「其」表声；在中国传统文化中，“琴棋书画”里的「棋」首推黑白纵横的「围棋」与中国象棋。', 'Wood radical 木 (wooden board) + phonetic 其 — referring above all to Go (围棋) and Chinese Chess (象棋).'],
        ['围棋仅用黑白两色棋子在十九路方格间演绎无穷变化，讲究大局观与“舍小就大”，如今已是风靡全球的东方智力美学象征。', 'Using only black and white stones on a 19×19 grid, Go (围棋) teaches balance, foresight, and letting go of small gains to win the whole board.'],
        ['琴', '书', '画', '智'],
        ['棋逢对手', 'qí féng duì shǒu', '对弈时遇到势均力敌的高手，比喻彼此实力相当、酣畅切磋', 'Meeting a worthy match on the chessboard']
      ),
      entry(
        '笔', 'bǐ', ['毛笔；笔法', 'writing brush; pen'], 'compound', ['⺮', '毛'],
        ['上为竹字头「⺮（竹管）」，下为「毛（柔软兽毫）」——竹竿配柔毫，完美道破中国传统毛笔的选材与构造！', 'Bamboo (⺮) over animal hair (毛) — literally telling you how a traditional Chinese calligraphy brush is crafted!'],
        ['相传秦代蒙恬改良毛笔，令宣纸上得以呈现粗细浓淡、刚柔并济的千变笔锋；「笔」位居“文房四宝”之首。', 'Flexible brush tips allow strokes to shift seamlessly from hairline to bold sweep — making 笔 the foremost of the Four Treasures of the Study.'],
        ['竹', '墨', '纸', '书'],
        ['妙笔生花', 'miào bǐ shēng huā', '仿佛笔尖绽放鲜花，赞美文采飞扬、才华横溢', 'Blossoms blooming from a wondrous brush']
      ),
      entry(
        '墨', 'mò', ['墨水；水墨', 'ink; inkstick'], 'compound', ['黑', '土'],
        ['上为松烟熏黑的「黑」，下为「土」：古人采集松烟或油烟，掺胶揉捏压制成坚硬如泥砖的墨锭，加水在砚台研磨化作乌黑墨汁。', 'Black soot (黑) pressed with clay-like binder (土) into a solid inkstick — ground with water on an inkstone before painting or writing.'],
        ['中国水墨画独创“墨分五色”（焦、浓、重、淡、清），仅凭一砚黑墨与清水的浓淡晕染，就能呈现烟雨江南的万千色彩！', 'Chinese ink painting achieves “five colors from black ink alone” — turning pine soot and water into misty peaks, rain, and glowing moonlight.'],
        ['笔', '纸', '书', '画'],
        ['泼墨挥毫', 'pō mò huī háo', '酣畅淋漓地运笔作画写字，展现豪迈洒脱的艺术激情', 'Splashing ink and sweeping the brush freely']
      ),
      entry(
        '纸', 'zhǐ', ['宣纸；纸张', 'paper; Xuan paper'], 'phono-semantic', ['纟', '氏'],
        ['绞丝旁「纟」暗藏一段科技史：最早的纸是以蚕丝残絮与麻纤维漂洗制成，后东汉蔡伦改良树皮破布造纸术，右「氏」表声。', 'Notice silk radical 纟! Early paper was pounded from silk and hemp fibers before Eastern Han inventor Cai Lun perfected plant-fiber papermaking (phonetic 氏).'],
        ['造纸术位列中国古代「四大发明」，经丝绸之路传遍全球、深刻推动人类文明传播；安徽「宣纸」更有“纸寿千年”之美誉。', 'One of China’s Four Great Inventions, papermaking transformed global literacy. Handmade Xuan paper (宣纸) can preserve ink masterpieces for a thousand years.'],
        ['丝', '笔', '墨', '书'],
        ['洛阳纸贵', 'luò yáng zhǐ guì', '佳作引发全城竞相抄阅以致纸价大涨，形容作品风靡一时', 'Paper prices soar in Luoyang — an instant literary sensation']
      ),
      entry(
        '印', 'yìn', ['印章；印刷', 'seal; stamp; print'], 'compound', ['𠂉', '卩'],
        ['甲骨文画着一只右手「爪」按压在一个跪坐人影「卩」上，本义为按压留痕，后来演变为雕刻名号盖于书画的红色「印章」与「印刷」。', 'Oracle Bone 印 showed a hand pressing down firmly to leave an impression — giving birth to carved personal seals (印章) and woodblock printing (印刷).'],
        ['中国书画讲究“诗书画印”四绝合一：一幅淡雅水墨画落款处盖上一枚朱红「印章」，瞬间点亮整幅画卷的平衡与神采。', 'A Chinese ink painting is unfinished until a vermilion carved seal (印章) stamps the corner — balancing quiet black ink with a spark of crimson.'],
        ['书', '画', '纸', '字'],
        ['心心相印', 'xīn xīn xiāng yìn', '彼此心意像印章相合般契合默契，不言自明', 'Hearts stamped together in seamless understanding']
      ),
      entry(
        '艺', 'yì', ['艺术；技艺', 'art; craft; skill'], 'compound', ['艹', '乙'],
        ['甲骨文画着一个人跪在地上、双手小心翼翼栽种一株嫩苗（繁体「藝」仍含草木与手）——细心培植草木的本领，升华为一切「艺术」「技艺」！', 'Oracle Bone 艺 depicted a kneeling gardener gently planting a sapling — showing that Chinese sees “art” and “craft” as patient cultivation!'],
        ['把“种树”引申为“艺术”，揭示了东方匠心观：真正的艺术不是一时炫技，而是像培育草木一样日复一日、用心浇灌的工夫。', 'Rooting “art” in “planting a sapling” reveals the Chinese view of mastery: true artistry grows through daily care, patience, and devotion.'],
        ['木', '苗', '书', '戏'],
        ['德艺双馨', 'dé yì shuāng xīn', '品德高尚与艺术造诣同样芬芳卓越，艺术界最高赞誉', 'Equally radiant in moral character and artistic mastery']
      ),
      entry(
        '戏', 'xì', ['戏曲；京剧；游戏', 'Chinese opera; drama; play'], 'phono-semantic', ['又', '戈'],
        ['繁体「戲」左从「虍（虎纹）」「豆」，右从「戈（兵器）」，原指古代盛大威武的军中演武与欢庆角抵，后演变为「戏曲」「戏剧」。', 'Traditional 戲 combined ceremonial banners and halberd (戈) — ancient martial spectacles that blossomed into theatrical drama and opera (戏曲).'],
        ['京剧、昆曲、越剧、川剧变脸构成了瑰丽的中国「戏曲」家族，融“唱念做打”与脸谱水袖于一体，一块空台便能演绎千军万马！', 'Peking Opera, Kunqu, and Sichuan face-changing unite singing, acrobatics, painted faces, and flowing sleeves — conjuring whole armies on a bare stage.'],
        ['歌', '舞', '鼓', '艺'],
        ['好戏连台', 'hǎo xì lián tái', '精彩剧目接连上演，也形容精彩活动层出不穷', 'One thrilling show after another']
      ),
    ],
  },

  {
    id: 'gallery-body-mind',
    realm: 'spirit',
    coverChar: '心',
    accentColor: '#A83324',
    title: bi('身心感知与内在修为', 'Body, Perception & Inner Mind'),
    subtitle: bi('古人认为“心之官则思”——从耳目口手足到内心体悟，汉字把身体写成了哲学', 'Ancient Chinese placed thought inside the heart (心) — see how eyes, ears, hands, and feet build mental life'),
    curatorialNote: bi(
      '英语用 head/brain 思考、用 heart 感受；而中国古人相信「心」既主情感，也主思考与觉悟——所以「思、想、感、悟、意、忘」全都有「心」！再加上目、耳、口、手、足五大感官象形母字，便构成了汉语描绘身体、言语与功夫修为的核心网络。',
      'English thinks with the head and feels with the heart, yet ancient Chinese placed BOTH emotion and thought inside 心 (heart-mind) — powering 思, 想, 感, and 悟! Alongside 目 (eye), 耳 (ear), 口 (mouth), 手 (hand), and 足 (foot), these roots turn the human body into a map of perception.'
    ),
    entries: [
      entry(
        '心', 'xīn', ['心脏；心意；思维', 'heart; mind; intention'], 'pictograph', ['心'],
        ['甲骨文生动勾勒出人体心脏轮廓与心房脉管；处于汉字左偏旁时化作竖心旁「忄」（情、悟），位于底部则作「心」（思、想、感）。', 'Oracle Bone 心 traced the anatomical outline of a human heart; on the left of compounds it becomes 忄, and at the bottom it anchors 思, 想, and 感.'],
        ['理解“心 = heart-mind（身心合一）”是读懂中文的关键：「用心」是专注认真，「耐心」是沉稳坚持，「开心」是内心豁然舒展！', 'Knowing 心 means “heart-mind” unlocks everyday gems: 用心 (devoted/attentive), 耐心 (patient), and 开心 (“open-hearted” = happy!).'],
        ['思', '想', '感', '悟'],
        ['将心比心', 'jiāng xīn bǐ xīn', '把自己的心比作他人的心，设身处地体谅对方', 'Measure another’s heart by your own — empathy']
      ),
      entry(
        '思', 'sī', ['思考；思念', 'think; reflect; miss'], 'compound', ['田', '心'],
        ['注意！上部「田」在古文字中并非农田，而是人头囟门「囟（脑门）」的象形！头脑与「心」相通共振，完美会意“深思、思念”！', 'Surprise! The top 田 wasn’t originally a farm field — it was the skull/brain (囟)! Brain and heart (心) resonating together mean “thought” and “longing”!'],
        ['既可指理性推敲的「思考」「思想」，也可指李白“低头思故乡”的绵长「思念」，展现中文融理性与深情于一字之美。', '思 bridges crisp reasoning (思考, think) and tender homesickness (思念, miss) — famously heard in Li Bai’s Quiet Night Thought.'],
        ['心', '想', '乡', '月'],
        ['饮水思源', 'yǐn shuǐ sī yuán', '喝着甘泉不忘水源，常怀感恩与回望之心', 'Remember the source while drinking the water']
      ),
      entry(
        '想', 'xiǎng', ['思念；想象；希望', 'think; imagine; want'], 'phono-semantic', ['相', '心'],
        ['上为「相（目看树木，细细端详并表声）」，下为「心」——在心里浮现出对方的模样细细端详，引申为「想念」「想象」「想要」。', '相 (“observe closely” + sound) over 心 (heart) — picturing a person or scene inside your heart!'],
        ['从「想家」到「理想（心中向往的蓝图）」与「想象」，「想」字温柔串联起记忆中的过去与憧憬中的未来。', 'Whether missing home (想家), imagining (想象), or pursuing an ideal (理想), 想 paints pictures inside the heart-mind.'],
        ['心', '思', '目', '象'],
        ['异想天开', 'yì xiǎng tiān kāi', '奇特而天马行空的想象力', 'Bold, imaginative flights of fancy']
      ),
      entry(
        '感', 'gǎn', ['感受；感动；感恩', 'feel; be moved; gratitude'], 'phono-semantic', ['咸', '心'],
        ['上「咸」表声亦含“全部触及”之意，下「心」表心灵——外界人事触动整个心弦，产生共鸣即是「感」。', '咸 (phonetic, and “all/completely”) over 心 (heart) — when the outer world touches every string of the heart.'],
        ['「感谢」「感恩」「感动」都以「感」领衔：中国文化珍惜人与人之间细腻的心灵共振，所谓“感同身受”。', 'Gratitude (感谢), being moved (感动), and empathy (“feeling as if it happened to oneself”, 感同身受) all spring from this resonant heart.'],
        ['心', '情', '爱', '悟'],
        ['感同身受', 'gǎn tóng shēn shòu', '心里深切体会他人的感受，仿佛自己亲身经历一样', 'Feeling another’s experience as if it were your own']
      ),
      entry(
        '悟', 'wù', ['领悟；觉悟', 'realize; awaken; enlighten'], 'phono-semantic', ['忄', '吾'],
        ['左为竖心旁「忄」，右为「吾（自我，兼表声）」——与自己的内心深度对话，豁然贯通的那一瞬间，就是「悟」！', 'Heart radical 忄 + 吾 (“I / self”, also phonetic) — waking up through honest dialogue with your own heart!'],
        ['「悟」是中国禅宗与艺术学习极看重的境界：不仅靠死记硬背，更靠日积月累后的「顿悟」与「体悟」，如孙悟空之名亦寓“悟透空明”。', 'Central to Chan (Zen) and traditional arts, 悟 celebrates sudden insight after patient practice — it is even the middle character in Sun Wukong (孙悟空)!'],
        ['心', '静', '智', '道'],
        ['恍然大悟', 'huǎng rán dà wù', '突然间彻底明白过来、豁然开朗的欣喜瞬间', 'A sudden flash of complete clarity']
      ),
      entry(
        '目', 'mù', ['眼睛；目光；目录', 'eye; gaze; catalogue'], 'pictograph', ['目'],
        ['甲骨文横着画出逼真的眼眶与居中瞳孔；后来为顺应竖行书写习惯，眼睛旋转 90 度立了起来，化作端正的「目」。', 'Oracle Bone 目 drew a horizontal eye with iris; to fit vertical calligraphy columns, it rotated 90 degrees upright!'],
        ['「目」作偏旁衍生出看、眼、眉、睡、相、盲等视觉汉字；更引申为提纲挈领的「目标」「目录」「一目了然」。', 'Rotating that eye unlocked 看 (look), 眼 (eye), 睡 (sleep), and figurative gems like 目标 (goal) and 一目了然 (“clear at a single glance”).'],
        ['看', '望', '耳', '明'],
        ['一目了然', 'yī mù liǎo rán', '只看一眼就全部清清楚楚，形容条理明晰', 'Crystal clear at a single glance']
      ),
      entry(
        '看', 'kàn', ['看见；看望', 'look; watch; visit'], 'compound', ['手', '目'],
        ['上部是一只微微倾斜遮在额前的「手」，下部是一双远眺的眼睛「目」——烈日下把手搭在眉梢挡光远望，堪称最传神的动作会意字！', 'A tilted hand (手) shading the eyes (目) from sunlight to peer into the distance — an unforgettable gesture frozen in ink!'],
        ['下次在户外抬手遮阳远眺时，你会立刻想起「看」的构字画面！中文里拜访亲友也温暖地叫「看望」，重在亲眼见上一面。', 'Next time you shield your eyes from the sun, you are literally acting out 看! Visiting loved ones is warmly called 看望 (“going to see them”).'],
        ['手', '目', '望', '亲'],
        ['刮目相看', 'guā mù xiāng kàn', '擦亮眼睛重新看待进步神速的人，赞美蜕变成长', 'Look at someone with fresh eyes of admiration']
      ),
      entry(
        '望', 'wàng', ['远望；希望', 'gaze afar; hope'], 'compound', ['亡', '月', '王'],
        ['古文字画着一个人站在高土坡上，睁大眼睛仰望夜空明月——既描绘「仰望」「远望」，更寄托人们对未来的无限「希望」。', 'Ancient 望 drew a figure standing on a hill gazing up at the full moon — uniting “looking afar” with “hope” (希望).'],
        ['农历十五满月在古籍中称「望日」，因为此时日月遥遥相对。仰望星空与明月，让这个字天然带着开阔与憧憬的温度。', 'In the lunar calendar, the 15th full moon day is called 望日 (“Gazing Day”). Looking up toward moonlight gives 望 its luminous sense of hope.'],
        ['月', '目', '看', '星'],
        ['喜出望外', 'xǐ chū wàng wài', '意想不到的好消息带来超出期望的喜悦', 'Overjoyed beyond all expectations']
      ),
      entry(
        '耳', 'ěr', ['耳朵；倾听', 'ear'], 'pictograph', ['耳'],
        ['甲骨文准确勾勒出人耳外廓与耳轮褶皱的侧面形态；由它衍生出「听」「闻」「聪」「声」「联」等一系列与听觉、沟通有关的汉字。', 'Oracle Bone 耳 traced the curved outer rim of a human ear — forming the root of 闻 (hear), 聪 (sharp-eared/clever), and 联 (connect).'],
        ['中文赞美有智慧的人为「聪明」——左「耳」善于倾听、右「目/心」敏于观察思考，说明真正聪明的人首先是一位耐心的倾听者！', 'Look inside 聪明 (intelligent): ear (耳), eye, and heart come first — reminding us that wisdom begins with listening well!'],
        ['听', '目', '口', '智'],
        ['洗耳恭听', 'xǐ ěr gōng tīng', '谦逊专注地恭敬倾听他人教诲或分享', 'Listening with utmost respect and attention']
      ),
      entry(
        '听', 'tīng', ['倾听；听从', 'listen; hear'], 'phono-semantic', ['口', '斤'],
        ['繁体「聽」极其富有人文深意：左有「耳（倾听）」，右有「十目一心」——仿佛倾听他人时，要调动耳朵、专注目光与一颗真诚的心！', 'Traditional 聽 is famous among learners: it hides ear (耳), eyes (目), and a whole heart (心) — teaching that true listening engages your whole being!'],
        ['简体「听」虽简为「口 + 斤」，但对照繁体「聽」讲给外国学习者听，几乎人人都会对汉字隐藏的沟通哲学赞叹不已。', 'Even though simplified 听 streamlines writing, sharing traditional 聽 (“listen with ears, eyes, and one undivided heart”) delights every learner.'],
        ['耳', '心', '言', '乐'],
        ['兼听则明', 'jiān tīng zé míng', '广泛听取多方意见才能头脑清醒、明辨是非', 'Listen to all sides and you will be enlightened']
      ),
      entry(
        '口', 'kǒu', ['嘴巴；入口；人口', 'mouth; opening; voice'], 'pictograph', ['口'],
        ['甲骨文画出一张微微上扬微笑的嘴巴轮廓；它是汉语里极高产的部首之一，既管饮食（吃、喝、味），也管歌唱与问答（唱、问、和）。', 'Oracle Bone 口 drew a gently upturned smiling mouth — powering characters for dining (吃, 味), singing (唱), and dialogue (问, 和).'],
        ['「口」还形象地指代一切通道与数量：山间通道叫「山口」，家门外叫「门口」，一家几个人温馨地数作「一家三口」。', '口 also maps openings and family warmth: doorway (门口), mountain pass (山口), and counting family members as “mouths” (一家三口).'],
        ['言', '吃', '品', '和'],
        ['口若悬河', 'kǒu ruò xuán hé', '口才流畅滔滔不绝，宛如瀑布奔流', 'Speaking with eloquence like a cascading river']
      ),
      entry(
        '言', 'yán', ['言语；名言', 'speech; words; saying'], 'compound', ['亠', '口'],
        ['古文字在「口」上方画出吹奏乐器或向上飘散的音波线条，表示从口中发出的有意义的话语；作左偏旁简化为言字旁「讠」。', 'Ancient 言 drew sound waves or a reed rising out of 口 (mouth) — meaningful spoken words. As a left radical it becomes 讠.'],
        ['中国文化极重言语的分量：信守诺言是「信」，真诚话语是「诚」，凝练千年的智慧句子是「名言」「格言」。', 'Chinese prizes the power of speech: words kept become trust (信), words fulfilled become sincerity (诚), and timeless sayings become 名言.'],
        ['语', '信', '诚', '谦'],
        ['言简意赅', 'yán jiǎn yì gāi', '言语精炼简明，却把深意表达得完整透彻', 'Concise in words, rich in meaning']
      ),
      entry(
        '语', 'yǔ', ['语言；汉语；论语', 'language; speech; dialogue'], 'phono-semantic', ['讠', '吾'],
        ['言字旁「讠」表语言，右「吾（我）」既表声又含彼此你来我往交谈之意——古人称“自言曰言，答述曰语”，合称「语言」。', 'Speech radical 讠 + 吾 (“I”, phonetic). Classics noted: speaking aloud is 言, conversing back and forth is 语 — together 语言 (language).'],
        ['儒家经典《论语》记录了孔子与弟子的鲜活对话；「成语」则是浓缩历史典故的四字宝石，学好成语就像读懂中国文化的精华密码。', 'Confucius’s Analects is titled 《论语》 (“Selected Dialogues”), while four-character idioms (成语) distill millennia of history into gems.'],
        ['言', '词', '诗', '文'],
        ['语重心长', 'yǔ zhòng xīn cháng', '话语诚恳深刻、饱含长辈或挚友的殷切关怀', 'Heartfelt words spoken with deep care']
      ),
      entry(
        '手', 'shǒu', ['双手；巧手；高手', 'hand; skill'], 'pictograph', ['手'],
        ['甲骨文画出一只五指清晰舒展的手掌与手腕；作左偏旁化作提手旁「扌」，衍生出打、拉、推、抱、握等上百个手部动作汉字！', 'Oracle Bone 手 spread all five fingers atop a wrist; as left radical 扌 it drives over a hundred action verbs across HSK 3.0!'],
        ['汉字对巧手充满敬意：技艺出众的人叫「高手」「能手」，携手合作叫「联手」，相知如亲兄弟般亲切则称「手足之情」。', 'Skillful masters are honored as 高手 (“high hands”), teamwork is 联手 (“joining hands”), and siblings are called “hands and feet” (手足).'],
        ['足', '看', '友', '艺'],
        ['得心应手', 'dé xīn yìng shǒu', '心里想什么手上就能顺畅做到，形容技艺炉火纯青', 'Heart and hand moving in effortless harmony']
      ),
      entry(
        '足', 'zú', ['脚部；充足', 'foot; enough; ample'], 'pictograph', ['口', '止'],
        ['上部像膝盖小腿轮廓（楷化为「口」），下部「止」本是脚掌脚趾象形——合指完整的下肢与双脚，后引申为「充足」「知足」。', 'Combines kneecap/leg above and footprint (止) below — originally the human foot and leg, later expanding to “sufficient” and “content”.'],
        ['中国人常讲「知足常乐」（懂得满足便常怀喜乐），又用「手足」比喻不可分离的兄弟姐妹，一字兼具行走之力与平和心境。', '“Contentment brings lasting joy” (知足常乐) is a favorite Chinese life motto, while 手足 (“hands and feet”) lovingly names siblings.'],
        ['手', '路', '行', '丰'],
        ['知足常乐', 'zhī zú cháng lè', '懂得珍惜当下、心怀知足，便能常保快乐安宁', 'One who knows contentment is always joyful']
      ),
      entry(
        '武', 'wǔ', ['武术；功夫；止戈', 'martial arts; valor; peace-keeping'], 'compound', ['止', '戈'],
        ['左传经典解字：「止」为停止，「戈」为古代兵器——最高境界的「武」不是挑起争斗，而是“止戈为武”，以实力制止战乱、守护和平！', 'Famous classical reading: 止 (halt) + 戈 (weapon) — true martial art (武) is not aggression, but “halting weapons” to protect peace!'],
        ['中国「武术（功夫）」讲究“未曾学艺先学礼，未曾习武先习德”——太极以柔克刚、抱拳礼左掌右拳，处处体现武德与克制。', 'Chinese martial arts (武术 / Kung Fu) teach etiquette and virtue (武德) before technique: the fist-and-palm salute literally covers force with peace.'],
        ['剑', '德', '礼', '静'],
        ['止戈为武', 'zhǐ gē wéi wǔ', '制止干戈战乱才是真正的武德，中华和平观经典名言', 'Halting weapons is the true essence of martial valor']
      ),
    ],
  },
];
