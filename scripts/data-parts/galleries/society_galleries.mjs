// Realm 3: 人伦与社会 (Relationships, Commerce & Zodiac) — 3 Galleries × 16 Curated Characters = 48 Characters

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

export const SOCIETY_GALLERIES = [
  {
    id: 'gallery-relationships',
    realm: 'society',
    coverChar: '人',
    accentColor: '#A83324',
    title: bi('人伦情谊与待客之道', 'Human Bonds & Hospitality'),
    subtitle: bi('从一撇一捺相互支撑的「人」，读懂中国人的亲情、友情与尊师重道', 'From 人 — two strokes leaning on each other — to family affection, friendship, and warm hospitality'),
    curatorialNote: bi(
      '汉字对人际关系的刻画细腻而温情：一人侧立为「人」，二人相随为「从」，三人并立成「众」；两只右手相握是「友」，怀心关切是「爱」，屋檐下迎宾款待是「宾」「客」。透过这些字形，可以触摸到中国社会最看重的人情与礼数。',
      'Chinese characters portray human connection with striking warmth: one figure is 人, two following is 从, three form a crowd (众), two right hands clasp in friendship (友), and 宾/客 welcome visitors under a roof.'
    ),
    entries: [
      entry(
        '人', 'rén', ['人类；他人', 'person; human'], 'pictograph', ['人'],
        ['甲骨文画着一个侧面微躬、手臂自然下垂的站立人形；简化楷书化为一撇一捺相互倚靠，作左偏旁写成单人旁「亻」。', 'Oracle Bone 人 depicts a person in profile; in modern script, two strokes lean against each other for balance. As a left radical it becomes 亻.'],
        ['中国人常借「人」字的字形寓意：“一撇一捺互相支撑方成人”，强调人与人相互扶持、推己及人的处世之道。', 'Chinese teachers love noting how the two strokes of 人 lean on each other — symbolizing mutual support as the essence of humanity.'],
        ['众', '从', '仁', '休'],
        ['以人为本', 'yǐ rén wéi běn', '尊重人、关爱人，把人的福祉放在核心位置', 'Putting people first']
      ),
      entry(
        '众', 'zhòng', ['众人；大众', 'crowd; multitude'], 'compound', ['人', '人', '人'],
        ['三个「人」呈品字形汇聚，与「木→林→森」异曲同工，用直观的三人成群会意“众多、大家”。', 'Three 人 stacked into a pyramid — echoing 木→森 to show a lively gathering or the public at large.'],
        ['从古语“三人行，必有我师”到成语「众志成城」，汉字里的群体意识强调集思广益、彼此成就。', 'Echoing Confucius’s “When three walk together, one can always be my teacher,” 众 celebrates collective wisdom and teamwork.'],
        ['人', '从', '森', '城'],
        ['众志成城', 'zhòng zhì chéng chéng', '众人齐心协力就能筑起最坚固的城墙', 'United resolve forms an invincible wall']
      ),
      entry(
        '从', 'cóng', ['跟随；顺从；自从', 'follow; from'], 'compound', ['人', '人'],
        ['两个「人」一前一后迈步相随，非常直观地表达“跟随、同行”，也引申为时间与空间起点的「从」。', 'Two people (人 + 人) walking one behind the other — directly picturing “follow”, which later became the preposition “from”.'],
        ['日常高频词「从容」形容面对变化时不慌不忙的优雅定力，展现了中国文人推崇的平和气度。', 'The cherished adjective 从容 describes unhurried poise and calm grace under pressure.'],
        ['人', '众', '行', '路'],
        ['从容不迫', 'cóng róng bù pò', '神态镇定舒缓、不慌不忙的处事风度', 'Calm, unhurried, and composed']
      ),
      entry(
        '女', 'nǚ', ['女性；女儿', 'woman; daughter'], 'pictograph', ['女'],
        ['甲骨文画着一位双膝跪坐、双手优雅交叠于身前的女子轮廓，线条温婉流畅，是好、安、妈、姓等字的构字母字。', 'Oracle Bone 女 sketches a graceful kneeling figure with folded hands — the root component of 好 (good), 安 (peace), and 姓 (surname).'],
        ['耐人寻味的是，汉语「姓（姓氏）」由「女 + 生」组成，姬、姜、姚、嬴等华夏最古老的姓氏皆带女字旁，忠实保存了上古母系氏族的文明记忆！', 'Remarkably, “surname” (姓 = 女 + 生) and China’s oldest clan names (姬, 姜, 姚) all carry 女 — preserving linguistic fossils of China’s ancient matrilineal societies!'],
        ['母', '好', '安', '男'],
        ['巾帼不让须眉', 'jīn guó bù ràng xū méi', '赞美女性才华与气魄丝毫不逊于男子', 'Women matching or surpassing men in courage and talent']
      ),
      entry(
        '男', 'nán', ['男性；男子', 'man; male'], 'compound', ['田', '力'],
        ['上为「田（农田）」，下为「力（古代耕地木犁象形）」，直观会意“在田野间扶犁劳作的人”，记录了古代农耕社会的分工。', 'Farmland (田) over plow/strength (力) — literally “one who tills the fields”, mirroring early agrarian labor division.'],
        ['结合「女」与「男」一起学，能让学习者看到汉字如何像历史胶片一样如实记录数千年前的衣食劳作与社会风貌。', 'Studying 男 alongside 女 reveals how characters act as time capsules of daily life and work in antiquity.'],
        ['田', '农', '耕', '女'],
        ['顶天立地', 'dǐng tiān lì dì', '头顶苍天、脚踏大地，形容堂堂正正的担当气概', 'Standing tall between heaven and earth — upright and steadfast']
      ),
      entry(
        '朋', 'péng', ['朋友；同窗', 'companion; friend'], 'pictograph', ['月', '月'],
        ['甲骨文「朋」原本并非两个月亮，而是并排悬挂的两串贝壳货币（五贝一系、两系为一朋），后因成双成对而演变为「朋友」。', 'Surprise! Oracle Bone 朋 was not two moons — it drew two matched strings of cowrie shells, symbolizing equal partners and loyal friends.'],
        ['《论语》开篇名句“有朋自远方来，不亦乐乎”，两千多年来一直是中国人热情迎接远道客人的经典文化名片。', 'The Analects opens with “Isn’t it a joy when friends arrive from afar?” (有朋自远方来，不亦乐乎) — China’s timeless motto of welcome.'],
        ['友', '贝', '月', '客'],
        ['高朋满座', 'gāo péng mǎn zuò', '尊贵的挚友宾客满堂相聚，形容气氛热烈隆重', 'A hall filled with distinguished friends']
      ),
      entry(
        '友', 'yǒu', ['友谊；友好', 'friend; friendly'], 'compound', ['又', '又'],
        ['甲骨文画着两只同向伸出的右手「又」紧密相握、携手互助，极其温暖地诠释了“志同道合、彼此扶持”的真挚友谊。', 'Oracle Bone 友 drew two right hands (又 + 又) reaching in the same direction to clasp — visually defining friendship as mutual help.'],
        ['古人细辨：「同门曰朋，同志曰友」——一起学习的同学是「朋」，志趣相投、患难相助的知己是「友」，合为「朋友」。', 'Classics distinguish the two: classmates sharing a teacher are 朋, kindred spirits sharing ideals are 友 — together forming 朋友.'],
        ['朋', '手', '爱', '信'],
        ['患难与共', 'huàn nàn yǔ gòng', '在顺境共享喜悦、在逆境携手同行的深厚情谊', 'Standing together through thick and thin']
      ),
      entry(
        '爱', 'ài', ['关爱；热爱', 'love; affection; cherish'], 'compound', ['爫', '冖', '友'],
        ['繁体「愛」中间藏着一颗滚烫的「心」，描绘一个人怀着满腔心意、边走边频频回望的深情；现代简化字「爱」将下部写作「友」。', 'Traditional 愛 cradled a literal heart (心) inside a figure looking back with tender reluctance; modern simplified 爱 places “friend” (友) beneath.'],
        ['对照繁体「愛」与简体「爱」深受外国学习者喜爱：繁体讲“用心去爱”，简体让人记住“有友相伴”，两种字形各有温情。', 'Comparing traditional 愛 (“love with heart”) and simplified 爱 (“love with friendship”) is a favorite cultural discovery for Chinese learners.'],
        ['心', '情', '友', '亲'],
        ['爱屋及乌', 'ài wū jí wū', '因深爱一个人而连带喜爱他屋顶上的小鸟，形容爱意深厚', 'Love the house and even the crow on its roof']
      ),
      entry(
        '情', 'qíng', ['情感；情谊', 'feeling; emotion; bond'], 'phono-semantic', ['忄', '青'],
        ['竖心旁「忄」表内心情感，右「青」表声；涵盖了亲情、友情、爱情与「人情味」等中国社会最细腻的情感脉络。', 'Heart radical 忄 + phonetic 青 — spanning family love (亲情), friendship (友情), romance (爱情), and human warmth (人情).'],
        ['中文里的「人情味」很难用单个英文词直译，它意味着邻里间热心的照应、待人接物留有温度，而非冰冷的规则交易。', '“Human warmth” (人情味) is central to Chinese social life — caring gestures, reciprocity, and warmth beyond cold transactions.'],
        ['心', '爱', '亲', '感'],
        ['情深意重', 'qíng shēn yì zhòng', '情感真挚深厚、情义沉重难忘', 'Deep affection and lasting loyalty']
      ),
      entry(
        '亲', 'qīn', ['亲人；亲切', 'parent; relative; close'], 'phono-semantic', ['立', '木'],
        ['繁体「親」左为「亲（榛木/声符）」，右为「见（看见）」——最想常常见面陪伴的人就是「亲人」，后引申为「亲切」「亲近」。', 'Traditional 親 paired 亲 with 见 (“see”) — your dearest ones are the people you always long to see!'],
        ['「亲情」是中国家庭伦理的基石；人们常称呼要好的朋友或邻里像「亲人」一样，甚至网购客服也会温暖地唤一声“亲”。', 'Family ties (亲情) form the heart of Chinese life; its warmth is so universal that even friendly greetings casually shorten it to “亲” (“dear”).'],
        ['家', '父', '母', '爱'],
        ['亲密无间', 'qīn mì wú jiàn', '关系极其亲近融洽，彼此毫无隔阂', 'Intimately close with not a hair of distance']
      ),
      entry(
        '父', 'fù', ['父亲；长辈', 'father; elder'], 'compound', ['八', '乂'],
        ['甲骨文画着一只右手「又」高高举起一根石斧或权杖，象征上古家族中承担劳作、守护家园与教导晚辈的父辈形象。', 'Oracle Bone 父 showed a hand holding a stone axe or staff — the ancient household protector and guide.'],
        ['中国传统称父母恩情“父爱如山，母爱如水”，既有沉稳厚重的担当，也有润物无声的温柔。', 'Chinese tradition poetically pairs “a father’s love like a mountain” (父爱如山) with “a mother’s love like water.”'],
        ['母', '亲', '孝', '家'],
        ['父慈子孝', 'fù cí zǐ xiào', '父母慈爱宽厚、子女孝顺敬重，传统家庭和睦之道', 'Kind parents and devoted children']
      ),
      entry(
        '母', 'mǔ', ['母亲；母语', 'mother; origin'], 'pictograph', ['母'],
        ['在温婉跪坐的「女」字胸前加上两点，象征哺育新生命的母亲形象，质朴而充满生命敬意。', 'Adds two nurturing dots to 女 (woman), directly portraying a mother nursing new life — one of the most tender pictographs in Hanzi.'],
        ['唐代孟郊《游子吟》“慈母手中线，游子身上衣”传诵千年；中文更以「母校」「母语」「母亲河」向所有滋养生命的源头致敬。', 'Poet Meng Jiao’s “Thread in a loving mother’s hand” is memorized by generations; Chinese honors alma maters (母校) and native tongues (母语) as “mothers.”'],
        ['女', '父', '亲', '爱'],
        ['母仪天下', 'mǔ yí tiān xià', '形容母亲德行仁厚端庄、堪为世人楷模', 'Exemplary maternal grace and benevolence']
      ),
      entry(
        '师', 'shī', ['老师；大师', 'teacher; master'], 'compound', ['刂', '币'],
        ['古文字原指古代军队编制与指挥之官，后因学问渊博、堪为众人表率者如同引领方向的统帅，遂成为崇高的「老师」「大师」。', 'Originally a leader of a troop, 师 evolved to honor anyone whose wisdom and character guide others — a teacher (老师) or master (大师).'],
        ['中国自古“尊师重道”，称孔子为“万世师表”；不仅学校里的教授，烹饪、书法、功夫等各行各业的技艺高手也统尊称一声「师傅」。', 'China deeply honors teachers (尊师重道). Even skilled chefs, craftspeople, and drivers are warmly addressed as “Master” (师傅).'],
        ['书', '文', '礼', '艺'],
        ['良师益友', 'liáng shī yì yǒu', '既能传道授业的良师，又能彼此勉励的挚友', 'A fine teacher and helpful friend']
      ),
      entry(
        '宾', 'bīn', ['贵宾；宾客', 'honored guest'], 'compound', ['宀', '兵'],
        ['繁体「賓」由屋顶「宀」、步入的人形与古代珍宝「贝」组成，描绘贵客临门、主人设宴赠礼隆重款待的画面。', 'Traditional 賓 placed a roof (宀), an arriving visitor, and precious cowrie gifts (贝) together — welcoming an honored guest into one’s home.'],
        ['中华待客之道讲究“相敬如宾”“宾至如归”：让远道而来的客人像回到自己家一样舒心自在，是最高的待客礼遇。', 'Chinese hospitality aims to make every visitor feel completely at home (宾至如归) and treats guests with sincere respect.'],
        ['客', '家', '礼', '茶'],
        ['宾至如归', 'bīn zhì rú guī', '客人来到这里就像回到自己温暖的家一样自在', 'Guests feel right at home']
      ),
      entry(
        '客', 'kè', ['客人；做客', 'guest; visitor; traveler'], 'phono-semantic', ['宀', '各'],
        ['上为屋顶「宀」，下「各」既表声，古字形又像一只迈步走入大门的脚——远方行者踏入屋檐之下即为「客」。', 'Roof 宀 over 各 (phonetic, and originally a foot stepping toward a doorway) — a traveler arriving under your roof.'],
        ['中文里的「客气」极具跨文化趣味：主人明明准备了一大桌佳肴，仍会谦虚说“菜不好，别客气”，体现中国式的谦和与热忱。', 'Understanding 客气 (“being overly polite”) is essential in China: hosts serve a feast yet modestly urge you “Don’t stand on ceremony — eat up!”'],
        ['宾', '茶', '家', '谦'],
        ['客随主便', 'kè suí zhǔ biàn', '做客时尊重主人的周到安排，体现主客间的体谅默契', 'A thoughtful guest follows the host’s convenience']
      ),
      entry(
        '好', 'hǎo', ['美好；友好', 'good; fine; love'], 'compound', ['女', '子'],
        ['左边是慈爱的「女（母亲）」，右边是襁褓中的「子（孩童）」：母亲怀抱孩儿的温馨画卷，成为中文里表达“美好、善意”的常用字。', 'A mother (女) beside her child (子) — this tender portrait of family warmth became China’s everyday character for “good” and “well”.'],
        ['全球汉语学习者学会的第一句问候「你好！」就包含它。读第四声 hào 时意为“喜爱”（爱好、好客），一字兼含善美与热爱。', 'The very first phrase every learner speaks — 你好 (nǐ hǎo) — wishes the other person well. Read hào, it means “to love/enjoy” (爱好, hobby).'],
        ['女', '爱', '友', '和'],
        ['好事成双', 'hǎo shì chéng shuāng', '美好的喜事往往成双结对而来，传统吉庆观念', 'Good things come in pairs']
      ),
    ],
  },

  {
    id: 'gallery-commerce',
    realm: 'society',
    coverChar: '贝',
    accentColor: '#8A5E14',
    title: bi('商旅货币与古道车马', 'Cowrie Currency & Ancient Roads'),
    subtitle: bi('一颗小小海贝牵出半部经济汉字史，车马舟行铺开千年丝路商途', 'One humble cowrie shell (贝) unlocks China’s vocabulary of trade, alongside chariots and Silk Road travel'),
    curatorialNote: bi(
      '为什么中文里「财、贵、贫、货、贸、买、卖」几乎都藏着一个「贝」字？因为三千多年前的商周时期，人们曾用罕见光洁的海贝充当货币！而「车、马、船、路、行」则记录了古人跋山涉水、互通有无的商旅传奇。',
      'Why do 财 (wealth), 贵 (precious), 贫 (poor), 货 (goods), and 贸 (trade) all share the radical 贝 (shell)? Because over 3,000 years ago, polished cowrie shells served as China’s earliest money! Paired with 车, 马, and 路, they tell the story of ancient commerce.'
    ),
    entries: [
      entry(
        '贝', 'bèi', ['贝壳；古代货币', 'cowrie shell; ancient money'], 'pictograph', ['贝'],
        ['甲骨文精细画出海贝椭圆形外壳、中缝齿纹与触须；作为上古通用货币，「贝」成为财富、价值与贸易汉字的共同基因。', 'Oracle Bone 贝 traced the ribbed oval shell of a cowrie. Used as prehistoric money, 贝 became the core radical for finance and value.'],
        ['记住「贝 = 钱财」这把钥匙，外国人看「财、贵、贫、贷、赠、赚」等几十个商业汉字时，马上就能一目了然其含义脉络！', 'Once learners know 贝 = currency, dozens of financial words — 财, 贵, 贫, 货, 贸, 赠, 赚 — suddenly make crystal-clear visual sense!'],
        ['财', '贵', '贫', '货'],
        ['视若珍宝', 'shì ruò zhēn bǎo', '像珍贵玉贝一样倍加珍惜呵护', 'Treasured like a priceless jewel']
      ),
      entry(
        '财', 'cái', ['财富；钱财', 'wealth; finance'], 'phono-semantic', ['贝', '才'],
        ['左「贝」表货币财富，右「才」表声（亦常被巧妙联想到“有才方能生财”），是表示钱财与资源的核心汉字。', 'Cowrie money radical 贝 + phonetic 才 (cleverly remembered as “talent creates wealth”).'],
        ['中国传统经商讲求“君子爱财，取之有道”——财富值得追求，但必须依靠诚信、智慧与勤劳正道获取。', 'Traditional Chinese business ethics famously teach: “A person of integrity welcomes wealth, yet earns it only through rightful means” (取之有道).'],
        ['贝', '贵', '商', '信'],
        ['君子爱财，取之有道', 'jūn zǐ ài cái, qǔ zhī yǒu dào', '正当追求财富，但必须坚守道义与诚信底线', 'Seek wealth honorably, through righteous means']
      ),
      entry(
        '贵', 'guì', ['珍贵；昂贵；尊贵', 'precious; expensive; noble'], 'compound', ['中', '贝'],
        ['古文字上部像双手捧起珍贵之物，下部为货币「贝」，本义是“价值极高、令人珍视”，后兼指价格高昂与品格高贵。', 'Hands lifting a treasured item above 贝 (currency) — literally “high in value”, evolving to mean both expensive and noble.'],
        ['在礼貌交际中，「贵」是表达敬意的雅词：初次见面礼貌询问姓名常说“请问您贵姓？”，称呼对方单位常说“贵公司”“贵校”。', 'In polite Chinese etiquette, 贵 softens questions with respect: “May I ask your honorable surname?” (您贵姓？) or “your esteemed university” (贵校).'],
        ['贝', '宝', '礼', '宾'],
        ['以和为贵', 'yǐ hé wéi guì', '把和谐融洽视为处世交往中最可贵的准则', 'Prize harmony above all else']
      ),
      entry(
        '贫', 'pín', ['贫穷；清贫', 'poor; modest'], 'compound', ['分', '贝'],
        ['上为「分（用刀切分）」，下为「贝（钱财）」：原本就不多的钱财再被拆分开来，直观会意为“匮乏、贫穷”。', 'Divide (分) over money (贝): splitting limited cowries into smaller and smaller shares visually spells “poverty” — instant logic!'],
        ['中国儒家推崇“安贫乐道”：即便物质清简，只要心怀理想与学问，依然能保有丰盈快乐的精神世界。', 'Confucian thought admires “finding joy in learning and virtue despite modest means” (安贫乐道) — measuring richness by spirit, not possessions.'],
        ['贝', '财', '道', '谦'],
        ['安贫乐道', 'ān pín lè dào', '处境清贫仍坚守理想与学习乐趣的高洁境界', 'Content in simplicity, joyful in pursuing truth']
      ),
      entry(
        '货', 'huò', ['货物；货币', 'goods; currency'], 'phono-semantic', ['化', '贝'],
        ['上「化」既表声亦含“交换转化”之意，下「贝」表货币——可以用钱财彼此流通交换的物品，即「货物」与「货币」。', '化 (“transform/exchange” + sound) over 贝 (money) — goods and currency circulating through trade.'],
        ['从古集市上的「货郎担」到今日全球通达的物流与丝路贸易，“货通天下”折射出中国自古重视商业互通与互利共赢。', 'From ancient village peddlers to Silk Road caravans and modern trade, 货 captures the vitality of goods moving freely between peoples.'],
        ['贝', '贸', '商', '买'],
        ['货真价实', 'huò zhēn jià shí', '货品货真料足、定价公道实在，百年老字号的立身信条', 'Genuine goods at a fair price']
      ),
      entry(
        '贸', 'mào', ['贸易；商贸', 'trade; commerce'], 'phono-semantic', ['卯', '贝'],
        ['上「卯」原像两扇推开的门扉并表声，下「贝」为货币——推开门扉、拿出财物互通有无，正是「贸易」的本义！', 'Top 卯 (phonetic, originally two open doors) over 贝 (money) — literally opening doors to exchange wealth and goods!'],
        ['陆上丝绸之路与海上丝绸之路连接东亚、中亚、波斯与地中海，贸易带去的不仅是丝瓷茶叶，更是造纸术、历法与彼此欣赏的文化。', 'Both overland and maritime Silk Roads proved that 贸易 (trade) exchanges not just silk and spices, but astronomy, paper, art, and friendship.'],
        ['贝', '货', '商', '路'],
        ['互通有无', 'hù tōng yǒu wú', '彼此交换各自富余与紧缺的物产，合作共赢', 'Exchanging what each has for what the other needs']
      ),
      entry(
        '商', 'shāng', ['商业；商量', 'commerce; discuss'], 'compound', ['立', '冋'],
        ['甲骨文像底座上立着精美器物，本为古老王朝「商朝」名；因商朝遗民善于远行经商，遂称行商之人「商人」，后引申为「商量」。', 'Originally naming the Shang Dynasty (商朝): after its fall, Shang people became famed traveling merchants — giving Chinese the word 商人 (merchant)!'],
        ['一个「商」字连着三千年历史：既指中国最早留下甲骨文的「商代」，又指「商业」「丝路通商」，还指平等沟通的「商量」。', 'One character spans 3,000 years: the Shang Dynasty (who carved Oracle Bones), merchants (商人), and friendly negotiation (商量).'],
        ['货', '贸', '买', '卖'],
        ['有商有量', 'yǒu shāng yǒu liàng', '遇事彼此温和沟通商议，不独断专行', 'Consulting and talking things over warmly']
      ),
      entry(
        '买', 'mǎi', ['购买；买进', 'buy; purchase'], 'compound', ['乛', '头'],
        ['繁体「買」上为罗网「罒」、下为货币「贝」，本义为“用钱贝网罗购得所需之物”；简化字「买」清爽保留流畅笔势。', 'Traditional 買 placed a net (罒) over cowrie money (贝) — gathering desired goods with currency; simplified cleanly to 买.'],
        ['把「买」与「卖（顶上多一个『十』）」成对记忆，能帮学习者秒辨这对最容易写混的高频日常字！', 'Remembering 买 (buy) vs. 卖 (sell — adds 十 on top, as if putting extra goods out on display) instantly clears up a classic learner mix-up!'],
        ['卖', '贝', '货', '商'],
        ['童叟无欺', 'tóng sǒu wú qī', '无论面对孩童还是长者都公道诚信买卖，传统商德典范', 'Honest dealing with both child and elder alike']
      ),
      entry(
        '卖', 'mài', ['出售；卖艺', 'sell; vend'], 'compound', ['十', '买'],
        ['繁体「賣」在「買」上方加「出」省形（简化作「十」），直观表示“把货物拿出去交易售卖”，与「买」构成绝妙反义字对。', 'Adds 出/十 (“out”) atop 买 — sending goods out to market! A neat visual twin to 买.'],
        ['古代市井有「叫卖」吆喝声与「卖艺」绝活，如今市集夜市依然热气腾腾，构成中国城市最具烟火气的生活画卷。', 'From traditional melodic street vendors’ calls (叫卖) to lively night markets, everyday trade brings Chinese streets to life.'],
        ['买', '商', '货', '城'],
        ['公平买卖', 'gōng píng mǎi mài', '交易公开透明、诚信互利', 'Fair and honest exchange']
      ),
      entry(
        '车', 'chē', ['车辆；车马', 'vehicle; chariot; wheel'], 'pictograph', ['车'],
        ['甲骨文俯瞰画出一辆古代双轮马车的车厢、长轴与两只大车轮；繁体「車」保留车轮居中之态，简体「车」凝练劲拔。', 'Oracle Bone 车 gave a bird’s-eye view of a two-wheeled chariot with axle and box; modern 车 streamlines it into four crisp strokes.'],
        ['中国古代发明了指南车、记里鼓车与独轮车，如今又以四通八达的「高铁（列车）」飞驰大地，从木轮到高铁，一个「车」字贯通古今。', 'From ancient south-pointing chariots to today’s sleek high-speed trains (高铁), one pictograph bridges 3,000 years of travel.'],
        ['马', '路', '船', '行'],
        ['车水马龙', 'chē shuǐ mǎ lóng', '车如流水、马似游龙，形容古代或现代都市繁华热闹', 'Carriages like flowing water and horses like dragons — bustling prosperity']
      ),
      entry(
        '马', 'mǎ', ['骏马；马上', 'horse; immediately'], 'pictograph', ['马'],
        ['甲骨文侧绘一匹长鬃飘扬、四蹄飞奔的骏马；繁体「馬」下四点如四蹄踏风，简体「马」一横收束如疾驰剪影。', 'Oracle Bone 马 drew a galloping steed with flowing mane and four hooves; modern simplified 马 turns those four legs into a single swift stroke.'],
        ['古代驿站快马传书催生了高频副词「马上」（立刻、即刻）；徐悲鸿水墨奔马与「马到成功」更让骏马成为奋进与成功的象征。', 'Express courier horses gave Chinese the everyday word 马上 (“right away!”), while “success the moment the horse arrives” (马到成功) is a beloved wish.'],
        ['车', '路', '旅', '龙'],
        ['马到成功', 'mǎ dào chéng gōng', '战马一到便立克功业，最常用的祝人事业学业顺遂吉语', 'Instant success upon arrival']
      ),
      entry(
        '路', 'lù', ['道路；丝路', 'road; path; journey'], 'phono-semantic', ['足', '各'],
        ['左为「足（脚步）」，右「各」既表声又含“四方行者各自奔赴”之意——众人用双脚一步步走出来的通道即是「路」。', 'Foot radical 足 + phonetic 各 — a pathway worn smooth by countless travelers stepping forward.'],
        ['从古诗“路漫漫其修远兮”到“读万卷书，行万里路”，「路」既指脚下山川古道，也隐喻人生探索与文明交流的「丝绸之路」。', '“Read ten thousand scrolls, walk ten thousand miles” (读万卷书，行万里路) celebrates travel as half of a complete education.'],
        ['足', '行', '途', '桥'],
        ['读万卷书，行万里路', 'dú wàn juàn shū, xíng wàn lǐ lù', '兼重书本学问与亲身游历实践的中华治学理想', 'Read ten thousand books and travel ten thousand miles']
      ),
      entry(
        '途', 'tú', ['旅途；前途', 'route; journey; future'], 'phono-semantic', ['辶', '余'],
        ['走之底「辶」象征曲折前行的道路，内「余」表声；本义为行旅通道，引申为充满未知与希望的人生「前途」「征途」。', 'Road/walking radical 辶 + phonetic 余 — a journeying road that metaphorically opens into one’s future (前途).'],
        ['中国古人送别远行友人常设酒饯行、赠诗勉励，如今祝福旅人常说“旅途愉快”，祝贺毕业生则道“前途似锦”。', 'Travelers are wished a joyful journey (旅途愉快), while graduates are blessed with “a future as radiant as brocade” (前途似锦).'],
        ['路', '旅', '行', '车'],
        ['前途似锦', 'qián tú sì jǐn', '未来道路像华美丝锦般光明灿烂', 'A future as brilliant as woven brocade']
      ),
      entry(
        '旅', 'lǚ', ['旅行；商旅', 'travel; journey'], 'compound', ['方', '亻'],
        ['甲骨文画着一面迎风飘扬的旌旗「㫃」，旗下聚集着结伴同行的众人「从」——众人循旗结伴远行，后引申为「旅行」「旅人」。', 'Oracle Bone 旅 showed travelers gathering beneath a fluttering banner to journey together — evolving into modern “travel” (旅行).'],
        ['明代旅行家徐霞客徒步游历中国名山大川三十余年写就《徐霞客游记》，至今中国仍将每年的 5 月 19 日定为“中国旅游日”。', 'Ming explorer Xu Xiake walked across China for 30 years recording its mountains and rivers — his travelogue start date (May 19) is now China Tourism Day.'],
        ['路', '途', '行', '客'],
        ['千里之行，始于足下', 'qiān lǐ zhī xíng, shǐ yú zú xià', '千里远行都从脚下第一步开始，出自《道德经》', 'A journey of a thousand miles begins with a single step']
      ),
      entry(
        '行', 'xíng', ['行走；行业；可行', 'walk; travel; profession'], 'pictograph', ['彳', '亍'],
        ['甲骨文俯瞰画出四通八达的十字路口，道路交汇处自然是车马行人往来之地，因此引申出「行走」、并列「行列」与「行业」。', 'Oracle Bone 行 drew a clear crossroads from above — where roads meet, people walk (xíng), line up in rows (háng), and trade in guilds (行业).'],
        ['「行」是极有文化深度的多音字：读 xíng 讲知行合一的实践行动，读 háng 讲“三百六十行，行行出状元”，尊重每一种职业匠心。', 'A classic polyphone: as xíng it urges uniting knowledge with action (知行合一); as háng it celebrates excellence in every trade (“every profession has its champion”).'],
        ['路', '足', '道', '商'],
        ['知行合一', 'zhī xíng hé yī', '把真切认知与实际行动融为一体，明代心学核心主张', 'Unity of knowledge and action']
      ),
      entry(
        '船', 'chuán', ['船舶；航船', 'ship; boat; vessel'], 'phono-semantic', ['舟', '㕣'],
        ['左为小舟象形「舟」，右「㕣」表声亦含沿河谷水道顺流而下之意，指能够承载多人货物远航江海的大船。', 'Boat radical 舟 + phonetic 㕣 (originally evoking water gliding through a valley) — a sturdy vessel built for rivers and open seas.'],
        ['明代郑和七下西洋的宝船队远抵东南亚与东非，带去丝绸瓷器与和平交流；江南乌篷船与大运河漕船则是水乡生活的诗意缩影。', 'From Zheng He’s ocean treasure fleets to Jiangnan’s black-canopy canal boats, 船 embodies China’s riverine and maritime heritage.'],
        ['舟', '水', '桥', '车'],
        ['一帆风顺', 'yī fān fēng shùn', '船帆鼓满顺风稳步远航，祝愿旅途或事业一切顺利', 'Smooth sailing with a favorable wind']
      ),
    ],
  },

  {
    id: 'gallery-zodiac',
    realm: 'society',
    coverChar: '龙',
    accentColor: '#264573',
    title: bi('生灵瑞兽与生肖象意', 'Living Creatures & Zodiac Lore'),
    subtitle: bi('十二生肖与天地生灵化作传神象形，每一只动物都藏着中国人独特的文化寓意', 'Zodiac animals and auspicious creatures — vivid pictographs packed with playful Chinese symbolism'),
    curatorialNote: bi(
      '外国朋友认识中国文化，几乎都会先问“你属什么？”。十二生肖与鸟鱼虫龟不仅是中国人纪年与贺岁的亲切符号，其中「牛、虎、羊、鱼、鸟、龟、象」等更是线条绝妙的古代象形字，蕴含着“年年有余”“吉祥美善”等奇妙谐音与寓意。',
      '“What’s your Chinese zodiac sign?” is often a learner’s very first cultural bridge. Beyond the 12-year animal cycle, pictographs like 牛, 虎, 羊, 鱼, 鸟, and 象 show ancient artists sketching wildlife — and encoding auspicious puns like 鱼 (fish) = 余 (abundance).'
    ),
    entries: [
      entry(
        '鼠', 'shǔ', ['老鼠；子鼠', 'mouse; rat (1st Zodiac)'], 'pictograph', ['臼', '𦥑'],
        ['甲骨文活灵活现画出一只尖嘴长尾、抱着小食轻啃的老鼠，上部保留门齿轮廓，下部勾勒蜷曲身躯与长尾。', 'Oracle Bone 鼠 sketched a tiny whiskered creature with sharp incisors and a trailing tail — compact and lively.'],
        ['「子鼠」高居十二生肖首位！民间传说赛跑渡河时，机灵的小鼠搭老牛顺风车抢先跃过终点，象征机敏、灵活与旺盛生命力。', 'First of the 12 Zodiac animals! Folklore tells how the clever Rat hitched a ride on the Ox across the river and leapt ahead at the finish — symbolizing wit and resourcefulness.'],
        ['牛', '龙', '年', '吉'],
        ['子鼠开天', 'zǐ shǔ kāi tiān', '十二生肖之首子鼠象征灵动开启新轮回', 'The clever Rat opens the twelve-year zodiac cycle']
      ),
      entry(
        '牛', 'niú', ['耕牛；丑牛', 'ox; cow (2nd Zodiac)'], 'pictograph', ['牛'],
        ['甲骨文只用几根干练线条，正面抓住了牛头与一对高高弯起的大牛角——极简却一眼可辨！', 'Oracle Bone 牛 distills an ox down to its head and two boldly curved horns — minimalist genius recognizable in a split second!'],
        ['牛在农耕文明中是农民最忠实的伙伴，鲁迅写下“俯首甘为孺子牛”赞美默默奉献；现代中文口语夸人特别厉害也会说“真牛！”。', 'The Ox embodies quiet diligence and loyalty in agrarian China — and in modern everyday slang, calling someone 牛! means “awesome / brilliant!”'],
        ['田', '耕', '羊', '马'],
        ['九牛二虎之力', 'jiǔ niú èr hǔ zhī lì', '像九头牛与两只虎合起来的巨大力气，形容费尽全力', 'The strength of nine oxen and two tigers']
      ),
      entry(
        '虎', 'hǔ', ['老虎；寅虎', 'tiger (3rd Zodiac)'], 'pictograph', ['虍', '几'],
        ['甲骨文侧画一只张开大口、身披斑斓条纹、长尾上卷的猛虎；其上部化作虎字头「虍」，常见于虚、处、虑等字。', 'Oracle Bone 虎 drew a striped tiger with open jaws and curling tail; its top strokes became radical 虍.'],
        ['中国传统文化视虎为“百兽之王”与护佑孩童的祥瑞之兽，传统民俗常给幼儿缝制可爱的「虎头鞋」「虎头帽」寄托虎虎生威、平安健康。', 'Revered as guardian against misfortune, tigers inspire adorable embroidered tiger-head shoes (虎头鞋) and hats gifted to Chinese babies for strength.'],
        ['龙', '牛', '武', '象'],
        ['生龙活虎', 'shēng lóng huó hǔ', '像跃动神龙与矫健猛虎般充满活力朝气', 'Lively as a dragon and vigorous as a tiger']
      ),
      entry(
        '兔', 'tù', ['白兔；卯兔', 'rabbit (4th Zodiac)'], 'pictograph', ['⺈', '免'],
        ['甲骨文画出一只竖起两只长耳朵、后腿蜷坐、尾端添一小短尾巴（最后一点！）的灵巧小兔，细节生动可爱。', 'Oracle Bone 兔 draws upright ears, tucked paws, and that signature final dot — the rabbit’s fluffy little tail!'],
        ['中国神话里广寒宫中住着一位与嫦娥相伴捣药的「玉兔」，因此中秋节的月亮与兔子成为浪漫团圆的黄金搭档。', 'In Mid-Autumn mythology, the Jade Rabbit (玉兔) lives on the moon beside Chang’e pounding the elixir of life — symbolizing gentleness and renewal.'],
        ['月', '秋', '吉', '祥'],
        ['动如脱兔', 'dòng rú tuō tù', '行动起来像敏捷奔兔般迅疾灵巧', 'As swift and agile as a leaping hare']
      ),
      entry(
        '蛇', 'shé', ['青蛇；巳蛇', 'snake (6th Zodiac)'], 'phono-semantic', ['虫', '它'],
        ['右部「它」本身就是甲骨文里的蛇象形（大头长尾蜿蜒爬行）；后来「它」被借作代词，便在左侧加「虫」专门造出「蛇」。', 'Right component 它 was originally the Oracle Bone pictograph of a coiled snake! When 它 was borrowed as the pronoun “it”, 虫 was added to make 蛇.'],
        ['中国民间把蛇亲切称作「小龙」，创世神话中的伏羲、女娲便是人首蛇身；西湖《白蛇传》更赋予白蛇深情勇敢的人文光彩。', 'Nicknamed the “little dragon” (小龙) in folklore, snakes carry wisdom and grace — from creator deities Fuxi and Nüwa to the beloved Legend of the White Snake.'],
        ['龙', '虫', '龟', '伞'],
        ['画蛇添足', 'huà shé tiān zú', '画好蛇却多此一举添上脚，比喻做多余的事反而坏事', 'Drawing legs on a snake — ruining good work by overdoing it']
      ),
      entry(
        '羊', 'yáng', ['绵羊；未羊', 'sheep; goat (8th Zodiac)'], 'pictograph', ['羊'],
        ['甲骨文正面画出一只头顶双角对称弯曲、脸颊尖俏的温顺山羊；它孕育出「美（羊大为美）」「善」「祥」「鲜」一连串美好汉字！', 'Oracle Bone 羊 sketches a gentle sheep head with curling horns — the surprising root behind 美 (beauty), 善 (kindness), 祥 (auspicious), and 鲜 (fresh)!'],
        ['为什么「美、善、祥」都有「羊」？在古代农牧社会，肥美温顺的羊既是珍贵美食又是祥瑞祭品，于是化作中华文化“善美”的视觉密码。', 'Why do 美 (beautiful), 善 (good), and 祥 (lucky) all contain 羊? Because gentle, plump sheep stood for abundance and harmony in early Chinese culture.'],
        ['善', '祥', '鲜', '牛'],
        ['三阳开泰', 'sān yáng kāi tài', '“阳”与“羊”谐音，新春三羊图案寓意冬去春来、万象更新', 'Three rams/suns ushering in spring prosperity']
      ),
      entry(
        '猴', 'hóu', ['灵猴；申猴', 'monkey (9th Zodiac)'], 'phono-semantic', ['犭', '侯'],
        ['反犬旁「犭」表动物，右「侯」既表声，更因“猴”与古代爵位「侯」同音，在传统年画中被赋予“封侯加爵”的吉祥妙意。', 'Animal radical 犭 + phonetic 侯. Because 猴 puns with 侯 (marquis/high rank), folk art loves painting monkeys for career success!'],
        ['古典名著《西游记》中机智无畏、敢于抗争的齐天大圣「孙悟空（美猴王）」，是全球观众最熟悉的中华文化超级英雄之一。', 'The clever, fearless Monkey King (孙悟空) from Journey to the West is one of Chinese literature’s most beloved heroes worldwide.'],
        ['马', '龙', '智', '戏'],
        ['马上封侯', 'mǎ shàng fēng hóu', '传统纹样画猴子骑骏马，借谐音祝愿事业步步高升', 'A monkey riding a horse — punning on swift promotion']
      ),
      entry(
        '鸡', 'jī', ['公鸡；酉鸡', 'rooster; chicken (10th Zodiac)'], 'phono-semantic', ['又', '鸟'],
        ['繁体「雞」从「隹（短尾鸟）」、奚声；简体「鸡」保留「鸟」字旁，点明飞禽本性，是伴随农家晨光的重要家禽。', 'Simplified 鸡 combines 鸟 (bird) with 又 — honoring the barnyard rooster whose crowing has woken villages for millennia.'],
        ['因为「鸡」与「吉」谐音，公鸡在年画与剪纸中象征“大吉大利”；古人更赞鸡具“文武勇仁信”五德，且有“闻鸡起舞”的励志佳话。', 'Because 鸡 puns with 吉 (auspicious), roosters bring good luck in folk art; “rising at the rooster’s crow to practice swordplay” (闻鸡起舞) celebrates self-discipline.'],
        ['鸟', '吉', '武', '日'],
        ['闻鸡起舞', 'wén jī qǐ wǔ', '听见清晨鸡鸣便起身练武苦读，赞美有志之士勤奋自律', 'Rising at dawn’s crow to train — tireless dedication']
      ),
      entry(
        '狗', 'gǒu', ['小狗；戌狗', 'dog (11th Zodiac)'], 'phono-semantic', ['犭', '句'],
        ['反犬旁「犭」（由古象形字「犬」演变而来）表犬科动物，右「句」表声；「犬」与「狗」自古便是守护庭院的忠诚伙伴。', 'Animal radical 犭 (from ancient pictograph 犬) + phonetic 句 — humanity’s loyal courtyard guardian since Neolithic China.'],
        ['中国民间把狗的叫声“汪汪”与“旺（兴旺）”谐音相连，因此生肖狗年常说“旺旺生财”，寄托忠诚守护与家业兴旺的美意。', 'Because a dog’s bark “wāng” puns with 旺 (prosperous), the Year of the Dog celebrates both loyalty and thriving fortune.'],
        ['家', '门', '猫', '猪'],
        ['忠心耿耿', 'zhōng xīn gěng gěng', '形容像义犬守家般极其忠诚可靠、始终如一', 'Steadfastly loyal and true-hearted']
      ),
      entry(
        '猪', 'zhū', ['亥猪；福猪', 'pig (12th Zodiac)'], 'phono-semantic', ['犭', '者'],
        ['反犬旁「犭」表兽类，右「者」表声；古文字中猪本写作「豕」，正是汉字「家（屋下有豕）」不可或缺的温暖一半！', 'Animal radical 犭 + phonetic 者. Its ancient pictograph form 豕 sits right beneath the roof in 家 (home)!'],
        ['在农耕社会里，猪代表着丰衣足食与安居富足，因此生肖「亥猪」在中华民俗中象征憨厚善良、豁达有福气，而非贬义。', 'Far from a negative emblem, the Zodiac Pig symbolizes abundance, warmth, easygoing kindness, and a settled home (家).'],
        ['家', '丰', '福', '农'],
        ['猪肥家润', 'zhū féi jiā rùn', '传统农家俗语，寓意六畜兴旺、家庭富足安康', 'Plump livestock and a flourishing household']
      ),
      entry(
        '鸟', 'niǎo', ['飞鸟；百鸟', 'bird'], 'pictograph', ['鸟'],
        ['甲骨文生动描绘一只头顶羽冠、圆眼尖喙、收翼停驻的小鸟；中间一点就是灵动的鸟眼睛，下面一横宛如栖息的树枝。', 'Oracle Bone 鸟 sketches a perched bird with crest, beak, and tail — the tiny dot inside is its bright eye, and the bottom stroke is its branch!'],
        ['从报喜的喜鹊、展翅的仙鹤到“花鸟画”独立画科，飞鸟在中国诗画中传递着自由、春讯与“百鸟朝凤”的和谐美感。', 'Magpies bring good news, cranes bless longevity, and “flower-and-bird painting” (花鸟画) forms one of China’s three great ink-painting genres.'],
        ['燕', '花', '松', '鸡'],
        ['鸟语花香', 'niǎo yǔ huā xiāng', '百鸟婉转啼鸣、鲜花散发芬芳，描绘烂漫春景', 'Birds singing and flowers fragrant — idyllic spring']
      ),
      entry(
        '鱼', 'yú', ['游鱼；年年有余', 'fish'], 'pictograph', ['鱼'],
        ['甲骨文竖着画出一条尖头、鱼鳞纹背、张开尾鳍的游鱼；繁体「魚」下方四点模拟尾鳍水波，简体「鱼」化作优雅一横。', 'Oracle Bone 鱼 drew a leaping fish from pointed snout to scaly body and fanned tail — streamlined cleanly in modern 鱼.'],
        ['年夜饭餐桌上必不可少一道整鱼，且常故意留下一部分不吃完——因为「鱼」与「余（富余）」同音，寓意「年年有余」！', 'Every Chinese New Year’s Eve feast serves a whole fish — often leaving a little untouched — because 鱼 puns with 余 (surplus): “Abundance every year!”'],
        ['水', '鲜', '年', '福'],
        ['年年有余', 'nián nián yǒu yú', '借“鱼”与“余”谐音，祝愿每年生活富足、常有盈余', 'May you have abundance year after year']
      ),
      entry(
        '虫', 'chóng', ['昆虫；生灵', 'insect; creature'], 'pictograph', ['虫'],
        ['古文字「虫」原像一条抬头蜷尾的小毒蛇（虺），后来泛指一切昆虫与小生灵，作偏旁构成蝶、蜂、蝉、虹、虾等自然汉字。', 'Ancient 虫 sketched a small coiled viper before expanding to insects and small creatures — appearing in butterfly (蝶), bee (蜂), and even rainbow (虹)!'],
        ['从《诗经》里的纺织娘、唐诗里高洁饮露的秋蝉，到工笔画里的彩蝶蜻蜓，微小生灵同样承载着古人对生命细微之美的敬重。', 'From cicadas symbolizing purity in Tang poetry to butterflies in silk art, tiny creatures carry big poetic weight in Chinese aesthetics.'],
        ['蛇', '花', '草', '夏'],
        ['雕虫小技', 'diāo chóng xiǎo jì', '原指微小的文字篆刻技艺，常作谦辞自谦本领微薄', 'Modest little craft — a classic humble expression']
      ),
      entry(
        '龟', 'guī', ['乌龟；灵龟', 'turtle; tortoise'], 'pictograph', ['⺈', '电'],
        ['甲骨文侧视或俯视细细画出乌龟昂首、坚硬格纹背甲与短尾；正因为商代在龟甲上刻字占卜，才为我们留下了珍贵的「甲骨文」！', 'Oracle Bone 龟 drew the head, patterned shell, and tail of a tortoise — the very shells on which Shang scribes carved Oracle Bone script!'],
        ['中华文化将龙、凤、麟、龟并称“四灵”，乌龟长寿沉稳，既是吉祥长寿象征，更是三千多年前汉字最早的“纸张”（龟甲）。', 'Counted among China’s “Four Auspicious Creatures” alongside the dragon and phoenix, tortoises symbolize longevity — and literally served as Hanzi’s earliest “paper”!'],
        ['寿', '龙', '文', '字'],
        ['龟鹤遐龄', 'guī hè xiá líng', '借灵龟与仙鹤祝福长者安享绵长寿龄', 'Longevity like the tortoise and the crane']
      ),
      entry(
        '象', 'xiàng', ['大象；气象；象形', 'elephant; image; pictograph'], 'pictograph', ['⺈', '豕'],
        ['甲骨文传神勾勒出一头长鼻高扬、圆耳厚背的大象侧影！后来因中原气候转冷大象南迁，人们遂借「想象」指代心中浮现的画面。', 'Oracle Bone 象 drew an elephant’s curved trunk and heavy body! When elephants migrated south from northern China, picturing one from memory gave rise to 想象 (“imagine”)!'],
        ['汉字六书之首就叫「象形」（依物象而画形）；此外「象」与「祥」谐音，传统器物常雕“太平有象”，寄托天下安宁的美愿。', 'The very first Hanzi creation method is 象形 (pictograph). Because 象 echoes 祥 (auspicious), carved elephants carrying vases symbolize peaceful times (太平有象).'],
        ['文', '字', '虎', '祥'],
        ['万象更新', 'wàn xiàng gēng xīn', '天地间一切景象焕然一新，常用于新春贺词', 'Everything takes on a fresh, radiant look']
      ),
      entry(
        '燕', 'yàn', ['春燕；家燕', 'swallow (bird)'], 'pictograph', ['廿', '口', '北', '灬'],
        ['甲骨文画出一只展翅高飞的春燕：上部像尖嘴燕头，中间是身躯与对称双翼，底部四点「灬」正像剪刀般分叉的燕尾！', 'Oracle Bone 燕 captures a swallow in flight: beak at top, spread wings at the sides, and the four bottom strokes (灬) are its forked tail — not fire!'],
        ['燕子每年春分准时北归、在农家屋檐下筑巢安家，被视为春信使与家宅祥和的吉兆，刘禹锡“旧时王谢堂前燕”更是千古绝唱。', 'Returning every spring to nest under friendly eaves, swallows herald spring warmth and harmonious homes across classical Chinese poetry.'],
        ['鸟', '春', '家', '风'],
        ['莺歌燕舞', 'yīng gē yàn wǔ', '黄莺歌唱、春燕翩翩起舞，洋溢明媚生机', 'Orioles singing and swallows dancing in spring']
      ),
    ],
  },
];
