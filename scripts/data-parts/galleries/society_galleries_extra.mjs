// Realm 3 Expansion: 人伦与社会 (+2 Galleries × 16 Curated Characters = 32 Characters)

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

export const SOCIETY_GALLERIES_EXTRA = [
  {
    id: 'gallery-law-strategy',
    realm: 'society',
    coverChar: '规',
    accentColor: '#264573',
    title: bi('礼法秩序与兵法谋略', 'Governance, Law & Sunzi’s Strategy'),
    subtitle: bi('从“没有规矩不成方圆”到《孙子兵法》运筹帷幄，读懂中国人的制度秩序与战略智慧', 'From compass-and-square order (规矩) to Sunzi’s Art of War — civic harmony and strategic wisdom'),
    curatorialNote: bi(
      '中国古代社会既重“礼”之温润，也重“法”之公正与“谋”之深远。「法」的古字藏着象征公平的平水「氵」，「规」「矩」分别源自圆规与直角木尺，而「兵、将、弓、箭、策」则串联起享誉全球的《孙子兵法》——强调“不战而屈人之兵”的最高谋略。',
      'Chinese statecraft balanced warm etiquette (礼) with impartial law (法, featuring level water 氵) and artisan precision (规 compass + 矩 square). Meanwhile, 兵, 将, 弓, 箭, and 策 open the world of Sunzi’s Art of War — where supreme strategy wins peace without bloodshed.'
    ),
    entries: [
      entry(
        '王', 'wáng', ['君王；大王', 'king; monarch'], 'pictograph', ['王'],
        ['甲骨文与金文画出一柄象征王权礼器的宽刃青铜大斧；东汉《说文解字》亦诗意解作“三横代表天、地、人，一竖贯通三界者为王”！', 'Oracle Bone 王 sketched a ceremonial bronze battle-axe; Han scholar Xu Shen also memorably explained it as three bars (Heaven, Humanity, Earth) united by one upright stroke!'],
        ['「王」既是中国第一大姓氏，也是斜玉旁「王（玉）」的省写形态（如珍、珠、琴）；在戏曲与围棋里也常称高手为「棋王」。', 'Today 王 is China’s most common surname — and remember that on the left of characters like 珍 (precious) and 琴 (zither), it actually represents jade (玉)!'],
        ['皇', '帝', '玉', '主'],
        ['王者风范', 'wáng zhě fēng fàn', '宽广沉稳、气度恢宏的领袖风采', 'Regal poise and magnanimous bearing']
      ),
      entry(
        '皇', 'huáng', ['皇帝；辉煌', 'sovereign; radiant'], 'compound', ['白', '王'],
        ['金文上部像一轮光芒四射的旭日（后楷化为「白」），下部是「王」——如朝阳普照大地的光辉尊贵之象，原意为“光明盛大”。', 'Bronze script placed a blazing sunrise (later stylized as 白) above 王 — originally meaning “radiant and grand.”'],
        ['公元前 221 年秦始皇取上古“三皇五帝”各一字，首创「皇帝」尊号；成语「富丽堂皇」至今保留其金碧辉煌、宏伟光明之本义。', 'China’s First Emperor merged 皇 and 帝 in 221 BCE to coin “Emperor” (皇帝), while 富丽堂皇 preserves its original meaning of sunlit splendor.'],
        ['帝', '王', '秦', '宫'],
        ['富丽堂皇', 'fù lì táng huáng', '宫殿建筑宏伟华丽、光彩夺目', 'Magnificent, grand, and radiant']
      ),
      entry(
        '帝', 'dì', ['炎帝；黄帝；皇帝', 'emperor; mythic ancestor'], 'pictograph', ['亠', '冖', '巾'],
        ['甲骨文画出一朵盛开花朵的饱满花蒂（花托）或祭天木架，本义为孕育生命之本源与至高主宰，上古尊称人文始祖「炎帝」「黄帝」。', 'Oracle Bone 帝 sketched a sturdy blossom calyx (the source of fruit) or sacred altar stand — honoring mythic founders Emperor Yan and the Yellow Emperor.'],
        ['中华儿女自称「炎黄子孙」，正是纪念教民农耕尝百草的「炎帝」与发明舟车文字历法的「黄帝」。', 'Chinese people affectionately call themselves “Descendants of Yan and Huang” — honoring the twin mythic founders of agriculture, medicine, and writing.'],
        ['皇', '王', '黄', '农'],
        ['三皇五帝', 'sān huáng wǔ dì', '中国上古神话中开创农耕、医术与礼乐文明的先祖圣贤', 'The Three Sovereigns and Five Emperors of antiquity']
      ),
      entry(
        '臣', 'chén', ['大臣；臣民', 'minister; statesman'], 'pictograph', ['臣'],
        ['甲骨文画出一只竖立俯视的眼睛「目」——描绘古代官员低头垂目、恭敬聆听君王与百姓呼声的姿态！', 'Oracle Bone 臣 drew a vertical eye looking downward — portraying an attentive court official bowing humbly to listen.'],
        ['中国历史颂扬“忠臣良将”与“直言谏臣”（如唐代敢于向唐太宗直谏的魏征），赞美官员以天下百姓为念、不阿谀奉承的风骨。', 'Chinese history honors principled ministers like Tang statesman Wei Zheng, famed for speaking honest truth to power for the people’s sake.'],
        ['官', '民', '目', '忠'],
        ['鞠躬尽瘁', 'jū gōng jìn cuì', '出自诸葛亮《出师表》，形容贤臣尽心竭力为国为民奉献', 'Giving one’s utmost with humble devotion']
      ),
      entry(
        '官', 'guān', ['官员；官窑；感官', 'official; public office; organ'], 'compound', ['宀', '㠯'],
        ['屋顶「宀」下象征众人聚议与公署机构「㠯（阜省）」，本义为古代官府办公之馆舍，后指治理政务的官员与“五官（耳目口鼻眉）”。', 'Roof (宀) sheltering a public assembly hall — originally a civic office, later referring to officials and the “five sensory organs” (五官).'],
        ['陶瓷史上由朝廷精选名匠烧造的顶级青瓷称「官窑」；戏曲与民俗中更流传包青天等「清官」断案的传奇，寄托百姓对公平清廉的向往。', 'Imperial kilns crafted priceless “Official Ware” (官窑) porcelain, while folklore celebrates incorruptible judges like Judge Bao (清官).'],
        ['臣', '民', '法', '瓷'],
        ['清官难断家务事', 'qīng guān nán duàn jiā wù shì', '俗语，幽默说明家庭情感琐事重在体谅沟通而非冷冰冰裁决', 'Even the wisest judge struggles to rule on family squabbles']
      ),
      entry(
        '民', 'mín', ['人民；民俗；民间', 'the people; folk'], 'pictograph', ['民'],
        ['甲骨文原象劳作之众，经西周春秋人文觉醒，“民为邦本”成为中华政治哲学核心，衍生出「民生」「民俗」「民歌」「民乐」。', 'Evolving from ancient laboring crowds into the philosophical anchor of statecraft — giving us folk customs (民俗), folk music (民乐), and people’s livelihood (民生).'],
        ['《尚书》早三千年前就写下“民惟邦本，本固邦宁”，孟子更提出振聋发聩的“民为贵”，强调国家安宁根本在于百姓丰衣足食。', 'Three millennia ago, Chinese classics declared: “The people are the root of the state; when the root is firm, the realm is at peace” (民惟邦本).'],
        ['国', '官', '本', '歌'],
        ['国泰民安', 'guó tài mín ān', '国家昌盛太平、百姓安乐富足', 'A peaceful country and contented people']
      ),
      entry(
        '法', 'fǎ', ['法律；方法；书法', 'law; method; art form'], 'compound', ['氵', '去'],
        ['繁体古字「灋」极富想象力：左为三点水「氵（水平如镜，象征公平公正）」，右为明辨是非的神兽「廌」与「去（去除不公）」！', 'Ancient 灋 combined level water (氵 = impartiality), a mythical unicorn-like beast that spotted injustice, and 去 (“remove wrong”)!'],
        ['中文里「法」既指社会公正的「法律」，也指技艺之精髓：「书法」「笔法」「兵法」「做法」，体现中国将规则视为通往自由创造的阶梯。', 'Beyond law (法律), 法 means refined method and mastery — calligraphy (书法), brushwork (笔法), and the Art of War (兵法)!'],
        ['律', '规', '水', '书'],
        ['道法自然', 'dào fǎ zì rán', '效法自然规律而不强行违逆，道家哲学名句', 'Following the natural law of the universe']
      ),
      entry(
        '律', 'lǜ', ['法律；韵律；自律', 'statute; musical pitch; self-discipline'], 'phono-semantic', ['彳', '聿'],
        ['左为双人旁「彳（行路步调）」，右为手握毛笔「聿」——原本指古代用十二根长短竹管定音的「音律」标准，后引申为「法律」「规律」「自律」！', 'Footstep radical 彳 + brush (聿) — originally standardized bamboo pitch-pipes calibrating musical harmony (音律), before expanding to laws and rhythm!'],
        ['把“音乐音律”与“社会法律”合于一字，恰恰揭示中华治理理想：好的制度应像优美乐章一样和谐有序，而最高修养是「自律」。', 'Uniting musical pitch (音律) with law (法律) reveals a profound Chinese ideal: just rules create social harmony, and true strength is self-discipline (自律).'],
        ['法', '诗', '琴', '节'],
        ['严于律己', 'yán yú lǜ jǐ', '对自己高标准自律，对他人则温和宽厚', 'Strict in disciplining oneself, generous toward others']
      ),
      entry(
        '规', 'guī', ['圆规；规则；规律', 'compass (tool); rule; pattern'], 'compound', ['夫', '见'],
        ['左「夫（成年男子手持画圆器）」，右「见（仔细目视校对）」——本义就是古代木匠画完美圆形的「圆规」！', 'A craftsperson (夫) eyeing carefully (见) while swinging a drafting compass to draw a perfect circle!'],
        ['孟子名言“不以规矩，不能成方圆”（没有画圆的规与画方的矩，就画不出标准图形），让「规矩」成为规则、礼节与条理的代名词。', 'Mencius said: “Without compass (规) and carpenter’s square (矩), you cannot draw true circles and squares” — giving everyday Chinese the word 规矩 (rules/manners)!'],
        ['矩', '圆', '尺', '法'],
        ['循规蹈矩', 'xún guī dǎo jǔ', '原指严格遵守规矩礼法，后也用来提醒做事不要过于拘泥刻板', 'Following compass and square to the letter']
      ),
      entry(
        '矩', 'jǔ', ['木矩；规矩；矩形', 'carpenter’s square; rule'], 'phono-semantic', ['矢', '巨'],
        ['左为直箭「矢（端直准绳）」，右「巨」正是古代工匠手持直角曲尺的象形并表声！与画圆的「规」珠联璧合。', 'Arrow radical 矢 (“straight”) + 巨 (an artisan gripping a right-angle square) — the twin partner of 规 (compass)!'],
        ['汉代画像砖上，华夏人文始祖伏羲手持「矩」、女娲手持「规」，象征天地“天圆地方”与文明秩序的诞生！', 'Han Dynasty stone reliefs depict mythic creators Fuxi holding the square (矩) and Nüwa holding the compass (规) — symbolizing the birth of cosmic order!'],
        ['规', '尺', '工', '正'],
        ['无规矩不成方圆', 'wú guī jǔ bù chéng fāng yuán', '没有清晰合理的规则标准，就难以把事情办好', 'Without compass and square, neither circles nor squares can be drawn']
      ),
      entry(
        '兵', 'bīng', ['兵器；士兵；兵法', 'weapon; soldier; strategy'], 'compound', ['丘', '八'],
        ['甲骨文上部是一柄锋利青铜斧「斤」，下部是左右两只紧握斧柄的双手「廾」——双手紧持兵器守卫城邦即为「兵」！', 'Oracle Bone 兵 showed two hands (廾) firmly gripping a bronze axe (斤) — originally “weapon”, later “soldier” and “strategy” (兵法)!'],
        ['《孙子兵法》享誉全球商界与战略界，其最精髓的一句并非好战，而是“不战而屈人之兵，善之善者也”——以智慧化干戈为玉帛！', 'Sunzi’s Art of War (《孙子兵法》) is read worldwide not for glorifying battle, but for its supreme maxim: “Winning without fighting is the highest excellence.”'],
        ['将', '帅', '武', '策'],
        ['纸上谈兵', 'zhǐ shàng tán bīng', '只在纸面空谈战法而不联系实际，提醒知行合一', 'Fighting battles only on paper — empty theory without practice']
      ),
      entry(
        '将', 'jiàng', ['将军；将领；将来', 'general; commander; will'], 'phono-semantic', ['丬', '夕', '寸'],
        ['繁体「將」包含手「寸」、肉「月」与木案「爿」，本义为双手恭敬奉持与率领统帅；读 jiàng 指「将军」，读 jiāng 指面向未来的「将来」。', 'Traditional 將 depicted hands offering and leading; read jiàng it means “general”, and read jiāng it opens the future (将来)!'],
        ['中国象棋棋盘正中坐镇的帅棋正是红「帅」黑「将」；“兵来将挡，水来土掩”展现了中国人遇事沉着应对的务实智慧。', 'On the Chinese Chess board, red’s 帅 faces black’s 将 — while the proverb “when water rises, raise the dike; when troops come, meet them with a general” celebrates calm resourcefulness.'],
        ['帅', '兵', '棋', '武'],
        ['兵来将挡', 'bīng lái jiàng dǎng', '不管遇到什么挑战都有相应对策，从容应对', 'Meet every challenge head-on with a fitting countermeasure']
      ),
      entry(
        '帅', 'shuài', ['统帅；帅气', 'commander; dashing'], 'phono-semantic', ['刂', '巾'],
        ['从布帛「巾（古代军中招展的佩巾与帅旗）」演变而来，原指手执帅旗统领三军的最高指挥官，现代口语中更是夸人英俊潇洒的「帅」！', 'Derived from 巾 (banner/cloth) — originally the supreme commander beneath the battle standard, and today China’s favorite everyday compliment for “handsome / cool” (好帅)!'],
        ['从象棋主帅、三军统帅，到街头夸赞朋友“你今天真帅！”，一个字完成了从古代军阵到现代青春社交的趣味跨越。', 'From commander-in-chief on the Chinese Chess board to telling a friend “You look super cool!” (你真帅!), 帅 bridges ancient command and modern life.'],
        ['将', '兵', '巾', '棋'],
        ['挂帅出征', 'guà shuài chū zhēng', '受命担任主帅带领团队迎接重大挑战', 'Taking command to lead a great mission']
      ),
      entry(
        '弓', 'gōng', ['长弓；弯弓', 'bow; arch'], 'pictograph', ['弓'],
        ['甲骨文仅用一根流畅曲折的线条，生动画出古代弯曲蓄力的双弧长弓（后来弦线省略，仅留弓背轮廓），优雅而极具张力！', 'Oracle Bone 弓 traces the graceful double-curved arc of a tensioned wooden bow in a single fluid silhouette!'],
        ['古代儒家“六艺（礼乐射御书数）”将射箭视作修身正心之礼；由拉弓松紧更诞生极具哲学深度的名言「一张一弛，文武之道」——劳逸结合方能行远。', 'Archery ranked among China’s classical Six Arts for cultivating focus; “a bow alternately taut and relaxed” (一张一弛) became China’s timeless lesson in work-life balance!'],
        ['箭', '武', '剑', '休'],
        ['一张一弛', 'yī zhāng yī chí', '弓弦拉紧与放松交替才不断裂，喻学习工作应劳逸结合', 'Taut and relaxed by turns — the art of sustainable balance']
      ),
      entry(
        '箭', 'jiàn', ['羽箭；光阴似箭', 'arrow'], 'phono-semantic', ['⺮', '前'],
        ['竹字头「⺮」道出古代箭杆由笔直轻盈的竹子制成，下「前」既表声亦含“破空向前飞驰”之意！', 'Bamboo radical ⺮ (lightweight straight bamboo shaft) + 前 (sound and “flying straight forward”)!'],
        ['《三国演义》中诸葛亮借大雾巧用稻草船向曹操“借”来十万支箭的「草船借箭」，是中国人最津津乐道的智慧故事之一。', 'Zhuge Liang’s “Borrowing Arrows with Straw Boats” (草船借箭) from Romance of the Three Kingdoms is China’s most beloved tale of wit outsmarting force.'],
        ['弓', '竹', '策', '智'],
        ['光阴似箭', 'guāng yīn sì jiàn', '时光飞逝如离弦羽箭般迅速，提醒人们珍惜当下', 'Time flies as swiftly as a loosed arrow']
      ),
      entry(
        '策', 'cè', ['竹策；策略；政策', 'bamboo slip; strategy; policy'], 'phono-semantic', ['⺮', '朿'],
        ['竹字头「⺮」配「朿」：原指古代用来轻策骏马的细竹马鞭，亦指记录治国建议的竹简「策书」，由此引申出「策略」「对策」「献计献策」！', 'Bamboo radical ⺮ + 朿 — originally both a slender bamboo riding crop and the bamboo slips on which advisors wrote state proposals (strategy / 策略)!'],
        ['汉语中「出谋划策」「束手无策」「集思广益」都体现中国人重视审时度势、以智谋而非蛮力化解难题的思维习惯。', 'From “offering strategies” (献计献策) to “out of bamboo slips / at a loss” (束手无策), 策 captures China’s enduring admiration for thoughtful strategy.'],
        ['竹', '兵', '智', '册'],
        ['集思广益', 'jí sī guǎng yì', '广泛汇集众人的好点子与策略，获得最佳方案', 'Pooling collective wisdom for the finest strategy']
      ),
    ],
  },

  {
    id: 'gallery-medicine-qi',
    realm: 'society',
    coverChar: '医',
    accentColor: '#1F4E43',
    title: bi('中医养生与气血平衡', 'Traditional Medicine, Qi & Wellness'),
    subtitle: bi('草药、切脉、元气、寒热温补与睡眠调息——读懂东方“治未病”的生命养护观', 'Herbs, pulse-reading, Qi, warm-cool balance & restful breath — China’s holistic philosophy of health'),
    curatorialNote: bi(
      '外国朋友对中医的「气（Qi）」「把脉」「本草草药」与「养生」充满好奇。中医不把身体看作冰冷零件，而视作与四季寒热相呼应的小宇宙：重「养」不重猛治，讲「气血」流通、「寒热」平衡，追求防患于未然的“治未病”智慧。',
      'International learners are deeply fascinated by Chinese wellness — Qi (气), herbal medicine (草药), pulse reading (把脉), and seasonal nourishment (养生). Rather than merely fighting symptoms, traditional Chinese health seeks harmony between hot and cold, activity and rest.'
    ),
    entries: [
      entry(
        '医', 'yī', ['中医；医生；医术', 'medicine; doctor; heal'], 'compound', ['匚', '矢'],
        ['简体「医」保留外框「匚（盛具）」与「矢（箭矢）」——原指取出伤箭疗伤；繁体「醫」下部还藏着「酉（药酒）」，记录了上古用草药酒消毒疗疾的历史！', 'Simplified 医 frames an arrow (矢) inside a quiver/case (extracting arrows from wounds); traditional 醫 adds a wine jar (酉) below for ancient herbal medicinal wine!'],
        ['《黄帝内经》与李时珍《本草纲目》奠定中医经典体系；“仁心仁术”将医生的仁爱之心与精湛医术并重，称为「大医精诚」。', 'Classics like the Inner Canon and Compendium of Materia Medica champion both compassionate heart and refined skill — “great medicine unites mastery with sincerity” (大医精诚).'],
        ['药', '脉', '气', '养'],
        ['仁心仁术', 'rén xīn rén shù', '既怀悲悯仁爱之心，又具高超济世医术，赞美良医', 'A compassionate heart paired with healing mastery']
      ),
      entry(
        '药', 'yào', ['草药；良药', 'herbal medicine; remedy'], 'phono-semantic', ['艹', '约'],
        ['繁体「藥」堪称最妙的文字巧合：草字头「艹」下竟是「樂（音乐/快乐）」！古人相信良草治身、雅乐疗心，草木与欢愉同源！', 'Look at traditional 藥: plants (艹) directly above music/joy (樂)! Ancient Chinese believed fine herbs heal the body just as harmonious music heals the heart!'],
        ['中医草药取材于自然山野的根叶花果（如枸杞、姜枣、菊花、甘草），日常煲汤泡茶便融入了「药食同源」的温和养护智慧。', 'Chinese herbalism draws gently from roots, blossoms, and berries (goji, ginger, chrysanthemum), blending kitchen and apothecary in “food and medicine share one origin” (药食同源).'],
        ['医', '草', '茶', '乐'],
        ['良药苦口', 'liáng yào kǔ kǒu', '真正治病的草药虽然微苦，却最有益健康（常喻坦诚忠告）', 'Good medicine tastes bitter, yet heals what ails you']
      ),
      entry(
        '脉', 'mài', ['血脉；把脉；山脉', 'pulse; vein; mountain range'], 'phono-semantic', ['月', '永'],
        ['左为肉月旁「⺼（身体血肉）」，右「永」像绵长奔涌的江河支流并表声——在人体内如川流般搏动不息的血管与脉搏即是「脉」！', 'Flesh/body radical ⺼ + 永 (phonetic, and pictograph of branching streams) — blood vessels pulsing through the body like living rivers!'],
        ['中医「望闻问切」四诊中，医师用三指轻搭手腕寸口「把脉」，从脉象细微律动体察全身气血；汉语更以「山脉」「文脉」比喻连绵生机。', 'In pulse diagnosis (把脉), physicians listen to the body’s inner currents with three fingertips — and Chinese beautifully extends 脉 to mountain ranges (山脉) and cultural lineages (文脉).'],
        ['血', '寸', '医', '川'],
        ['一脉相承', 'yī mài xiāng chéng', '如同同一条血脉或山脉绵延不绝，形容文化思想代代传承', 'Flowing unbroken along a single lineage']
      ),
      entry(
        '气', 'qì', ['元气；空气；节气', 'Qi (vital energy); breath; air'], 'pictograph', ['气'],
        ['甲骨文画着三道轻盈飘荡、层层升腾的云气线条；既指天地间的空气与二十四「节气」，更指中华养生与太极功夫的核心概念「气（Qi）」！', 'Oracle Bone 气 traced three drifting layers of rising cloud vapor — naming breath, weather, the 24 Solar Terms (节气), and vital energy Qi!'],
        ['「气」是渗透中国生活方方面面的文化密码：礼貌和气叫「客气」，风度优雅叫「气质」，打太极练「气沉丹田」，连表达天气与情绪（生气）都离不开它！', 'Qi threads through daily Chinese: polite (客气), aura/grace (气质), weather (天气), and Taiji breathing — directly adopted into English as “Qi / Chi”!'],
        ['云', '风', '息', '养'],
        ['心平气和', 'xīn píng qì hé', '内心平静、呼吸顺畅柔和，形容不急不躁的好心境', 'Calm heart and gentle breath — serene composure']
      ),
      entry(
        '血', 'xuè', ['血液；血脉；心血', 'blood; lineage; devotion'], 'pictograph', ['丿', '皿'],
        ['甲骨文在盛器「皿」的上方点出一滴液体「丶」，原指古代盛于礼器中的祭血，后专指滋养生命的血液。', 'Oracle Bone 血 placed a single drop (丶) inside a ritual vessel (皿) — symbolizing life-giving blood.'],
        ['中医讲究“气为血之帅，血为气之母”，气血充盈方显红润健康；汉语亦用「心血」形容创作者全情倾注的宝贵努力。', 'Traditional wellness pairs Qi and Blood as inseparable partners of vitality, while 心血 (“heart’s blood”) honors wholehearted creative devotion.'],
        ['脉', '气', '心', '红'],
        ['血脉相连', 'xuè mài xiāng lián', '如同亲人血脉紧紧相通，形容彼此休戚与共的深厚羁绊', 'Linked by shared blood and deep kinship']
      ),
      entry(
        '骨', 'gǔ', ['骨骼；风骨；骨气', 'bone; backbone; integrity'], 'pictograph', ['冎', '月'],
        ['甲骨文上部精细画出关节相连的骨骼支架，下部「⺼（肉）」表血肉包裹——支撑人体的坚固骨骼即为「骨」。', 'Oracle Bone 骨 sketched interlocking skeletal joints paired with flesh (⺼) — the inner framework holding the body upright.'],
        ['汉字对「骨」赋予极高审美与人格推崇：书法讲究「笔力劲健有骨」，文人推崇「风骨」（不畏权贵的独立傲骨），称赞有原则的人叫「有骨气」！', 'In Chinese aesthetics and ethics, “bone” means inner spine: crisp calligraphy has “bone strength” (骨力), and a principled person has moral backbone (骨气 / 风骨)!'],
        ['身', '血', '气', '书'],
        ['傲骨嶙峋', 'ào gǔ lín xún', '如奇峰劲松般坚守原则、不卑不亢的高洁风骨', 'Unbending inner backbone and quiet dignity']
      ),
      entry(
        '养', 'yǎng', ['养生；修养；养育', 'nourish; cultivate; raise'], 'compound', ['羊', '食'],
        ['繁体「養」上为肥美温顺的「羊」，下为食物「食」——以丰美饮食悉心照料喂养，引申出照顾生命「养生」与涵养心灵「修养」！', 'Traditional 養 placed a prized sheep (羊) above food (食) — caring nourishment that expands into wellness (养生) and inner refinement (修养)!'],
        ['当代中国人不分老少都热衷「养生」：保温杯里泡枸杞菊花、顺应节气早睡早起、练八段锦，把“好好照顾自己”过成日常美学。', 'Wellness (养生, “nourishing life”) is a living trend across all generations in China — from herbal thermoses and Baduanjin stretching to seasonal soups.'],
        ['羊', '食', '康', '健'],
        ['修身养性', 'xiū shēn yǎng xìng', '通过读书、茶道或运动陶冶身心、涵养平和品格', 'Cultivating both body and tranquil character']
      ),
      entry(
        '健', 'jiàn', ['健康；矫健；自强不息', 'healthy; vigorous; resilient'], 'phono-semantic', ['亻', '建'],
        ['单人旁「亻」表人，右「建」既表声又含“挺立建树”之意——身姿挺拔、精力充沛、生机勃勃即为「健」。', 'Person radical 亻 + phonetic 建 (“build/establish”) — standing strong, vigorous, and full of vitality.'],
        ['《易经》千古名言“天行健，君子以自强不息”中的「健」，赞美的正是宇宙日夜运转、永不停歇的刚健生命力！', 'The Book of Changes opens with “As Heaven moves with tireless vigor (天行健), so the noble person strives without ceasing” — celebrating resilient energy!'],
        ['康', '养', '天', '武'],
        ['天行健', 'tiān xíng jiàn', '天体运行刚健不息，激励人积极奋进、生机盎然', 'Heaven moves with ceaseless vigor']
      ),
      entry(
        '康', 'kāng', ['安康；健康；小康', 'peaceful health; well-being'], 'pictograph', ['广', '隶'],
        ['古文字原像双手持杵在屋檐下舂打丰收稻谷、脱去谷糠的丰年欢景！仓廪充实自然无忧安泰，故引申出「健康」「安康」「小康」！', 'Ancient 康 pictured threshing harvested grain under a roof — full granaries meant peace and well-being, giving us 健康 (health) and 端午安康!'],
        ['端午节中国人不说“快乐”而常礼貌祝福「端午安康」，因为农历五月湿热多虫，祈愿亲友平安健康最贴合传统节气本意！', 'During Dragon Boat Festival, Chinese people traditionally wish each other 端午安康 (“peace and health”) rather than just “happy,” honoring summer wellness customs!'],
        ['健', '安', '福', '养'],
        ['福寿安康', 'fú shòu ān kāng', '福气满满、健康长寿、平安舒泰的美好祝愿', 'Blessings, longevity, peace, and vibrant health']
      ),
      entry(
        '疗', 'liáo', ['治疗；食疗；疗愈', 'heal; treat; therapy'], 'phono-semantic', ['疒', '了'],
        ['外框病字旁「疒（像人卧床休息）」，内「了」表声亦恰有“病痛终了痊愈”之巧意！', 'Illness/bed radical 疒 + phonetic 了 (which conveniently also means “finished/resolved” — illness healed!).'],
        ['中医讲究“药补不如食补”，发展出温和细腻的「食疗」文化：冬季羊肉汤暖身、夏季绿豆汤消暑、秋梨膏润肺，把疗愈藏在三餐烟火里。', 'Chinese wellness prizes “dietary therapy” (食疗): warming soups in winter, cooling mung-bean tea in summer, and soothing pear syrup in dry autumn.'],
        ['医', '药', '补', '养'],
        ['对症下药', 'duì zhèng xià yào', '针对真正病因精准施治，比喻找准问题根源解决难题', 'Prescribing the right remedy for the exact cause']
      ),
      entry(
        '补', 'bǔ', ['修补；滋补；互补', 'mend; nourish; complement'], 'phono-semantic', ['衤', '卜'],
        ['衣字旁「衤」表缝补破损衣裳，右「卜」表声；本义为织补衣物，后在中医里引申为扶助正气、弥补亏虚的「滋补」「食补」。', 'Clothing radical 衤 + phonetic 卜 — originally stitching a garment whole, extended in Chinese wellness to gentle seasonal nourishment (滋补).'],
        ['中医并不主张盲目进补，而讲求缺什么补什么、阴阳「互补」；成语「亡羊补牢」更用修补羊圈提醒“犯错后及时修正犹未为晚”。', 'Wellness seeks balanced replenishment rather than excess — while “mending the fold after losing a sheep” (亡羊补牢) reminds us it is never too late to improve.'],
        ['衣', '养', '温', '疗'],
        ['取长补短', 'qǔ cháng bǔ duǎn', '学习他人长处来弥补自身不足，谦逊共进之道', 'Draw on others’ strengths to offset one’s own gaps']
      ),
      entry(
        '寒', 'hán', ['寒冷；寒露；岁寒', 'cold; chill; winter'], 'compound', ['宀', '艹', '人', '冫'],
        ['屋顶「宀」下铺满厚厚干草「艸」，一个人「人」蜷身在草窝取暖，脚下还有两块冰凌「冫」——画面极具故事感！', 'Inside a roof (宀), a person (人) huddles in insulating straw (艸) above two ice crystals (冫) — an unforgettable winter snapshot!'],
        ['二十四节气中的「小寒」「大寒」「寒露」刻画秋冬冷暖流转；中医辨体质亦分「寒热」，提醒体寒之人少吃冰饮、多喝温水！', 'Understanding 寒 explains why Chinese hosts almost always offer warm water or hot tea instead of ice water — balancing the body’s inner warmth!'],
        ['热', '温', '雪', '冬'],
        ['嘘寒问暖', 'xū hán wèn nuǎn', '细心关切他人冷暖起居，展现中国人含蓄温暖的体贴', 'Asking gently if one is warm enough — tender everyday care']
      ),
      entry(
        '热', 'rè', ['温暖；热情；热爱', 'warm; hot; passionate'], 'phono-semantic', ['执', '灬'],
        ['底部四点底「灬」正是熊熊燃烧的「火」，上「执（繁体執）」表声——炉火烘烤散发的暖意即是「热」。', 'Four fire dots (灬) blazing beneath phonetic 执 — radiating physical heat as well as human warmth and enthusiasm!'],
        ['中华文化推崇热腾腾的生活气息：「热茶」「热汤」「热闹（人声欢腾）」「热情好客」，连最真挚的喜欢都说「热爱」。', 'Warmth sits at the heart of Chinese hospitality: hot tea (热茶), lively festive bustle (热闹), and warmhearted welcome (热情)!'],
        ['火', '寒', '温', '爱'],
        ['热火朝天', 'rè huǒ cháo tiān', '像炉火映红天空般热情高涨、干劲十足', 'Blazing with vibrant energy and enthusiasm']
      ),
      entry(
        '温', 'wēn', ['温暖；温和；温故', 'warm; gentle; review'], 'phono-semantic', ['氵', '昷'],
        ['三点水「氵」表水流，右「昷（原像给囚者或客人端上盛满暖食的器皿）」表声——不烫不凉、恰到好处的「温」度！', 'Water radical 氵 + 昷 — neither scalding nor icy, capturing China’s favorite goldilocks state: gentle warmth!'],
        ['「温」最能代表中国审美与处世分寸：君子「温润如玉」，性情「温和」，喝水偏爱「温水」，学习讲究「温故知新」！', '温 captures China’s ideal middle ground: jade-like gentleness (温润如玉), warm drinking water (温水), and “warming up old lessons to gain new insight” (温故知新)!'],
        ['寒', '热', '玉', '水'],
        ['温故知新', 'wēn gù zhī xīn', '孔子学习名言：重温旧知识便能领悟崭新见解', 'Reviewing what you have learned reveals fresh insights']
      ),
      entry(
        '息', 'xī', ['呼吸；休息；生生不息', 'breath; rest; ceaseless'], 'compound', ['自', '心'],
        ['上为鼻子的象形「自」，下为「心」——气息经由鼻腔缓缓通达心田，本义正是“一呼一吸”，由此引申出「休息」与「生生不息」！', 'Nose (自) above heart (心) — breath flowing gently between nose and heart! Originally “breathing”, it evolved into “rest” (休息) and “ceaseless life” (生生不息).'],
        ['太极拳与传统静坐皆讲「调息」（调节呼吸节律）；《易经》赞天地万象「生生不息」，将呼吸的韵律放大为宇宙律动。', 'Taiji and meditation anchor calm in regulating breath (调息), while 生生不息 extends steady breathing into nature’s endless renewal.'],
        ['气', '心', '休', '静'],
        ['生生不息', 'shēng shēng bù xī', '万物绵延生长、永不停歇的旺盛生命力', 'Growing and renewing without ever ceasing']
      ),
      entry(
        '眠', 'mián', ['睡眠；安眠；春眠', 'sleep; slumber'], 'phono-semantic', ['目', '民'],
        ['左为眼睛「目」，右「民」表声——合上双眼静静安睡即为「眠」，比日常词「睡」更具古典诗意。', 'Eye radical 目 + phonetic 民 — closing the eyes into deep, peaceful slumber; more poetic than everyday 睡.'],
        ['孟浩然《春晓》开篇“春眠不觉晓，处处闻啼鸟”是中国孩童最早背诵的诗篇之一；中医养生亦把「好眠（子午觉）」视作第一大补。', 'Meng Haoran’s “In spring slumber I didn’t notice dawn — everywhere birds are singing” is one of China’s best-loved poems, and Chinese wellness calls deep sleep nature’s finest tonic.'],
        ['目', '梦', '静', '春'],
        ['春眠不觉晓', 'chūn mián bù jué xiǎo', '春日睡得香甜不知天亮，洋溢恬静惬意的生活诗意', 'Sleeping so soundly in spring that dawn slips by unnoticed']
      ),
    ],
  },
];
