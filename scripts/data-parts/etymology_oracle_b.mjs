// Batch B: 31 Authentically Attested Shang Oracle Bone 5-Stage Evolutions
// Families: Fauna & Body (13), Kinship & Motion (12), Speech, Taste & Inner Life (6)

import { bi, make5Stages, ORACLE_CITATION } from './etymology_helpers.mjs';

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

export const ORACLE_FAMILIES_B = [
  // 4. Fauna, Flight & Human Anatomy (13 chars)
  {
    id: 'family-fauna-body',
    rootComponent: '鹿',
    category: 'life',
    title: bi('飞羽走兽 · 身形血骨', 'Wild Fauna, Flight & Human Body'),
    subtitle: bi('鹿、犬、鼠、兔、鸡、虫、燕、飞、羽、首、眉、身、血——商代先民笔下栩栩如生的万物与自身', 'Deer, hound, mouse, hare, fowl, swallow, wings, head, brow, body & blood in Shang pictographs'),
    accentColor: '#264573',
    nodes: [
      n5('鹿', 'lù', ['瑞鹿；灵动', 'deer'], 'pictograph', ['广', '比'], null,
        ['甲骨文侧绘一只头顶分叉华美鹿角、修长颈背与敏捷四足的梅花鹿，优雅传神。', 'Oracle Bone 鹿 drew a graceful deer in profile with branching antlers and slender legs.'],
        make5Stages(
          ['M36 14 L46 28 L56 14', 'M46 28 Q34 40 34 60 L66 60 Q72 42 54 34', 'M36 60 L30 82 M50 60 L48 82 M64 60 L72 82'],
          ['M50 14 L54 22', 'M22 24 L78 24', 'M26 24 Q24 58 16 84', 'M30 40 L76 40 L74 56 L30 56', 'M44 30 L44 56 M60 30 L60 56', 'M36 62 L36 82 L50 76 M58 60 L58 80 Q58 84 78 84'],
          ['M48 14 L54 22', 'M22 24 L80 24', 'M26 24 Q24 58 16 84', 'M30 40 L76 40 L74 56 L30 56', 'M44 28 L44 56 M60 28 L60 56', 'M36 62 L36 82 L52 76 M58 60 L58 80 Q58 84 80 84 L80 74'],
          ['M48 14 L54 22', 'M22 24 L80 24', 'M26 24 Q24 58 16 84', 'M30 40 L76 40 L74 56 L30 56', 'M44 28 L44 56 M60 28 L60 56', 'M36 62 L36 82 L52 76 M36 70 L50 70 M58 60 L58 80 Q58 84 80 84 L80 74 M78 66 L58 72'],
          ['M48 14 L54 22', 'M22 24 L80 24', 'M26 24 Q24 58 16 84', 'M30 40 L76 40 L74 56 L30 56', 'M44 28 L44 56 M60 28 L60 56', 'M36 62 L36 82 L52 76 M36 70 L50 70 M58 60 L58 80 Q58 84 80 84 L80 74 M78 66 L58 72']
        )
      ),
      n5('犬', 'quǎn', ['猎犬；反犬旁之源', 'dog; hound'], 'pictograph', ['大', '丶'], '鹿',
        ['甲骨文竖画一只尖耳、细腰、长尾高翘的猎犬，作左偏旁演变为反犬旁「犭」。', 'Oracle Bone 犬 sketches a sleek hunting dog with perked ears and curled tail — source of radical 犭.'],
        make5Stages(
          ['M46 18 Q32 24 38 42 Q50 58 34 78', 'M38 40 L64 36', 'M48 52 L70 76', 'M62 22 L72 30'],
          ['M22 46 L78 46', 'M48 16 Q46 56 20 82', 'M48 48 Q64 68 82 82', 'M62 20 L74 32'],
          ['M18 46 L82 46', 'M48 16 Q46 56 18 84', 'M48 48 Q64 68 84 84', 'M64 20 L74 32'],
          ['M16 46 L84 46', 'M48 16 Q46 58 18 84', 'M48 46 Q64 68 84 84', 'M64 20 L74 32'],
          ['M16 46 L84 46', 'M48 16 Q46 58 18 84', 'M48 46 Q64 68 84 84', 'M64 20 L74 32']
        )
      ),
      n5('鼠', 'shǔ', ['子鼠；尖齿长尾', 'mouse; rat'], 'pictograph', ['臼', '𦥑'], '鹿',
        ['甲骨文生动画出尖嘴门齿、微弓背部与细长尾巴的小老鼠，位居十二生肖首位。', 'Oracle Bone 鼠 sketches sharp incisors, hunched back, and trailing tail — first of the 12 Zodiac animals.'],
        make5Stages(
          ['M36 16 Q48 14 58 26', 'M32 30 L42 36 M48 30 L58 36', 'M34 40 Q30 64 56 76 Q74 82 76 62', 'M32 58 L20 68 M46 66 L36 80'],
          ['M42 16 L24 24 L26 46 L72 46 L74 22 L54 22', 'M28 34 L42 34 M56 34 L72 34', 'M30 48 L30 82 L44 74 M48 48 L48 82 L60 74 M64 48 Q68 78 82 84'],
          ['M44 16 L24 22 L28 46 L72 46 L74 20 L56 20', 'M28 34 L42 34 M56 34 L72 34', 'M28 48 L28 84 L44 74 M48 48 L48 84 L62 74 M64 48 Q68 80 84 84 L84 72'],
          ['M44 16 L24 22 L28 46 L72 46 L74 20 L56 20', 'M28 34 L42 34 M56 34 L72 34', 'M28 48 L28 84 L44 74 M36 58 L42 64 M48 48 L48 84 L62 74 M54 58 L60 64 M64 48 Q68 80 84 84 L84 72'],
          ['M44 16 L24 22 L28 46 L72 46 L74 20 L56 20', 'M28 34 L42 34 M56 34 L72 34', 'M28 48 L28 84 L44 74 M36 58 L42 64 M48 48 L48 84 L62 74 M54 58 L60 64 M64 48 Q68 80 84 84 L84 72']
        )
      ),
      n5('兔', 'tù', ['玉兔；卯兔', 'rabbit; hare'], 'pictograph', ['⺈', '免'], '鹿',
        ['甲骨文画出一只竖起双耳、蜷坐蓄势、尾端点出一小撮圆尾巴的敏捷白兔。', 'Oracle Bone 兔 drew tall ears, tucked legs, and that signature final dot for its fluffy little tail.'],
        make5Stages(
          ['M42 14 L38 30 M56 14 L52 30', 'M32 32 Q54 26 62 44 Q64 62 46 68 Q30 64 32 32', 'M40 68 L26 82 M56 68 L74 82', 'M68 58 L76 62'],
          ['M42 14 L26 30 M38 20 L62 20 L52 34', 'M26 36 L74 36 L70 54 L30 54 Z', 'M48 36 Q46 68 20 84', 'M54 54 L54 78 Q54 84 80 84 L80 72', 'M66 64 L74 72'],
          ['M42 14 Q34 24 24 32', 'M38 20 L62 20 L52 34', 'M26 36 L74 36 L70 54 L30 54 Z', 'M48 36 Q46 68 18 84', 'M54 54 L54 78 Q54 84 82 84 L82 72', 'M66 64 L74 72'],
          ['M42 14 Q34 24 24 32', 'M38 20 L62 20 L52 34', 'M26 36 L74 36 L70 54 L30 54 Z', 'M48 36 Q46 68 18 84', 'M54 54 L54 78 Q54 84 82 84 L82 72', 'M66 64 L74 72'],
          ['M42 14 Q34 24 24 32', 'M38 20 L62 20 L52 34', 'M26 36 L74 36 L70 54 L30 54 Z', 'M48 36 Q46 68 18 84', 'M54 54 L54 78 Q54 84 82 84 L82 72', 'M66 64 L74 72']
        )
      ),
      n5('鸡', 'jī', ['公鸡；酉鸡', 'rooster; chicken'], 'phono-semantic', ['又', '鸟'], '鹿',
        ['甲骨文画出一只顶着红冠、圆身翘尾的家禽「鸡」；后定型为形声字「雞」，简体「鸡」保留「鸟」旁。', 'Oracle Bone 鸡 drew a crested barnyard rooster; modern simplified 鸡 keeps the bird radical 鸟.'],
        make5Stages(
          ['M36 16 L46 24 L56 16', 'M38 26 Q62 28 60 52 Q54 68 36 62 Q28 46 38 26', 'M60 44 L76 34 M60 52 L78 52', 'M44 64 L36 82 M52 64 L60 82'],
          ['M22 24 L42 24 Q34 54 18 76', 'M24 34 Q36 56 44 74', 'M66 16 L58 26', 'M54 26 L80 26 L78 46', 'M64 36 L70 40', 'M54 26 L54 58 L84 58 Q80 80 72 84 L62 78', 'M46 70 L76 70'],
          ['M20 26 L42 26 Q34 56 16 78', 'M22 36 Q34 58 44 76', 'M66 16 L58 26', 'M54 26 L80 26 L76 46', 'M64 36 L70 40', 'M54 26 L54 58 L84 58 Q80 82 70 84 L62 78', 'M46 70 L76 70'],
          ['M18 28 L40 28 Q32 58 14 78', 'M20 38 Q34 58 44 76', 'M66 16 L58 26', 'M54 26 L80 26 L76 46', 'M64 36 L70 40', 'M54 26 L54 58 L84 58 Q80 82 70 84 L62 78', 'M46 70 L76 70'],
          ['M18 28 L40 28 Q32 58 14 78', 'M20 38 Q34 58 44 76', 'M66 16 L58 26', 'M54 26 L80 26 L76 46', 'M64 36 L70 40', 'M54 26 L54 58 L84 58 Q80 82 70 84 L62 78', 'M46 70 L76 70']
        )
      ),
      n5('虫', 'chóng', ['昆虫；虺蛇', 'insect; creature'], 'pictograph', ['虫'], '鹿',
        ['甲骨文画着一条昂首吐信、曲身盘尾的小蛇（虺），后来泛指一切昆虫与小生灵。', 'Oracle Bone 虫 sketched a small coiled viper before broadening to insects and small creatures.'],
        make5Stages(
          ['M50 18 C36 22 36 44 50 48 C64 44 64 22 50 18 Z', 'M50 48 Q42 66 56 80'],
          ['M28 34 L72 34 L68 58 L32 58 Z', 'M50 16 L50 78', 'M22 80 L76 72', 'M68 64 L80 82'],
          ['M26 34 L74 34 L70 58 L30 58 Z', 'M50 16 L50 78', 'M20 80 L76 72', 'M68 64 L82 82'],
          ['M26 34 L74 34 L70 58 L30 58 Z', 'M50 14 L50 78', 'M20 80 L76 72', 'M68 64 L82 82'],
          ['M26 34 L74 34 L70 58 L30 58 Z', 'M50 14 L50 78', 'M20 80 L76 72', 'M68 64 L82 82']
        )
      ),
      n5('燕', 'yàn', ['春燕；家燕', 'swallow (bird)'], 'pictograph', ['廿', '口', '北', '灬'], '鸡',
        ['甲骨文完整画出尖嘴燕头、舒展双翅与分叉如剪的燕尾——楷书底部四点「灬」实为燕尾而非火！', 'Oracle Bone 燕 captured a swallow’s beak, spread wings, and forked tail — the bottom four dots (灬) are tail feathers, not fire!'],
        make5Stages(
          ['M40 16 L50 28 L60 16', 'M34 32 L66 32 L62 52 L38 52 Z', 'M34 38 L16 54 M66 38 L84 54', 'M42 52 L28 80 M58 52 L72 80'],
          ['M20 24 L80 24', 'M38 14 L38 34 L62 34 L62 14', 'M38 42 L62 42 L60 62 L40 62 Z', 'M20 44 L34 44 L34 62 M78 44 L66 44 L66 62', 'M22 74 L18 84 M40 74 L42 84 M58 74 L60 84 M76 74 L82 84'],
          ['M18 24 L82 24', 'M38 14 L38 34 L62 34 L62 14', 'M40 42 L60 42 L58 62 L42 62 Z', 'M18 46 L34 46 M34 38 L34 64 M80 46 L66 46 M66 38 L66 64', 'M22 72 L18 84 M40 72 L42 84 M58 72 L60 84 M74 72 L82 84'],
          ['M18 24 L82 24', 'M38 14 L38 34 L62 34 L62 14', 'M40 42 L60 42 L58 62 L42 62 Z', 'M18 48 L32 48 M32 40 L32 64 M18 64 L34 60', 'M82 48 L68 48 M68 40 L68 64 L82 64', 'M22 72 L16 84 M40 72 L42 84 M58 72 L60 84 M74 72 L84 84'],
          ['M18 24 L82 24', 'M38 14 L38 34 L62 34 L62 14', 'M40 42 L60 42 L58 62 L42 62 Z', 'M18 48 L32 48 M32 40 L32 64 M18 64 L34 60', 'M82 48 L68 48 M68 40 L68 64 L82 64', 'M22 72 L16 84 M40 72 L42 84 M58 72 L60 84 M74 72 L84 84']
        )
      ),
      n5('飞', 'fēi', ['飞翔；展翅', 'fly; soar'], 'pictograph', ['飞'], '燕',
        ['甲骨文画出一只展开宽大双翼凌空翱翔的飞鸟；简体「飞」灵动保留鸟翼振飞之姿。', 'Oracle Bone 飞 sketched a soaring bird with outstretched wings — simplified 飞 retains its dynamic sweep.'],
        make5Stages(
          ['M50 16 L50 82', 'M50 28 Q26 22 18 42 Q32 48 50 42', 'M50 28 Q74 22 82 42 Q68 48 50 42', 'M50 54 Q26 52 20 72', 'M50 54 Q74 52 80 72'],
          ['M22 24 L66 24 Q60 66 82 82 L82 68', 'M76 34 L62 46', 'M64 46 L78 58'],
          ['M22 24 L68 24 Q62 68 82 84 L82 70', 'M78 32 L62 46', 'M62 46 L78 58'],
          ['M20 22 L66 22 Q58 68 84 84 L84 70', 'M76 32 L62 44', 'M64 46 L78 58'],
          ['M20 22 L66 22 Q58 68 84 84 L84 70', 'M76 32 L62 44', 'M64 46 L78 58']
        )
      ),
      n5('羽', 'yǔ', ['羽毛；双翼', 'feather; wing'], 'pictograph', ['习', '习'], '飞',
        ['甲骨文并排画出两片对称舒展、带有细密羽纹的鸟翼长羽，演化为习、翔、扇的构字部件。', 'Oracle Bone 羽 drew two symmetrical bird feathers with barbs — building 习 (practice), 翔 (soar), and 扇 (fan).'],
        make5Stages(
          ['M36 18 Q24 44 26 80', 'M36 18 Q44 46 38 78', 'M28 40 L38 36 M26 58 L38 54', 'M66 18 Q54 44 56 80', 'M66 18 Q74 46 68 78', 'M58 40 L68 36 M56 58 L68 54'],
          ['M18 22 L44 22 L44 82 L36 76', 'M22 38 L34 46 M20 64 L38 56', 'M54 22 L80 22 L80 82 L72 76', 'M58 38 L70 46 M56 64 L74 56'],
          ['M16 22 L44 22 L44 84 L36 78', 'M20 38 L34 46 M18 64 L38 54', 'M54 22 L82 22 L82 84 L74 78', 'M58 38 L72 46 M56 64 L76 54'],
          ['M16 22 L44 22 L44 84 L36 78', 'M20 38 L34 46 M18 64 L38 54', 'M54 22 L82 22 L82 84 L74 78', 'M58 38 L72 46 M56 64 L76 54'],
          ['M16 22 L44 22 L44 84 L36 78', 'M20 38 L34 46 M18 64 L38 54', 'M54 22 L82 22 L82 84 L74 78', 'M58 38 L72 46 M56 64 L76 54']
        )
      ),
      n5('首', 'shǒu', ['头颅；首要', 'head; chief; first'], 'pictograph', ['丷', '自'], '鹿',
        ['甲骨文画着人头、大眼与头顶飘扬的发丝，后来定型为「丷 + 自」，是「道（辶+首）」的核心部件。', 'Oracle Bone 首 sketched a human head topped with flowing hair — a key component of 道 (the Way).'],
        make5Stages(
          ['M36 16 L44 28 M50 14 L50 28 M64 16 L56 28', 'M30 34 Q50 26 70 34 Q70 76 50 82 Q30 76 30 34 Z', 'M34 52 L66 52'],
          ['M36 16 L44 26 M64 16 L56 26', 'M18 32 L82 32', 'M50 32 L44 44', 'M30 44 L70 44 L70 84 L30 84 Z', 'M30 58 L70 58 M30 71 L70 71'],
          ['M34 16 L42 26 M66 16 L58 26', 'M16 32 L84 32', 'M50 32 L44 44', 'M30 44 L70 44 L70 84 L30 84 Z', 'M30 58 L70 58 M30 71 L70 71'],
          ['M34 16 L42 26 M66 16 L58 26', 'M16 32 L84 32', 'M50 32 L44 44', 'M30 44 L70 44 L70 84 L30 84 Z', 'M30 58 L70 58 M30 71 L70 71'],
          ['M34 16 L42 26 M66 16 L58 26', 'M16 32 L84 32', 'M50 32 L44 44', 'M30 44 L70 44 L70 84 L30 84 Z', 'M30 58 L70 58 M30 71 L70 71']
        )
      ),
      n5('眉', 'méi', ['眉毛；眉目', 'eyebrow'], 'pictograph', ['尸', '目'], '首',
        ['甲骨文在一只清晰的眼睛「目」上方细细画出舒展弯曲的眉毛纹路，直观无比。', 'Oracle Bone 眉 delicately arched eyebrow hairs directly above an eye (目) — unmistakable pictograph.'],
        make5Stages(
          ['M22 36 Q50 18 78 36', 'M34 26 L38 34 M50 22 L50 32 M66 26 L62 34', 'M24 58 Q50 40 76 58 Q50 76 24 58 Z', 'M46 58 L54 58'],
          ['M26 18 L76 18 L74 36 L26 36', 'M50 18 L50 36', 'M26 18 Q24 58 16 84', 'M34 46 L72 46 L72 84 L34 84 Z', 'M34 59 L72 59 M34 72 L72 72'],
          ['M24 18 L76 18 L74 36 L24 36', 'M50 18 L50 36', 'M24 18 Q24 58 16 84', 'M34 46 L72 46 L72 84 L34 84 Z', 'M34 59 L72 59 M34 72 L72 72'],
          ['M24 18 L76 18 L74 36 L24 36', 'M50 18 L50 36', 'M24 18 Q24 58 16 84', 'M34 46 L72 46 L72 84 L34 84 Z', 'M34 59 L72 59 M34 72 L72 72'],
          ['M24 18 L76 18 L74 36 L24 36', 'M50 18 L50 36', 'M24 18 Q24 58 16 84', 'M34 46 L72 46 L72 84 L34 84 Z', 'M34 59 L72 59 M34 72 L72 72']
        )
      ),
      n5('身', 'shēn', ['身体；修身', 'body; self'], 'pictograph', ['身'], '首',
        ['甲骨文侧画一位身怀新生命、腹部微微隆起的人形轮廓，本义为孕身，后泛指整个身体。', 'Oracle Bone 身 drew a side profile with a gently rounded pregnant belly — evolving into “body” and “self-cultivation” (修身).'],
        make5Stages(
          ['M52 16 Q42 30 44 46 Q28 52 34 66 Q46 76 54 66 L54 84', 'M54 34 L66 44', 'M44 68 L34 84'],
          ['M50 14 L42 24', 'M32 24 L32 62', 'M32 24 L64 24 L64 84 L54 78', 'M32 38 L64 38 M32 50 L64 50', 'M20 66 L68 58', 'M78 44 Q52 66 20 84'],
          ['M50 14 L42 24', 'M32 24 L32 62', 'M32 24 L64 24 L64 86 L54 78', 'M32 38 L64 38 M32 50 L64 50', 'M18 66 L68 58', 'M80 44 Q52 68 18 84'],
          ['M50 14 L42 24', 'M32 24 L32 62', 'M32 24 L64 24 L64 86 L54 78', 'M32 38 L64 38 M32 50 L64 50', 'M18 66 L68 58', 'M80 44 Q52 68 18 84'],
          ['M50 14 L42 24', 'M32 24 L32 62', 'M32 24 L64 24 L64 86 L54 78', 'M32 38 L64 38 M32 50 L64 50', 'M18 66 L68 58', 'M80 44 Q52 68 18 84']
        )
      ),
      n5('血', 'xuè', ['血液；血脉', 'blood; lineage'], 'pictograph', ['丿', '皿'], '身',
        ['甲骨文在盛器「皿」的上方画出一滴圆润液滴，原指古代祭祀器皿中的牲血，后泛指生命血液。', 'Oracle Bone 血 placed a single drop atop a ritual dish (皿) — picturing life-giving blood.'],
        make5Stages(
          ['M50 22 C44 28 44 36 50 38 C56 36 56 28 50 22 Z', 'M22 44 L78 44 Q70 76 50 78 Q30 76 22 44 Z', 'M20 78 L80 78'],
          ['M50 16 L44 34', 'M26 36 L74 36 L70 78 L30 78 Z', 'M44 36 L44 78 M56 36 L56 78', 'M16 78 L84 78'],
          ['M50 16 L44 34', 'M24 36 L76 36 L72 78 L28 78 Z', 'M44 36 L44 78 M56 36 L56 78', 'M14 78 L86 78'],
          ['M50 16 L44 34', 'M24 36 L76 36 L72 80 L28 80 Z', 'M43 36 L43 80 M57 36 L57 80', 'M14 80 L86 80'],
          ['M50 16 L44 34', 'M24 36 L76 36 L72 80 L28 80 Z', 'M43 36 L43 80 M57 36 L57 80', 'M14 80 L86 80']
        )
      ),
    ],
  },

  // 5. Kinship & Human Locomotion (12 chars)
  {
    id: 'family-kinship-motion',
    rootComponent: '行',
    category: 'human',
    title: bi('人伦步履 · 行走往来', 'Kinship, Stance & Movement'),
    subtitle: bi('行、走、步、来、去、立、见、父、母、兄、老、友——商代甲骨中最生动的家庭与动作剪影', 'Crossroads, running, stepping, coming, going, standing, seeing & family elders in Oracle Bone script'),
    accentColor: '#1F4E43',
    nodes: [
      n5('行', 'xíng', ['行走；十字路口', 'walk; crossroads; trade'], 'pictograph', ['彳', '亍'], null,
        ['甲骨文俯瞰画出四通八达的十字路口，车马行人往来之处遂演变为「行走」与「行业」。', 'Oracle Bone 行 mapped a four-way crossroads from above — evolving into “walk” (xíng) and “guild/trade” (háng).'],
        make5Stages(
          ['M22 36 L38 36 L38 18', 'M22 64 L38 64 L38 82', 'M78 36 L62 36 L62 18', 'M78 64 L62 64 L62 82'],
          ['M38 18 L20 38', 'M40 38 L20 60', 'M32 50 L32 82', 'M52 24 L80 24', 'M48 46 L84 46', 'M68 46 L68 82 L58 76'],
          ['M38 18 L20 38', 'M40 38 L18 62', 'M32 50 L32 84', 'M52 24 L80 24', 'M48 46 L84 46', 'M68 46 L68 84 L58 78'],
          ['M38 18 L20 38', 'M40 38 L18 62', 'M32 50 L32 84', 'M52 24 L80 24', 'M48 46 L84 46', 'M68 46 L68 84 L58 78'],
          ['M38 18 L20 38', 'M40 38 L18 62', 'M32 50 L32 84', 'M52 24 L80 24', 'M48 46 L84 46', 'M68 46 L68 84 L58 78']
        )
      ),
      n5('走', 'zǒu', ['奔跑；行走', 'run (ancient); walk'], 'compound', ['土', '止'], '行',
        ['甲骨文画着一个甩开双臂大步疾奔的人形（上），脚下加一只脚掌「止」（下）——古汉语里「走」本义就是“快跑”！', 'Oracle Bone 走 drew a person swinging both arms above a footprint (止) — in classical Chinese, 走 literally meant “run”!'],
        make5Stages(
          ['M50 16 L50 52', 'M26 30 Q50 38 74 26', 'M38 52 L24 72 M62 52 L76 72', 'M50 54 L50 84 M34 68 L34 84 M50 70 L70 70'],
          ['M28 30 L72 30', 'M50 14 L50 48', 'M18 48 L82 48', 'M50 48 L50 78 M50 62 L72 62', 'M34 58 Q28 74 18 84', 'M32 68 Q56 80 84 84'],
          ['M26 30 L74 30', 'M50 14 L50 48', 'M16 48 L84 48', 'M50 48 L50 78 M50 62 L74 62', 'M34 56 Q28 74 18 84', 'M32 68 Q56 80 84 84'],
          ['M26 30 L74 30', 'M50 14 L50 48', 'M16 48 L84 48', 'M50 48 L50 78 M50 62 L74 62', 'M34 56 Q28 74 18 84', 'M32 68 Q56 80 84 84'],
          ['M26 30 L74 30', 'M50 14 L50 48', 'M16 48 L84 48', 'M50 48 L50 78 M50 62 L74 62', 'M34 56 Q28 74 18 84', 'M32 68 Q56 80 84 84']
        )
      ),
      n5('步', 'bù', ['脚步；进步', 'step; pace'], 'compound', ['止', '少'], '行',
        ['甲骨文一前一后画出左右两只脚掌「止」交替迈进，极富行进节奏感！', 'Oracle Bone 步 drew a left and right footprint (止) striding forward one after the other!'],
        make5Stages(
          ['M46 18 L46 44 M32 28 L32 44 M46 30 L64 30 M24 44 L68 44', 'M56 54 L56 82 M42 64 L42 82 M56 66 L74 66 M34 82 L78 82'],
          ['M50 14 L50 44 M50 28 L72 28 M32 24 L32 44 M18 44 L82 44', 'M50 44 L50 72 M32 54 L22 66 M68 54 L78 66', 'M68 56 Q52 74 22 86'],
          ['M50 14 L50 44 M50 28 L72 28 M32 24 L32 44 M18 44 L82 44', 'M50 44 L50 72 M32 54 L22 66 M68 54 L78 66', 'M68 56 Q52 74 22 86'],
          ['M50 14 L50 44 M50 28 L72 28 M32 24 L32 44 M16 44 L84 44', 'M50 44 L50 70 M32 54 L20 68 M68 54 L80 66', 'M68 56 Q52 76 22 86'],
          ['M50 14 L50 44 M50 28 L72 28 M32 24 L32 44 M16 44 L84 44', 'M50 44 L50 70 M32 54 L20 68 M68 54 L80 66', 'M68 56 Q52 76 22 86']
        )
      ),
      n5('来', 'lái', ['到来；原为小麦象形', 'come; originally wheat'], 'pictograph', ['来'], '行',
        ['甲骨文原是一株垂穗小麦的象形（后专门另造「麦」），借作最常用的动词「来（到来）」！', 'Oracle Bone 来 was originally a pictograph of bearded wheat — borrowed early on for the everyday verb “come”!'],
        make5Stages(
          ['M50 16 L50 84', 'M24 34 Q38 42 50 40 Q62 42 76 34', 'M24 58 L50 44 L76 58', 'M28 78 L50 62 L72 78'],
          ['M24 28 L76 28', 'M30 38 L38 48 M70 38 L62 48', 'M18 52 L82 52', 'M50 14 L50 86', 'M50 52 Q34 70 18 82 M50 52 Q66 70 82 82'],
          ['M24 28 L76 28', 'M30 38 L38 48 M70 38 L62 48', 'M18 54 L82 54', 'M50 14 L50 86', 'M50 54 Q34 70 18 82 M50 54 Q66 70 82 82'],
          ['M24 28 L76 28', 'M30 38 L38 48 M70 38 L62 48', 'M16 54 L84 54', 'M50 14 L50 86', 'M50 54 Q34 70 18 82 M50 54 Q66 70 82 82'],
          ['M24 28 L76 28', 'M30 38 L38 48 M70 38 L62 48', 'M16 54 L84 54', 'M50 14 L50 86', 'M50 54 Q34 70 18 82 M50 54 Q66 70 82 82']
        )
      ),
      n5('去', 'qù', ['离开；前往', 'go; depart'], 'compound', ['土', '厶'], '来',
        ['甲骨文上画一个跨步的人形「大」，下画洞口/居处「口」——迈步离开洞居出发，即为「去」。', 'Oracle Bone 去 placed a striding person (大) leaving an opening (口) — literally stepping out to depart.'],
        make5Stages(
          ['M50 16 L50 48', 'M24 32 L76 32', 'M50 38 L32 54 M50 38 L68 54', 'M28 60 L28 80 L72 80 L72 60'],
          ['M26 32 L74 32', 'M50 16 L50 50', 'M18 50 L82 50', 'M48 50 L26 78 L72 74', 'M62 62 L78 82'],
          ['M24 32 L76 32', 'M50 16 L50 52', 'M16 52 L84 52', 'M48 52 L24 80 L72 74', 'M62 62 L78 82'],
          ['M24 32 L76 32', 'M50 16 L50 52', 'M16 52 L84 52', 'M48 52 L24 80 L74 74', 'M62 62 L80 84'],
          ['M24 32 L76 32', 'M50 16 L50 52', 'M16 52 L84 52', 'M48 52 L24 80 L74 74', 'M62 62 L80 84']
        )
      ),
      n5('立', 'lì', ['站立；立志', 'stand; establish'], 'compound', ['亠', '丷', '一'], '行',
        ['甲骨文画着一个正面张臂站立的人「大」，双脚稳稳踩在水平大地「一」上，直观会意「立」。', 'Oracle Bone 立 shows a frontal person (大) standing firmly on the ground line (一).'],
        make5Stages(
          ['M50 18 L50 54', 'M24 38 L76 38', 'M50 54 L34 78 M50 54 L66 78', 'M18 80 L82 80'],
          ['M50 16 L54 28', 'M22 34 L78 34', 'M34 44 L40 74 M66 42 L58 76', 'M16 78 L84 78'],
          ['M48 16 L54 28', 'M20 34 L80 34', 'M34 44 L40 76 M66 42 L58 76', 'M14 80 L86 80'],
          ['M48 16 L54 28', 'M20 34 L80 34', 'M34 44 L40 76 M66 42 L58 76', 'M14 80 L86 80'],
          ['M48 16 L54 28', 'M20 34 L80 34', 'M34 44 L40 76 M66 42 L58 76', 'M14 80 L86 80']
        )
      ),
      n5('见', 'jiàn', ['看见；相见', 'see; meet'], 'compound', ['冂', '儿'], '立',
        ['甲骨文画着一个跪坐的人「儿」，头顶是一只大大的眼睛「目」——睁大双眼专注观看即为「见」！', 'Oracle Bone 见 drew an oversized eye (目) atop a kneeling person (儿) — looking intently to see and meet!'],
        make5Stages(
          ['M24 28 Q50 12 76 28 Q50 44 24 28 Z', 'M48 28 L52 28', 'M44 46 Q40 66 26 82', 'M56 46 L56 76 Q56 84 78 84'],
          ['M30 18 L70 18 L70 54 L30 54 Z', 'M44 54 Q40 72 22 84', 'M56 54 L56 78 Q56 84 80 84 L80 72'],
          ['M28 18 L72 18 L72 56 L28 56 Z', 'M46 42 Q42 70 20 84', 'M56 54 L56 78 Q56 84 82 84 L82 72'],
          ['M28 18 L28 60', 'M28 18 L72 18 L72 60', 'M48 34 Q46 70 18 84', 'M56 56 L56 78 Q56 84 82 84 L82 72'],
          ['M28 18 L28 60', 'M28 18 L72 18 L72 60', 'M48 34 Q46 70 18 84', 'M56 56 L56 78 Q56 84 82 84 L82 72']
        )
      ),
      n5('父', 'fù', ['父亲；长辈', 'father; elder'], 'compound', ['八', '乂'], '立',
        ['甲骨文画着一只右手「又」高高举起石斧，象征上古家族中承担劳作与守护的父辈形象。', 'Oracle Bone 父 showed a right hand raising a stone axe — the ancient household protector and elder.'],
        make5Stages(
          ['M46 16 L46 60', 'M46 26 L68 20', 'M46 58 Q36 70 24 82', 'M46 58 L68 80'],
          ['M36 22 Q28 36 18 46', 'M64 22 Q74 34 82 44', 'M64 42 Q50 68 22 84', 'M36 44 Q54 68 82 84'],
          ['M36 20 Q28 34 18 44', 'M64 20 Q74 34 82 44', 'M64 42 Q50 68 20 84', 'M36 44 Q54 68 82 84'],
          ['M36 18 Q28 34 18 44', 'M64 18 Q74 34 82 44', 'M64 42 Q50 68 18 84', 'M34 44 Q54 68 84 84'],
          ['M36 18 Q28 34 18 44', 'M64 18 Q74 34 82 44', 'M64 42 Q50 68 18 84', 'M34 44 Q54 68 84 84']
        )
      ),
      n5('母', 'mǔ', ['母亲；母语', 'mother; origin'], 'pictograph', ['母'], '父',
        ['甲骨文在跪坐女子「女」的胸前加上两点，质朴描绘哺育生命的母亲形象。', 'Oracle Bone 母 added two nurturing dots to 女 (woman), tenderly portraying a mother.'],
        make5Stages(
          ['M48 18 Q36 46 32 76 L68 76 Q66 44 48 18', 'M42 42 L44 44 M56 42 L58 44', 'M22 50 L78 50'],
          ['M34 22 L28 66 L74 66', 'M34 22 L70 22 Q70 64 62 84 L52 78', 'M46 34 L52 40 M46 54 L52 60', 'M16 48 L84 48'],
          ['M34 22 L26 66 L76 66', 'M34 22 L70 22 Q70 66 62 84 L52 78', 'M46 34 L52 40 M46 54 L52 60', 'M16 48 L84 48'],
          ['M34 22 L26 66 L76 66', 'M34 22 L70 22 Q70 66 62 84 L52 78', 'M46 34 L54 40 M46 54 L54 60', 'M14 48 L86 48'],
          ['M34 22 L26 66 L76 66', 'M34 22 L70 22 Q70 66 62 84 L52 78', 'M46 34 L54 40 M46 54 L54 60', 'M14 48 L86 48']
        )
      ),
      n5('兄', 'xiōng', ['兄长；兄弟', 'elder brother'], 'compound', ['口', '儿'], '父',
        ['甲骨文画着一个跪坐的人「儿」，头顶一张大大的「口」——在宗族中率先开口祈祝、教导弟妹的长兄！', 'Oracle Bone 兄 placed a large mouth (口) over a person (儿) — the elder brother leading family prayers and guidance.'],
        make5Stages(
          ['M32 18 L68 18 L64 42 L36 42 Z', 'M44 46 Q40 66 24 82', 'M56 46 L56 76 Q56 84 78 84'],
          ['M30 18 L70 18 L66 44 L34 44 Z', 'M44 46 Q38 70 20 84', 'M56 46 L56 78 Q56 84 80 84 L80 72'],
          ['M28 18 L72 18 L68 46 L32 46 Z', 'M44 48 Q38 70 20 84', 'M56 48 L56 78 Q56 84 82 84 L82 72'],
          ['M28 18 L72 18 L68 46 L32 46 Z', 'M44 48 Q38 72 18 84', 'M56 48 L56 78 Q56 84 82 84 L82 72'],
          ['M28 18 L72 18 L68 46 L32 46 Z', 'M44 48 Q38 72 18 84', 'M56 48 L56 78 Q56 84 82 84 L82 72']
        )
      ),
      n5('老', 'lǎo', ['长者；敬老', 'elder; old'], 'pictograph', ['耂', '匕'], '父',
        ['甲骨文画着一位头发花白长垂、背脊微驼、柱着拐杖缓缓前行的长者，饱含对年长者的敬意。', 'Oracle Bone 老 tenderly sketched a stooped elder with long hair leaning on a walking cane.'],
        make5Stages(
          ['M36 16 L46 28 M56 16 L48 28', 'M48 28 Q34 44 38 78', 'M52 46 L68 78', 'M68 38 L68 82'],
          ['M26 30 L70 30', 'M50 14 L50 48', 'M16 48 L84 48', 'M72 22 Q48 56 18 76', 'M70 58 L46 68', 'M46 54 L46 78 Q46 84 80 84 L80 72'],
          ['M26 30 L70 30', 'M50 14 L50 48', 'M16 48 L84 48', 'M74 22 Q48 56 16 76', 'M72 58 L46 68', 'M46 54 L46 78 Q46 84 82 84 L82 72'],
          ['M26 30 L70 30', 'M50 14 L50 48', 'M16 48 L84 48', 'M74 22 Q48 56 16 76', 'M72 58 L46 68', 'M46 54 L46 78 Q46 84 82 84 L82 72'],
          ['M26 30 L70 30', 'M50 14 L50 48', 'M16 48 L84 48', 'M74 22 Q48 56 16 76', 'M72 58 L46 68', 'M46 54 L46 78 Q46 84 82 84 L82 72']
        )
      ),
      n5('友', 'yǒu', ['友谊；携手', 'friend; friendly'], 'compound', ['又', '又'], '兄',
        ['甲骨文画出两只同向伸出的右手「又」紧密相握、彼此扶持，温暖诠释真挚友谊。', 'Oracle Bone 友 drew two right hands (又 + 又) reaching together in mutual support — friendship!'],
        make5Stages(
          ['M26 24 Q42 30 56 46', 'M38 18 L48 34 M22 36 L44 44', 'M40 54 Q56 60 72 78', 'M54 48 L64 64 M36 66 L60 74'],
          ['M18 32 L82 32', 'M48 16 Q42 54 18 82', 'M38 48 L72 48 Q58 72 28 84', 'M40 54 Q56 72 82 84'],
          ['M18 32 L82 32', 'M48 16 Q42 56 16 84', 'M38 48 L72 48 Q58 74 28 84', 'M40 54 Q56 74 84 84'],
          ['M16 32 L84 32', 'M48 16 Q42 56 16 84', 'M38 48 L72 48 Q58 74 28 84', 'M40 54 Q56 74 84 84'],
          ['M16 32 L84 32', 'M48 16 Q42 56 16 84', 'M38 48 L72 48 Q58 74 28 84', 'M40 54 Q56 74 84 84']
        )
      ),
    ],
  },

  // 6. Nose, Tongue, Sweetness, Bones & Dreams (6 chars)
  {
    id: 'family-speech-taste',
    rootComponent: '自',
    category: 'human',
    title: bi('鼻舌梦寐 · 自甘骨死', 'Nose, Tongue, Taste & Dreams'),
    subtitle: bi('自、舌、甘、骨、死、梦——由五官感觉与生死眠梦映照古人细腻的生命意识', 'Nose/self, tongue, sweet, bone, mortality & dream in Shang Oracle Bone script'),
    accentColor: '#5B4B8A',
    nodes: [
      n5('自', 'zì', ['鼻子；自己', 'self; originally nose'], 'pictograph', ['自'], null,
        ['甲骨文正面画出一只高挺的鼻子与两侧鼻翼！古人指着自己的鼻子称“我”，由此引申为「自己」「自然」（后另造「鼻」）。', 'Oracle Bone 自 sketched a human nose! Because people point to their own nose to say “me”, it evolved into “self” (自己)!'],
        make5Stages(
          ['M50 16 Q32 34 32 76 L68 76 Q68 34 50 16 Z', 'M34 46 L66 46 M34 62 L66 62'],
          ['M50 14 L42 28', 'M30 28 L70 28 L70 84 L30 84 Z', 'M30 47 L70 47 M30 65 L70 65'],
          ['M50 14 L42 28', 'M28 28 L72 28 L72 84 L28 84 Z', 'M28 47 L72 47 M28 65 L72 65'],
          ['M50 14 L42 28', 'M28 28 L72 28 L72 84 L28 84 Z', 'M28 47 L72 47 M28 65 L72 65'],
          ['M50 14 L42 28', 'M28 28 L72 28 L72 84 L28 84 Z', 'M28 47 L72 47 M28 65 L72 65']
        )
      ),
      n5('舌', 'shé', ['舌头；味觉', 'tongue'], 'pictograph', ['千', '口'], '自',
        ['甲骨文画着一张张开的嘴巴「口」，口中伸出一条分叉吐露的灵活长舌，后上端规整为「千」。', 'Oracle Bone 舌 drew a forked tongue reaching out from an open mouth (口) — root of 甜 (sweet).'],
        make5Stages(
          ['M50 16 L50 52', 'M36 22 L50 32 L64 22', 'M28 52 L72 52 L66 80 L34 80 Z'],
          ['M66 16 Q48 24 28 28', 'M18 46 L82 46', 'M50 24 L50 58', 'M30 58 L70 58 L66 84 L34 84 Z'],
          ['M68 16 Q48 24 26 28', 'M16 46 L84 46', 'M50 24 L50 58', 'M28 58 L72 58 L68 84 L32 84 Z'],
          ['M68 16 Q48 24 26 28', 'M16 46 L84 46', 'M50 24 L50 58', 'M28 58 L72 58 L68 84 L32 84 Z'],
          ['M68 16 Q48 24 26 28', 'M16 46 L84 46', 'M50 24 L50 58', 'M28 58 L72 58 L68 84 L32 84 Z']
        )
      ),
      n5('甘', 'gān', ['甘甜；甜美', 'sweet; willing'], 'ideograph', ['廿', '一'], '舌',
        ['甲骨文在微笑的嘴巴「口」中间点上一短横，表示口中含着甘美食物，是「甜」「香」的构字源头。', 'Oracle Bone 甘 placed a small morsel inside a smiling mouth (口) — picturing sweetness (甜, 香).'],
        make5Stages(
          ['M26 28 Q32 74 50 76 Q68 74 74 28', 'M36 48 L64 48'],
          ['M18 32 L82 32', 'M32 16 L32 82', 'M68 16 L68 82', 'M32 54 L68 54', 'M32 78 L68 78'],
          ['M16 32 L84 32', 'M32 16 L32 84', 'M68 16 L68 84', 'M32 54 L68 54', 'M32 78 L68 78'],
          ['M16 32 L84 32', 'M32 16 L32 84', 'M68 16 L68 84', 'M32 54 L68 54', 'M32 78 L68 78'],
          ['M16 32 L84 32', 'M32 16 L32 84', 'M68 16 L68 84', 'M32 54 L68 54', 'M32 78 L68 78']
        )
      ),
      n5('骨', 'gǔ', ['骨骼；风骨', 'bone; backbone'], 'pictograph', ['冎', '月'], '自',
        ['甲骨文精细画出相连的骨骼关节支架，后下方加肉月旁「⺼」表示血肉包裹之骨，引申出「风骨」「骨气」。', 'Oracle Bone 骨 sketched interlocking skeletal joints; flesh (⺼) was added below — also symbolizing moral backbone (骨气).'],
        make5Stages(
          ['M36 18 L64 18 L60 44 L40 44 Z', 'M48 44 L48 64', 'M34 64 L66 64 M40 64 L32 82 M60 64 L68 82'],
          ['M32 14 L68 14 L68 40 L32 40 Z', 'M50 26 L68 26 M50 26 L50 40', 'M20 42 L80 42 L76 52 M20 42 L18 52', 'M32 54 L68 54 L68 84 L58 80 M32 54 L32 84 M32 66 L68 66 M32 75 L68 75'],
          ['M32 14 L68 14 L68 40 L32 40 Z', 'M48 26 L68 26 M48 26 L48 40', 'M18 42 L82 42 L78 52 M18 42 L16 52', 'M32 52 L68 52 L68 86 L58 80 M32 52 L32 86 M32 64 L68 64 M32 74 L68 74'],
          ['M32 14 L68 14 L68 40 L32 40 Z', 'M48 26 L68 26 M48 26 L48 40', 'M18 42 L82 42 L78 52 M18 42 L16 52', 'M32 52 L68 52 L68 86 L58 80 M32 52 L32 86 M32 64 L68 64 M32 74 L68 74'],
          ['M32 14 L68 14 L68 40 L32 40 Z', 'M48 26 L68 26 M48 26 L48 40', 'M18 42 L82 42 L78 52 M18 42 L16 52', 'M32 52 L68 52 L68 86 L58 80 M32 52 L32 86 M32 64 L68 64 M32 74 L68 74']
        )
      ),
      n5('死', 'sǐ', ['逝去；生死', 'mortality; death'], 'compound', ['歹', '匕'], '骨',
        ['甲骨文画着一个跪坐哀悼的人「匕」守护在残骨「歹」身旁，肃穆表达生离死别之哀思。', 'Oracle Bone 死 showed a kneeling mourner (匕) beside bone remains (歹) — solemn remembrance of mortality.'],
        make5Stages(
          ['M30 22 L30 76 M20 44 L42 44 M24 62 L40 62', 'M68 34 Q54 44 58 66 L78 66'],
          ['M18 22 L82 22', 'M38 22 Q30 46 18 62', 'M32 42 L50 42 Q42 68 20 84', 'M28 54 L40 62', 'M82 40 L58 54', 'M58 26 L58 76 Q58 84 82 84 L82 72'],
          ['M16 22 L84 22', 'M38 22 Q30 48 18 62', 'M32 42 L50 42 Q40 70 18 84', 'M28 54 L40 62', 'M82 40 L58 54', 'M58 26 L58 76 Q58 84 84 84 L84 72'],
          ['M16 22 L84 22', 'M38 22 Q30 48 18 62', 'M32 42 L50 42 Q40 70 18 84', 'M28 54 L40 62', 'M82 40 L58 54', 'M58 26 L58 76 Q58 84 84 84 L84 72'],
          ['M16 22 L84 22', 'M38 22 Q30 48 18 62', 'M32 42 L50 42 Q40 70 18 84', 'M28 54 L40 62', 'M82 40 L58 54', 'M58 26 L58 76 Q58 84 84 84 L84 72']
        )
      ),
      n5('梦', 'mèng', ['梦想；美梦', 'dream; vision'], 'compound', ['林', '夕'], '自',
        ['甲骨文画着一个躺在木床「爿」上、夜晚在月光「夕」下抬手遮眼入睡的人，现代楷书简作「林 + 夕」。', 'Oracle Bone 梦 sketched a sleeper on a wooden bed shielding sleepy eyes under the evening moon (夕).'],
        make5Stages(
          ['M24 20 L24 80 M14 36 L24 36 M14 64 L24 64', 'M52 24 Q64 24 64 42 Q64 56 52 56', 'M68 20 Q56 36 52 52', 'M56 62 Q40 72 48 84'],
          ['M18 32 L46 32 M32 16 L32 50 M32 32 L18 46 M32 32 L44 44', 'M54 32 L82 32 M68 16 L68 50 M68 32 L54 46 M68 32 L82 46', 'M48 52 Q36 66 22 76', 'M42 62 L70 62 Q54 78 24 88', 'M38 72 L52 78'],
          ['M18 30 L46 30 M32 16 L32 48 M32 30 L18 44 M32 30 L44 42', 'M54 30 L82 30 M68 16 L68 48 M68 30 L54 44 M68 30 L82 44', 'M48 50 Q36 64 22 74', 'M42 60 L70 60 Q54 78 24 86', 'M38 70 L54 78'],
          ['M16 30 L46 30 M32 16 L32 48 M32 30 L16 44 M32 30 L44 42', 'M54 30 L84 30 M68 16 L68 48 M68 30 L54 44 M68 30 L84 44', 'M48 50 Q36 64 22 74', 'M42 60 L72 60 Q54 78 24 86', 'M38 70 L54 78'],
          ['M16 30 L46 30 M32 16 L32 48 M32 30 L16 44 M32 30 L44 42', 'M54 30 L84 30 M68 16 L68 48 M68 30 L54 44 M68 30 L84 44', 'M48 50 Q36 64 22 74', 'M42 60 L72 60 Q54 78 24 86', 'M38 70 L54 78']
        )
      ),
    ],
  },
];
