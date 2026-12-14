// 51 Authentic 5-Stage Shang Oracle Bone Evolutions — Set F (Kinship/Rites, Tools/Weapons & States)
// Every character is solidly attested in 《甲骨文合集》.

import { bi, ORACLE_CITATION, make5Ancient } from './etymology_helpers.mjs';

function n5(char, pinyin, meaning, formation, components, parentChar, story, stages) {
  return {
    char,
    pinyin,
    meaning: bi(meaning[0], meaning[1]),
    formation,
    components,
    ...(parentChar ? { parentChar } : {}),
    story: bi(story[0], story[1]),
    sourceCitation: ORACLE_CITATION,
    stages,
  };
}

export const ORACLE_FAMILIES_F = [
  // 1. Kinship, Ancestral Rites & Bamboo Scrolls (17 chars)
  {
    id: 'family-oracle-kin-sacred',
    rootComponent: '宗',
    category: 'human',
    title: bi('殷商宗祀人伦 · 宗祭夫妇', 'Shang Kinship & Rites · Clan, Ancestors & Family'),
    subtitle: bi('孙、弟、妹、夫、妻、妇、少、宗、祭、祀、祝、鬼、封、尊、公、邦——商代宗族家庭、祭祀大典与封邦建国', 'Family ties, ancestral shrines, sacrifices, spirits & enfeoffment in Shang Oracle Bone'),
    accentColor: '#87261A',
    nodes: [
      n5('宗', 'zōng', ['宗庙；祖宗', 'ancestral hall; lineage'], 'compound', ['宀', '示'], null,
        ['甲骨文在屋宇「宀」内供奉着石制祖先神主牌位「示」：供奉列祖列宗的祠堂即为「宗」。', 'Shang Oracle Bone places an ancestral altar table (示) inside a hall (宀) — the ancestral temple and clan lineage.'],
        make5Ancient('宗',
          ['M20 34 L50 14 L80 34 M20 34 L20 48 M80 34 L80 48', 'M32 46 L68 46 M50 46 L50 84 M36 62 L36 74 M64 62 L64 74'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 38 M80 24 L80 38', 'M32 40 L68 40 M22 56 L78 56 M50 56 L50 86 L40 78 M32 66 L20 82 M68 66 L80 82'],
          ['M50 12 L50 20 M18 24 L82 24 M18 24 L18 38 M82 24 L82 38', 'M30 40 L70 40 M20 56 L80 56 M50 56 L50 88 L38 78 M32 66 L18 82 M68 66 L82 82']
        )
      ),
      n5('祭', 'jì', ['祭祀；祭祖', 'offer sacrifice; memorial'], 'compound', ['月', '又', '示'], '宗',
        ['甲骨文极为直观：一只右手「又」捧着滴落血珠的鲜肉「肉」献在神坛「示」上，呈现殷商隆重的祭祀仪轨。', 'Shang Oracle Bone shows a hand (又) offering a dripping piece of meat (肉) above an altar (示) — the defining act of sacrifice.'],
        make5Ancient('祭',
          ['M28 20 Q40 16 42 36 Q34 46 24 38 Z M20 44 L22 50 M30 46 L32 52', 'M54 24 L80 24 L56 54 M62 32 L82 54', 'M30 62 L70 62 M50 62 L50 86 M36 74 L36 82 M64 74 L64 82'],
          ['M36 16 L18 36 M32 22 L48 22 Q44 46 20 56 M28 32 L38 38 M26 42 L36 48', 'M54 22 L78 22 Q68 42 52 50 M56 28 Q68 44 84 52', 'M32 56 L68 56 M22 68 L78 68 M50 68 L50 86 L40 80 M34 74 L22 86 M66 74 L78 86'],
          ['M36 14 L18 36 M32 20 L48 20 Q44 46 18 56 M28 32 L38 38 M26 42 L36 48', 'M54 20 L80 20 Q68 42 52 50 M56 26 Q68 44 86 52', 'M30 56 L70 56 M20 68 L80 68 M50 68 L50 88 L38 80 M34 74 L20 86 M66 74 L80 86']
        )
      ),
      n5('祀', 'sì', ['祭祀；岁祀', 'sacrifice; Shang year'], 'phono-semantic', ['礻', '巳'], '祭',
        ['甲骨文由祭坛「示」与跪坐人形/幼儿「巳」合成，商代一年完成一轮全部周祭，因此商朝直接以「祀」纪年！', 'Shang Oracle Bone combines altar (示) with a kneeling celebrant (巳) — Shang kings counted years in full ritual cycles called sì!'],
        make5Ancient('祀',
          ['M22 26 L44 26 M33 26 L33 80 M24 46 L24 62 M42 46 L42 62', 'M56 24 L80 24 L80 48 L56 48 L56 76 Q56 84 84 84'],
          ['M24 18 L34 26 M16 38 L40 38 L16 68 M30 48 L30 84 M30 48 L42 58', 'M52 24 L82 24 L80 50 L52 50 L52 78 Q52 84 84 84 L84 70'],
          ['M24 16 L34 26 M14 38 L40 38 L14 68 M30 48 L30 86 M30 48 L42 58', 'M50 22 L82 22 L80 50 L50 50 L50 78 Q50 84 86 84 L86 70']
        )
      ),
      n5('祝', 'zhù', ['祝福；祝祷', 'pray; bless; wish well'], 'compound', ['礻', '兄'], '祀',
        ['甲骨文绘一人跪坐在神坛「示」前，昂首张大嘴巴「口」虔诚祷告祈福，便是今日「祝福、祝愿」的本源。', 'Shang Oracle Bone shows a kneeling person opening their mouth (兄) in prayer before an altar (示) — the origin of wishing blessings.'],
        make5Ancient('祝',
          ['M22 26 L44 26 M33 26 L33 80 M24 46 L24 62 M42 46 L42 62', 'M56 20 L80 20 L78 40 L58 40 Z M62 42 Q56 66 48 82 M70 42 L70 74 Q70 82 84 82'],
          ['M24 18 L34 26 M16 38 L40 38 L16 68 M30 48 L30 84 M30 48 L42 58', 'M52 22 L80 22 L78 48 L54 48 Z M60 50 Q56 74 44 84 M68 50 L68 78 Q68 84 86 84 L86 72'],
          ['M24 16 L34 26 M14 38 L40 38 L14 68 M30 48 L30 86 M30 48 L42 58', 'M50 20 L80 20 L78 48 L52 48 Z M60 50 Q56 74 42 86 M68 50 L68 78 Q68 84 86 84 L86 72']
        )
      ),
      n5('鬼', 'guǐ', ['神鬼；鬼斧神工', 'spirit; ghost; uncanny'], 'pictograph', ['白', '儿', '厶'], '宗',
        ['甲骨文绘一个人形戴着巨大奇异的方相氏神面具，在原始宗教仪式中通灵驱疫，后泛指幽冥鬼神。', 'Shang Oracle Bone draws a human body topped with a large ceremonial shaman mask — spirit mediators and ghosts.'],
        make5Ancient('鬼',
          ['M34 18 L66 18 L64 46 L36 46 Z M50 18 L50 46 M36 32 L64 32', 'M44 46 Q42 70 28 84', 'M56 46 L56 76 Q56 84 80 84 M70 62 L78 74'],
          ['M48 12 L42 22 M28 22 L72 22 L70 52 L30 52 Z M50 22 L50 52 M30 37 L70 37', 'M42 52 Q36 74 18 86 M56 52 L56 78 Q56 86 84 86 L84 74', 'M70 58 L64 74 L78 72'],
          ['M48 12 L42 22 M26 22 L74 22 L72 52 L28 52 Z M50 22 L50 52 M28 37 L72 37', 'M42 52 Q36 74 16 86 M56 52 L56 78 Q56 86 86 86 L86 74', 'M72 58 L64 74 L80 72']
        )
      ),
      n5('尊', 'zūn', ['青铜尊；尊重', 'bronze wine vessel; respect'], 'compound', ['酋', '寸'], '祭',
        ['甲骨文绘两只恭敬的双手「廾」高高捧起一只珍贵的青铜酒器「酋/酉」敬奉贵宾与先祖，引申为「尊重」。', 'Shang Oracle Bone shows two reverent hands lifting a ceremonial bronze wine vessel (酉) — honoring guests and elders (respect).'],
        make5Ancient('尊',
          ['M34 16 L66 16 L60 52 L40 52 Z M38 34 L62 34', 'M24 62 L76 62 M38 52 L38 84 M62 52 L62 84'],
          ['M36 12 L42 20 M64 12 L58 20 M24 24 L76 24 M30 32 L70 32 L68 60 L32 60 Z M44 24 L44 46 M56 24 L56 46 M32 50 L68 50', 'M20 72 L80 72 M64 62 L64 86 L54 80 M36 76 L44 84'],
          ['M36 12 L42 20 M64 12 L58 20 M22 24 L78 24 M30 32 L70 32 L68 60 L32 60 Z M44 24 L44 46 M56 24 L56 46 M32 50 L68 50', 'M18 72 L82 72 M64 62 L64 88 L54 80 M36 76 L44 84']
        )
      ),
      n5('封', 'fēng', ['封疆；信封', 'enfeoff; border mound; seal'], 'compound', ['圭', '寸'], '宗',
        ['甲骨文绘一只手「又」在隆起的土堆上栽下一棵界树：古代植树堆土标定诸侯封地疆界，引申为分封与密封。', 'Shang Oracle Bone shows a hand planting a boundary tree atop an earthen mound — demarcating feudal domains and sealing borders.'],
        make5Ancient('封',
          ['M34 18 L34 62 M20 34 L48 34 M24 50 L44 50 M16 66 L52 66', 'M58 44 L84 44 L58 80 M64 50 L84 82'],
          ['M20 30 L48 30 M34 16 L34 46 M16 46 L50 46 M20 62 L48 62 M34 50 L34 78 M16 80 L50 72', 'M54 44 L86 44 M74 16 L74 86 L62 78 M58 56 L66 66'],
          ['M18 30 L48 30 M34 14 L34 46 M14 46 L50 46 M18 62 L48 62 M34 50 L34 78 M14 80 L50 72', 'M54 44 L86 44 M74 14 L74 88 L62 78 M58 56 L66 66']
        )
      ),
      n5('邦', 'bāng', ['邦国；礼仪之邦', 'state; nation; realm'], 'phono-semantic', ['丰', '阝'], '封',
        ['甲骨文在方正农田「田」上种着枝叶繁茂的界树「丰」，以田界立国，后右增邑旁「阝」成「邦」。', 'Shang Oracle Bone plants a lush boundary tree (丰) on cultivated land — marking territory to establish a state (邦).'],
        make5Ancient('邦',
          ['M34 18 L34 56 M20 32 L48 32 M22 46 L46 46', 'M22 60 L46 60 L46 82 L22 82 Z M34 60 L34 82', 'M62 22 L80 22 L76 46 M62 22 L62 84'],
          ['M20 26 L48 26 M22 42 L46 42 M16 58 L50 58 M34 14 Q34 68 20 86', 'M60 20 L82 20 L74 44 Q84 58 80 72 L68 68 M60 20 L60 86'],
          ['M18 26 L48 26 M20 42 L46 42 M14 58 L50 58 M34 14 Q34 68 18 86', 'M60 18 L84 18 L74 44 Q84 58 80 72 L68 68 M60 18 L60 88']
        )
      ),
      n5('公', 'gōng', ['公正；外公', 'public; fair; duke; grandpa'], 'compound', ['八', '厶'], '邦',
        ['甲骨文上为平分之「八」，下为环围私物「口/厶」：打破私藏、均平分配给众人即为「公」（公正无私）。', 'Shang Oracle Bone places divide (八) over private enclosure (厶) — splitting private hoards evenly for the public good.'],
        make5Ancient('公',
          ['M40 20 L22 48 M60 20 L78 48', 'M34 56 L66 56 L64 82 L36 82 Z'],
          ['M40 18 Q30 40 18 52 M60 18 Q70 40 82 52', 'M50 48 L30 80 L74 74 M66 64 L80 84'],
          ['M40 16 Q30 40 16 52 M60 16 Q70 40 84 52', 'M50 48 L28 80 L76 74 M66 64 L82 86']
        )
      ),
      n5('孙', 'sūn', ['子孙；孙子', 'grandchild; descendant'], 'compound', ['子', '小'], '宗',
        ['甲骨文左为孩童「子」，右为连绵不断的丝缕「系」：子嗣如蚕丝般代代延续，便是「子孙」。', 'Shang Oracle Bone pairs a child (子) with continuous silk thread (系) — descendants continuing unbroken from generation to generation.'],
        make5Ancient('孙',
          ['M24 22 L44 22 L34 34 L34 82 M18 54 L46 46', 'M66 18 L54 36 L74 36 L54 54 L76 52 M66 56 L66 84 M56 68 L50 80 M76 68 L82 80'],
          ['M20 22 L44 22 L34 36 L34 84 M14 56 L46 46', 'M72 16 Q60 22 50 24 M64 26 L52 40 L74 40 L52 56 L78 54 M66 58 L66 86 M56 68 L46 82 M76 68 L86 82'],
          ['M18 20 L44 20 L34 36 L34 86 M14 56 L46 46', 'M74 14 Q60 22 48 24 M64 26 L50 40 L76 40 L50 56 L80 54 M66 58 L66 88 M56 68 L46 82 M76 68 L86 82'],
          { trad: '孫' }
        )
      ),
      n5('弟', 'dì', ['弟弟；兄弟', 'younger brother; sequence'], 'pictograph', ['弟'], '孙',
        ['甲骨文象一根绳索一圈圈依次缠绕在长木戈柄上，本义绕缠的先后次序，由此引申为排在兄长之后的「弟弟」。', 'Shang Oracle Bone depicts a cord winding sequentially around a staff — originally “order/sequence”, hence younger brother.'],
        make5Ancient('弟',
          ['M50 14 L50 86', 'M34 26 Q66 30 34 46 Q66 50 34 66 Q66 70 46 80'],
          ['M36 14 L44 22 M64 14 L56 22', 'M24 28 L76 28 L74 42 L26 42 L24 58 L80 58 L74 78 L64 72', 'M50 28 L50 86 M50 58 Q36 76 18 86'],
          ['M36 12 L44 22 M64 12 L56 22', 'M24 28 L76 28 L74 42 L26 42 L24 58 L82 58 L74 80 L64 72', 'M50 28 L50 88 M50 58 Q36 76 16 86']
        )
      ),
      n5('妹', 'mèi', ['妹妹；姐妹', 'younger sister'], 'phono-semantic', ['女', '未'], '弟',
        ['甲骨文左为温柔跪坐的女子「女」，右为「未」（小树枝叶初生兼表声），卜辞已见「妹」邦，后专指年幼胞妹。', 'Shang Oracle Bone pairs woman (女) with phonetic 未 (young branches) — attested in Shang place names and denoting younger sister.'],
        make5Ancient('妹',
          ['M32 22 L20 56 L42 66 M40 34 Q30 62 18 80 M14 44 L44 40', 'M54 34 L80 34 M50 52 L84 52 M67 16 L67 84 M67 52 L48 78 M67 52 L84 78'],
          ['M30 18 L18 58 L42 70 M40 36 Q30 66 16 84 M14 44 L44 38', 'M52 34 L82 34 M48 52 L86 52 M67 14 L67 86 M67 52 L46 80 M67 52 L86 80'],
          ['M30 16 L18 58 L42 70 M40 36 Q30 66 14 84 M12 44 L44 38', 'M52 34 L82 34 M46 52 L86 52 M67 14 L67 88 M67 52 L46 80 M67 52 L86 80']
        )
      ),
      n5('夫', 'fū', ['丈夫；大夫', 'husband; grown man'], 'ideograph', ['大', '一'], '孙',
        ['甲骨文在站立的人「大」头顶横插一根发簪「一」：古礼男子二十岁束发加簪举行冠礼，从此成为成年丈夫。', 'Shang Oracle Bone places a horizontal hairpin (一) across the head of an adult (大) — marking a man’s coming-of-age capping ceremony.'],
        make5Ancient('夫',
          ['M28 24 L72 24', 'M20 46 L80 46', 'M50 16 Q48 58 22 84', 'M50 50 Q62 70 78 84'],
          ['M26 32 L74 32', 'M18 54 L82 54', 'M50 14 Q48 62 18 86', 'M50 54 Q62 72 82 86'],
          ['M24 32 L76 32', 'M16 54 L84 54', 'M50 14 Q48 62 16 86', 'M50 54 Q64 74 84 86']
        )
      ),
      n5('妻', 'qī', ['妻子；夫妻', 'wife; spouse'], 'compound', ['女', '又'], '夫',
        ['甲骨文绘一只手「又」轻拂长发女子「女」的发髻（古婚俗新娘结发成礼），本义婚配结发的妻子。', 'Shang Oracle Bone shows a hand arranging a woman’s hair (ancient wedding hair-pinning rite) — a wedded wife.'],
        make5Ancient('妻',
          ['M26 24 L74 24 M50 14 L50 50 M30 38 L70 38', 'M48 52 L34 74 L68 84 M62 56 Q52 76 30 84 M22 66 L78 66'],
          ['M24 24 L76 24 M28 34 L72 34 L70 50 L28 50 M18 42 L82 42 M50 14 L50 56', 'M46 54 L34 74 L68 86 M62 58 Q50 78 26 86 M18 66 L82 66'],
          ['M22 22 L78 22 M28 34 L72 34 L70 50 L28 50 M16 42 L84 42 M50 12 L50 56', 'M46 54 L34 74 L70 86 M64 58 Q50 78 24 86 M16 66 L84 66']
        )
      ),
      n5('妇', 'fù', ['妇女；妇好', 'woman; married lady'], 'compound', ['女', '帚'], '妻',
        ['甲骨文由女子「女」与洁净家宅的「帚」会意；殷商最传奇的女将军兼王后「妇好」即以此字频繁留名青史。', 'Shang Oracle Bone pairs woman (女) with a household broom (帚) — famously borne by Lady Fu Hao (妇好), Shang’s legendary warrior-queen.'],
        make5Ancient('妇',
          ['M30 22 L18 56 L42 68 M40 34 Q30 62 18 80 M14 44 L44 40', 'M66 18 L66 80 M52 34 L80 34 M50 54 L82 54'],
          ['M30 18 L18 58 L42 70 M40 36 Q30 66 16 84 M14 44 L44 38', 'M52 20 L82 20 L80 42 L52 42 M48 32 L84 32 M50 52 L84 52 M54 62 L80 62 L80 82 M67 52 L67 86'],
          ['M30 16 L18 58 L42 70 M40 36 Q30 66 14 84 M12 44 L44 38', 'M52 18 L82 18 L80 42 L52 42 M48 32 L86 32 M50 52 L86 52 M54 62 L80 62 L80 84 M67 52 L67 88'],
          { trad: '婦' }
        )
      ),
      n5('少', 'shǎo', ['多少；少年', 'few; little; young'], 'ideograph', ['小', '丿'], '孙',
        ['甲骨文以四颗零星细小的沙粒与「小」的三点相区别，表数量稀少，由此引申为年岁尚轻的「少年」。', 'Shang Oracle Bone scatters four tiny grains (contrasting with 小’s three) — denoting “few”, and by extension “young”.'],
        make5Ancient('少',
          ['M34 28 L38 36 M62 24 L58 34 M42 54 L46 64 M68 58 L62 68'],
          ['M50 18 L50 58 M34 32 L20 52 M66 32 L80 50', 'M76 48 Q56 76 22 86'],
          ['M50 16 L50 58 M34 32 L18 52 M66 32 L82 50', 'M78 48 Q56 76 20 86']
        )
      ),
    ],
  },

  // 2. Textiles, Nets, Weapons & Granaries in Shang Oracle (11 chars)
  {
    id: 'family-oracle-tools-war',
    rootComponent: '戈',
    category: 'object',
    title: bi('殷商器用兵戈 · 戈盾网仓', 'Shang Gear & Arms · Halberd, Shield, Net & Granary'),
    subtitle: bi('带、系、网、罗、戈、矛、盾、斧、盘、仓、宅——商代甲骨文里巧夺天工的佩饰、渔网、兵器与仓宅', 'Belts, silk ties, nets, halberds, spears, shields, axes, basins & granaries in Shang Oracle Bone'),
    accentColor: '#5C4A28',
    nodes: [
      n5('戈', 'gē', ['干戈；化干戈为玉帛', 'bronze dagger-axe; halberd'], 'pictograph', ['戈'], null,
        ['甲骨文清晰勾勒商周最具代表性的青铜长柄兵器——横出锋利援刃与尖锐内尾的「戈」，是「武、战、成、我」的共同母字。', 'Shang Oracle Bone draws China’s signature Bronze Age dagger-axe — the ancestor component inside 武, 战, 成, and 我.'],
        make5Ancient('戈',
          ['M22 36 L78 36', 'M50 14 L50 86', 'M78 36 L70 48 M22 36 L30 48'],
          ['M20 42 L82 34', 'M52 14 Q62 62 84 84', 'M76 46 Q62 72 34 84', 'M66 16 L76 24'],
          ['M18 42 L84 34', 'M52 14 Q62 62 86 86', 'M78 46 Q62 74 32 86', 'M66 16 L78 24']
        )
      ),
      n5('矛', 'máo', ['长矛；矛盾', 'spear; lance'], 'pictograph', ['矛'], '戈',
        ['甲骨文绘一柄顶端尖锐如柳叶、一侧带有系缨小环的长矛，与「盾」合为著名寓言「自相矛盾」。', 'Shang Oracle Bone draws a sharp leaf-bladed spear with a tassel loop — paired with 盾 in the classic “contradiction” (矛盾) fable.'],
        make5Ancient('矛',
          ['M50 14 L38 38 L62 38 Z', 'M50 38 L50 86', 'M50 50 Q66 56 58 68'],
          ['M26 20 L74 20 L54 34 M42 30 L58 38', 'M20 44 L80 44 L70 54', 'M52 44 L52 86 L40 80', 'M52 44 Q38 68 18 80'],
          ['M24 18 L76 18 L54 34 M42 30 L58 38', 'M18 44 L82 44 L70 54', 'M52 44 L52 88 L40 80', 'M52 44 Q38 68 16 80']
        )
      ),
      n5('盾', 'dùn', ['盾牌；后盾', 'shield; backing'], 'pictograph', ['厂', '十', '目'], '矛',
        ['甲骨文绘一只盾牌严密护在人的眼睛「目」前方，挡箭护身，后引申为坚强「后盾」。', 'Shang Oracle Bone draws a protective shield held squarely before the eye (目) — defense and steadfast backing.'],
        make5Ancient('盾',
          ['M26 20 L74 20 M26 20 L26 82 M74 20 L74 52', 'M38 42 Q50 34 62 42 Q50 52 38 42 Z', 'M50 56 L50 82'],
          ['M74 14 Q50 20 26 24 M26 24 Q24 62 16 84', 'M26 38 L82 38 M54 24 L54 48', 'M36 48 L74 48 L74 84 L36 84 Z M36 60 L74 60 M36 72 L74 72'],
          ['M76 14 Q50 20 24 24 M24 24 Q24 62 14 86', 'M26 38 L84 38 M54 24 L54 48', 'M36 48 L74 48 L74 86 L36 86 Z M36 60 L74 60 M36 72 L74 72']
        )
      ),
      n5('斧', 'fǔ', ['斧头；鬼斧神工', 'axe; hatchet'], 'phono-semantic', ['父', '斤'], '戈',
        ['甲骨文「父」本象手持石斧之形；后在「父」下另加曲柄利刃「斤」专造「斧」字，用以伐木雕琢。', 'While archaic 父 originally depicted a hand holding an axe, adding blade 斤 below formed 斧 — the woodcutter’s and sculptor’s axe.'],
        make5Ancient('斧',
          ['M36 16 L22 36 M64 16 L78 36 M32 28 L68 48 M68 28 L32 48', 'M34 56 L68 56 M34 56 Q34 76 24 84 M54 56 L54 86'],
          ['M38 14 L20 34 M62 14 L80 34 M62 24 Q48 44 20 54 M38 24 Q52 44 80 54', 'M68 50 Q52 56 34 58 M34 58 Q34 76 24 86 M34 68 L80 68 M58 68 L58 88'],
          ['M38 14 L18 34 M62 14 L82 34 M62 24 Q48 44 18 54 M38 24 Q52 44 82 54', 'M70 50 Q52 56 32 58 M32 58 Q32 76 22 86 M32 68 L82 68 M58 68 L58 88']
        )
      ),
      n5('网', 'wǎng', ['渔网；网络', 'net; web; network'], 'pictograph', ['冂', '乂'], '戈',
        ['甲骨文直接绘出外框与交叉编织的绳结网格，从远古结绳捕鱼一直演进为今日的「互联网」！', 'Shang Oracle Bone draws a framed crisscross knotted mesh — evolving straight from prehistoric fishing nets to today’s Internet (网络)!'],
        make5Ancient('网',
          ['M22 22 L78 22 L78 80 L22 80 Z', 'M22 22 L78 80 M78 22 L22 80', 'M50 22 L50 80'],
          ['M20 20 L80 20 L80 84 L70 78 M20 20 L20 84', 'M32 34 L46 66 M46 34 L30 68', 'M54 34 L70 66 M70 34 L54 68'],
          ['M18 18 L82 18 L82 86 L70 78 M18 18 L18 86', 'M30 34 L46 68 M46 34 L28 68', 'M54 34 L72 68 M72 34 L54 68'],
          { trad: '網' }
        )
      ),
      n5('罗', 'luó', ['罗网；包罗万象', 'bird net; silk gauze; gather'], 'compound', ['罒', '夕'], '网',
        ['甲骨文绘一张捕鸟丝网「网」罩住下方的飞鸟「隹」，本义捕鸟之网，后演为轻薄丝织品绫罗绸缎。', 'Shang Oracle Bone shows a woven net (网) descending over a bird (隹) — originally a fowler’s net, later sheer silk gauze.'],
        make5Ancient('罗',
          ['M22 20 L78 20 L76 42 L24 42 Z M38 20 L38 42 M62 20 L62 42', 'M38 50 L28 66 M36 56 L72 56 M36 56 L36 84 M54 56 L54 82 M36 68 L68 68 M36 82 L74 82'],
          ['M22 18 L78 18 L76 36 L24 36 Z M38 18 L38 36 M62 18 L62 36', 'M32 42 L20 56 L38 56 L20 70 L42 68 M30 72 L30 86', 'M58 42 L48 56 M54 50 L80 50 M54 50 L54 84 M68 50 L68 82 M54 66 L78 66 M54 82 L82 82'],
          ['M20 18 L80 18 L78 36 L22 36 Z M38 18 L38 36 M62 18 L62 36', 'M32 42 L18 56 L38 56 L18 70 L42 68 M30 72 L30 86', 'M58 42 L48 56 M54 50 L82 50 M54 50 L54 86 M68 50 L68 84 M54 66 L80 66 M54 84 L84 84'],
          { trad: '羅' }
        )
      ),
      n5('带', 'dài', ['腰带；丝绸之路经济带', 'belt; sash; carry along'], 'pictograph', ['艹', '冖', '巾'], '网',
        ['甲骨文象束在腰间的礼服革带，下方垂挂着对称的佩巾与饰物，由此引申为携带与地带。', 'Shang Oracle Bone draws a ceremonial waist belt with hanging cloth tassels — extending to carrying and geographical belts.'],
        make5Ancient('带',
          ['M20 26 L80 26 M32 16 L32 38 M50 16 L50 38 M68 16 L68 38', 'M22 48 L78 48 M28 48 L28 78 M72 48 L72 78 M50 40 L50 86'],
          ['M18 28 L82 28 M34 16 L34 40 M50 16 L50 40 M66 16 L66 40', 'M20 48 L80 48 M20 48 L16 58 M80 48 L76 58', 'M28 60 L72 60 L72 80 M28 60 L28 80 M50 50 L50 88'],
          ['M16 28 L84 28 M34 14 L34 40 M50 14 L50 40 M66 14 L66 40', 'M18 48 L82 48 M18 48 L14 58 M82 48 L78 58', 'M28 60 L72 60 L72 82 M28 60 L28 82 M50 50 L50 88'],
          { trad: '帶' }
        )
      ),
      n5('系', 'xì', ['系结；关系', 'tie; link; system; lineage'], 'compound', ['丿', '糸'], '带',
        ['甲骨文绘一只手「爪」提着一束丝线「糸」，本义悬系、捆绑，引申为「联系、关系、世系」。', 'Shang Oracle Bone shows a hand holding a bundle of silk thread (糸) — tying together, relationships, and lineages.'],
        make5Ancient('系',
          ['M50 14 L50 32 M36 20 L48 32 M64 20 L52 32', 'M48 34 L32 48 L64 48 L32 64 L68 62 M50 66 L50 86 M36 74 L24 84 M64 74 L76 84'],
          ['M70 16 Q48 22 24 24', 'M48 26 L30 44 L66 44 L28 64 L72 60 M62 52 L78 66', 'M50 64 L50 86 L40 80 M34 72 L20 84 M66 72 L80 84'],
          ['M72 16 Q48 22 22 24', 'M48 26 L28 44 L68 44 L26 64 L74 60 M62 52 L80 68', 'M50 64 L50 88 L38 80 M34 72 L18 84 M66 72 L82 84']
        )
      ),
      n5('盘', 'pán', ['铜盘；盘子', 'bronze basin; tray; coil'], 'phono-semantic', ['舟', '皿'], '戈',
        ['甲骨文在盛水高足器皿「皿」上置独木「舟」声（周代金文更有大名鼎鼎的《史墙盘》《散氏盘》），本义承水盥洗大盘。', 'Shang Oracle Bone & Zhou Bronze (famous for the Shi Qiang Pan basin!) pair vessel 皿 with phonetic 舟/般 — ceremonial water basin.'],
        make5Ancient('盘',
          ['M36 16 L64 16 L60 50 L40 50 Z M38 34 L62 34', 'M24 60 L76 60 L72 82 L28 82 Z M42 60 L42 82 M58 60 L58 82 M18 82 L82 82'],
          ['M30 14 L22 22 L44 22 L44 54 M22 22 Q22 46 16 56 M16 38 L48 34', 'M58 18 L58 32 L76 32 M56 38 L78 38 L54 54 M60 40 L82 54', 'M24 62 L76 62 L74 84 L26 84 Z M42 62 L42 84 M58 62 L58 84 M16 84 L84 84'],
          ['M30 12 L22 22 L44 22 L44 54 M22 22 Q22 46 16 56 M14 38 L48 34', 'M58 16 L58 32 L78 32 M56 38 L78 38 L54 54 M60 40 L84 54', 'M22 62 L78 62 L76 84 L24 84 Z M42 62 L42 84 M58 62 L58 84 M14 84 L86 84'],
          { trad: '盤' }
        )
      ),
      n5('仓', 'cāng', ['粮仓；仓库', 'granary; storehouse'], 'pictograph', ['人', '㔾'], '盘',
        ['甲骨文象一座带人字坡顶与下方储粮入口的高架粮仓，保障殷商王朝丰年储谷、荒年济民。', 'Shang Oracle Bone draws a pitched-roof elevated granary with a lower hatch — storing surplus grain for the community.'],
        make5Ancient('仓',
          ['M50 14 L20 40 L80 40 Z', 'M28 40 L28 82 L72 82 L72 40', 'M40 58 L60 58 L60 82 L40 82'],
          ['M50 14 L18 42 M50 14 L82 42', 'M34 38 L66 38 L64 60 L34 60 M34 50 L64 50 M34 38 Q34 72 22 84', 'M38 68 L74 68 L72 86 L40 86 Z'],
          ['M50 14 L16 42 M50 14 L84 42', 'M32 38 L68 38 L66 60 L32 60 M32 50 L66 50 M32 38 Q32 72 20 86', 'M36 68 L76 68 L74 86 L38 86 Z'],
          { trad: '倉' }
        )
      ),
      n5('宅', 'zhái', ['住宅；家宅', 'residence; dwelling; house'], 'phono-semantic', ['宀', '乇'], '仓',
        ['甲骨文在遮风挡雨的屋顶「宀」下托着草木萌芽「乇」（托声），意为择地安家托身之所。', 'Shang Oracle Bone places a sprouting plant/support (乇) beneath a protective roof (宀) — a settled home to entrust one’s family.'],
        make5Ancient('宅',
          ['M20 34 L50 14 L80 34 M20 34 L20 46 M80 34 L80 46', 'M50 38 L50 82 M32 56 L68 56 M34 44 L50 56 L66 44'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 38 M80 24 L80 38', 'M68 36 Q48 44 28 48 M20 62 L80 56 M48 44 L48 78 Q48 86 84 86 L84 72'],
          ['M50 12 L50 20 M18 24 L82 24 M18 24 L18 38 M82 24 L82 38', 'M70 36 Q48 44 26 48 M18 62 L82 56 M48 44 L48 78 Q48 86 86 86 L86 72']
        )
      ),
    ],
  },

  // 3. Core Adjectives, States & Fundamental Verbs in Shang Oracle (23 chars)
  {
    id: 'family-oracle-states',
    rootComponent: '有',
    category: 'nature',
    title: bi('殷商本源词根 · 有无美成', 'Shang Essential Roots · Being, Beauty & Mastery'),
    subtitle: bi('多、长、直、曲、齐、新、旧、今、宁、定、美、畏、敬、有、无、亡、在、化、为、成、败、兴、赤——三千年前即已成型的汉语核心高频词', 'Have, none, many, long, straight, new, beauty, awe, create, succeed & crimson — timeless Shang Oracle roots'),
    accentColor: '#1F4E43',
    nodes: [
      n5('有', 'yǒu', ['拥有；富有', 'have; exist; possess'], 'compound', ['𠂇', '月'], null,
        ['甲骨文绘一只右手「又」牢牢拿着一块鲜「肉」：在远古时代，手里握着丰沛食物就是最实在的「拥有」！', 'Shang Oracle Bone shows a hand (又) holding a hearty cut of meat (肉) — in antiquity, having food in hand was the essence of “having”.'],
        make5Ancient('有',
          ['M46 18 L70 36 M46 32 L72 48 M46 18 Q36 44 24 60', 'M40 52 L66 52 L62 82 L42 82 Z M44 66 L62 66'],
          ['M18 32 L82 32 M50 14 Q40 54 16 74', 'M38 46 L72 46 L72 86 L62 80 M38 46 L38 86 M38 60 L72 60 M38 72 L72 72'],
          ['M16 32 L84 32 M50 14 Q40 54 14 74', 'M38 46 L74 46 L74 86 L62 80 M38 46 L38 86 M38 60 L74 60 M38 72 L74 72']
        )
      ),
      n5('无', 'wú', ['没有；无为', 'nothing; without; non-being'], 'pictograph', ['无'], '有',
        ['甲骨文「無」与「舞」同形，绘一人双手挥舞丰茂羽饰翩翩起舞，后假借为「有无」之「无」，成为道家核心哲学概念。', 'Shang Oracle Bone 無 originally drew a dancer waving feathered plumes (same root as 舞), loaned for “nothingness / non-being” in Daoism.'],
        make5Ancient('无',
          ['M50 18 L50 82', 'M22 36 L78 36', 'M22 36 L14 54 M28 36 L24 56 M78 36 L86 54 M72 36 L76 56', 'M50 60 L34 82 M50 60 L66 82'],
          ['M36 14 L22 32 M30 24 L78 24 M18 46 L82 46 M32 24 L32 68 M44 24 L44 68 M56 24 L56 68 M68 24 L68 68 M20 68 L80 68', 'M24 76 L18 86 M40 76 L42 86 M58 76 L60 86 M76 76 L82 86'],
          ['M36 12 L20 32 M30 22 L80 22 M16 46 L84 46 M32 22 L32 68 M44 22 L44 68 M56 22 L56 68 M68 22 L68 68 M18 68 L82 68', 'M24 76 L16 86 M40 76 L42 86 M58 76 L60 86 M76 76 L84 86'],
          { trad: '無' }
        )
      ),
      n5('亡', 'wáng', ['逃亡；消亡', 'flee; lose; perish'], 'ideograph', ['亠', '乚'], '无',
        ['甲骨文象锋刃折断缺损的刀锋或藏匿隐遁之形，本义逃匿、失落，亦为「忘、忙、盲」的声旁。', 'Shang Oracle Bone draws a broken blade tip or hidden refuge — originally fleeing and vanishing, giving sound to 忘 and 忙.'],
        make5Ancient('亡',
          ['M34 22 L34 80 L76 80', 'M34 50 L62 22'],
          ['M48 16 L54 28 M18 36 L82 36', 'M30 36 L30 78 Q30 84 80 84'],
          ['M48 16 L54 28 M16 36 L84 36', 'M28 36 L28 78 Q28 84 82 84']
        )
      ),
      n5('在', 'zài', ['存在；所在', 'exist; be at; reside'], 'phono-semantic', ['𠂇', '土'], '有',
        ['甲骨文借用「才」（草木嫩芽冲破地面扎根），后加「土」分化出「在」：草木扎根大地，生生「存在」。', 'Shang Oracle Bone used 才 (a sprout rooting in earth); adding 土 formed 在 — rooted solidly in the earth, existing right here.'],
        make5Ancient('在',
          ['M50 18 L50 84', 'M24 44 L76 44', 'M34 24 L50 34 L66 24'],
          ['M18 30 L82 30 M50 14 Q42 54 16 74 M30 48 L30 86', 'M44 58 L80 58 M62 40 L62 82 M38 82 L86 82'],
          ['M16 30 L84 30 M50 14 Q42 54 14 74 M30 48 L30 88', 'M44 58 L82 58 M62 40 L62 84 M36 84 L86 84']
        )
      ),
      n5('多', 'duō', ['众多；丰盛', 'many; much; abundant'], 'compound', ['夕', '夕'], '有',
        ['甲骨文将两块肥美的鲜肉「肉」上下重叠，食物叠成双份即是充裕之「多」！', 'Shang Oracle Bone stacks two cuts of meat one atop the other — double portions meaning “many and abundant”!'],
        make5Ancient('多',
          ['M36 16 Q60 18 62 34 Q50 48 34 38 Z', 'M36 52 Q60 54 62 70 Q50 84 34 74 Z'],
          ['M48 14 L26 32 M44 22 L72 22 Q60 44 26 52 M36 32 L48 40', 'M52 46 L26 66 M48 54 L76 54 Q62 78 24 88 M38 66 L52 74'],
          ['M48 14 L24 32 M44 22 L74 22 Q60 44 24 52 M36 32 L48 40', 'M52 46 L24 66 M48 54 L78 54 Q62 78 22 88 M38 66 L52 74']
        )
      ),
      n5('长', 'cháng', ['长久；长辈', 'long; grow; elder'], 'pictograph', ['长'], '多',
        ['甲骨文绘一位头发极长、垂拂身后的长者（或拄杖而立），本义长发，引申为「长短」「长久」与「长辈」。', 'Shang Oracle Bone draws an elder with long flowing hair — originating both “long” (cháng) and “elder/grow” (zhǎng).'],
        make5Ancient('长',
          ['M44 16 L44 82 M44 20 Q68 20 74 44 M44 34 Q64 34 68 54', 'M28 50 L66 50 M44 62 L68 82'],
          ['M34 18 L72 18 M34 18 L34 52 M34 30 L68 30 M34 42 L68 42 M18 52 L82 52', 'M34 52 L34 84 L54 74 M72 56 L54 68 M46 56 L82 84'],
          ['M32 16 L74 16 M32 16 L32 52 M32 28 L68 28 M32 40 L68 40 M16 52 L84 52', 'M32 52 L32 86 L54 74 M74 56 L54 68 M46 56 L84 86'],
          { trad: '長' }
        )
      ),
      n5('直', 'zhí', ['笔直；正直', 'straight; upright; honest'], 'compound', ['十', '目', 'L'], '长',
        ['甲骨文在一只圆睁的眼睛「目」正上方画一条笔直垂线：目光笔直前望不偏斜，引申为「正直」。', 'Shang Oracle Bone draws a straight vertical sightline rising above an eye (目) — looking straight ahead with upright honesty.'],
        make5Ancient('直',
          ['M50 14 L50 42', 'M28 54 Q50 38 72 54 Q50 70 28 54 Z', 'M50 50 L50 58'],
          ['M22 24 L78 24 M50 14 L50 34', 'M32 34 L68 34 L68 78 L32 78 Z M32 48 L68 48 M32 62 L68 62', 'M18 82 L82 82'],
          ['M20 24 L80 24 M50 12 L50 34', 'M32 34 L68 34 L68 78 L32 78 Z M32 48 L68 48 M32 62 L68 62', 'M16 82 L84 82']
        )
      ),
      n5('曲', 'qū', ['弯曲；乐曲', 'bent; curve; melody'], 'pictograph', ['曲'], '直',
        ['甲骨文象曲折编织的竹箕/蚕箔曲框之形，线条弯折，由此表「弯曲」与抑扬婉转的「曲调」。', 'Shang Oracle Bone draws a bent woven bamboo basket/tray — meaning curved/winding and melodious musical tunes (曲).'],
        make5Ancient('曲',
          ['M22 26 L22 76 L78 76 L78 26', 'M38 20 L38 76 M62 20 L62 76 M22 52 L78 52'],
          ['M20 34 L80 34 L76 80 L24 80 Z', 'M40 18 L40 80 M60 18 L60 80 M22 58 L78 58'],
          ['M18 34 L82 34 L78 82 L22 82 Z', 'M40 16 L40 82 M60 16 L60 82 M20 58 L80 58']
        )
      ),
      n5('齐', 'qí', ['整齐；齐心', 'even; neat; aligned'], 'pictograph', ['文', '丨'], '直',
        ['甲骨文绘三株高度完全一致、并排饱满的成熟谷穗，庄稼抽穗齐整即为「齐」！', 'Shang Oracle Bone depicts three ripe stalks of grain rising to the exact same height — uniform, even, and united!'],
        make5Ancient('齐',
          ['M24 72 L24 38 M16 46 L24 32 L32 46', 'M50 72 L50 28 M42 36 L50 22 L58 36', 'M76 72 L76 38 M68 46 L76 32 L84 46'],
          ['M48 12 L52 20 M20 24 L80 24', 'M34 30 L20 48 M30 38 L44 48 M66 30 L52 48 M62 38 L80 48', 'M28 54 L28 86 M72 54 L72 86 M36 62 L64 62 M36 74 L64 74'],
          ['M48 12 L52 20 M18 24 L82 24', 'M34 30 L18 48 M30 38 L44 48 M66 30 L52 48 M62 38 L82 48', 'M28 54 L28 88 M72 54 L72 88 M36 62 L64 62 M36 74 L64 74'],
          { trad: '齊' }
        )
      ),
      n5('新', 'xīn', ['新鲜；新春', 'new; fresh; renew'], 'phono-semantic', ['亲', '斤'], '齐',
        ['甲骨文左为树木「木」与声旁「辛」，右为锋利斧头「斤」：举斧砍伐新生柴薪，引申为焕然一新的「新」。', 'Shang Oracle Bone combines wood (木), phonetic 辛, and axe (斤) — chopping fresh timber, evolving into “new” and “renew”.'],
        make5Ancient('新',
          ['M30 16 L30 82 M18 32 L44 32 M18 52 L44 52 M30 56 L18 76 M30 56 L42 76', 'M56 26 L80 26 M56 26 Q56 64 48 82 M70 26 L70 84'],
          ['M30 14 L34 22 M18 26 L46 26 M24 28 L28 42 M40 28 L36 42 M16 44 L48 44 M18 58 L46 58 M32 44 L32 86 M24 66 L16 80 M40 66 L46 78', 'M82 18 Q68 24 56 26 M56 26 Q56 64 46 84 M56 46 L86 46 M74 46 L74 86'],
          ['M30 14 L34 22 M16 26 L46 26 M24 28 L28 42 M40 28 L36 42 M14 44 L48 44 M16 58 L46 58 M32 44 L32 88 M24 66 L14 80 M40 66 L46 78', 'M84 18 Q68 24 56 26 M56 26 Q56 64 44 86 M56 46 L86 46 M74 46 L74 88']
        )
      ),
      n5('旧', 'jiù', ['故旧；辞旧迎新', 'old; former; past'], 'pictograph', ['丨', '日'], '新',
        ['甲骨文「舊」绘一只瞪大双目、头有羽角的猫头鹰（鸱鸺），借作新旧之「旧」；简体取草书简笔。', 'Shang Oracle Bone 舊 drew a horned owl (later loaned for “old/former”); simplified 旧 derives from ancient cursive shorthand.'],
        make5Ancient('旧',
          ['M34 18 L44 30 M66 18 L56 30', 'M32 32 L68 32 L64 62 L36 62 Z M42 46 L46 46 M54 46 L58 46', 'M40 62 L34 82 M60 62 L66 82'],
          ['M22 20 L78 20 M36 12 L36 28 M64 12 L64 28', 'M38 30 L24 46 M34 38 L76 38 M34 38 L34 62 M56 38 L56 60 M34 50 L72 50 M34 60 L78 60', 'M28 66 L28 86 L72 86 L72 66 M28 76 L44 76 M56 76 L72 76'],
          ['M20 18 L80 18 M36 12 L36 26 M64 12 L64 26', 'M38 28 L24 46 M34 38 L78 38 M34 38 L34 62 M56 38 L56 60 M34 50 L74 50 M34 60 L80 60', 'M26 66 L26 86 L74 86 L74 66 M26 76 L44 76 M56 76 L74 76'],
          { trad: '舊' }
        )
      ),
      n5('今', 'jīn', ['今天；古今', 'now; today; present'], 'pictograph', ['人', '一'], '新',
        ['甲骨文象倒扣的铜铃「亼」与垂下的铃舌：摇铃召集当下众人，因此成为「如今、今日」的本字。', 'Shang Oracle Bone draws an inverted bronze bell with its clapper — ringing to gather people “right now” (today).'],
        make5Ancient('今',
          ['M50 16 L22 50 M50 16 L78 50', 'M38 50 L62 50 M50 50 L50 78'],
          ['M50 14 L18 48 M50 14 L82 48', 'M42 40 L56 48', 'M28 58 L72 58 L54 86'],
          ['M50 14 L16 48 M50 14 L84 48', 'M42 40 L56 48', 'M26 58 L74 58 L54 88']
        )
      ),
      n5('宁', 'níng', ['安宁；宁静', 'peaceful; tranquil; serene'], 'compound', ['宀', '丁'], '今',
        ['甲骨文在屋顶「宀」下绘器皿「皿」与「心」（繁作「寧」）：家里衣食安稳、心中无忧，即为「安宁」。', 'Shang Oracle Bone shows a full household vessel (皿) safely under a roof (宀) — later adding heart (心) for inner tranquility.'],
        make5Ancient('宁',
          ['M20 32 L50 14 L80 32 M20 32 L20 44 M80 32 L80 44', 'M32 52 L68 52 L64 78 L36 78 Z M44 52 L44 78 M56 52 L56 78'],
          ['M50 12 L50 20 M20 22 L80 22 M20 22 L20 34 M80 22 L80 34', 'M30 42 Q44 52 70 48 M50 38 L54 44', 'M28 56 L72 56 L70 70 L30 70 Z M20 76 L80 76 M50 76 L50 88 L42 84'],
          ['M50 12 L50 20 M18 22 L82 22 M18 22 L18 34 M82 22 L82 34', 'M28 42 Q44 52 72 48 M50 38 L54 44', 'M28 56 L72 56 L70 70 L30 70 Z M18 76 L82 76 M50 76 L50 88 L42 84'],
          { trad: '寧' }
        )
      ),
      n5('定', 'dìng', ['安定；决定', 'settled; calm; decide'], 'compound', ['宀', '正'], '宁',
        ['甲骨文上为安稳屋宇「宀」，下为脚印「正/止」：步履入室安止不奔波，便是「安定」与「定夺」。', 'Shang Oracle Bone places a resting footstep (正) safely inside a house (宀) — settled, calm, and decided.'],
        make5Ancient('定',
          ['M20 32 L50 14 L80 32 M20 32 L20 44 M80 32 L80 44', 'M32 48 L68 48 M50 48 L50 82 M50 64 L68 64 M34 62 L34 82 M22 82 L78 82'],
          ['M50 14 L50 22 M20 24 L80 24 M20 24 L20 36 M80 24 L80 36', 'M28 40 L72 40 M50 40 L50 78 M50 58 L72 58 M34 52 Q30 72 18 84 M32 66 Q50 82 84 84'],
          ['M50 12 L50 20 M18 24 L82 24 M18 24 L18 36 M82 24 L82 36', 'M26 40 L74 40 M50 40 L50 78 M50 58 L74 58 M34 52 Q30 72 16 86 M32 66 Q50 84 86 84']
        )
      ),
      n5('美', 'měi', ['美丽；甘美', 'beautiful; fine; delicious'], 'compound', ['羊', '大'], '宁',
        ['甲骨文绘一位头戴华美羊角或羽毛头饰的大人「大」，在庆典中翩翩起舞（《说文》亦释“羊大则美”），展现中华审美的源头。', 'Shang Oracle Bone shows a figure (大) wearing a grand horned/feathered ceremonial headdress — the visual birth of “beauty”.'],
        make5Ancient('美',
          ['M34 16 Q42 30 50 30 Q58 30 66 16', 'M30 38 L70 38 M50 30 L50 60', 'M22 58 L78 58 M50 60 L30 84 M50 60 L70 84'],
          ['M36 14 L44 22 M64 14 L56 22 M26 26 L74 26 M30 38 L70 38 M22 50 L78 50 M50 26 L50 50', 'M18 64 L82 64 M50 52 Q46 76 20 86 M52 64 Q64 78 82 86'],
          ['M36 12 L44 22 M64 12 L56 22 M24 26 L76 26 M28 38 L72 38 M20 50 L80 50 M50 26 L50 50', 'M16 64 L84 64 M50 52 Q46 76 18 86 M52 64 Q64 80 84 86']
        )
      ),
      n5('畏', 'wèi', ['敬畏；无畏', 'awe; reverence; fear'], 'pictograph', ['田', '衣'], '美',
        ['甲骨文绘一个戴着威严鬼面「鬼」手持长杖的驱傩神灵，令观者生发肃然敬畏之心。', 'Shang Oracle Bone shows a masked spirit figure holding a ceremonial staff — inspiring solemn awe and reverence (敬畏).'],
        make5Ancient('畏',
          ['M34 16 L66 16 L64 44 L36 44 Z M50 16 L50 44 M36 30 L64 30', 'M42 46 L42 82 M28 60 L58 60 M62 48 L76 80 M72 52 L82 44'],
          ['M28 18 L72 18 L70 46 L30 46 Z M50 18 L50 46 M30 32 L70 32', 'M18 56 L82 56 M36 56 L36 84 L54 74 M72 60 L56 70 M50 56 Q62 76 84 86'],
          ['M26 16 L74 16 L72 46 L28 46 Z M50 16 L50 46 M28 31 L72 31', 'M16 56 L84 56 M36 56 L36 86 L54 74 M74 60 L56 70 M50 56 Q62 76 86 86']
        )
      ),
      n5('敬', 'jìng', ['恭敬；敬重', 'respect; revere; honor'], 'compound', ['苟', '攵'], '畏',
        ['甲骨文绘一人恭敬跪坐、头戴警肃羊饰「茍」，旁有手持杖鞭「攵」提点警醒，本义内心肃敬警醒。', 'Shang Oracle Bone shows a kneeling, alert figure beside a hand holding a rod (攵) — staying vigilant, reverent, and respectful.'],
        make5Ancient('敬',
          ['M26 18 Q36 28 46 18 M24 34 L48 34 L44 58 L26 58 Z M34 58 L24 80 M42 58 L48 78', 'M68 20 L68 50 M56 34 L82 28 M60 56 L82 82 M78 56 L58 82'],
          ['M16 24 L48 24 M26 14 L26 32 M40 14 L40 32 M26 36 L14 54 M22 44 L48 44 L44 82 L36 78 M22 56 L38 56 L36 72 L24 72 Z', 'M64 16 L54 40 M60 32 L84 32 M78 32 Q70 68 50 84 M56 46 L86 84'],
          ['M14 24 L48 24 M26 14 L26 32 M40 14 L40 32 M26 36 L14 54 M22 44 L48 44 L44 84 L36 78 M22 56 L38 56 L36 72 L24 72 Z', 'M64 14 L54 40 M60 32 L86 32 M78 32 Q70 68 48 86 M56 46 L86 86']
        )
      ),
      n5('化', 'huà', ['变化；文化', 'transform; melt; culture'], 'compound', ['亻', '匕'], '有',
        ['甲骨文巧妙地画了一正一倒两个人影：翻身转化、气象万千，成为「变化」与「文化」的深刻字源。', 'Shang Oracle Bone cleverly draws two human figures — one upright, one inverted — capturing transformation and culture (文化).'],
        make5Ancient('化',
          ['M34 18 Q28 46 28 80 M30 44 L42 58', 'M66 80 Q72 52 72 18 M70 54 L58 40'],
          ['M36 18 Q26 46 16 60 M28 42 L28 84', 'M54 18 L54 78 Q54 84 82 84 L82 70 M80 32 L54 50'],
          ['M36 16 Q26 46 14 60 M28 40 L28 86', 'M54 16 L54 78 Q54 84 84 84 L84 70 M82 30 L54 50']
        )
      ),
      n5('为', 'wéi', ['作为；无为', 'do; act; become; for'], 'compound', ['为'], '化',
        ['甲骨文是最著名的象形奇观之一：上方一只大手「爪」正牵引着下方长鼻大「象」从事劳作！由驯象劳作引申为一切「作为」。', 'One of the most famous Oracle glyphs: a hand (爪) leading a long-trunked elephant (象) to work — giving rise to “do, act, create”!'],
        make5Ancient('为',
          ['M46 14 L46 30 M32 18 L44 30 M60 18 L48 30', 'M32 42 Q50 32 66 44 L66 78 M32 42 Q22 54 24 72 M38 56 L38 82 M54 56 L54 82'],
          ['M66 14 Q48 20 26 22 M28 26 L34 34 M48 24 L52 34 M72 24 L64 34', 'M28 38 L70 38 L68 50 L28 50 M26 58 L78 58 L72 84 L62 78 M32 38 Q26 68 16 84 M34 68 L40 78 M48 68 L52 78'],
          ['M68 14 Q48 20 24 22 M28 26 L34 34 M48 24 L52 34 M74 24 L64 34', 'M26 38 L72 38 L68 50 L26 50 M24 58 L80 58 L72 86 L62 78 M30 38 Q26 68 14 86 M34 68 L40 78 M48 68 L52 78'],
          { trad: '為' }
        )
      ),
      n5('成', 'chéng', ['成就；成功', 'succeed; accomplish; become'], 'compound', ['戈', '丁'], '为',
        ['甲骨文由锋利斧钺「戊/戈」与「丁/口」构成，本义平定疆土、筑成大功，引申为「成功、成长」。', 'Shang Oracle Bone combines a battle-axe (戈/戊) with a tally mark (丁) — securing peace and accomplishing great works.'],
        make5Ancient('成',
          ['M26 34 L76 34 M58 14 L58 84', 'M32 34 L32 76 M32 54 L48 54 L46 74'],
          ['M24 30 L80 30 M26 30 Q26 64 16 84 M26 52 L48 52 L44 76 L34 72', 'M54 14 Q64 62 84 84 M78 44 Q64 70 46 84 M68 16 L78 24'],
          ['M22 30 L82 30 M24 30 Q24 64 14 86 M24 52 L48 52 L44 78 L34 72', 'M54 14 Q64 62 86 86 M80 44 Q64 72 44 86 M68 16 L78 24']
        )
      ),
      n5('败', 'bài', ['失败；破败', 'defeat; fail; decay'], 'compound', ['贝', '攵'], '成',
        ['甲骨文绘一只手执长杖「攴/攵」猛击敲碎货币海贝「贝」：财贝破碎毁坏，便是「败坏」与「失败」。', 'Shang Oracle Bone shows a hand wielding a rod (攵) smashing a cowrie shell (贝) — shattering wealth into ruin and defeat.'],
        make5Ancient('败',
          ['M24 22 L44 22 L42 62 L26 62 Z M26 42 L42 42 M30 66 L22 80 M38 66 L46 80', 'M68 20 L68 50 M56 34 L82 28 M60 56 L82 82 M78 56 L58 82'],
          ['M20 20 L44 20 L42 64 L22 64 Z M22 36 L42 36 M22 50 L42 50 M28 68 L18 84 M36 68 L46 82', 'M64 16 L54 40 M60 32 L84 32 M78 32 Q70 68 50 84 M56 46 L86 84'],
          ['M18 18 L44 18 L42 64 L20 64 Z M20 36 L42 36 M20 50 L42 50 M28 68 L16 84 M36 68 L46 82', 'M64 14 L54 40 M60 32 L86 32 M78 32 Q70 68 48 86 M56 46 L86 86'],
          { trad: '敗' }
        )
      ),
      n5('兴', 'xīng', ['兴盛；振兴', 'rise; flourish; revive'], 'compound', ['兴'], '成',
        ['甲骨文「興」绘四只手从四角齐心合力托起中间的盘器「同/凡」：众人齐心托举，事业方能「兴盛」！', 'Shang Oracle Bone 興 shows four hands lifting a heavy frame together in unison — collective effort makes an enterprise rise and flourish!'],
        make5Ancient('兴',
          ['M24 22 L34 40 M76 22 L66 40', 'M36 36 L64 36 L62 60 L38 60 Z', 'M24 78 L36 62 M76 78 L64 62'],
          ['M20 18 L34 18 L34 62 M20 34 L34 34 M20 48 L34 48 M80 18 L66 18 L66 62 M80 34 L66 34 M80 48 L66 48', 'M40 22 L60 22 L60 62 M40 22 L40 62 M44 38 L56 38 M44 50 L56 50', 'M16 64 L84 64 M38 70 L22 86 M62 70 L78 86'],
          ['M18 16 L34 16 L34 62 M18 34 L34 34 M18 48 L34 48 M82 16 L66 16 L66 62 M82 34 L66 34 M82 48 L66 48', 'M40 20 L60 20 L60 62 M40 20 L40 62 M44 38 L56 38 M44 50 L56 50', 'M14 64 L86 64 M38 70 L20 86 M62 70 L80 86'],
          { trad: '興' }
        )
      ),
      n5('赤', 'chì', ['赤红；赤子之心', 'crimson; scarlet; pure'], 'compound', ['土', '小'], '美',
        ['甲骨文上为站立的人「大」，下为熊熊燃烧的烈「火」：篝火映照红光满面，即正色南方之「赤」与赤诚之心。', 'Shang Oracle Bone places a person (大) above leaping flames (火) — glowing crimson in firelight, one of China’s five sacred colors.'],
        make5Ancient('赤',
          ['M50 14 L50 48 M26 30 L74 30 M50 48 L30 60 M50 48 L70 60', 'M32 68 L38 78 M68 68 L62 78 M50 62 Q46 78 30 86 M50 72 Q58 80 72 86'],
          ['M26 28 L74 28 M50 14 L50 46 M18 46 L82 46', 'M42 46 Q40 74 24 86 M58 46 L58 86 L48 80 M28 60 L18 76 M72 60 L82 76'],
          ['M24 28 L76 28 M50 14 L50 46 M16 46 L84 46', 'M42 46 Q40 74 22 86 M58 46 L58 88 L48 80 M28 60 L16 76 M72 60 L84 76']
        )
      ),
    ],
  },
];
