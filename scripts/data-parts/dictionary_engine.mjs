import fs from 'node:fs';
import path from 'node:path';
import { loc, stripTone } from './helpers.mjs';

const SCRATCH = '/Users/macbook/.gemini/antigravity/brain/3c960b3d-65f0-448d-be85-e3af466e192d/scratch';

/**
 * Authoritative primary citation pinyins fixing MakeMeAHanzi single-reading quirks
 * and all human-reviewed pinyin issues across the 3,000 HSK 3.0 characters.
 */
export const EXACT_PRIMARY_PINYIN = {
  吧: 'ba',
  呢: 'ne',
  吗: 'ma',
  了: 'le',
  的: 'de',
  么: 'me',
  着: 'zhe',
  地: 'dì',
  得: 'dé',
  便: 'biàn',
  长: 'cháng',
  行: 'xíng',
  乐: 'lè',
  好: 'hǎo',
  还: 'hái',
  少: 'shǎo',
  只: 'zhǐ',
  为: 'wéi',
  倒: 'dào',
  更: 'gèng',
  省: 'shěng',
  数: 'shù',
  相: 'xiāng',
  朝: 'cháo',
  调: 'tiáo',
  尽: 'jìn',
  似: 'sì',
  切: 'qiē',
  散: 'sàn',
  种: 'zhǒng',
  重: 'zhòng',
  薄: 'báo',
  甚: 'shèn',
  挑: 'tiāo',
  与: 'yǔ',
  载: 'zài',
  著: 'zhù',
  冠: 'guàn',
  咳: 'ké',
  曲: 'qǔ',
  吐: 'tǔ',
  茄: 'qié',
  塞: 'sāi',
  趟: 'tàng',
  略: 'lüè',
  掠: 'lüè',
  虐: 'nüè',
  绩: 'jì',
  曝: 'bào',
  绷: 'bēng',
  刹: 'shā',
  掺: 'chān',
  揣: 'chuǎi',
  逮: 'dài',
  甸: 'diàn',
  缝: 'féng',
  杠: 'gàng',
  哗: 'huá',
  晃: 'huàng',
  脊: 'jǐ',
  迹: 'jì',
  贾: 'jiǎ',
  嚼: 'jiáo',
  扛: 'káng',
  壳: 'ké',
  框: 'kuàng',
  勒: 'lè',
  潦: 'liáo',
  咧: 'liě',
  遛: 'liù',
  笼: 'lóng',
  搂: 'lǒu',
  罗: 'luó',
  拧: 'nǐng',
  哦: 'ò',
  刨: 'páo',
  撇: 'piē',
  泊: 'bó',
  呛: 'qiàng',
  翘: 'qiào',
  臊: 'sào',
  伺: 'sì',
  帖: 'tiě',
  驮: 'tuó',
  拓: 'tuò',
  萎: 'wěi',
  虾: 'xiā',
  驯: 'xùn',
  吁: 'yù',
  攒: 'zǎn',
  爪: 'zhuǎ',
  拽: 'zhuài',
  卓: 'zhuó',
  琢: 'zhuó',
};

/**
 * Hand-crafted definitions for the 12 characters where Xinhua Zhuyin blocks lack numbered lines,
 * plus crisp multi-POS summaries for high-frequency function/polysemous characters.
 */
export const CURATED_SINGLE_DEFINITIONS = {
  不: {
    zh: '副：用于动词、形容词或副词前表示否定（不去、不好、不一定）；单用表示拒绝或否定回答。',
    en: 'adv. not; no (negation before verbs/adjectives, or standalone refusal)',
  },
  大: {
    zh: '形：体积、面积、数量、力量或程度超过一般（大小、大风）；年长，排行第一（大哥）；副：很，非常（大有帮助）。',
    en: 'adj. big; large; great; oldest; adv. greatly; very much',
  },
  囱: {
    zh: '名：炉灶、锅炉等排烟的通道（烟囱）。',
    en: 'n. chimney; funnel; smokestack',
  },
  邓: {
    zh: '名：姓氏（邓姓）。',
    en: 'n. surname Deng',
  },
  尴: {
    zh: '形：〔尴尬〕处境困难，不好处理；神色或态度不自然。',
    en: 'adj. [尴尬 gāngà] awkward; embarrassed; in a tight spot',
  },
  刘: {
    zh: '名：常见姓氏（刘姓）。',
    en: 'n. surname Liu',
  },
  铝: {
    zh: '名：一种银白色轻金属元素，质地轻而耐腐蚀，常用于制造飞机、门窗与炊具（铝合金）。',
    en: 'n. aluminum (light silvery-white metal, Al)',
  },
  屡: {
    zh: '副：多次，接连不断地（屡次、屡见不鲜）。',
    en: 'adv. repeatedly; time and again; frequently',
  },
  滤: {
    zh: '动：使液体、气体或信号通过多孔介质以除去杂质（过滤、滤水）。',
    en: 'v. to filter; to strain; to purify',
  },
  嗜: {
    zh: '动：特别爱好，迷恋某种事物或习惯（嗜好、嗜睡）。',
    en: 'v. to have a strong fondness or addiction for',
  },
  袁: {
    zh: '名：常见姓氏（袁姓）。',
    en: 'n. surname Yuan',
  },
  场: {
    zh: '名：许多人聚集或活动的处所（操场、商场、机场）；量：用于文体活动、考试或自然现象（一场电影、一场雨）。',
    en: 'n. place; venue; field; square; m.w. for events, movies, games, or rain',
  },
  道: {
    zh: '名：道路，途径（街道、人行道）；道理，规律（道理）；动：说，表示（道歉、道谢）；量：用于门、题、菜肴等（一道题、一道菜）。',
    en: 'n. road; way; principle; v. to say/express; m.w. for questions, dishes, doors, rivers',
  },
  动: {
    zh: '动：改变原来位置或状态（运动、移动、动手）；触动感情（感动）；名：行为，举动（行动、动作）。',
    en: 'v. to move; to act; to touch emotionally; n. movement; action',
  },
  儿: {
    zh: '名：孩子，年轻的人（儿子、儿童、女儿）；助：作词尾构成儿化韵或名词后缀（一点儿、这儿、花儿）。',
    en: 'n. child; son; youth; suf. nominal / retroflex diminutive suffix (-r)',
  },
  个: {
    zh: '量：汉语最通用的个体量词（一个人、三个苹果）；名：身材或体积大小（高个子、大个儿）；形：单独的（个人、个别）。',
    en: 'm.w. general classifier for people/items; n. stature/size; adj. individual',
  },
  过: {
    zh: '动：经过，通过（过马路、度过）；超过（过多）；犯错（过错）；助：用在动词后表示完毕或曾经有过某种经历（去过、吃过）。',
    en: 'v. to pass; to cross; to spend (time/holiday); to exceed; aux. experiential aspect particle',
  },
  毛: {
    zh: '名：动植物表皮长的丝状物（头发、羽毛、羊毛）；量：人民币辅币单位“角”的口语称呼（五毛钱）；形：粗略、不纯净（毛重、毛病）。',
    en: 'n. hair; fur; feather; wool; m.w. dime (0.1 yuan, spoken); adj. gross/rough',
  },
  视: {
    zh: '动：看，注视（视线、近视、参观视察）；看待，对待（重视、忽视）；名：影视媒体（电视、视频）。',
    en: 'v. to look at; to inspect; to regard/treat as; n. vision; television/video',
  },
  条: {
    zh: '量：用于细长或分项的事物（一条路、一条鱼、一条消息）；名：细长的东西或分项目的规定（面条、纸条、条件）。',
    en: 'm.w. for long/slender things, fish, dogs, roads, news; n. strip; noodle; clause',
  },
  同: {
    zh: '形：一样，没有差异（相同、同样）；副：一起，共同（共同、同学、同事）；介：跟，和（同他商量）。',
    en: 'adj. same; identical; adv. together; in common; prep. with',
  },
  网: {
    zh: '名：用绳线结成的捕鱼捉鸟工具（渔网、球网）；像网一样的系统或互联网（网络、上网、电网）。',
    en: 'n. net; mesh; network; the Internet',
  },
  典: {
    zh: '名：标准性的书籍或制度（字典、词典、经典）；隆重的仪式（典礼、庆典）；形：标准而有代表性的（典型）。',
    en: 'n. dictionary; canon; classic; ceremony; adj. typical; classic',
  },
  公: {
    zh: '形：属于国家或集体的，与“私”相对（公共、公司、公园）；公平正直（公正）；名：公制单位（公里、公斤）；对年长男子的尊称（外公）。',
    en: 'adj. public; collective; fair/just; n. metric prefix (km/kg); grandfather',
  },
  卡: {
    zh: '名：硬纸或塑料制成的小片（银行卡、房卡、卡片）；热量单位（卡路里）；汽车（卡车）。',
    en: 'n. card; calorie; truck [kǎ]; v. to get stuck; checkpoint [qiǎ]',
  },
  帅: {
    zh: '形：英俊，潇洒好看（帅哥、很帅）；名：军队中最高级的指挥官（元帅、统帅）。',
    en: 'adj. handsome; smart; dashing; n. commander-in-chief; marshal',
  },
};

/**
 * Gold-curated pedagogical polyphone dictionary covering HSK 1–9 multi-reading characters.
 * Each reading has its distinct pinyin, POS, Chinese & English meaning, and representative words.
 */
