// Realm 2: 衣食与器物 (Living, Cuisine, Architecture & Craft) — 3 Galleries × 16 Curated Characters = 48 Characters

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

export const LIVING_GALLERIES = [
  {
    id: 'gallery-cuisine',
    realm: 'living',
    coverChar: '茶',
    accentColor: '#8A5E14',
    title: bi('茶酒饮食与农耕烟火', 'Tea, Cuisine & Agrarian Hearth'),
    subtitle: bi('“民以食为天”——在一杯清茶、一碗米饭与五味调和中品味中国生活哲学', 'From “a person amid grass and trees” (茶) to five-flavor harmony — China’s culinary wisdom'),
    curatorialNote: bi(
      '中国人打招呼曾常问“吃了吗？”，因为饮食不仅关乎温饱，更是礼仪、情感与养生的载体。从“人在草木间”的「茶」、由古酒坛演变而来的「酒」，到鱼羊共烹的「鲜」，汉字忠实保存了中华饮食与农耕文明的烟火记忆。',
      'Chinese food culture intertwines nourishment, hospitality, and philosophy. Whether it is tea (茶: a person amid grass and trees), wine (酒: liquid in a clay amphora), or umami freshness (鲜: fish plus lamb), characters preserve millennia of culinary life.'
    ),
    entries: [
      entry(
        '茶', 'chá', ['茶叶；茶道', 'tea; tea culture'], 'phono-semantic', ['艹', '人', '木'],
        ['由古字「荼」减一笔演变而来，拆开恰如一幅水墨画：上「艹」为草、中「人」居中、下「木」为树——“人在草木间”。', 'Evolved from ancient 荼, 茶 breaks down poetically into grass (艹), person (人), and tree (木): “a person resting amid nature.”'],
        ['“客来敬茶”是中国人的待客之道。丝绸之路将中国茶叶传遍世界：海路闽南语读音化作英语 tea，陆路北方读音则演变为俄语 чай 与多语 chai！', 'Serving tea welcomes guests everywhere in China. Global words “tea” (via southern maritime trade) and “chai / чай” (via overland Silk Road) both trace back to Chinese dialects!'],
        ['草', '木', '泉', '品'],
        ['以茶会友', 'yǐ chá huì yǒu', '泡一壶清茶结交知音，展现雅致平和的待客礼仪', 'Meeting friends over a cup of tea']
      ),
      entry(
        '酒', 'jiǔ', ['美酒；酿酒', 'wine; liquor'], 'phono-semantic', ['氵', '酉'],
        ['右部「酉」是尖底大腹的古代酿酒陶坛象形，左侧加三点水「氵」专指坛中酿出的醇香酒液。', 'Right component 酉 is an ancient pictograph of a pointed clay fermentation jar; water 氵 on the left specifies the brewed liquor inside.'],
        ['中国酒文化深植于节庆、诗词与待客礼仪：李白“举杯邀明月”，亲友相聚讲究「敬酒」表尊崇，端阳饮雄黄酒、中秋饮桂花酒皆有深意。', 'Wine weaves through Chinese poetry and hospitality — from Li Bai toasting the moon to raising cups in respect (敬酒) at banquets.'],
        ['水', '茶', '宾', '诗'],
        ['把酒言欢', 'bǎ jiǔ yán huān', '手持酒杯畅快交谈，形容挚友相聚的愉悦场景', 'Holding cups of wine and talking joyfully']
      ),
      entry(
        '米', 'mǐ', ['大米；谷粒', 'rice; grain'], 'pictograph', ['米'],
        ['甲骨文画着一横将上下六颗晶莹饱满的谷粒分隔开来，象征脱壳筛净后的粒粒白米。', 'Oracle Bone 米 sketched tiny, plump rice grains scattered symmetrically around a separator — freshly husked grains ready for cooking.'],
        ['中国长江流域拥有逾七千年水稻栽培史。唐诗“谁知盘中餐，粒粒皆辛苦”至今仍是每个中国家庭教导孩子珍惜粮食的启蒙诗句。', 'China’s Yangtze basin has over 7,000 years of rice cultivation. Every Chinese child learns the poem reminding them every single grain costs hard toil.'],
        ['饭', '禾', '田', '农'],
        ['粒粒皆辛苦', 'lì lì jiē xīn kǔ', '碗中每一粒米都凝结农人汗水，倡导惜粮美德', 'Every single grain is the fruit of hard labor']
      ),
      entry(
        '饭', 'fàn', ['米饭；餐食', 'cooked rice; meal'], 'phono-semantic', ['饣', '反'],
        ['食字旁「饣」表餐食，右「反」表声；本义为蒸煮熟的谷物主食，后泛指一日三餐。', 'Food radical 饣 + phonetic 反 — originally steamed grain, now both cooked rice and a complete meal.'],
        ['中餐讲究「主食（饭/面）」搭配「菜肴」，除夕全家人团坐共享的「年夜饭」更是中国人一年中最具仪式感的家庭聚餐。', 'Chinese meals balance staple grains (饭) with shared dishes (菜), culminating each year in the sacred New Year’s Eve reunion dinner (年夜饭).'],
        ['米', '食', '吃', '家'],
        ['家常便饭', 'jiā cháng biàn fàn', '普通温暖的家庭日常饭菜，也比喻习以为常之事', 'Simple home-cooked fare; something warmly familiar']
      ),
      entry(
        '食', 'shí', ['食物；进食', 'food; eat'], 'compound', ['人', '良'],
        ['甲骨文上部是倒扣的盛食器皿盖子「亼」，下部是盛满香喷喷谷物的高足餐器「皀」，直观描绘准备享用美食的瞬间。', 'Oracle Bone 食 drew a lid lifted over a footed bowl heaped with fragrant grain — an inviting meal ready to eat.'],
        ['“民以食为天”是中国流传数千年的治理与生活信条；作偏旁简化为「饣」，统领饭、饮、饱、饿、馆等数十个饮食汉字。', '“Food is heaven to the people” (民以食为天) is an enduring Chinese maxim. Its side radical 饣 anchors dozens of dining words like 饭, 饮, and 馆.'],
        ['饭', '茶', '味', '品'],
        ['民以食为天', 'mín yǐ shí wéi tiān', '粮食与温饱是百姓生活与安定的头等大事', 'To the people, food is heaven']
      ),
      entry(
        '吃', 'chī', ['进食；品尝', 'eat; consume'], 'phono-semantic', ['口', '乞'],
        ['左「口」表嘴巴动作，右「乞」表声；现代汉语中成为最核心的饮食动词，涵盖日常三餐与丰富生活比喻。', 'Mouth radical 口 + phonetic 乞 — the everyday verb for eating, which also feeds countless colorful idioms.'],
        ['汉语中「吃」能衍生出丰富妙语：「吃醋」指嫉妒，「吃苦」指忍耐磨砺，「吃香」指受欢迎，帮外国人透过食物词读懂中文幽默！', 'In Chinese, 吃 stretches far beyond dining: 吃醋 (“eat vinegar”) means jealousy, 吃苦 (“eat bitterness”) means enduring hardship, and 吃香 means popular!'],
        ['口', '饭', '甜', '味'],
        ['吃苦耐劳', 'chī kǔ nài láo', '能够忍受辛劳困苦、踏实奋进的传统美德', 'Willing to endure hardship and work diligently']
      ),
      entry(
        '品', 'pǐn', ['品尝；品德', 'taste; savor; character'], 'compound', ['口', '口', '口'],
        ['三个「口」呈品字形叠聚，原指众多器物与众人反复细尝，由此引申出“细细品味”以及辨别优劣高下的「品质」「人品」。', 'Three mouths (口) stacked together — evoking careful tasting and discernment, extending from savoring tea to judging quality (品质) and moral character (人品).'],
        ['喝茶不说大口“喝”而说「品茶」，赏诗作画亦称「品味」，体现中国审美追求慢下来、用身心细腻体会余韵的生活态度。', 'Fine tea is never gulped — it is savored (品茶). The same word names refined taste (品味) and noble character (品格).'],
        ['茶', '口', '味', '德'],
        ['细细品味', 'xì xì pǐn wèi', '放慢脚步用心体察茶香、书香或人生滋味', 'Savor thoughtfully and unhurriedly']
      ),
      entry(
        '鲜', 'xiān', ['新鲜；鲜美', 'fresh; umami; vivid'], 'compound', ['鱼', '羊'],
        ['左边是水中「鱼」，右边是陆上「羊」——古人认为鱼肉与羊肉同烹能激发至极的美味，巧用“鱼+羊”造出「鲜」！', 'Combines fish (鱼) from water and lamb (羊) from land — ancient cooks discovered pairing them creates the pinnacle of savory umami taste!'],
        ['中餐在酸甜苦辣咸之外尤为推崇「鲜」味（umami），注重时令食材原汁原味，例如春季品鲜笋、秋季尝肥蟹。', 'Alongside sweet, sour, bitter, spicy, and salty, Chinese cuisine prizes 鲜 (umami/freshness) and seasonal ingredients picked at their peak.'],
        ['鱼', '羊', '味', '香'],
        ['鲜衣怒马', 'xiān yī nù mǎ', '穿着光鲜华服、骑着神骏好马，形容少年意气风发', 'In vivid garments astride a spirited steed']
      ),
      entry(
        '香', 'xiāng', ['芬芳；香气', 'fragrant; incense'], 'compound', ['禾', '日'],
        ['上部为成熟谷物「禾」（原从「黍」），下部「日」由古字「甘（口含美味）」演变而来——稻谷蒸熟散发的甘美香气即「香」。', 'Grain (禾) over 甘/日 (sweetness in the mouth) — originally the comforting aroma of freshly steamed millet and rice.'],
        ['中华传统雅事有“焚香、点茶、挂画、插花”四艺，沉香檀香用于静心读书与祭祀祈福；人们亦赞书籍散发「书香」。', 'Incense (香) joins tea, painting, and flower arranging as one of China’s Four Scholarly Arts; a learned household is poetically called a “book-fragrant family” (书香门第).'],
        ['禾', '甜', '兰', '书'],
        ['书香门第', 'shū xiāng mén dì', '世代热爱读书、富有文化涵养的家庭', 'A scholarly family fragrant with books']
      ),
      entry(
        '甜', 'tián', ['甘甜；甜蜜', 'sweet; pleasant'], 'compound', ['舌', '甘'],
        ['左为味蕾所在的「舌」，右为口中含蜜的「甘」——舌尖尝到甘美滋味，一目了然的味觉会意字。', 'Pairs tongue (舌) with sweet (甘, a mouth holding a morsel) — directly picturing sweetness melting on the tongue.'],
        ['中华饮食与人生观常把味觉化作情感隐喻：「甜言蜜语」「同甘共苦」「苦尽甘来」，用“先苦后甜”鼓励人们乐观面对挫折。', 'Chinese links flavor with life’s journey: “after bitterness comes sweetness” (苦尽甘来) encourages perseverance through tough seasons.'],
        ['香', '味', '口', '吃'],
        ['苦尽甘来', 'kǔ jìn gān lái', '熬过艰辛困苦，终于迎来甘甜美好的收获', 'Hardship ends and sweetness arrives']
      ),
      entry(
        '味', 'wèi', ['滋味；韵味', 'flavor; taste; nuance'], 'phono-semantic', ['口', '未'],
        ['从「口」表品尝，右「未」表声；由食物的酸甜苦辣咸五味，延伸至艺术与人生的「韵味」「趣味」。', 'Mouth (口) + phonetic 未 — spanning the five culinary flavors as well as the subtle aftertaste of art and poetry.'],
        ['中餐烹饪与中医养生同源，讲究「五味调和」平衡身体；中国艺术评论常说“余味无穷”，看重言外之意与留白之美。', 'Chinese cuisine and traditional wellness both balance the “five flavors” (五味调和); art criticism praises works with “endless lingering flavor” (余味无穷).'],
        ['品', '鲜', '甜', '香'],
        ['津津有味', 'jīn jīn yǒu wèi', '吃得香甜或读得入迷、饶有兴致的样子', 'Savoring with great relish and delight']
      ),
      entry(
        '农', 'nóng', ['农耕；农业', 'farming; agriculture'], 'compound', ['冖', '辰'],
        ['甲骨文由林木「林」与手持弯刃石镰「辰」组成，描绘先民在林野开垦耕作的场景；简化字保留核心农具轮廓。', 'Oracle Bone 农 showed hands wielding a curved stone sickle (辰) in the woods to clear and till land — the dawn of agriculture.'],
        ['中国传统历法称「农历」，依据太阳与月亮运行协调播种与收获；“精耕细作”的农耕基因塑造了中国人勤劳踏实、安土重迁的性格。', 'China’s traditional calendar is literally the “Agrarian Calendar” (农历), harmonizing lunar months and solar seasons for planting and harvest.'],
        ['田', '耕', '禾', '丰'],
        ['春耕秋收', 'chūn gēng qiū shōu', '春天播种耕耘，秋天喜获丰收，顺应天时劳作', 'Plow in spring, harvest in autumn']
      ),
      entry(
        '田', 'tián', ['农田；田园', 'farmland; field'], 'pictograph', ['田'],
        ['甲骨文画出纵横交错的田埂与灌溉沟渠，宛如鸟瞰视角下整齐划一的方块沃土，是最直观的地理象形字之一。', 'Oracle Bone 田 is a bird’s-eye map of neatly divided farmland crossed by irrigation channels and footpaths.'],
        ['中国古典文学孕育出独树一帜的「田园诗」传统（以陶渊明、王维为代表），在喧嚣尘世之外歌颂躬耕读书、亲近自然的宁静理想。', 'Pastoral poetry (田园诗), pioneered by Tao Yuanming and Wang Wei, celebrates peaceful country life amid fields, hills, and quiet study.'],
        ['耕', '苗', '农', '男'],
        ['沧海桑田', 'cāng hǎi sāng tián', '碧海变作桑田，比喻世事历经漫长岁月的巨大变迁', 'Blue seas turning into mulberry fields — vast changes over time']
      ),
      entry(
        '耕', 'gēng', ['耕种；耕耘', 'plow; cultivate'], 'phono-semantic', ['耒', '井'],
        ['左部「耒」是古代双齿木犁象形，右「井」表声亦联想到古代井田制方块农田，描绘辛勤翻土播种之态。', 'Left radical 耒 depicts a two-pronged wooden plow; right 井 (phonetic, and evoking gridded fields) captures tilling the earth.'],
        ['传统家训常提「耕读传家」——农忙时下田耕作自食其力，农闲时灯下读书涵养德行，是中国古代乡村社会最受推崇的家风。', '“Farming and reading passed down the family” (耕读传家) paired honest manual labor with lifelong scholarship as the ideal family heritage.'],
        ['田', '农', '牛', '书'],
        ['一分耕耘，一分收获', 'yī fēn gēng yún, yī fēn shōu huò', '付出多少辛勤汗水，就会迎来相应丰厚回报', 'As you sow and toil, so shall you reap']
      ),
      entry(
        '丰', 'fēng', ['丰收；丰盛', 'abundant; bountiful'], 'pictograph', ['三', '丨'],
        ['甲骨文画着一根直立枝干上生出层层饱满茂盛的枝叶（繁体「豐」更像盛满美玉谷物的礼器），象征充盈富足。', 'Oracle Bone 丰 sketched lush branches bursting from a stalk (traditional 豐 depicted a ritual vessel heaped high with offerings).'],
        ['从庄稼满仓的「丰收」到仪态端雅的「丰采」、饭菜盛情的「丰盛」，「丰」字寄托着普通百姓对衣食丰足最朴素的祈愿。', 'From bountiful harvests (丰收) to generous hospitality (丰盛), 丰 captures everyday wishes for plenty and well-being.'],
        ['年', '禾', '熟', '福'],
        ['五谷丰登', 'wǔ gǔ fēng dēng', '各类粮食庄稼全面丰收，仓廪充实', 'An abundant harvest of all five grains']
      ),
      entry(
        '熟', 'shú', ['成熟；煮熟；熟悉', 'ripe; cooked; familiar'], 'compound', ['孰', '灬'],
        ['上部「孰」原像手持器皿烹煮祭食，下部四点底「灬」即「火」——在炉火上慢慢烹熟，后引申为果实成熟与人情熟悉。', 'Top 孰 pictured cooking food over a hearth; bottom 灬 (fire) completes “cooked through”, extending to “ripe” and “well-acquainted”.'],
        ['中文里“生”与“熟”构成一对极富洞察的文化概念：菜肴由生变熟靠火候，人与人由「生疏」到「熟悉」亦靠日积月累的真诚相处。', 'Chinese contrasts raw/unfamiliar (生) with cooked/familiar (熟): both fine dishes and warm friendships mature through patient warmth and time.'],
        ['火', '果', '丰', '饭'],
        ['熟能生巧', 'shú néng shēng qiǎo', '反复练习达到纯熟后，自然领悟精妙诀窍', 'Practice makes perfect — mastery breeds artistry']
      ),
    ],
  },

  {
    id: 'gallery-architecture',
    realm: 'living',
    coverChar: '家',
    accentColor: '#6D4C3D',
    title: bi('屋檐家园与建筑居所', 'Roofs, Courtyards & Architecture'),
    subtitle: bi('宝盖头「宀」庇护温情家园，门庭楼阁折射中国人的空间秩序与家国情怀', 'Under the roof radical 宀 and through gates, courtyards, and pavilions — space as Chinese philosophy'),
    curatorialNote: bi(
      '建筑是凝固的礼仪与家风。从遮风挡雨的屋顶「宀」（家、安、室、宫），到讲究对称开合的「门」「户」「窗」「庭」「院」，再到登高望远的「楼」「亭」「阁」，汉字把中国传统营建智慧与“家国同构”的温暖归属感刻进了字形之中。',
      'Architecture in China is built harmony. Starting from the sheltering roof radical 宀 (家, 安, 室, 宫) and expanding outward through gates (门), courtyards (庭院), bridges (桥), and pavilions (亭), these characters map how Chinese people envision home and community.'
    ),
    entries: [
      entry(
        '家', 'jiā', ['家庭；家园', 'home; family; specialist'], 'compound', ['宀', '豕'],
        ['上为房屋屋顶「宀」，下为「豕（猪）」：在古代定居农耕社会，屋檐下豢养牲畜意味着安居乐业、衣食无忧，由此构成「家」。', 'A roof (宀) sheltering livestock (豕): in ancient agrarian life, keeping pigs beneath one’s roof meant settled stability and prosperity — a true home.'],
        ['中华文化将「家」与「国」紧密相连（国家），称呼众人亦温暖地唤作「大家」（大大的家）；在某领域造诣深厚者尊称「专家」「书法家」。', 'Chinese weaves family into nation (国家) and calls everyone “big family” (大家). Even great masters — artists, writers — are honored as 家 (书法家).'],
        ['安', '室', '国', '亲'],
        ['安居乐业', 'ān jū lè yè', '住得安稳、乐于本职劳作，描绘太平幸福生活', 'Living in peace and enjoying one’s work']
      ),
      entry(
        '安', 'ān', ['平安；安宁', 'peace; safe; calm'], 'compound', ['宀', '女'],
        ['屋顶「宀」下有一位安坐居室的「女」子：无需奔波劳苦、在温暖家中安稳休憩，会意为“安宁、平安”。', 'A woman (女) seated calmly beneath a sheltering roof (宀) — evoking warmth, refuge, and inner stillness.'],
        ['「平安」是中国人最深沉的祝愿：古都「长安」寓意长治久安，日常道别与问候常说“一路平安”“早安”“晚安”。', 'Peace and safety (平安) is China’s dearest wish — naming the Silk Road capital Chang’an (长安, “Eternal Peace”) and everyday greetings 早安 / 晚安.'],
        ['家', '女', '静', '室'],
        ['平安顺遂', 'píng ān shùn suì', '身心安泰、万事顺心，最真挚的日常祝福', 'Peaceful, safe, and smooth in every endeavor']
      ),
      entry(
        '室', 'shì', ['居室；内室', 'room; chamber'], 'phono-semantic', ['宀', '至'],
        ['上为屋顶「宀」，下为「至（到达、归止）」——奔波之人归来歇息的室内居所，既表声又含“人所归至”的温暖之意。', 'Roof 宀 over 至 (“arrive/reach” — both sound and sense): the inner room where a traveler finally arrives home to rest.'],
        ['唐代刘禹锡《陋室铭》写下“斯是陋室，惟吾德馨”，赞美居室不必奢华，只要主人品德高雅、清风明月相伴便是人间佳境。', 'Tang poet Liu Yuxi’s “Humble Room Inscription” (陋室铭) famously notes that a modest room becomes luminous through its owner’s virtue.'],
        ['家', '窗', '庭', '德'],
        ['登堂入室', 'dēng táng rù shì', '从前厅步入内室，比喻学问或技艺由浅入深、造诣精湛', 'Ascending the hall into the inner chamber — reaching mastery']
      ),
      entry(
        '宫', 'gōng', ['宫殿；乐宫', 'palace; musical pitch'], 'pictograph', ['宀', '吕'],
        ['屋顶「宀」下连接着两间相连的厅室「吕」，原本泛指普通居室，秦汉以后逐渐专指巍峨庄严的皇家宫殿。', 'Roof 宀 covering two connected chambers (吕). Originally any dwelling, from the Qin–Han era onward it came to mean grand imperial palaces.'],
        ['北京故宫（紫禁城）以红墙黄瓦、中轴对称展现礼制美学；此外中国古代五声音阶「宫商角徵羽」也以「宫」为首音！', 'Beijing’s Forbidden City (故宫) embodies axial symmetry in crimson walls and golden tiles — and 宫 also names the tonic note of China’s pentatonic scale!'],
        ['城', '楼', '阁', '琴'],
        ['雕梁画栋', 'diāo liáng huà dòng', '在屋梁与栋柱上精雕彩绘，形容传统宫殿楼阁之华美', 'Carved beams and painted rafters']
      ),
      entry(
        '门', 'mén', ['大门；门派', 'gate; door; discipline'], 'pictograph', ['门'],
        ['甲骨文与繁体「門」左右对称画着两扇可推开的木门，线条简洁传神，直观展现传统宅院的入口形制。', 'Oracle Bone and traditional 門 symmetrically sketch two swinging wooden door panels — simplified cleanly into modern 门.'],
        ['「门」在中国文化中既是空间边界，也象征传承体系：求学称「入门」，同一师承称「同门」，春节贴门神与春联守护家门平安。', 'Doors mark both physical thresholds and lineages: beginners “enter the gate” (入门), fellow disciples are 同门, and New Year couplets frame every doorway.'],
        ['户', '窗', '院', '师'],
        ['开门见山', 'kāi mén jiàn shān', '推开门便看见远山，比喻说话写文章直截了当、切中要害', 'Open the door and see the mountain — getting straight to the point']
      ),
      entry(
        '户', 'hù', ['单扇门；人家', 'door; household'], 'pictograph', ['户'],
        ['恰为「门」的一半，象形一扇单开门扉；古人以单扇小门代表一户人家，于是衍生出「千家万户」「户口」等词。', 'Literally half of 門: a single-leaf wooden door, which naturally came to count individual households (千家万户).'],
        ['古诗“夜不闭户”描绘太平盛世邻里互信；传统建筑中双扇为「门」（气派外门）、单扇为「户」（室内房门），一字之差见礼制细节。', 'Traditionally double doors were 门 (outer gate) and single doors 户 (inner room). “Sleeping with doors unlocked” (夜不闭户) describes an era of deep trust.'],
        ['门', '家', '窗', '乡'],
        ['家喻户晓', 'jiā yù hù xiǎo', '家家户户都知道，形容故事或名言流传极广', 'Known to every single household']
      ),
      entry(
        '窗', 'chuāng', ['窗户；同窗', 'window; classmate'], 'phono-semantic', ['穴', '囱'],
        ['上为洞穴屋宇「穴」，下「囱」原是屋顶通气透光的烟囱/窗格象形，合指引入清风与天光的窗棂。', 'Shelter radical 穴 over 囱 (originally a roof skylight/lattice) — an opening welcoming daylight and fresh air indoors.'],
        ['中国古典园林把窗格做成艺术「漏窗」，“借景”把院外竹影山水框成天然画卷；同在灯窗下苦读的同学亦雅称为「同窗」。', 'Classical gardens craft lattice windows to frame bamboo and hills like living paintings — and classmates who study together are called “shared-window friends” (同窗).'],
        ['室', '门', '庭', '书'],
        ['寒窗苦读', 'hán chuāng kǔ dú', '在冬日清冷窗前勤奋读书，赞美刻苦求学的精神', 'Studying diligently by a cold winter window']
      ),
      entry(
        '庭', 'tíng', ['庭院；厅堂', 'courtyard; hall'], 'phono-semantic', ['广', '廷'],
        ['广字头「广」像敞开的宽大屋宇，内「廷」既表声亦指众人议事的平正厅堂，合指宅院宽敞明亮的厅堂与院落。', 'Hall radical 广 + 廷 (sound and level gathering ground) — the bright main hall and courtyard of a traditional residence.'],
        ['传统中式合院讲究“内敛含蓄”，四面房屋围合一方「庭院」接纳天光雨水；「家庭」一词正是由屋下之「家」与厅前之「庭」合璧而成。', 'Traditional courtyard homes turn inward around a sunlit 庭院, bringing sky and rain into family life — hence 家庭 (“home and courtyard”) for family.'],
        ['院', '家', '室', '亭'],
        ['门庭若市', 'mén tíng ruò shì', '门口与庭院像集市般热闹，形容来访求教或宾客络绎不绝', 'Courtyard as lively as a bustling market']
      ),
      entry(
        '院', 'yuàn', ['院落；书院', 'courtyard; academy'], 'phono-semantic', ['阝', '完'],
        ['左耳旁「阝（阜）」本义是土坡围墙，右「完」既表声亦含围合完整之意，指四周砌墙环抱的宁静院落。', 'Mound/wall radical 阝 + phonetic 完 (“complete”) — a walled courtyard sanctuary enclosing quiet domestic or scholarly life.'],
        ['从北京传统「四合院」到宋代岳麓、白鹿洞「书院」，「院」既承载着多代同堂的邻里温情，也见证了中国古代民间讲学的书院文化。', 'From Beijing’s four-sided courtyard homes (四合院) to ancient academies (书院), 院 shelters both warm family life and lively intellectual debate.'],
        ['庭', '家', '书', '城'],
        ['庭院深深', 'tíng yuàn shēn shēn', '古典诗词中描摹宅院幽静深邃的诗意意象', 'Deep and tranquil courtyards']
      ),
      entry(
        '城', 'chéng', ['城墙；城市', 'city wall; city'], 'phono-semantic', ['土', '成'],
        ['左「土」表夯土城墙，右「成」表声亦寓修筑完固之意；本义为保护百姓的内外高大城垣，后指繁华都会。', 'Earth radical 土 + phonetic 成 (“completed”) — rammed-earth ramparts built to shelter townspeople, evolving into “city”.'],
        ['从绵延万里的「长城」到西安、平遥保存完好的古城墙，「城」见证了中华防御工程与市井繁华；「众志成城」更以城墙比喻团结。', 'From the Great Wall (长城) to Xi’an’s ancient ramparts, 城 stands for both protection and unity — as in “united wills form a fortress” (众志成城).'],
        ['国', '桥', '楼', '市'],
        ['众志成城', 'zhòng zhì chéng chéng', '大家齐心协力，就能像坚固城墙一样无坚不摧', 'United hearts build an unbreakable fortress']
      ),
      entry(
        '桥', 'qiáo', ['桥梁；沟通', 'bridge; link'], 'phono-semantic', ['木', '乔'],
        ['从「木」表古代梁木搭建，右「乔」表声兼有高耸拱起之意（古木桥高拱以利船只通行）。', 'Wood radical 木 + 乔 (sound and “tall/arched”) — timber bridges arched high so river boats could glide underneath.'],
        ['江南水乡以“小桥流水人家”闻名，隋代赵州桥以单孔石拱屹立一千四百余年；汉语中「桥梁」也常比喻不同文化间增进理解的纽带。', 'From Jiangnan’s stone footbridges to the 1,400-year-old Zhaozhou Arch Bridge, 桥 also metaphorically names bridges of cross-cultural friendship.'],
        ['水', '舟', '路', '木'],
        ['小桥流水人家', 'xiǎo qiáo liú shuǐ rén jiā', '元曲名句，勾勒出江南水乡恬淡温暖的田园画卷', 'Small bridge, flowing stream, and peaceful homes']
      ),
      entry(
        '楼', 'lóu', ['高楼；楼阁', 'multi-story building; tower'], 'phono-semantic', ['木', '娄'],
        ['从「木」表传统木构重屋，右「娄」表声；古代两层以上的重檐木建筑即称为「楼」，供登高望远与凭栏赋诗。', 'Wood radical 木 + phonetic 娄 — traditional multi-story timber towers built for commanding views.'],
        ['黄鹤楼、岳阳楼、滕王阁与鹳雀楼孕育了无数传世名篇，“欲穷千里目，更上一层楼”更化作激励人不断进取的世界级名句。', 'Iconic towers like Yellow Crane Tower inspired timeless poetry — especially “to see a thousand miles further, climb one story higher” (更上一层楼).'],
        ['阁', '亭', '诗', '木'],
        ['更上一层楼', 'gèng shàng yī céng lóu', '登高望远，常用来鼓励在学业或事业上迈向新高度', 'Climb one story higher to broaden your horizon']
      ),
      entry(
        '亭', 'tíng', ['凉亭；停歇', 'pavilion; kiosk'], 'phono-semantic', ['亠', '丁'],
        ['字形本身宛如一座翘檐重顶、单柱擎立的古典小亭，下「丁」表声；本义是供古道旅人停步避雨歇脚的驿亭。', 'Its silhouette resembles a tiered roof balanced over a pillar (with phonetic 丁) — originally roadside shelters where travelers paused to rest.'],
        ['无墙四面透风的「亭」是中式山水园林点睛之笔，醉翁亭、兰亭、爱晚亭皆因文人雅集与书法名篇（如《兰亭集序》）而千古流芳。', 'Open-sided pavilions anchor Chinese gardens and mountain trails — Wang Xizhi’s Orchid Pavilion (兰亭) gave birth to calligraphy’s greatest masterpiece.'],
        ['庭', '楼', '路', '书'],
        ['亭亭玉立', 'tíng tíng yù lì', '如临水荷花或雅亭般修长端庄、清丽动人', 'Standing slender and graceful like jade or a lotus']
      ),
      entry(
        '阁', 'gé', ['楼阁；藏书阁', 'pavilion; chamber; library'], 'phono-semantic', ['门', '各'],
        ['外框为「门」，内「各」表声；古代常指底层架空防潮、用于珍藏典籍书画或登临赏景的雅致楼阁。', 'Gate radical 门 + phonetic 各 — elevated pavilions engineered to stay dry for preserving precious scrolls and enjoying vistas.'],
        ['明代宁波「天一阁」是中国现存最古老的私家藏书楼，历代文人以「文渊阁」「滕王阁」象征文化典藏与清雅风韵。', 'Ningbo’s Tianyi Pavilion (天一阁) is China’s oldest surviving private library, making 阁 synonymous with literary preservation and elegance.'],
        ['楼', '门', '书', '画'],
        ['空中楼阁', 'kōng zhōng lóu gé', '悬浮半空的楼阁，比喻脱离现实基础的空想', 'Castles in the air — groundless illusions']
      ),
      entry(
        '乡', 'xiāng', ['故乡；乡村', 'hometown; countryside'], 'pictograph', ['乡'],
        ['甲骨文画着两个人面对面围坐在盛满饭菜的食器「皀」两旁共进晚餐，原本描绘邻里聚餐的温馨村落，后指「故乡」。', 'Oracle Bone 乡 pictured two people seated face-to-face sharing a bowl of food — a warm village gathering that became “hometown”.'],
        ['“乡愁”是中国诗歌最绵长的情感母题：无论走得多远，一句「乡音」与一碗家乡菜，瞬间就能勾起游子对故土的深情眷恋。', 'Homesickness (乡愁) is a deep thread in Chinese poetry: no matter how far one travels, a hometown accent (乡音) or dish brings instant warmth.'],
        ['家', '田', '月', '亲'],
        ['入乡随俗', 'rù xiāng suí sú', '来到新地方就尊重并融入当地风俗礼仪，跨文化交流良言', 'When entering a village, follow its customs']
      ),
      entry(
        '国', 'guó', ['国家；邦国', 'country; nation'], 'compound', ['囗', '玉'],
        ['繁体「國」在大方框「囗（疆界）」内有「口（人口）」「一（土地）」「戈（武力守卫）」；简化字「国」取“疆域之中护佑珍宝美玉”之意。', 'Traditional 國 combined border (囗), people (口), land (一), and defense (戈); simplified 国 encloses jade/treasure (玉) within borders.'],
        ['中华文化讲究“修身、齐家、治国、平天下”，将个人品格、家庭和睦与国家安宁视作由内而外层层扩展的有机整体。', 'Classical Chinese thought links self-cultivation, family harmony, and national peace (修身齐家治国) as concentric rings of one shared order.'],
        ['家', '城', '玉', '和'],
        ['国泰民安', 'guó tài mín ān', '国家太平兴盛、百姓安居乐业的美好图景', 'The nation prospers and the people live in peace']
      ),
    ],
  },

  {
    id: 'gallery-craft',
    realm: 'living',
    coverChar: '玉',
    accentColor: '#1F4E43',
    title: bi('丝绸衣冠与华夏器物', 'Silk, Jade & Classical Craft'),
    subtitle: bi('从温润君子玉、丝路绫罗到青铜钟鼎与青花瓷，汉字记录了惊艳世界的东方造物', 'From virtuous jade and Silk Road weaves to bronze bells and porcelain — craft preserved in script'),
    curatorialNote: bi(
      '在世界认识中国的漫长历史中，丝绸、瓷器与美玉曾是最闪亮的名片。绞丝旁「纟」、斜玉旁「王（玉）」、陶器「陶」「瓷」与礼乐重器「鼎」「钟」「鼓」，不仅展现古代工匠巧夺天工的技艺，更将“器以载道”的礼乐精神融入日常语言。',
      'For millennia, silk, porcelain, and jade introduced China to the world. The silk radical 纟, jade radical 王/玉, ceramics (陶, 瓷), and bronze ritual vessels (鼎, 钟, 鼓) show how Chinese craft fused everyday utility with philosophy and music.'
    ),
    entries: [
      entry(
        '丝', 'sī', ['蚕丝；丝绸', 'silk; thread'], 'pictograph', ['纟', '纟'],
        ['甲骨文并排画出两束缠绕光洁的蚕丝线团（繁体「絲」）；简化为「纟」偏旁后，衍生出绸、锦、绣、红、绿、纸等数十个织物与色彩字。', 'Oracle Bone 丝 sketched two twisted skeins of fine silk. As left radical 纟, it powers words for textiles, embroidery, paper, and colors!'],
        ['中国是最早养蚕缫丝的国度。两千多年前张骞凿空西域开辟「丝绸之路」，让东方丝绸与世界文明在欧亚大陆交汇互鉴。', 'China pioneered sericulture over 5,000 years ago. The Silk Road (丝绸之路) carried Chinese silk across Eurasia, linking East and West.'],
        ['绸', '衣', '纸', '路'],
        ['一丝不苟', 'yī sī bù gǒu', '连一根细丝都不马虎，赞美做事严谨细致', 'Not even a single thread out of place — meticulous craft']
      ),
      entry(
        '绸', 'chóu', ['丝绸；绸缎', 'silk fabric; satin'], 'phono-semantic', ['纟', '周'],
        ['绞丝旁「纟」表丝织品，右「周」表声亦含“织纬绵密周全”之意，指轻盈顺滑、泛着柔润光泽的上等丝绸织物。', 'Silk radical 纟 + phonetic 周 (“dense/complete”), describing finely woven, lustrous silk fabric.'],
        ['杭州、苏州与南京自古是丝绸重镇，云锦、宋锦与苏绣更列入人类非物质文化遗产，将花鸟山水细腻织入衣袂之间。', 'Hangzhou, Suzhou, and Nanjing perfected silk weaving and embroidery — turning garments into wearable landscapes.'],
        ['丝', '衣', '扇', '伞'],
        ['未雨绸缪', 'wèi yǔ chóu móu', '原指鸟儿用丝草缠绕修补巢穴，喻提前筹划准备', 'Weaving shelter tight before the storm — planning ahead']
      ),
      entry(
        '衣', 'yī', ['衣裳；服饰', 'clothing; garment'], 'pictograph', ['衣'],
        ['甲骨文生动勾勒出古代交领右衽长袍的衣领、双袖与下摆轮廓；作左偏旁时写成衣字旁「衤」（如衫、袖、袍）。', 'Oracle Bone 衣 traced the overlapping collar, wide sleeves, and flowing hem of an ancient robe; on the left of compounds it becomes 衤.'],
        ['古人称上衣为「衣」、下裙为「裳」，合称「衣裳」。传统汉服讲究宽博雅致、交领对称，体现“礼仪之邦”的服饰气韵。', 'Traditional robes paired upper 衣 with lower 裳. Flowing sleeves and cross-lapel collars expressed poise, rank, and ceremonial grace.'],
        ['丝', '绸', '玉', '礼'],
        ['丰衣足食', 'fēng yī zú shí', '穿得暖和充裕、吃得丰足，描绘殷实安康的生活', 'Ample clothing and sufficient food']
      ),
      entry(
        '玉', 'yù', ['美玉；品德', 'jade; virtue'], 'pictograph', ['王', '丶'],
        ['甲骨文画着一根丝绳串联三块温润玉佩，原与「王」字极似，后来为明确区分而在右下方加上一点，定型为「玉」。', 'Oracle Bone 玉 drew three luminous jade discs strung on a cord; a dot was added at the lower right to distinguish it from 王 (king).'],
        ['中国人推崇“君子比德于玉”：玉石温润内敛、坚韧清透，象征谦逊、诚实与仁爱；作偏旁常省去一点写成斜玉旁（如珍、珠、琴、理）。', 'Chinese culture compares a noble person to jade (温润如玉): warm, smooth, yet resilient. Its side radical 王 appears in 珍 (precious), 琴 (zither), and 理 (principle).'],
        ['宝', '珍', '国', '琴'],
        ['温润如玉', 'wēn rùn rú yù', '性情如同美玉般温和润泽、内敛有礼', 'Gentle, warm, and refined like fine jade']
      ),
      entry(
        '宝', 'bǎo', ['珍宝；宝贵', 'treasure; precious'], 'compound', ['宀', '玉'],
        ['简体「宝」为屋顶「宀」下珍藏美「玉」；繁体「寶」更同时藏有玉、贝（货币）与缶（陶器），尽显古代最珍贵的财富观。', 'Simplified 宝 shelters jade (玉) under a roof (宀); traditional 寶 placed jade, cowrie money (贝), and fine pottery together under one roof!'],
        ['中国传统书房珍视“文房四宝”（笔墨纸砚），中医养生与非遗技艺也常被亲切称为「国宝」「瑰宝」，寄托对文化珍品的敬爱。', 'Calligraphers cherish the “Four Treasures of the Study” (文房四宝), while pandas and heritage arts are lovingly called “national treasures” (国宝).'],
        ['玉', '珍', '贝', '家'],
        ['如获至宝', 'rú huò zhì bǎo', '像得到世间最珍贵的宝物般欣喜珍惜', 'As delighted as discovering a priceless treasure']
      ),
      entry(
        '珍', 'zhēn', ['珍奇；珍惜', 'rare treasure; cherish'], 'phono-semantic', ['王', '㐱'],
        ['左为斜玉旁「王（玉）」，右「㐱」像光彩流转的纹饰并表声，本指色泽莹润的稀世玉宝，引申为「珍惜」「珍重」。', 'Jade radical 王 + 㐱 (sound and shimmering pattern) — originally a rare jewel, extending to “cherish” (珍惜) and “take care” (珍重).'],
        ['传统书信结尾常写“珍重”嘱托保重身体；从「珍珠」到「珍馐美馔」，带玉字旁的汉字往往传递出细腻、贵重与光洁之美。', 'Letters traditionally close with 珍重 (“cherish yourself”). Characters carrying the jade radical often convey luster, delicacy, and value.'],
        ['玉', '宝', '贝', '爱'],
        ['奇珍异宝', 'qí zhēn yì bǎo', '世所罕见的珍奇美玉与绝妙宝物', 'Rare gems and extraordinary treasures']
      ),
      entry(
        '瓷', 'cí', ['瓷器；青花瓷', 'porcelain; china'], 'phono-semantic', ['次', '瓦'],
        ['下部「瓦」原泛指烧制的泥陶器皿，上部「次」表声；经高温窑火淬炼而成的胎薄釉润器皿即为「瓷」。', 'Earthenware radical 瓦 below + phonetic 次 above — clay refined under intense kiln heat into translucent, resonant porcelain.'],
        ['中国是瓷器的故乡，景德镇青花瓷、宋代汝窑与龙泉青瓷风靡世界，英语中“china（瓷器）”与“China（中国）”同名正源于此！', 'China invented porcelain — from Song celadon to Jingdezhen blue-and-white ware — which is why English calls fine porcelain “china”!'],
        ['陶', '茶', '火', '艺'],
        ['青花釉韵', 'qīng huā yòu yùn', '白底蓝花的青花瓷釉色清雅，最具东方器物之美', 'The serene blue-and-white charm of classic porcelain']
      ),
      entry(
        '陶', 'táo', ['陶器；陶冶', 'pottery; cultivate'], 'phono-semantic', ['阝', '匋'],
        ['左「阝」表筑于土坡的古窑，右「匋」像窑中烧制的瓦罐并表声，描绘先民揉泥塑形、入窑烧陶的古老技艺。', 'Hill radical 阝 (a kiln dug into a slope) + 匋 (a clay jar inside a kiln) — one of humanity’s oldest crafts.'],
        ['从仰韶彩陶到气势恢宏的秦始皇陵「兵马俑（陶俑）」，陶土见证了华夏文明源头；汉语中更借塑陶引申出「陶冶情操」「陶醉」。', 'From Neolithic painted pottery to Xi’an’s Terracotta Warriors (兵马俑), 陶 also inspired poetic verbs like 陶冶 (“mold and refine one’s spirit”).'],
        ['瓷', '火', '土', '艺'],
        ['陶冶情操', 'táo yě qíng cāo', '如同烧陶冶金般以诗书礼乐滋养打磨品格与审美', 'Refining one’s spirit and taste through art and learning']
      ),
      entry(
        '鼎', 'dǐng', ['青铜鼎；鼎盛', 'bronze tripod cauldron; peak'], 'pictograph', ['目', '片'],
        ['甲骨文精确勾勒出双耳、圆腹、三足鼎立的青铜重器轮廓，是商周时期最具庄严气度的器物象形字。', 'Oracle Bone 鼎 carefully outlines a ritual bronze cauldron with twin handles and three sturdy legs — the pinnacle of Shang–Zhou bronzeware.'],
        ['古代「鼎」不仅是烹器，更是国家权力与诚信的象征（“一言九鼎”指说话极有分量）；三足稳固之态也衍生出「三足鼎立」「鼎盛」。', 'Bronze tripods symbolized sovereignty and solemn trust: “one word worth nine tripods” (一言九鼎) means a promise of absolute weight.'],
        ['钟', '鼓', '信', '国'],
        ['一言九鼎', 'yī yán jiǔ dǐng', '一句话如九尊青铜巨鼎般沉重可靠，形容极具信用', 'One word carries the weight of nine bronze tripods']
      ),
      entry(
        '钟', 'zhōng', ['编钟；时钟；钟爱', 'bronze bell; clock; cherish'], 'phono-semantic', ['钅', '中'],
        ['繁体「鐘」从金字旁「钅」与「童」声，本义是古代青铜铸造的礼乐编钟，后来引申为计时之钟与深情专注的「钟情」。', 'Metal radical 钅 + phonetic 中 (traditional 童) — originally cast-bronze ritual bells, later clocks and heartfelt devotion (钟情).'],
        ['战国曾侯乙编钟一钟双音、音域宽广，展现了先秦惊人的声学与冶金成就；成语「钟鸣鼎食」形容古代贵族盛大的礼乐宴飨。', 'The Warring States Marquis Yi chime bells (编钟) produce two distinct notes per bell — a marvel of ancient Chinese acoustics and metallurgy.'],
        ['鼎', '鼓', '琴', '乐'],
        ['一见钟情', 'yī jiàn zhōng qíng', '初次相见便深深倾心，浪漫真挚的情感表达', 'Love at first sight']
      ),
      entry(
        '鼓', 'gǔ', ['大鼓；鼓舞', 'drum; inspire'], 'compound', ['壴', '支'],
        ['左部「壴」是一面安放在木架上、顶饰羽翎的立鼓，右部「支（攴）」是一只握着鼓槌敲击的手——手执槌击鼓！', 'Left 壴 draws a mounted drum topped with plumes; right 支 is a hand holding a drumstick striking it — pure visual rhythm!'],
        ['古时击鼓既用于节庆欢舞（腰鼓、龙舟鼓），也用于在战阵中提振士气，由此诞生了充满力量的现代常用词「鼓励」「鼓舞」。', 'Drums energize dragon-boat races, folk dances, and ancient armies — giving rise to inspiring words like 鼓励 (encourage) and 鼓舞 (uplift).'],
        ['喜', '钟', '舞', '武'],
        ['一鼓作气', 'yī gǔ zuò qì', '趁第一次击鼓士气最盛时一举成事，强调乘势而为', 'Press forward on the first drumbeat while momentum peaks']
      ),
      entry(
        '镜', 'jìng', ['铜镜；明镜', 'mirror; lens'], 'phono-semantic', ['钅', '竟'],
        ['金字旁「钅」揭示了历史真相：在玻璃镜普及前，中国古代镜子皆以青铜铸造并反复打磨至光可鉴人，右「竟」表声。', 'Notice the metal radical 钅! Before glass mirrors, ancient Chinese mirrors were cast from bronze and polished until luminous (phonetic 竟).'],
        ['唐太宗名言“以铜为镜，可以正衣冠；以史为镜，可以知兴替；以人为镜，可以明得失”，赋予「镜」深刻的自省智慧。', 'Tang Emperor Taizong famously said: “Use bronze as a mirror to tidy dress, history to see rise and fall, and people to know right from wrong.”'],
        ['圆', '光', '明', '正'],
        ['明镜高悬', 'míng jìng gāo xuán', '清澈明镜高挂厅堂，比喻官吏或裁判公正清廉、洞察是非', 'A bright mirror hung high — impartial justice']
      ),
      entry(
        '伞', 'sǎn', ['雨伞；油纸伞', 'umbrella; parasol'], 'pictograph', ['人', '十'],
        ['上部拱形「人」宛如撑开的圆弧伞顶，中间点撇如伞骨支架，下部「十」正是直立伞柄，是最生动的现代象形字之一！', 'An overarching canopy (人) supported by ribs over a vertical handle (十) — one of modern Chinese’s clearest picture-characters!'],
        ['江南手工竹骨「油纸伞」能防雨亦堪入画，常在伞面手绘山水花鸟；西湖断桥借伞的《白蛇传》更为油纸伞披上浪漫传说。', 'Handcrafted bamboo oil-paper umbrellas (油纸伞) painted with ink blossoms are Jiangnan icons — immortalized in the romantic Legend of the White Snake.'],
        ['雨', '竹', '纸', '桥'],
        ['晴雨相伴', 'qíng yǔ xiāng bàn', '无论晴日遮阳还是雨天撑伞皆常伴左右', 'Steadfast shelter through sunshine and rain']
      ),
      entry(
        '扇', 'shàn', ['折扇；门扇', 'fan; door leaf'], 'compound', ['户', '羽'],
        ['上为单扇门户「户」，下为轻盈鸟翼「羽」：既指像鸟翅般开合的门扇，也指古人用羽毛与竹纸制成的消夏雅扇。', 'Door leaf (户) over feathers (羽) — evoking both swinging doors and ancient feathered fans stirring a cool breeze.'],
        ['中国文人酷爱在「折扇」与「团扇」上题诗作画，随手开合间既有清风徐来，又显儒雅风度；戏曲与太极扇更将扇子化为曼妙舞台艺术。', 'Scholars painted poems and landscapes onto folding fans (折扇) and silk round fans (团扇), turning a summer breeze into portable art.'],
        ['户', '风', '竹', '画'],
        ['轻摇羽扇', 'qīng yáo yǔ shàn', '从容摇动羽扇，形容运筹帷幄、淡定洒脱的儒雅风采', 'Lightly waving a feather fan — calm strategic poise']
      ),
      entry(
        '舟', 'zhōu', ['小船；龙舟', 'boat; skiff'], 'pictograph', ['舟'],
        ['甲骨文俯视勾勒一叶两头尖尖、中间带有船舱横板的木舟；作左偏旁时衍生出船、航、舰、般等所有舟行汉字。', 'Oracle Bone 舟 offers a top-down view of a tapered wooden dugout with cross-planks — the root radical behind 船 (ship) and 航 (sail).'],
        ['端午节赛「龙舟」纪念爱国诗人屈原；古人说“水能载舟，亦能覆舟”，以行舟之道隐喻民心向背与相舟共济的团结精神。', 'Dragon boats (龙舟) race every fifth lunar month to honor poet Qu Yuan; “water can carry a boat or overturn it” is a classic political maxim.'],
        ['船', '水', '桥', '龙'],
        ['同舟共济', 'tóng zhōu gòng jì', '同乘一条船齐心渡过风浪，比喻患难与共、携手渡难关', 'Crossing the river in the same boat — pulling together']
      ),
      entry(
        '剑', 'jiàn', ['宝剑；剑术', 'double-edged sword'], 'phono-semantic', ['佥', '刂'],
        ['右为立刀旁「刂」表利刃，左「佥（繁体僉）」表声；中国传统「剑」双面开刃、身直轻灵，区别于单刃厚重的「刀」。', 'Blade radical 刂 + phonetic 佥 — unlike single-edged broadswords (刀), the Chinese 剑 is straight, slender, and double-edged.'],
        ['古人称“刀为百兵之胆，剑为百兵之君”，文人佩剑象征正直侠义；成语「十年磨一剑」更化作持之以恒打磨匠心的励志经典。', 'Honored as the “gentleman of weapons”, the sword symbolized chivalry and uprightness; “sharpening one sword for ten years” praises patient mastery.'],
        ['武', '琴', '艺', '义'],
        ['十年磨一剑', 'shí nián mó yī jiàn', '用十年光阴潜心打磨一柄利剑，赞美长期专注与精益求精', 'Ten years spent honing a single fine sword']
      ),
    ],
  },
];