export const CURATED_POLYPHONES = {
  差: [
    { pinyin: 'chà', pos: '形 / 动', zh: '不好，不够标准；欠缺；不相当', en: 'poor; below standard; short of; almost', words: ['差不多', '很差', '差五分'] },
    { pinyin: 'chā', pos: '名', zh: '不同之点，区别；减法得数', en: 'difference; discrepancy; margin', words: ['差别', '差距', '时差'] },
    { pinyin: 'chāi', pos: '动 / 名', zh: '受派遣外出办公务；公务职务', en: 'go on a business trip; official errand', words: ['出差', '差事'] },
  ],
  便: [
    { pinyin: 'biàn', pos: '形 / 副', zh: '顺利，没有阻碍；简单非正式；就，即', en: 'convenient; informal; handy; then', words: ['方便', '随便', '顺便'] },
    { pinyin: 'pián', pos: '形', zh: '价钱低（用于“便宜”）；腹大（大腹便便）', en: 'inexpensive; cheap (in 便宜)', words: ['便宜', '占便宜'] },
  ],
  长: [
    { pinyin: 'cháng', pos: '形 / 名', zh: '空间或时间距离大（与“短”相对）；优点，专长', en: 'long (in length or time); strong point', words: ['长度', '长期', '特长'] },
    { pinyin: 'zhǎng', pos: '动 / 名', zh: '生长，发育，增加；年纪大；负责人', en: 'to grow; to increase; elder; head/chief', words: ['长大', '成长', '班长'] },
  ],
  行: [
    { pinyin: 'xíng', pos: '动 / 形', zh: '走，出行；可以，能干；实际去做', en: 'to walk/travel; okay; capable; to carry out', words: ['旅行', '行人', '不行'] },
    { pinyin: 'háng', pos: '名 / 量', zh: '行业，机构（银行）；排，列', en: 'profession/industry; bank; row/line', words: ['银行', '行业', '排行榜'] },
  ],
  乐: [
    { pinyin: 'lè', pos: '形 / 动', zh: '欢喜，快活；笑；乐意', en: 'happy; joyful; cheerful; to laugh', words: ['快乐', '乐观', '可乐'] },
    { pinyin: 'yuè', pos: '名', zh: '音乐，有节奏旋律的声音', en: 'music; musical instrument/melody', words: ['音乐', '乐器', '乐曲'] },
  ],
  好: [
    { pinyin: 'hǎo', pos: '形 / 副', zh: '优点多，令人满意；友爱；健康；容易；很', en: 'good; fine; well; friendly; easy to; very', words: ['好看', '友好', '好久'] },
    { pinyin: 'hào', pos: '动', zh: '喜爱，对某事物有浓厚兴趣', en: 'to be fond of; hobby/interest', words: ['爱好', '好奇', '好客'] },
  ],
  还: [
    { pinyin: 'hái', pos: '副', zh: '依然，仍然；更加；再，另外', en: 'still; yet; even more; also', words: ['还有', '还是', '还好'] },
    { pinyin: 'huán', pos: '动', zh: '归还，把借的或拾到的东西交回；回报', en: 'to give back; to return; to repay', words: ['还书', '归还', '还款'] },
  ],
  得: [
    { pinyin: 'dé', pos: '动', zh: '获取，接受；适合，满意', en: 'to get; to obtain; to gain; suitable', words: ['得到', '获得', '得意'] },
    { pinyin: 'de', pos: '助', zh: '用在动词或形容词后连接程度、结果或可能补语', en: 'structural particle linking verb/adj to complement', words: ['跑得快', '觉得', '记得'] },
    { pinyin: 'děi', pos: '助动', zh: '必须，需要；定会（口语）', en: 'must; have to; need to', words: ['还得', '就得', '得早点'] },
  ],
  地: [
    { pinyin: 'dì', pos: '名', zh: '地球表面，土地；区域，处所；位置', en: 'earth; ground; land; place; region', words: ['地方', '地铁', '草地'] },
    { pinyin: 'de', pos: '助', zh: '用在状语后、动词前表示动作的状态或方式', en: 'adverbial particle (-ly before verbs)', words: ['慢慢地', '认真地', '悄悄地'] },
  ],
  的: [
    { pinyin: 'de', pos: '助', zh: '用在定语后表示领属、修饰或指代', en: 'possessive or attributive particle', words: ['我的', '好吃的'] },
    { pinyin: 'dí', pos: '形 / 副', zh: '真实，实在（用于“的确”）', en: 'really; indeed (in 的确)', words: ['的确'] },
    { pinyin: 'dì', pos: '名', zh: '箭靶的中心，目标（用于“目的、有的放矢”）', en: 'target; goal; aim (in 目的)', words: ['目的', '目的地'] },
  ],
  着: [
    { pinyin: 'zhe', pos: '助', zh: '用在动词后表示动作正在持续或状态保持', en: 'aspect particle indicating ongoing state (-ing)', words: ['看着', '笑着', '走着'] },
    { pinyin: 'zháo', pos: '动', zh: '接触，感受到；入睡；燃烧；着急', en: 'to catch/feel; fall asleep; catch fire; worry', words: ['着急', '睡着', '着凉'] },
    { pinyin: 'zhuó', pos: '动', zh: '穿戴；接触，落脚；派遣', en: 'to wear; to touch/land; to apply', words: ['穿着', '着陆', '着手'] },
    { pinyin: 'zhāo', pos: '名', zh: '下棋走一步；计策，办法', en: 'move (in chess); trick; solution', words: ['妙招/高着', '支着儿'] },
  ],
  了: [
    { pinyin: 'le', pos: '助', zh: '用在动词后表完成，或句末表新情况出现', en: 'completed action or change-of-state particle', words: ['好了', '到了', '下雨了'] },
    { pinyin: 'liǎo', pos: '动', zh: '明白，懂得；结束，完毕；与“得/不”连用表可能', en: 'to understand; to finish; able/unable to', words: ['了解', '受不了', '了不起'] },
  ],
  吧: [
    { pinyin: 'ba', pos: '助', zh: '用在句末表示商量、提议、请求、推测或同意语气', en: 'sentence-final particle for suggestion, request, or supposition', words: ['走吧', '好吧', '对吧'] },
    { pinyin: 'bā', pos: '名 / 拟声', zh: '提供酒水或休闲服务的场所（音译）；象声词', en: 'bar / café lounge; onomatopoeia (crack/click)', words: ['酒吧', '网吧', '吧台'] },
  ],
  少: [
    { pinyin: 'shǎo', pos: '形 / 动', zh: '数量小（与“多”相对）；缺乏，不够；丢掉', en: 'few; little; less; to lack', words: ['多少', '减少', '至少'] },
    { pinyin: 'shào', pos: '形 / 名', zh: '年纪轻（与“老”相对）；年轻人', en: 'young; youth; juvenile', words: ['少年', '青少年', '男女老少'] },
  ],
  会: [
    { pinyin: 'huì', pos: '助动 / 名', zh: '懂得，掌握技能；可能；会议，集会；见面', en: 'can (learned skill); will/likely; meeting', words: ['会说', '开会', '一会儿'] },
    { pinyin: 'kuài', pos: '名 / 动', zh: '计算、管理财务的工作', en: 'accounting; finance (in 会计)', words: ['会计'] },
  ],
  觉: [
    { pinyin: 'jué', pos: '动 / 名', zh: '感受，意识到；醒悟', en: 'to feel; to sense; awareness', words: ['觉得', '感觉', '自觉'] },
    { pinyin: 'jiào', pos: '名', zh: '睡眠（用于“睡觉、午觉”）', en: 'sleep; nap', words: ['睡觉', '午觉'] },
  ],
  教: [
    { pinyin: 'jiāo', pos: '动', zh: '把知识或技能传授给人', en: 'to teach; to instruct', words: ['教书', '教汉语'] },
    { pinyin: 'jiào', pos: '名 / 动', zh: '教育，指导；宗教', en: 'education; teaching; religion', words: ['教室', '教育', '请教'] },
  ],
  假: [
    { pinyin: 'jiǎ', pos: '形 / 连', zh: '不真实的（与“真”相对）；借用；假如', en: 'fake; false; artificial; if/suppose', words: ['真假', '假如', '假装'] },
    { pinyin: 'jià', pos: '名', zh: '按规定暂停工作或学习的休息日', en: 'vacation; holiday; leave', words: ['放假', '暑假', '请假'] },
  ],
  看: [
    { pinyin: 'kàn', pos: '动', zh: '视线接触人或物；阅读；探望；诊治；认为', en: 'to look; to watch; to read; to visit; to think', words: ['看书', '看病', '看望'] },
    { pinyin: 'kān', pos: '动', zh: '守护，照料，看管', en: 'to look after; to guard; to tend', words: ['看门', '看护', '看管'] },
  ],
  干: [
    { pinyin: 'gān', pos: '形 / 动', zh: '没有水分或水分少；干净；徒然；干杯', en: 'dry; clean; in vain; cheers', words: ['干净', '饼干', '干杯'] },
    { pinyin: 'gàn', pos: '动 / 名', zh: '做，从事工作；事物的主体部分；能干', en: 'to do; to work; trunk/main part; capable', words: ['干活', '能干', '干部'] },
  ],
  分: [
    { pinyin: 'fēn', pos: '动 / 名 / 量', zh: '区划开，散开；辨别；分钟、分数、钱币单位', en: 'to divide; to distinguish; minute; point; cent', words: ['分开', '分钟', '十分'] },
    { pinyin: 'fèn', pos: '名', zh: '成分；职责与权利的限度；整体中的局部', en: 'component; portion; share; duty', words: ['部分', '过分', '身份'] },
  ],
  发: [
    { pinyin: 'fā', pos: '动', zh: '送出，交付；产生，显现；表达；扩大', en: 'to send out; to issue; to happen; to develop', words: ['发现', '出发', '发展'] },
    { pinyin: 'fà', pos: '名', zh: '人的前额及头顶生长的毛（头发）', en: 'hair (on the human head)', words: ['头发', '理发', '白发'] },
  ],
  都: [
    { pinyin: 'dōu', pos: '副', zh: '表示总括全部；甚至；已经', en: 'all; both; even; already', words: ['都是', '全都', '都八点了'] },
    { pinyin: 'dū', pos: '名', zh: '国家的最高行政中心；大城市', en: 'capital city; metropolis', words: ['首都', '都市', '古都'] },
  ],
  几: [
    { pinyin: 'jǐ', pos: '数', zh: '询问数量（多少）；表示大于一而小于十的不定数', en: 'how many; several; a few', words: ['几个', '几点', '几天'] },
    { pinyin: 'jī', pos: '副 / 名', zh: '将近，差一点；小桌子（茶几）', en: 'almost; nearly; small table', words: ['几乎', '茶几', '几率'] },
  ],
  给: [
    { pinyin: 'gěi', pos: '动 / 介', zh: '交付，送与；替，为', en: 'to give; for; to', words: ['送给', '给你', '交给'] },
    { pinyin: 'jǐ', pos: '动', zh: '供应，使足用', en: 'to supply; to provide', words: ['供给', '自给自足'] },
  ],
  累: [
    { pinyin: 'lèi', pos: '形 / 动', zh: '疲劳，操劳过度', en: 'tired; weary; exhausted', words: ['很累', '劳累'] },
    { pinyin: 'lěi', pos: '动', zh: '积聚，多次重叠相加；牵连', en: 'to accumulate; to pile up; to implicate', words: ['积累', '累计'] },
    { pinyin: 'léi', pos: '形', zh: '连续成串的样子（果实累累）', en: 'hanging in clusters', words: ['硕果累累'] },
  ],
  难: [
    { pinyin: 'nán', pos: '形', zh: '不容易，费力（与“易”相对）；不好', en: 'difficult; hard; unpleasant', words: ['难过', '困难', '难看'] },
    { pinyin: 'nàn', pos: '名', zh: '灾祸，困苦的处境；责备', en: 'disaster; catastrophe; hardship', words: ['灾难', '遇难', '难民'] },
  ],
  兴: [
    { pinyin: 'xìng', pos: '名', zh: '对事物喜爱的情绪，致趣', en: 'interest; mood; excitement', words: ['高兴', '兴趣', '兴奋(xīng)'] },
    { pinyin: 'xīng', pos: '动', zh: '旺盛，流行；创办，发动', en: 'to prosper; to flourish; to start/launch', words: ['兴奋', '兴起', '振兴'] },
  ],
  系: [
    { pinyin: 'xì', pos: '名 / 动', zh: '有联属关系的整体；高等学校分科；关联', en: 'system; department; series; to relate to', words: ['关系', '联系', '中文系'] },
    { pinyin: 'jì', pos: '动', zh: '打结，扣上，拴绑', en: 'to tie; to fasten; to button up', words: ['系鞋带', '系安全带'] },
  ],
  倒: [
    { pinyin: 'dǎo', pos: '动', zh: '竖立的东西横躺下来；失败，垮台；转换交通工具', en: 'to fall over; to collapse; to transfer (trains/buses)', words: ['摔倒', '倒闭', '倒车(换乘)'] },
    { pinyin: 'dào', pos: '动 / 副', zh: '倾斜容器使东西出来；位置反过来；向后退；却，反而', en: 'to pour; upside down; to reverse; on the contrary', words: ['倒水', '倒退', '倒计时'] },
  ],
  更: [
    { pinyin: 'gèng', pos: '副', zh: '越发，愈加（表示程度加深）', en: 'more; even more; further', words: ['更好', '更加', '更快'] },
    { pinyin: 'gēng', pos: '动', zh: '改变，改换', en: 'to change; to replace; to alter', words: ['更换', '更改', '更新'] },
  ],
  省: [
    { pinyin: 'shěng', pos: '名 / 动', zh: '中国一级行政区划；节约，减免', en: 'province; to save; to economize; to omit', words: ['省份', '省钱', '省略'] },
    { pinyin: 'xǐng', pos: '动', zh: '检查自身思想行为；探望父母尊长；明白醒悟', en: 'to examine oneself; to reflect; to visit elders', words: ['反省', '省亲', '不省人事'] },
  ],
  数: [
    { pinyin: 'shù', pos: '名', zh: '数目，数量；数学；几，几个', en: 'number; figure; quantity; several', words: ['数学', '数字', '数量'] },
    { pinyin: 'shǔ', pos: '动', zh: '一个一个地计算；比较起来最突出', en: 'to count; to reckon; be reckoned as most...', words: ['数一数', '数不清'] },
  ],
  相: [
    { pinyin: 'xiāng', pos: '副 / 动', zh: '交互，彼此；亲自察看', en: 'each other; mutually; to inspect', words: ['相信', '互相', '相同'] },
    { pinyin: 'xiàng', pos: '名', zh: '容貌，外观姿态；照片；辅佐大臣（宰相）', en: 'appearance; look; photo; posture', words: ['照相', '相貌', '真相'] },
  ],
  为: [
    { pinyin: 'wèi', pos: '介 / 动', zh: '替，给；表目的或原因（为了、因为）', en: 'for; for the sake of; because of', words: ['因为', '为了', '为什么'] },
    { pinyin: 'wéi', pos: '动', zh: '做，作为；变成，充当；是', en: 'to act as; to become; to be; to do', words: ['认为', '成为', '行为'] },
  ],
  只: [
    { pinyin: 'zhǐ', pos: '副', zh: '仅仅，惟一，限于某个范围', en: 'only; merely; just', words: ['只有', '只要', '只是'] },
    { pinyin: 'zhī', pos: '量 / 形', zh: '用于动物、船只或成对事物中的一个；单独', en: 'm.w. for birds/animals/boats/one of a pair', words: ['一只猫', '船只'] },
  ],
  脏: [
    { pinyin: 'zāng', pos: '形', zh: '有尘土汗渍等，不干净', en: 'dirty; filthy', words: ['脏衣服', '弄脏'] },
    { pinyin: 'zàng', pos: '名', zh: '身体内部器官的总称', en: 'internal bodily organs; viscera', words: ['心脏', '内脏'] },
  ],
  朝: [
    { pinyin: 'cháo', pos: '介 / 名', zh: '向着，对着；朝廷，朝代', en: 'toward; facing; dynasty; royal court', words: ['朝向', '朝代', '唐朝'] },
    { pinyin: 'zhāo', pos: '名', zh: '早晨，日出的时候；日子', en: 'morning; sunrise; day', words: ['朝气', '朝阳', '今朝'] },
  ],
  调: [
    { pinyin: 'tiáo', pos: '动', zh: '配合均匀，使和谐；挑逗，混合', en: 'to adjust; to blend; to season; to mediate', words: ['调整', '空调', '调料'] },
    { pinyin: 'diào', pos: '名 / 动', zh: '曲调，声调，风格；调动，提取', en: 'tone; melody; tune; to transfer/investigate', words: ['声调', '调查', '强调'] },
  ],
  切: [
    { pinyin: 'qiē', pos: '动', zh: '用刀把物品割开或分成小块', en: 'to cut; to slice; to chop', words: ['切菜', '切水果'] },
    { pinyin: 'qiè', pos: '形 / 副', zh: '贴近，符合；急迫，殷切；务必（切记）', en: 'close to; eager; urgent; definitely', words: ['亲切', '一切', '密切'] },
  ],
  散: [
    { pinyin: 'sàn', pos: '动', zh: '分开，由聚集而分离；排遣，散发', en: 'to disperse; to break up; to stroll/distribute', words: ['散步', '解散', '散发'] },
    { pinyin: 'sǎn', pos: '形 / 名', zh: '没有约束，松开；零碎不集中', en: 'loose; scattered; leisurely (as in 散文)', words: ['散文', '松散', '散装'] },
  ],
  似: [
    { pinyin: 'sì', pos: '动 / 副', zh: '相像，好像；似乎', en: 'similar to; seem; appear', words: ['似乎', '相似', '近似'] },
    { pinyin: 'shì', pos: '助', zh: '用于“似的”，表示跟某种事物或情况相像', en: 'used in 似的 (-like; as if)', words: ['似的'] },
  ],
  种: [
    { pinyin: 'zhǒng', pos: '名 / 量', zh: '植物果实中能长成新植株的部分；类别，品种', en: 'seed; species; kind; type; race', words: ['种子', '各种', '种类'] },
    { pinyin: 'zhòng', pos: '动', zh: '把种子或幼苗埋在土里培育生长', en: 'to plant; to grow; to cultivate', words: ['种树', '种花', '种植'] },
  ],
  重: [
    { pinyin: 'zhòng', pos: '形 / 动', zh: '分量大（与“轻”相对）；程度深；重要；重视', en: 'heavy; weighty; important; serious', words: ['重要', '体重', '尊重'] },
    { pinyin: 'chóng', pos: '副 / 动', zh: '再一次，重新；层层叠加', en: 'again; anew; repeated; double layer', words: ['重新', '重复', '重庆'] },
  ],
  尽: [
    { pinyin: 'jìn', pos: '动 / 副', zh: '完毕，达到极端；全部用出；全，都', en: 'to exhaust; to the utmost; completely', words: ['尽力', '尽快', '尽情'] },
    { pinyin: 'jǐn', pos: '副 / 连', zh: '力求达到最大限度；表示退一步承认（尽管）', en: 'to the greatest extent; even though', words: ['尽管', '尽可能', '尽早'] },
  ],
  传: [
    { pinyin: 'chuán', pos: '动', zh: '递交，推广，散布；世代延续', en: 'to pass on; to spread; to transmit', words: ['传统', '传播', '宣传'] },
    { pinyin: 'zhuàn', pos: '名', zh: '记述人物生平事迹的作品', en: 'biography; historical narrative', words: ['传记', '自传'] },
  ],
  处: [
    { pinyin: 'chù', pos: '名', zh: '地方，位置；机关部门', en: 'place; location; point; department', words: ['到处', '好处', '住处'] },
    { pinyin: 'chǔ', pos: '动', zh: '居住，置身于；交往；办理，处罚', en: 'to get along; to handle/deal with; to be situated', words: ['处理', '相处', '处于'] },
  ],
  背: [
    { pinyin: 'bèi', pos: '名 / 动', zh: '躯干后部；物体反面；凭记忆念出', en: 'back (of body/object); to recite from memory', words: ['背后', '背书', '背景'] },
    { pinyin: 'bēi', pos: '动', zh: '用脊背驮负物品或人；承担', en: 'to carry on one’s back; to shoulder', words: ['背包', '背着书包'] },
  ],
  把: [
    { pinyin: 'bǎ', pos: '介 / 量 / 动', zh: '处置式介词；用于有柄或一抓之物；握持', en: 'disposal preposition; m.w. for chairs/umbrellas/handfuls; to hold', words: ['一把伞', '把握'] },
    { pinyin: 'bà', pos: '名', zh: '器物上便于手握的部分', en: 'handle; grip; knob', words: ['门把', '刀把儿'] },
  ],
  当: [
    { pinyin: 'dāng', pos: '动 / 介', zh: '担任，充当；面对，正在（某时某地）；应当', en: 'to serve as; when/at; ought to', words: ['当时', '当然', '当心'] },
    { pinyin: 'dàng', pos: '形 / 动', zh: '合适，恰当；当作，认为', en: 'appropriate; proper; to treat/regard as', words: ['适当', '上当', '当作'] },
  ],
  应: [
    { pinyin: 'yīng', pos: '助动', zh: '该，应当', en: 'should; ought to', words: ['应该', '应当'] },
    { pinyin: 'yìng', pos: '动', zh: '回答，允许；顺合，对付', en: 'to answer; to respond; to adapt/comply', words: ['答应', '适应', '反应'] },
  ],
  转: [
    { pinyin: 'zhuǎn', pos: '动', zh: '改变方向、位置或形势；间接传递', en: 'to turn; to shift; to transfer/forward', words: ['转身', '转变', '转告'] },
    { pinyin: 'zhuàn', pos: '动', zh: '围绕中心旋转；散步闲逛', en: 'to revolve; to spin; to stroll around', words: ['转动', '转圈', '出去转转'] },
  ],
  薄: [
    { pinyin: 'báo', pos: '形', zh: '扁平物体上下两面距离小（与“厚”相对）；淡，不肥沃', en: 'thin (flat objects); weak/light (taste)', words: ['薄饼', '很薄'] },
    { pinyin: 'bó', pos: '形', zh: '轻微，少，不强（多用于合成词）', en: 'slight; meager; weak; ungenerous', words: ['薄弱', '单薄', '刻薄'] },
  ],
  恶: [
    { pinyin: 'è', pos: '形 / 名', zh: '不好，凶狠，犯罪的事（与“善”相对）', en: 'evil; fierce; bad; wicked', words: ['恶劣', '凶恶', '善恶'] },
    { pinyin: 'wù', pos: '动', zh: '讨厌，憎恨', en: 'to loathe; to hate; to detest', words: ['厌恶', '可恶'] },
    { pinyin: 'ě', pos: '动 / 形', zh: '想呕吐的感觉；令人厌恶（用于“恶心”）', en: 'nauseated; disgusting (in 恶心)', words: ['恶心'] },
  ],
  供: [
    { pinyin: 'gōng', pos: '动', zh: '准备所需物资或条件给对方使用', en: 'to supply; to provide; to furnish', words: ['提供', '供应', '供暖'] },
    { pinyin: 'gòng', pos: '动 / 名', zh: '陈设祭品敬奉；受审时陈述案情', en: 'to offer in worship; confession/testimony', words: ['供品', '口供'] },
  ],
  禁: [
    { pinyin: 'jìn', pos: '动', zh: '不许，制止；拘押', en: 'to forbid; to prohibit; to ban', words: ['禁止', '严禁'] },
    { pinyin: 'jīn', pos: '动', zh: '承受，耐得住；忍住（情不自禁）', en: 'to bear; to endure; to hold back', words: ['不禁', '禁不住', '情不自禁'] },
  ],
  卷: [
    { pinyin: 'juǎn', pos: '动 / 量', zh: '把东西弯转裹成圆筒形；裹挟带动', en: 'to roll up; to sweep along; roll', words: ['卷尺', '春卷', '卷起来'] },
    { pinyin: 'juàn', pos: '名', zh: '考试用的纸张；书本篇章或档案文件', en: 'exam paper; volume; file/dossier', words: ['试卷', '交卷', '画卷'] },
  ],
  率: [
    { pinyin: 'lǜ', pos: '名', zh: '两个相关数在一定条件下的比值', en: 'rate; ratio; proportion; frequency', words: ['效率', '汇率', '概率'] },
    { pinyin: 'shuài', pos: '动 / 形', zh: '带领，统领；直爽，不加修饰', en: 'to lead/command; frank; straightforward', words: ['率领', '坦率', '直率'] },
  ],
  宁: [
    { pinyin: 'níng', pos: '形', zh: '平安，安定，平静', en: 'peaceful; tranquil; serene', words: ['安静/安宁', '宁静'] },
    { pinyin: 'nìng', pos: '副', zh: '表示比较后做出取舍（宁可、宁愿）', en: 'would rather; prefer', words: ['宁可', '宁愿'] },
  ],
  圈: [
    { pinyin: 'quān', pos: '名 / 动', zh: '环形，圆周；范围；画环形记号', en: 'circle; ring; loop; social circle', words: ['圆圈', '朋友圈', '眼圈'] },
    { pinyin: 'juàn', pos: '名', zh: '饲养家畜的棚栏', en: 'pen; fold; sty (for livestock)', words: ['羊圈', '猪圈'] },
  ],
  甚: [
    { pinyin: 'shèn', pos: '副', zh: '很，极；超过（用于“甚至、甚好”）', en: 'very; extremely; even (in 甚至)', words: ['甚至', '甚好'] },
    { pinyin: 'shén', pos: '代', zh: '同“什”，用于“甚么（什么）”', en: 'what (variant of 什 in 甚么)', words: ['甚么'] },
  ],
  挑: [
    { pinyin: 'tiāo', pos: '动', zh: '拣选，择取；用肩扁担担物', en: 'to choose; to pick; to carry on a shoulder pole', words: ['挑选', '挑食', '挑水'] },
    { pinyin: 'tiǎo', pos: '动', zh: '用细长物拨动或向上举；引起，鼓动', en: 'to poke/raise up; to provoke/stir up', words: ['挑战', '挑起', '挑拨'] },
  ],
  与: [
    { pinyin: 'yǔ', pos: '连 / 介', zh: '和，跟；给予，交往', en: 'and; with; to give', words: ['与其', '与众不同'] },
    { pinyin: 'yù', pos: '动', zh: '参加进去（用于“参与”）', en: 'to take part in; participate (in 参与)', words: ['参与'] },
  ],
  载: [
    { pinyin: 'zài', pos: '动', zh: '用交通工具装运；充满（怨声载道）', en: 'to carry; to load; to transport; filled with', words: ['载客', '满载', '载体'] },
    { pinyin: 'zǎi', pos: '动 / 名', zh: '记录，刊登（下载、记载）；年（一年半载）', en: 'to record/publish/download; year', words: ['下载', '记载', '刊载'] },
  ],
  挨: [
    { pinyin: 'āi', pos: '动 / 副', zh: '靠近，紧接着；顺着次序逐一', en: 'close to; next to; one by one in sequence', words: ['挨着', '挨家挨户'] },
    { pinyin: 'ái', pos: '动', zh: '遭受，忍受困难；拖延时间', en: 'to suffer; to endure; to stall/get by', words: ['挨饿', '挨批评'] },
  ],
  塞: [
    { pinyin: 'sāi', pos: '动 / 名', zh: '堵住器物口；填入空隙；瓶塞儿', en: 'to stuff; to plug; cork/stopper', words: ['塞满', '塞进', '瓶塞'] },
    { pinyin: 'sè', pos: '动', zh: '堵住，不通畅（用于书面合成词）', en: 'blocked; clogged; occluded', words: ['堵塞', '闭塞', '茅塞顿开'] },
    { pinyin: 'sài', pos: '名', zh: '边界上险要的地方', en: 'frontier fortress; strategic pass', words: ['边塞', '要塞'] },
  ],
  茄: [
    { pinyin: 'qié', pos: '名', zh: '一年生草本蔬菜（茄子、番茄）', en: 'eggplant; aubergine; tomato (番茄)', words: ['茄子', '番茄'] },
    { pinyin: 'jiā', pos: '名', zh: '用于音译词“雪茄”', en: 'cigar (in 雪茄)', words: ['雪茄'] },
  ],
  咳: [
    { pinyin: 'ké', pos: '动', zh: '气管受刺激引起声门突然打开并呼出气体的动作', en: 'to cough', words: ['咳嗽', '止咳'] },
    { pinyin: 'hāi', pos: '叹', zh: '表示后悔、叹息或提醒注意', en: 'alas; hey (interjection of regret or reminder)', words: ['咳，别提了'] },
  ],
  唉: [
    { pinyin: 'āi', pos: '叹', zh: '答应人或轻声叹息的声音', en: 'yes / uh-huh (answering); gentle sigh', words: ['唉，来了', '唉声叹气'] },
    { pinyin: 'ài', pos: '叹', zh: '表示伤感、无奈或惋惜的叹词', en: 'alas; oh dear (expressing regret or pity)', words: ['唉，真可惜'] },
  ],
  磅: [
    { pinyin: 'bàng', pos: '量 / 名', zh: '英美重量单位（约0.454公斤）；台秤（过磅）', en: 'pound (lb, unit of weight); platform scale', words: ['一磅', '过磅'] },
    { pinyin: 'páng', pos: '形', zh: '〔磅礴〕广大无边，气势盛大', en: 'majestic; boundless (in 气势磅礴)', words: ['磅礴', '气势磅礴'] },
  ],
  贾: [
    { pinyin: 'jiǎ', pos: '名', zh: '常见姓氏（贾姓）', en: 'surname Jia', words: ['姓贾'] },
    { pinyin: 'gǔ', pos: '名 / 动', zh: '古代指坐商，泛指商人；招引，卖', en: 'merchant; trader (in 商贾)', words: ['商贾', '余勇可贾'] },
  ],
  哗: [
    { pinyin: 'huá', pos: '形 / 动', zh: '人多声杂，喧闹轰动', en: 'clamorous; uproar; noisy', words: ['喧哗', '哗然'] },
    { pinyin: 'huā', pos: '拟声', zh: '形容流水、下雨或物品倒塌的声音', en: 'splash; crash; rattling sound', words: ['哗啦', '哗哗流水'] },
  ],
  琢: [
    { pinyin: 'zhuó', pos: '动', zh: '雕刻玉石，比喻精细修饰推敲文章', en: 'to carve/polish jade; to refine writing', words: ['雕琢', '琢磨(雕琢打磨)'] },
    { pinyin: 'zuó', pos: '动', zh: '〔琢磨〕反复思索、考虑（“磨”读轻声）', en: 'to ponder; to turn over in one’s mind (in 琢磨 zuómo)', words: ['琢磨(思考)'] },
  ],
  撇: [
    { pinyin: 'piē', pos: '动', zh: '丢开，抛弃不顾；从液体表面舀取浮物', en: 'to cast aside; to neglect; to skim off', words: ['撇开', '撇下', '撇油'] },
    { pinyin: 'piě', pos: '名 / 动', zh: '汉字笔画“丿”；嘴角向下斜表示不以为然', en: 'left-falling stroke (丿); to curl one’s lip', words: ['一撇一捺', '撇嘴'] },
  ],
  拧: [
    { pinyin: 'nǐng', pos: '动', zh: '握住物体旋转（拧瓶盖、拧螺丝）；颠倒错位', en: 'to twist/unscrew (a cap or screw)', words: ['拧开', '拧螺丝'] },
    { pinyin: 'níng', pos: '动', zh: '双手向相反方向绞挤出水分；捏掐', en: 'to wring out (a wet towel); to pinch', words: ['拧毛巾', '拧干'] },
    { pinyin: 'nìng', pos: '形', zh: '性格倔强固执，别扭', en: 'stubborn; cantankerous', words: ['脾气拧', '拧巴'] },
  ],
  拓: [
    { pinyin: 'tuò', pos: '动', zh: '开辟，扩充，发展新领域', en: 'to open up; to expand; to pioneer', words: ['开拓', '拓展', '拓宽'] },
    { pinyin: 'tà', pos: '动 / 名', zh: '把碑刻或铜器上的文字图形印在纸上', en: 'to make an ink rubbing of an inscription', words: ['拓片', '碑拓'] },
  ],
  泊: [
    { pinyin: 'bó', pos: '动 / 形', zh: '船只靠岸停船；恬静寡欲；无定所地漂流', en: 'to moor/anchor; tranquil (淡泊); drift (漂泊)', words: ['停泊', '漂泊', '淡泊'] },
    { pinyin: 'pō', pos: '名', zh: '湖泽，成片的水域', en: 'lake; pool (in 湖泊、血泊)', words: ['湖泊', '血泊'] },
  ],
  伺: [
    { pinyin: 'sì', pos: '动', zh: '暗中观察等待时机', en: 'to watch and wait for (an opportunity)', words: ['伺机', '窥伺'] },
    { pinyin: 'cì', pos: '动', zh: '在身旁照料生活（用于“伺候”）', en: 'to wait upon; to care for (in 伺候)', words: ['伺候'] },
  ],
  嚼: [
    { pinyin: 'jiáo', pos: '动', zh: '用牙齿磨碎食物（口语常用）', en: 'to chew; to munch (everyday spoken)', words: ['细嚼慢咽', '嚼碎'] },
    { pinyin: 'jué', pos: '动', zh: '用于书面合成词“咀嚼”，亦比喻体会玩味', en: 'to masticate; to ruminate over (in 咀嚼)', words: ['咀嚼'] },
  ],
  潦: [
    { pinyin: 'liáo', pos: '形', zh: '书写不工整（潦草）；失意困顿（潦倒）', en: 'sloppy/illegible (潦草); down and out (潦倒)', words: ['潦草', '穷困潦倒'] },
    { pinyin: 'lǎo', pos: '名', zh: '雨后路面积水', en: 'rainwater puddle/flooding (literary)', words: ['积潦'] },
  ],
  曝: [
    { pinyin: 'bào', pos: '动', zh: '使隐蔽的事物公开显露；底片感光', en: 'to expose (news/photo)', words: ['曝光'] },
    { pinyin: 'pù', pos: '动', zh: '在阳光下晒（多用于成语）', en: 'to sun; to dry in the sun (in 一曝十寒、曝晒)', words: ['一曝十寒', '曝晒'] },
  ],
  帖: [
    { pinyin: 'tiě', pos: '名', zh: '邀请客人的卡柬；便条或论坛文章', en: 'invitation card; forum post', words: ['请帖', '发帖'] },
    { pinyin: 'tiē', pos: '形', zh: '顺从，妥当合适', en: 'fitting; docile; settled (in 妥帖、服帖)', words: ['妥帖', '服帖'] },
    { pinyin: 'tiè', pos: '名', zh: '学习写字临摹用的范本', en: 'calligraphy model book', words: ['字帖', '碑帖'] },
  ],
  弹: [
    { pinyin: 'tán', pos: '动', zh: '用手指拨弄或敲击琴弦；利用弹性射出或跳起', en: 'to play (stringed/keyed instrument); to bounce/flick', words: ['弹钢琴', '弹性', '弹吉他'] },
    { pinyin: 'dàn', pos: '名', zh: '可以用力发射出去的小丸或爆炸物', en: 'bullet; shell; bomb; pellet', words: ['子弹', '炸弹', '导弹'] },
  ],
  扇: [
    { pinyin: 'shàn', pos: '名 / 量', zh: '摇动生风的用具；用于门窗等片状物', en: 'fan; m.w. for doors and windows', words: ['扇子', '电扇', '一扇门'] },
    { pinyin: 'shān', pos: '动', zh: '摇动扇子或翅膀生风；用手掌打', en: 'to fan; to flap wings; to slap', words: ['扇风', '扇翅膀'] },
  ],
  舍: [
    { pinyin: 'shě', pos: '动', zh: '放弃，割爱，施舍', en: 'to give up; to part with; to abandon', words: ['舍不得', '取舍', '舍己为人'] },
    { pinyin: 'shè', pos: '名', zh: '居住的房屋', en: 'house; dormitory; residence', words: ['宿舍', '校舍'] },
  ],
  吐: [
    { pinyin: 'tǔ', pos: '动', zh: '使口中东西出来；露出，说出', en: 'to spit; to utter; to put forth (buds)', words: ['吐痰', '吐露', '谈吐'] },
    { pinyin: 'tù', pos: '动', zh: '胃或食道里的东西不由自主地从嘴里涌出', en: 'to vomit; to throw up', words: ['呕吐', '吐了'] },
  ],
  藏: [
    { pinyin: 'cáng', pos: '动', zh: '隐蔽，收存起来不让人看见', en: 'to hide; to conceal; to store/collect', words: ['捉迷藏', '收藏', '隐藏'] },
    { pinyin: 'zàng', pos: '名', zh: '储放大量东西的地方；西藏或佛教道教经典', en: 'storehouse/treasure; Tibet', words: ['宝藏', '西藏'] },
  ],
  漂: [
    { pinyin: 'piào', pos: '形', zh: '好看，美观，出色（用于“漂亮”）', en: 'pretty; beautiful; smart (in 漂亮)', words: ['漂亮'] },
    { pinyin: 'piāo', pos: '动', zh: '浮在液体表面不动或随水风流动', en: 'to float; to drift', words: ['漂浮', '漂流'] },
    { pinyin: 'piǎo', pos: '动', zh: '用水加药剂使衣物变白；用水冲去杂质', en: 'to bleach; to rinse', words: ['漂白'] },
  ],
  露: [
    { pinyin: 'lù', pos: '名 / 动', zh: '靠近地面的水蒸气夜间凝结的小水珠；显出，公开', en: 'dew; syrup; to reveal/manifest', words: ['露水', '揭露', '流露'] },
    { pinyin: 'lòu', pos: '动', zh: '在遮盖中显现出来（多用于口语）', en: 'to show; to let slip (colloquial)', words: ['露面', '露馅儿'] },
  ],
  铺: [
    { pinyin: 'pū', pos: '动', zh: '把东西展开平放', en: 'to spread; to pave; to lay out', words: ['铺床', '铺路', '铺满'] },
    { pinyin: 'pù', pos: '名', zh: '商店；床位', en: 'shop; store; bed/bunk', words: ['店铺', '卧铺', '床铺'] },
  ],
  盛: [
    { pinyin: 'shèng', pos: '形', zh: '兴旺，繁茂；热烈，规模大；深厚', en: 'flourishing; grand; abundant', words: ['盛开', '丰盛', '茂盛'] },
    { pinyin: 'chéng', pos: '动', zh: '把饭菜等装进器皿里；容纳', en: 'to ladle into; to fill/hold in a bowl', words: ['盛饭', '盛汤'] },
  ],
  冠: [
    { pinyin: 'guàn', pos: '名 / 动', zh: '居第一位（冠军）', en: 'first place; champion', words: ['冠军', '夺冠'] },
    { pinyin: 'guān', pos: '名', zh: '帽子；形状像帽子的顶饰', en: 'hat; crown; crest', words: ['衣冠', '皇冠', '树冠'] },
  ],
  降: [
    { pinyin: 'jiàng', pos: '动', zh: '从高处向低处落下；减低', en: 'to descend; to fall; to lower/drop', words: ['降落', '降温', '降低'] },
    { pinyin: 'xiáng', pos: '动', zh: '停止抵抗而服从；制服', en: 'to surrender; to subdue', words: ['投降', '降伏'] },
  ],
  强: [
    { pinyin: 'qiáng', pos: '形', zh: '力量大，势力盛（与“弱”相对）；优越', en: 'strong; powerful; better', words: ['坚强', '强大', '加强'] },
    { pinyin: 'qiǎng', pos: '动 / 副', zh: '硬要，迫使；尽力勉力', en: 'to force; to compel; with effort', words: ['勉强', '强迫'] },
    { pinyin: 'jiàng', pos: '形', zh: '固执，不肯顺从（用于“倔强”）', en: 'stubborn; unyielding (in 倔强)', words: ['倔强'] },
  ],
  参: [
    { pinyin: 'cān', pos: '动', zh: '加入进去；对照考察', en: 'to join; to participate; to consult', words: ['参加', '参观', '参考'] },
    { pinyin: 'shēn', pos: '名', zh: '滋补药用植物（人参、海参）', en: 'ginseng; sea cucumber', words: ['人参', '党参'] },
    { pinyin: 'cēn', pos: '形', zh: '长短高低不齐的样子（参差不齐）', en: 'uneven; irregular (in 参差)', words: ['参差不齐'] },
  ],
  单: [
    { pinyin: 'dān', pos: '形 / 名', zh: '一个，独一；薄弱；记事纸片或布幅', en: 'single; odd; simple; list/bill/sheet', words: ['简单', '菜单', '床单'] },
    { pinyin: 'shàn', pos: '名', zh: '姓氏（单姓）', en: 'surname Shan', words: ['姓单'] },
  ],
  落: [
    { pinyin: 'luò', pos: '动 / 名', zh: '掉下，下降；停留，聚居地', en: 'to fall; to drop; to lag; settlement', words: ['落后', '降落', '角落'] },
    { pinyin: 'là', pos: '动', zh: '遗漏，忘记带走（口语常用）', en: 'to leave behind; to omit accidentally', words: ['落下东西', '落了钥匙'] },
    { pinyin: 'lào', pos: '动', zh: '用于口语词“落枕、落不是”', en: 'used in colloquial compounds like 落枕 (stiff neck)', words: ['落枕'] },
  ],
  称: [
    { pinyin: 'chēng', pos: '动', zh: '叫，叫做；赞扬；测定重量', en: 'to call/name; to praise; to weigh', words: ['称呼', '称赞', '自称'] },
    { pinyin: 'chèn', pos: '形', zh: '适合，相当', en: 'fitting; well-matched; symmetrical', words: ['对称', '称心', '匀称'] },
  ],
  量: [
    { pinyin: 'liàng', pos: '名', zh: '数目多少，限度；能容纳的程度', en: 'quantity; amount; capacity; volume', words: ['数量', '质量', '力量'] },
    { pinyin: 'liáng', pos: '动', zh: '用尺、容器或仪器测定长短大小高低', en: 'to measure (length, temperature, weight)', words: ['测量', '量体温'] },
  ],
  缝: [
    { pinyin: 'féng', pos: '动', zh: '用针线把布帛或伤口连在一起', en: 'to sew; to stitch', words: ['缝衣服', '裁缝'] },
    { pinyin: 'fèng', pos: '名', zh: '接合的地方或裂开的窄口', en: 'seam; crack; crevice; gap', words: ['裂缝', '门缝'] },
  ],
  划: [
    { pinyin: 'huà', pos: '动 / 名', zh: '分开，设计安排；合算', en: 'to plan; to divide/assign; worthwhile', words: ['计划', '划分', '划算'] },
    { pinyin: 'huá', pos: '动', zh: '拨水使船前进；擦过，割破', en: 'to row/paddle a boat; to scratch', words: ['划船', '划破'] },
  ],
  晃: [
    { pinyin: 'huàng', pos: '动', zh: '左右摇摆，震动不稳定', en: 'to sway; to shake; to rock', words: ['摇晃', '晃动'] },
    { pinyin: 'huǎng', pos: '动', zh: '光芒闪耀刺眼；很快地闪过', en: 'to dazzle; to flash past (一晃)', words: ['晃眼', '一晃三年'] },
  ],
  曲: [
    { pinyin: 'qǔ', pos: '名', zh: '供演唱或演奏的音乐作品', en: 'song; tune; melody', words: ['歌曲', '戏曲', '乐曲'] },
    { pinyin: 'qū', pos: '形', zh: '弯转，不直（与“直”相对）；不公正', en: 'bent; curved; winding; crooked', words: ['弯曲', '曲线', '曲折'] },
  ],
  撒: [
    { pinyin: 'sā', pos: '动', zh: '放开，张开；尽情施展表现', en: 'to let go; to release; to act unrestrained', words: ['撒手', '撒谎', '撒娇'] },
    { pinyin: 'sǎ', pos: '动', zh: '把颗粒或粉末分散着投出去；散落', en: 'to scatter; to sprinkle; to spill', words: ['撒盐', '撒葱花', '撒落'] },
  ],
  刹: [
    { pinyin: 'shā', pos: '动', zh: '止住机械或车轮转动', en: 'to brake; to stop abruptly', words: ['刹车', '急刹'] },
    { pinyin: 'chà', pos: '名', zh: '极短的时间（刹那）；佛寺（古刹）', en: 'an instant (刹那); Buddhist temple', words: ['刹那', '一刹那'] },
  ],
  识: [
    { pinyin: 'shí', pos: '动 / 名', zh: '认得，知道，辨别；所懂的道理', en: 'to know; to recognize; knowledge', words: ['知识', '认识', '常识'] },
    { pinyin: 'zhì', pos: '动 / 名', zh: '记住；标志，记号', en: 'to remember/record; mark/sign (标识)', words: ['标识', '博闻强识'] },
  ],
  宿: [
    { pinyin: 'sù', pos: '动 / 名', zh: '夜里睡觉过夜，住处；旧有的', en: 'to lodge overnight; dormitory; long-standing', words: ['宿舍', '住宿'] },
    { pinyin: 'xiǔ', pos: '量', zh: '用于计算夜（口语：住了一宿）', en: 'm.w. for nights (one whole night)', words: ['一宿', '整宿'] },
  ],
  血: [
    { pinyin: 'xuè', pos: '名', zh: '人和动物体内循环的红色液体（多用于复音词及书面语）', en: 'blood (used in compounds & formal terms)', words: ['血液', '血压', '心血'] },
    { pinyin: 'xiě', pos: '名', zh: '血液（多用于口语单用及部分短语）', en: 'blood (colloquial standalone usage)', words: ['流血', '抽血'] },
  ],
  晕: [
    { pinyin: 'yūn', pos: '动 / 形', zh: '昏迷，失去知觉；头脑发昏', en: 'to faint/pass out; dizzy/giddy', words: ['头晕', '晕倒'] },
    { pinyin: 'yùn', pos: '动 / 名', zh: '坐车船时头昏恶心；日月周围的光圈', en: 'motion-sick; dizzy; halo/ring of light', words: ['晕车', '晕船', '红晕'] },
  ],
  涨: [
    { pinyin: 'zhǎng', pos: '动', zh: '水位升高；物价提高', en: 'to rise; to go up (water level or prices)', words: ['涨价', '涨潮', '上涨'] },
    { pinyin: 'zhàng', pos: '动 / 形', zh: '体积增大；头部充血发红', en: 'to swell/expand; flushed (face/head)', words: ['头昏脑涨', '豆子泡涨了'] },
  ],
  折: [
    { pinyin: 'zhé', pos: '动 / 名', zh: '断，弯曲；折扣；回转', en: 'to fold; to break; discount; turning', words: ['打折', '折纸', '曲折'] },
    { pinyin: 'shé', pos: '动', zh: '长条形东西断开；亏损（折本）', en: 'to snap/break (sticks/legs); lose money', words: ['摔折了腿', '折本'] },
    { pinyin: 'zhē', pos: '动', zh: '翻转，倒腾（用于“折腾”）', en: 'to toss and turn; to cause trouble (折腾)', words: ['折腾'] },
  ],
  扎: [
    { pinyin: 'zhā', pos: '动', zh: '刺入；钻进；驻扎', en: 'to prick/pierce; to plunge into; to station', words: ['扎针', '扎实'] },
    { pinyin: 'zā', pos: '动', zh: '捆绑，缠束', en: 'to tie; to bind; to bundle', words: ['扎辫子', '包扎'] },
    { pinyin: 'zhá', pos: '动', zh: '用力支撑摆脱（用于“挣扎”）', en: 'to struggle (in 挣扎)', words: ['挣扎'] },
  ],
  占: [
    { pinyin: 'zhàn', pos: '动', zh: '据有，处于某种地位或比例', en: 'to occupy; to account for; to take up', words: ['占座', '占线', '占有'] },
    { pinyin: 'zhān', pos: '动', zh: '古时观察征兆预测吉凶', en: 'to divine; to tell fortunes', words: ['占卜'] },
  ],
  中: [
    { pinyin: 'zhōng', pos: '名', zh: '中心，内部，中间；适度；中国', en: 'center; middle; inside; China', words: ['中国', '中间', '中午'] },
    { pinyin: 'zhòng', pos: '动', zh: '正对上目标；受到，遭受', en: 'to hit (a target/prize); to be affected by', words: ['中奖', '中毒', '看中'] },
  ],
  正: [
    { pinyin: 'zhèng', pos: '形 / 副', zh: '不偏斜，合乎规范；恰好，正在进行', en: 'straight; upright; main; right now; just', words: ['正在', '正常', '正式'] },
    { pinyin: 'zhēng', pos: '名', zh: '农历一年的第一个月（正月）', en: 'first month of the lunar year (正月)', words: ['正月'] },
  ],
  间: [
    { pinyin: 'jiān', pos: '名 / 量', zh: '两事物的当中；一定的空间或时间；房屋量词', en: 'between; room; space; time interval', words: ['时间', '房间', '中间'] },
    { pinyin: 'jiàn', pos: '名 / 动', zh: '空隙；隔开，不连接', en: 'gap; interval; to separate/alternate', words: ['间隔', '间接', '黑白相间'] },
  ],
  将: [
    { pinyin: 'jiāng', pos: '副 / 介', zh: '快要，就要；同“把”', en: 'will; about to; disposal prep. (formal 把)', words: ['将来', '即将', '将要'] },
    { pinyin: 'jiàng', pos: '名', zh: '高级军官；带兵的人或主力干才', en: 'general; commander; key player', words: ['将军', '大将'] },
  ],
  没: [
    { pinyin: 'méi', pos: '动 / 副', zh: '无，不具有；未曾，不够', en: 'not have; there is not; did not', words: ['没有', '没事', '没关系'] },
    { pinyin: 'mò', pos: '动', zh: '沉入水底，漫过；隐没，收归公有', en: 'to submerge/drown; to disappear; confiscate', words: ['淹没', '出没', '没收'] },
  ],
  要: [
    { pinyin: 'yào', pos: '动 / 助动 / 连', zh: '希望得到；必须，应该；将要；如果；重要', en: 'to want; need/must; going to; if; important', words: ['需要', '重要', '要是'] },
    { pinyin: 'yāo', pos: '动', zh: '求，提出具体希望或条件', en: 'to demand; to request (in 要求)', words: ['要求'] },
  ],
  空: [
    { pinyin: 'kōng', pos: '形 / 名', zh: '里面没有东西；天空；徒然，白白地', en: 'empty; hollow; sky/air; in vain', words: ['空气', '天空', '空调'] },
    { pinyin: 'kòng', pos: '名 / 动', zh: '闲暇的时间；尚未占用的地方；腾出', en: 'free time; blank space; to leave empty', words: ['有空', '空白', '空地'] },
  ],
  号: [
    { pinyin: 'hào', pos: '名', zh: '名称，标志，次序数字，日期；铜管乐器', en: 'number; date; size; mark; bugle', words: ['号码', '信号', '句号'] },
    { pinyin: 'háo', pos: '动', zh: '大声拖长声音哭喊或呼啸', en: 'to howl; to wail; to roar (wind)', words: ['号啕大哭', '北风怒号'] },
  ],
  喝: [
    { pinyin: 'hē', pos: '动', zh: '把液体咽下去，饮', en: 'to drink', words: ['喝水', '喝茶'] },
    { pinyin: 'hè', pos: '动', zh: '大声喊叫（喝彩、大喝一声）', en: 'to shout loudly; to cheer', words: ['喝彩', '怒喝'] },
  ],
  横: [
    { pinyin: 'héng', pos: '形 / 名', zh: '跟地面平行（与“竖/纵”相对）；汉字笔画“一”', en: 'horizontal; across; sideways', words: ['横线', '纵横'] },
    { pinyin: 'hèng', pos: '形', zh: '粗暴不讲理；意外凶险的', en: 'unreasonable; fierce; unexpected', words: ['蛮横', '横财'] },
  ],
  混: [
    { pinyin: 'hùn', pos: '动 / 形', zh: '搀杂在一起；蒙混；苟且度日', en: 'to mix/mingle; to muddle along; pass off as', words: ['混合', '混乱'] },
    { pinyin: 'hún', pos: '形', zh: '水不清澈，污浊（同“浑”）', en: 'muddy; turbid', words: ['混浊'] },
  ],
  结: [
    { pinyin: 'jié', pos: '动 / 名', zh: '系扣，凝聚，联合成一体；完毕；绳结', en: 'to tie/form; to conclude/settle; knot', words: ['结果', '结婚', '结束'] },
    { pinyin: 'jiē', pos: '动 / 形', zh: '植物长出果实；坚固耐用（结实）', en: 'to bear fruit; sturdy/strong (结实)', words: ['结实', '开花结果'] },
  ],
  劲: [
    { pinyin: 'jìn', pos: '名', zh: '力气，精神，兴趣', en: 'strength; energy; vigor; interest', words: ['使劲', '有劲儿', '干劲'] },
    { pinyin: 'jìng', pos: '形', zh: '坚强有力（用于书面语词）', en: 'strong; forceful; vigorous', words: ['强劲', '劲敌', '疾风知劲草'] },
  ],
  据: [
    { pinyin: 'jù', pos: '动 / 名 / 介', zh: '占有；按照，依据；凭证', en: 'according to; to occupy; evidence/receipt', words: ['根据', '数据', '证据'] },
    { pinyin: 'jū', pos: '形', zh: '生活经济困难（用于“拮据”）', en: 'short of money; hard up (in 拮据)', words: ['拮据'] },
  ],
  卡: [
    { pinyin: 'kǎ', pos: '名', zh: '卡片；卡车；热量单位', en: 'card; truck; calorie', words: ['银行卡', '卡片', '卡车'] },
    { pinyin: 'qiǎ', pos: '动 / 名', zh: '夹在中间不通畅；检查哨所', en: 'to get stuck/wedged; checkpoint', words: ['卡住', '关卡', '发卡'] },
  ],
  壳: [
    { pinyin: 'ké', pos: '名', zh: '物体坚硬的外皮（口语常用）', en: 'shell; husk; case', words: ['贝壳', '鸡蛋壳', '手机壳'] },
    { pinyin: 'qiào', pos: '名', zh: '坚硬外层（用于书面专有名词）', en: 'crust; hard outer shell (geology/formal)', words: ['地壳', '甲壳'] },
  ],
  勒: [
    { pinyin: 'lè', pos: '动', zh: '收住缰绳，强制约束；雕刻', en: 'to rein in; to compel/extort', words: ['勒索', '悬崖勒马'] },
    { pinyin: 'lēi', pos: '动', zh: '用绳带把东西紧紧捆住（口语）', en: 'to tie or strangle tightly', words: ['勒紧', '勒得太紧'] },
  ],
  凉: [
    { pinyin: 'liáng', pos: '形', zh: '温度较低，微寒；悲伤失望', en: 'cool; cold; disappointed', words: ['凉快', '着凉', '凉水'] },
    { pinyin: 'liàng', pos: '动', zh: '把热东西放着使温度降低', en: 'to let sth cool down before eating/drinking', words: ['把热茶凉一凉'] },
  ],
  笼: [
    { pinyin: 'lóng', pos: '名', zh: '用竹木铁丝编成的器具；蒸食物的器具', en: 'cage; basket; steamer; lantern', words: ['灯笼', '鸟笼', '蒸笼'] },
    { pinyin: 'lǒng', pos: '动', zh: '遮盖，罩住，概括', en: 'to envelop; to cover; general/sweeping', words: ['笼罩', '笼统'] },
  ],
  模: [
    { pinyin: 'mó', pos: '名 / 动', zh: '规范，标准，榜样；仿效', en: 'model; standard; pattern; to imitate', words: ['模仿', '模糊', '规模'] },
    { pinyin: 'mú', pos: '名', zh: '模子；人的长相或事物的样子', en: 'mold/die; appearance/look (in 模样)', words: ['模样', '模具', '一模一样'] },
  ],
  迫: [
    { pinyin: 'pò', pos: '动 / 形', zh: '用强力压制硬逼；紧急，接近', en: 'to force/compel; urgent/pressing', words: ['被迫', '迫切', '急迫'] },
    { pinyin: 'pǎi', pos: '名', zh: '仅用于军事词“迫击炮”', en: 'used in 迫击炮 (mortar)', words: ['迫击炮'] },
  ],
  奇: [
    { pinyin: 'qí', pos: '形', zh: '特殊的，罕见的，出人意料的', en: 'strange; unusual; wonderful; amazing', words: ['奇怪', '好奇', '奇迹'] },
    { pinyin: 'jī', pos: '形', zh: '单数，不成双的（与“偶”相对）', en: 'odd (number)', words: ['奇数'] },
  ],
  悄: [
    { pinyin: 'qiāo', pos: '形', zh: '叠用“悄悄”，表示没有声音或行动隐秘', en: 'quietly; stealthily (in 悄悄)', words: ['悄悄', '静悄悄'] },
    { pinyin: 'qiǎo', pos: '形', zh: '寂静无声；忧愁（书面语）', en: 'silent; quiet (in 悄然)', words: ['悄然', '悄无声息'] },
  ],
  翘: [
    { pinyin: 'qiào', pos: '动', zh: '一头向上仰起（口语常用）', en: 'to stick up; to tilt upward', words: ['翘起来', '翘二郎腿'] },
    { pinyin: 'qiáo', pos: '动', zh: '抬起头（多用于书面成语）', en: 'to raise one’s head eagerly', words: ['翘首以待'] },
  ],
  丧: [
    { pinyin: 'sàng', pos: '动', zh: '丢掉，失去；情绪低落', en: 'to lose; disheartened/dejected', words: ['丧失', '沮丧', '灰心丧气'] },
    { pinyin: 'sāng', pos: '名', zh: '跟死了人有关的葬礼事务', en: 'funeral; mourning', words: ['丧事', '治丧'] },
  ],
  扫: [
    { pinyin: 'sǎo', pos: '动', zh: '用笤帚等清除灰尘垃圾；掠过', en: 'to sweep; to brush away; to scan', words: ['打扫', '扫码', '扫地'] },
    { pinyin: 'sào', pos: '名', zh: '打扫卫生的工具（扫帚）', en: 'broom (in 扫帚)', words: ['扫帚'] },
  ],
  厦: [
    { pinyin: 'shà', pos: '名', zh: '高大的楼房建筑', en: 'tall building; mansion', words: ['大厦', '高楼大厦'] },
    { pinyin: 'xià', pos: '名', zh: '中国城市地名（厦门）', en: 'Xiamen (city in Fujian)', words: ['厦门'] },
  ],
  踏: [
    { pinyin: 'tà', pos: '动', zh: '用脚踩地；亲身到现场', en: 'to step on; to tread', words: ['踏青', '脚踏实地'] },
    { pinyin: 'tā', pos: '形', zh: '用于“踏实”，形容工作切实或心里安稳', en: 'steady; dependable; at ease (in 踏实)', words: ['踏实'] },
  ],
  委: [
    { pinyin: 'wěi', pos: '动', zh: '把事交给别人办；曲折，确实', en: 'to entrust/appoint; committee', words: ['委托', '委屈', '委员'] },
    { pinyin: 'wēi', pos: '动', zh: '〔委婉/虚与委蛇〕敷衍应酬', en: 'topretend politeness (in 虚与委蛇)', words: ['虚与委蛇'] },
  ],
  削: [
    { pinyin: 'xiāo', pos: '动', zh: '用刀斜着去掉物体表层（口语常用）', en: 'to peel/sharpen with a knife', words: ['削苹果', '削铅笔'] },
    { pinyin: 'xuē', pos: '动', zh: '减少，减弱，搜刮（用于复合词）', en: 'to reduce; to weaken; to exploit', words: ['削弱', '削减'] },
  ],
  旋: [
    { pinyin: 'xuán', pos: '动 / 名', zh: '转动，绕圈；返回；旋律', en: 'to rotate; to circle; to return', words: ['旋转', '旋律', '盘旋'] },
    { pinyin: 'xuàn', pos: '名 / 副', zh: '打转的风；临时现做（旋买旋吃）', en: 'whirlwind; done on the spot', words: ['旋风'] },
  ],
  压: [
    { pinyin: 'yā', pos: '动 / 名', zh: '从上面加力；控制，逼近', en: 'to press; to push down; pressure', words: ['压力', '血压', '压迫'] },
    { pinyin: 'yà', pos: '副', zh: '用于“压根儿”，表示根本、从来', en: 'at all; from the start (in 压根儿)', words: ['压根儿'] },
  ],
  殷: [
    { pinyin: 'yīn', pos: '形', zh: '丰厚，深厚，恳切周到', en: 'abundant; ardent; hospitable', words: ['殷勤', '殷切'] },
    { pinyin: 'yān', pos: '形', zh: '黑红色（殷红）', en: 'dark red; crimson (in 殷红)', words: ['殷红'] },
  ],
  荫: [
    { pinyin: 'yīn', pos: '名', zh: '树木遮住阳光形成的凉影（树荫）', en: 'shade of trees (same as 阴 in 树荫)', words: ['树荫', '林荫道'] },
    { pinyin: 'yìn', pos: '动', zh: '遮蔽，庇护（福荫）', en: 'to shelter; to shade', words: ['庇荫'] },
  ],
  择: [
    { pinyin: 'zé', pos: '动', zh: '挑选，选取（用于复合词）', en: 'to select; to choose', words: ['选择', '不择手段'] },
    { pinyin: 'zhái', pos: '动', zh: '把蔬菜等能吃的部分挑拣出来（口语）', en: 'to pick over vegetables (colloquial)', words: ['择菜'] },
  ],
  属: [
    { pinyin: 'shǔ', pos: '动 / 名', zh: '归于某类或某人所有；亲眷；生肖', en: 'to belong to; family dependents; zodiac sign', words: ['属于', '家属', '金属'] },
    { pinyin: 'zhǔ', pos: '动', zh: '连缀，撰写；意念集中于一点', en: 'to join/compose; to focus one’s mind on', words: ['属意', '举酒属客'] },
  ],
  著: [
    { pinyin: 'zhù', pos: '形 / 动 / 名', zh: '显明，出名；写作；写出来的书或文章', en: 'famous; remarkable; to write; book/work', words: ['著名', '著作', '显著'] },
    { pinyin: 'zhuó', pos: '动', zh: '同“着”，穿戴或固执依附（执著）', en: 'persistent/attached (variant of 着 in 执著)', words: ['执著'] },
  ],
  幢: [
    { pinyin: 'zhuàng', pos: '量', zh: '用于楼房房屋（一幢楼）', en: 'm.w. for buildings and houses', words: ['一幢楼房'] },
    { pinyin: 'chuáng', pos: '名', zh: '古代旌旗或刻经文的石柱', en: 'Buddhist stone pillar / ancient pennant', words: ['经幢'] },
  ],
  攒: [
    { pinyin: 'zǎn', pos: '动', zh: '积聚，储蓄钱物', en: 'to save up; to accumulate (money)', words: ['攒钱'] },
    { pinyin: 'cuán', pos: '动', zh: '凑集，拼凑聚拢在一起', en: 'to gather closely together; to assemble', words: ['攒动', '人头攒动'] },
  ],
  绷: [
    { pinyin: 'bēng', pos: '动', zh: '拉紧，张紧；包扎用的纱布带', en: 'to stretch taut; bandage', words: ['绷带', '绷紧'] },
    { pinyin: 'běng', pos: '动', zh: '板着脸显出严肃或不高兴；强忍着', en: 'to pull a stern face; to hold oneself back', words: ['绷着脸'] },
  ],
  揣: [
    { pinyin: 'chuǎi', pos: '动', zh: '估量，推测，反复思考', en: 'to estimate; to conjecture; to ponder', words: ['揣摩', '揣测'] },
    { pinyin: 'chuāi', pos: '动', zh: '把东西藏进衣服怀里或口袋里', en: 'to tuck into one’s pocket or bosom', words: ['揣在兜里'] },
  ],
  逮: [
    { pinyin: 'dài', pos: '动', zh: '依法捉拿（用于“逮捕”）', en: 'to arrest (in 逮捕)', words: ['逮捕'] },
    { pinyin: 'dǎi', pos: '动', zh: '捉，抓住（口语单用）', en: 'to catch; to nab (colloquial)', words: ['逮住', '猫逮老鼠'] },
  ],
  扛: [
    { pinyin: 'káng', pos: '动', zh: '用肩膀承担物体；顶住压力', en: 'to carry on one’s shoulder; to withstand', words: ['扛沙袋', '扛责任'] },
    { pinyin: 'gāng', pos: '动', zh: '双手举重物（力能扛鼎）', en: 'to lift a heavy weight with both hands', words: ['力能扛鼎'] },
  ],
  咧: [
    { pinyin: 'liě', pos: '动', zh: '嘴角向两边拉开（咧嘴笑）', en: 'to draw back the corners of one’s mouth (grin)', words: ['咧嘴笑'] },
    { pinyin: 'liē', pos: '形', zh: '用于“大大咧咧”，形容随随便便不在乎', en: 'carefree; casual (in 大大咧咧)', words: ['大大咧咧'] },
  ],
  搂: [
    { pinyin: 'lǒu', pos: '动', zh: '把人或物抱在怀里', en: 'to hug; to hold in one’s arms', words: ['搂着孩子'] },
    { pinyin: 'lōu', pos: '动', zh: '用手或工具往自己这边聚拢；撩起衣裳', en: 'to rake together; to tuck up clothes', words: ['搂柴火'] },
  ],
  刨: [
    { pinyin: 'páo', pos: '动', zh: '挖掘泥土；追问到底', en: 'to dig; to excavate', words: ['刨土', '刨根问底'] },
    { pinyin: 'bào', pos: '动 / 名', zh: '用刨子刮平木料或果皮', en: 'to plane wood; to shave/peel', words: ['刨木头', '刨冰'] },
  ],
  呛: [
    { pinyin: 'qiàng', pos: '动 / 形', zh: '刺激性气味使鼻喉难受；受不了（够呛）', en: 'irritating/choking smell; awful/hard to bear', words: ['够呛', '呛人'] },
    { pinyin: 'qiāng', pos: '动', zh: '水或食物误入气管引起咳嗽', en: 'to choke on liquid or food', words: ['喝水呛着了'] },
  ],
  臊: [
    { pinyin: 'sào', pos: '形', zh: '害羞，难为情', en: 'shy; bashful; ashamed', words: ['害臊'] },
    { pinyin: 'sāo', pos: '名 / 形', zh: '像尿或狐狸那样的气味', en: 'rank/gamey odor', words: ['腥臊'] },
  ],
  趟: [
    { pinyin: 'tàng', pos: '量', zh: '表示往返走动的次数或成行列的事物', en: 'm.w. for trips or scheduled trains', words: ['去一趟', '这趟车'] },
    { pinyin: 'tāng', pos: '动', zh: '从浅水或泥雪里走过去', en: 'to wade through shallow water', words: ['趟水过河'] },
  ],
  驮: [
    { pinyin: 'tuó', pos: '动', zh: '牲口用背负载重物', en: 'to carry on the back (pack animals)', words: ['驮货物'] },
    { pinyin: 'duò', pos: '名', zh: '牲口驮负的货物（驮子）', en: 'pack load carried by an animal', words: ['驮子'] },
  ],
  吁: [
    { pinyin: 'yù', pos: '动', zh: '为某种诉求大声呼喊求助（呼吁）', en: 'to appeal; to plead (in 呼吁)', words: ['呼吁'] },
    { pinyin: 'xū', pos: '动 / 拟声', zh: '叹气，喘气（气喘吁吁）', en: 'to sigh; to pant (in 气喘吁吁)', words: ['气喘吁吁', '长吁短叹'] },
  ],
  爪: [
    { pinyin: 'zhuǎ', pos: '名', zh: '鸟兽的脚指头（口语多指小动物爪子）', en: 'paw; claw (colloquial)', words: ['爪子', '猫爪'] },
    { pinyin: 'zhǎo', pos: '名', zh: '猛禽猛兽带尖甲的脚（多用于成语合成词）', en: 'talon; claw (in literary compounds)', words: ['张牙舞爪', '爪牙'] },
  ],
  拽: [
    { pinyin: 'zhuài', pos: '动', zh: '用力拉扯牵引', en: 'to pull; to drag; to tug', words: ['拉拽', '拽住'] },
    { pinyin: 'zhuāi', pos: '动', zh: '用力扔出去', en: 'to fling; to hurl', words: ['把球拽过去'] },
  ],
  吓: [
    { pinyin: 'xià', pos: '动', zh: '使害怕，受惊', en: 'to frighten; to scare; to startle', words: ['吓一跳', '吓唬'] },
    { pinyin: 'hè', pos: '动 / 叹', zh: '威逼恐吓；表示不满的叹词', en: 'to threaten/intimidate (恐吓)', words: ['恐吓'] },
  ],
  蒙: [
    { pinyin: 'méng', pos: '动', zh: '遮盖；遭受，承蒙；胡乱猜测', en: 'to cover; to receive; ignorant', words: ['启蒙', '蒙蔽'] },
    { pinyin: 'mēng', pos: '动', zh: '欺骗；随便瞎猜；头脑发昏', en: 'to deceive; to make a wild guess; dazed', words: ['别蒙人', '瞎蒙'] },
    { pinyin: 'měng', pos: '名', zh: '蒙古族', en: 'Mongol; Inner Mongolia', words: ['蒙古', '内蒙古'] },
  ],
  磨: [
    { pinyin: 'mó', pos: '动', zh: '摩擦使光滑锋利；消磨时间；纠缠', en: 'to grind/sharpen; to wear down; to dawdle', words: ['磨刀', '折磨', '消磨'] },
    { pinyin: 'mò', pos: '名 / 动', zh: '粉碎粮食的工具；用磨将粮食弄碎', en: 'millstone; to grind grain into flour', words: ['石磨', '磨豆腐'] },
  ],
  咽: [
    { pinyin: 'yàn', pos: '动', zh: '使嘴里的食物或液体通过喉咙下到胃里', en: 'to swallow', words: ['咽下去', '细嚼慢咽'] },
    { pinyin: 'yān', pos: '名', zh: '口腔后部连通食道和气管的部位', en: 'pharynx; throat', words: ['咽喉'] },
    { pinyin: 'yè', pos: '动', zh: '声音受阻低沉哭泣（呜咽）', en: 'to choke with sobs (in 呜咽)', words: ['呜咽'] },
  ],
  粘: [
    { pinyin: 'zhān', pos: '动', zh: '用胶水或浆糊把一种东西贴在另一种东西上', en: 'to paste; to glue; to stick onto', words: ['粘贴', '粘信封'] },
    { pinyin: 'nián', pos: '形', zh: '同“黏”，具有胶质粘性', en: 'sticky; glutinous (variant of 黏)', words: ['粘稠'] },
  ],
  挣: [
    { pinyin: 'zhèng', pos: '动', zh: '靠劳动获得报酬；用力摆脱束缚', en: 'to earn (money); to break free', words: ['挣钱', '挣脱'] },
    { pinyin: 'zhēng', pos: '动', zh: '尽力支撑摆脱（用于“挣扎”）', en: 'to struggle (in 挣扎)', words: ['挣扎'] },
  ],
  钻: [
    { pinyin: 'zuān', pos: '动', zh: '穿孔，进入，深入研究', en: 'to drill/bore into; to study intensively', words: ['钻研', '钻进'] },
    { pinyin: 'zuàn', pos: '名', zh: '打孔工具；金刚石（钻石）', en: 'drill bit; diamond', words: ['钻石', '电钻'] },
  ],
  度: [
    { pinyin: 'dù', pos: '名 / 量 / 动', zh: '计量标准，程度，气量；过（时间）', en: 'degree; limit; tolerance; to spend (time)', words: ['温度', '态度', '度过'] },
    { pinyin: 'duó', pos: '动', zh: '推测，估计（揣度、审时度势）', en: 'to surmise; to estimate', words: ['揣度', '审时度势'] },
  ],
  说: [
    { pinyin: 'shuō', pos: '动 / 名', zh: '用话表达意思，解释；学说', en: 'to speak; to say; to explain; theory', words: ['说话', '说明', '小说'] },
    { pinyin: 'shuì', pos: '动', zh: '用话劝别人听从自己的意见', en: 'to persuade (in 游说)', words: ['游说'] },
  ],
  论: [
    { pinyin: 'lùn', pos: '动 / 名', zh: '分析阐明，商讨；学说，文章观点', en: 'to discuss; to argue; theory; essay', words: ['讨论', '无论', '论文'] },
    { pinyin: 'lún', pos: '名', zh: '仅用于儒家经典《论语》', en: 'used in 《论语》 (The Analects of Confucius)', words: ['论语'] },
  ],
  扁: [
    { pinyin: 'biǎn', pos: '形', zh: '物体厚度小而宽平', en: 'flat; flattened', words: ['扁平', '压扁'] },
    { pinyin: 'piān', pos: '形', zh: '小（仅用于“扁舟”）', en: 'small boat (in 一叶扁舟)', words: ['扁舟'] },
  ],
  罗: [
    { pinyin: 'luó', pos: '动 / 名', zh: '张网捕鸟，搜集排列；轻软丝织品', en: 'to collect/display; net; gauze silk', words: ['罗列', '逻辑'] },
    { pinyin: 'luō', pos: '形', zh: '用于“罗嗦（啰嗦）”，话多繁杂', en: 'wordy; nagging (variant of 啰 in 罗嗦)', words: ['罗嗦'] },
  ],
};

/**
 * Clean a word pinyin string: remove stray neutral-tone digit '5', normalize ü, and merge retroflex 'r'.
 */
export function cleanWordPinyin(rawPy, word = '') {
  if (!rawPy) return '';
  let py = String(rawPy)
    .replace(/u:/g, 'ü')
    .replace(/v/g, 'ü')
    .replace(/5\b/g, '')
    .replace(/5/g, '')
    .trim();
  // Merge standalone ér/er suffix on genuine 儿化词 like 有劲儿 / 胡同儿 / 一点儿 / 差点儿
  if (word.length >= 2 && word.endsWith('儿') && !/女儿|儿童|儿子|婴儿|幼儿|少儿|孤儿|儿科|儿女|健儿|宠儿|新生儿|混血儿/.test(word)) {
    py = py.replace(/\s+(?:ér|er)$/i, 'r');
  }
  if (word === '摸索') return 'mō suǒ';
  if (word === '恨不得') return 'hèn bu de';
  return py.replace(/\s{2,}/g, ' ').trim();
}

/**
 * Loads Xinhua dictionary + Complete-HSK and provides rich definitions + polyphone pronunciations
 * for all 3,000 HSK 3.0 characters.
 */
export function createDictionaryEngine(wordDict) {
  const xhPath = path.join(SCRATCH, 'xinhua-word.json');
  const completeHskPath = path.join(SCRATCH, 'complete-hsk.json');
  const xhList = fs.existsSync(xhPath) ? JSON.parse(fs.readFileSync(xhPath, 'utf8')) : [];
  const xhMap = new Map();
  for (const item of xhList) {
    if (!xhMap.has(item.word)) xhMap.set(item.word, item);
  }

  const completeHsk = JSON.parse(fs.readFileSync(completeHskPath, 'utf8'));

  // Build syllable -> HSK words & single-char English glosses map for every character
  const charReadingInfo = new Map(); // ch -> Map(pinyin -> { words: string[], enGlosses: string[], count: number })
  for (const item of completeHsk) {
    const s = item.s;
    if (!s) continue;
    const chars = [...s];
    for (const f of item.f || []) {
      const mList = (f.m || []).filter(
        (m) => !/^variant of|^old variant|^see |^surname |^CL:/i.test(m),
      );
      if (mList.length === 0) continue;
      const syls = (f.i?.y || '').trim().split(/\s+/);
      if (syls.length !== chars.length) continue;
      for (let i = 0; i < chars.length; i += 1) {
        const ch = chars[i];
        let syl = syls[i];
        if (!syl || /^[A-ZĀÁǍÀĒÉĚÈŌÓǑÒ]/.test(syl)) continue;
        syl = cleanWordPinyin(syl);
        if (!charReadingInfo.has(ch)) charReadingInfo.set(ch, new Map());
        const rMap = charReadingInfo.get(ch);
        if (!rMap.has(syl)) {
          rMap.set(syl, { words: [], enGlosses: [], count: 0 });
        }
        const rec = rMap.get(syl);
        rec.count += 1;
        if (chars.length === 1) {
          for (const g of mList) {
            const cleanG = g.replace(/^\(bound form\)\s*/i, '').trim();
            if (cleanG && !rec.enGlosses.includes(cleanG)) rec.enGlosses.push(cleanG);
          }
        } else if (s.length <= 4 && rec.words.length < 5 && !rec.words.includes(s)) {
          rec.words.push(s);
        }
      }
    }
  }

  function formatRawXinhuaSense(ch, rawLine) {
    let s = rawLine
      .replace(/”/g, '')
      .replace(/“/g, '')
      .replace(/●/g, '、')
      .replace(/■/g, '、')
      .replace(/[（(][a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s]+[)）]/g, '')
      .replace(/[（(][^）)]{16,}[）)]/g, '')
      .trim();
    if (!s) return '';

    const compMatch = /^〔([^〕]+)〕(.*)$/.exec(s);
    if (compMatch) {
      const headword = compMatch[1].replace(/～/g, ch);
      const body = compMatch[2]
        .replace(/～～/g, headword)
        .replace(/～/g, ch)
        .replace(/[ａｂｃｄ]\．/g, '')
        .replace(/。$/, '')
        .trim();
      return body ? `〔${headword}〕${body}` : `见“${headword}”`;
    }

    const tildeIdx = s.indexOf('～');
    if (tildeIdx > 0) {
      let splitAt = tildeIdx;
      // Check if 1..3 chars right before ～ form a known HSK word/idiom with ～ replaced by ch
      for (const back of [3, 2, 1]) {
        if (tildeIdx >= back) {
          const afterEnd = s.indexOf('。', tildeIdx);
          const candidateEnd = afterEnd >= 0 ? afterEnd : Math.min(s.length, tildeIdx + 3);
          const candWord = s.slice(tildeIdx - back, candidateEnd).replace(/～/g, ch).trim();
          if (candWord.length >= 2 && candWord.length <= 4 && wordDict.has(candWord)) {
            splitAt = tildeIdx - back;
            break;
          }
        }
      }
      // Check 4-char idiom ending at ～ (e.g. "能够相匹今非昔～。") or number ratio "三～二。"
      if (splitAt === tildeIdx && s[tildeIdx + 1] === '。' && tildeIdx >= 3 && /今非昔|无与伦|比比皆|鳞次栉/.test(s.slice(tildeIdx - 3, tildeIdx))) {
        splitAt = tildeIdx - 3;
      } else if (splitAt === tildeIdx && tildeIdx >= 1 && /[一二三四五六七八九十百两]/.test(s[tildeIdx - 1])) {
        splitAt = tildeIdx - 1;
      } else if (splitAt === tildeIdx && s[tildeIdx + 1] === '。' && tildeIdx >= 1) {
        if (!/[，、；：。？！等指如谓即的了着过]/.test(s[tildeIdx - 1])) {
          splitAt = tildeIdx - 1;
        }
      } else if (
        splitAt === tildeIdx &&
        tildeIdx >= 2 &&
        !/[等指如：:，、）)]/.test(s[tildeIdx - 1]) &&
        /把这|别|铁|下了一|话说|还/.test(s.slice(Math.max(0, tildeIdx - 5), tildeIdx))
      ) {
        // Inline clause example like "容易铁～生锈" or "限制，约束别～得太死"
        const clauseMatch = /(把这|别|铁|下了一|话说|还)[^，。；]*$/.exec(s.slice(0, tildeIdx));
        if (clauseMatch) splitAt = tildeIdx - clauseMatch[0].length;
      }

      const gloss = s.slice(0, splitAt).replace(/[：:，、]+$/, '').trim();
      const exItems = s
        .slice(splitAt)
        .replace(/～～/g, ch + ch)
        .replace(/～/g, ch)
        .split(/[。；]/)
        .map((x) => x.trim())
        .filter((x) => x && x.length >= 2 && x.length <= 6)
        .slice(0, 2);

      if (gloss && gloss.length >= 1) {
        return exItems.length > 0 ? `${gloss}（${exItems.join('、')}）` : gloss;
      }
    }

    return s.replace(/～～/g, ch + ch).replace(/～/g, ch).replace(/。$/, '');
  }

  function parseXinhuaBlocks(ch) {
    const item = xhMap.get(ch);
    if (!item) return [];
    const more = (item.more || '').replace(/\r/g, '');
    const lines = more
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const blocks = [];
    for (let i = 0; i < lines.length; i += 1) {
      const l = lines[i];
      const m = /^([a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüɑɡ]+)\s+[ㄅ-ㄩ˙]/.exec(l);
      if (m) {
        const py = m[1].replace(/ɑ/g, 'a').replace(/ɡ/g, 'g').toLowerCase();
        const senses = [];
        let j = i + 1;
        while (j < lines.length) {
          const cur = lines[j];
          if (/^郑码|^笔画数/.test(cur)) break;
          if (/^[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüɑɡ]+\s+[ㄅ-ㄩ˙]/.test(cur)) break;
          if (
            !/^\(\d+\)$/.test(cur) &&
            !/^[（(].+[)）]$/.test(cur) &&
            !new RegExp(`^${ch}\\d*$`).test(cur) &&
            !/^[a-z;,\s]+$/i.test(cur)
          ) {
            const formatted = formatRawXinhuaSense(ch, cur);
            if (
              formatted &&
              !/^姓$/.test(formatted) &&
              !/^古同/.test(formatted) &&
              !/^同.{1,3}[\d①-⑩]/.test(formatted) &&
              !/盍亦远/.test(formatted) &&
              !/百姓皆以王为/.test(formatted)
            ) {
              senses.push(formatted);
            }
          }
          j += 1;
        }
        if (senses.length > 0) {
          // Merge duplicate pinyin blocks if present
          const existing = blocks.find((b) => b.pinyin === py);
          if (existing) {
            for (const sn of senses) {
              if (!existing.senses.includes(sn)) existing.senses.push(sn);
            }
          } else {
            blocks.push({ pinyin: py, senses });
          }
        }
      }
    }
    return blocks;
  }

  const CIRCLED_NUMS = ['①', '②', '③', '④'];

  function summarizeSensesZh(senses, maxSenses = 3, maxLen = 96) {
    const picked = senses.slice(0, maxSenses);
    if (picked.length === 0) return '';
    if (picked.length === 1) return picked[0].slice(0, maxLen);
    const joined = picked.map((s, idx) => `${CIRCLED_NUMS[idx] || `${idx + 1}.`}${s}`).join('；');
    return joined.length <= maxLen ? joined : joined.slice(0, maxLen - 1) + '…';
  }

  /**
   * Enriches an entry (either curated or generated) with:
   * 1. Verified primary pinyin & cleaned word pinyins
   * 2. Complete, textbook-grade Chinese & English definitions (zero "常见用法：..." placeholders)
   * 3. Structured multi-reading `pronunciations` array for all polyphones (多音字)
   */
  function enrichCharacterDictionary(entry) {
    const ch = entry.char;

    // 1. Fix primary pinyin
    if (EXACT_PRIMARY_PINYIN[ch]) {
      entry.pinyin = EXACT_PRIMARY_PINYIN[ch];
      entry.pinyinPlain = stripTone(entry.pinyin);
    }

    // Clean any stray '5' or malformed pinyin on entry.words & idioms
    if (Array.isArray(entry.words)) {
      for (const w of entry.words) {
        const dictHit = wordDict.get(w.word);
        w.pinyin = cleanWordPinyin(w.pinyin || dictHit?.pinyin || '', w.word);
      }
    }
    if (Array.isArray(entry.idioms)) {
      for (const id of entry.idioms) {
        const dictHit = wordDict.get(id.word);
        id.pinyin = cleanWordPinyin(id.pinyin || dictHit?.pinyin || '', id.word);
      }
    }

    const rMap = charReadingInfo.get(ch) ?? new Map();
    const xhBlocks = parseXinhuaBlocks(ch);

    // 2. Build multi-reading pronunciations if polyphone
    let pronunciations = [];

    if (CURATED_POLYPHONES[ch]) {
      pronunciations = CURATED_POLYPHONES[ch].map((p) => ({
        pinyin: p.pinyin,
        pos: p.pos,
        meanings: loc([p.zh, p.en, p.en, p.en, p.en, p.en]),
        words: p.words,
      }));
      // Ensure entry.pinyin matches the primary reading (first in CURATED_POLYPHONES unless overridden)
      if (!EXACT_PRIMARY_PINYIN[ch] && pronunciations[0]?.pinyin) {
        entry.pinyin = pronunciations[0].pinyin;
        entry.pinyinPlain = stripTone(entry.pinyin);
      }
    } else if (xhBlocks.length >= 2) {
      // Keep readings that are attested in HSK words (with full tone, not mere neutral-tone compound suffixes)
      const attestedBlocks = xhBlocks.filter((b) => {
        if (b.pinyin === entry.pinyin) return true;
        const rec = rMap.get(b.pinyin);
        if (!rec) return false;
        // Skip pure neutral-tone sandhi readings on content characters (e.g. 眼睛 jing)
        const hasToneMark = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(b.pinyin);
        return hasToneMark && (rec.words.length > 0 || rec.enGlosses.length > 0);
      });

      if (attestedBlocks.length >= 2) {
        // Order primary reading first
        attestedBlocks.sort((a, b) => (a.pinyin === entry.pinyin ? -1 : b.pinyin === entry.pinyin ? 1 : 0));
        pronunciations = attestedBlocks.slice(0, 3).map((b) => {
          const rec = rMap.get(b.pinyin);
          const zhDef = summarizeSensesZh(b.senses, 2, 72);
          const enDef =
            rec?.enGlosses?.slice(0, 2).join('; ') ||
            (rec?.words?.[0] ? `used in ${rec.words.slice(0, 2).join(', ')}` : entry.meanings.en);
          return {
            pinyin: b.pinyin,
            meanings: loc([zhDef, enDef, enDef, enDef, enDef, enDef]),
            words: rec?.words?.slice(0, 3) ?? [],
          };
        });
      }
    }

    if (pronunciations.length >= 2) {
      entry.pronunciations = pronunciations;
      // Also ensure entry.words covers at least one representative word from secondary readings!
      const existingWordSet = new Set((entry.words || []).map((w) => w.word));
      for (const p of pronunciations.slice(1)) {
        const candidateWord = (p.words || []).find((w) => w.length >= 2 && !existingWordSet.has(w));
        if (candidateWord && entry.words.length < 4) {
          const info = wordDict.get(candidateWord);
          const wPy = cleanWordPinyin(info?.pinyin || '', candidateWord) || p.pinyin;
          const wEn = info?.en || p.meanings.en;
          entry.words.push({
            word: candidateWord,
            pinyin: wPy,
            translations: loc([candidateWord, wEn, wEn, wEn, wEn, wEn]),
          });
          existingWordSet.add(candidateWord);
        }
      }
    }

    // 3. Upgrade meanings.zh (and meanings.en when generic) so EVERY char has complete dictionary definitions
    const isPlaceholderZh =
      !entry.meanings?.zh ||
      entry.meanings.zh.startsWith('常见用法：') ||
      entry.meanings.zh.includes('级常用汉字');

    if (CURATED_SINGLE_DEFINITIONS[ch]) {
      entry.meanings = {
        ...entry.meanings,
        zh: CURATED_SINGLE_DEFINITIONS[ch].zh,
        en:
          entry.meanings.en === 'Chinese character' || entry.meanings.en.length < 10
            ? CURATED_SINGLE_DEFINITIONS[ch].en
            : entry.meanings.en,
      };
    } else if (pronunciations.length >= 2) {
      // Summarize all readings clearly in meanings.zh & meanings.en
      const multiZh = pronunciations
        .map((p) => `[${p.pinyin}] ${p.pos ? `${p.pos}：` : ''}${p.meanings.zh}`)
        .join('；');
      const multiEn = pronunciations.map((p) => `[${p.pinyin}] ${p.meanings.en}`).join(' | ');
      entry.meanings = {
        ...entry.meanings,
        zh: multiZh.slice(0, 130),
        en: multiEn.slice(0, 140),
      };
    } else if (isPlaceholderZh || entry.meanings.zh.length <= 6) {
      const primaryBlock =
        xhBlocks.find((b) => b.pinyin === entry.pinyin) || xhBlocks[0];
      if (primaryBlock && primaryBlock.senses.length > 0) {
        entry.meanings = {
          ...entry.meanings,
          zh: summarizeSensesZh(primaryBlock.senses, 3, 98),
        };
      } else if (isPlaceholderZh) {
        // Fallback from single-char English gloss + HSK words without placeholder phrasing
        const wList = (entry.words || []).map((w) => w.word).filter((w) => w !== ch);
        entry.meanings = {
          ...entry.meanings,
          zh: wList.length > 0 ? `常用义与构词：${wList.join('、')}` : entry.meanings.en,
        };
      }
    }

    // Improve English definition if MakeMeAHanzi was missing or overly terse
    const recPrimary = rMap.get(entry.pinyin);
    if (
      recPrimary?.enGlosses?.length > 0 &&
      (entry.meanings.en === 'Chinese character' || entry.meanings.en === 'common Chinese character')
    ) {
      const betterEn = recPrimary.enGlosses.slice(0, 3).join('; ').slice(0, 100);
      entry.meanings = {
        ...entry.meanings,
        en: betterEn,
      };
    }

    return entry;
  }

  return { enrichCharacterDictionary, charReadingInfo };
}
