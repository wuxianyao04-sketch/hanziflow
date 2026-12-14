// 47 Authentic 5-Stage Shang Oracle Bone Evolutions — Set E (Body/Fauna, Actions & Exchange)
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

export const ORACLE_FAMILIES_E = [
  // 1. Body, Fauna & Health in Shang Oracle (11 chars)
  {
    id: 'family-oracle-body-fauna',
    rootComponent: '面',
    category: 'body',
    title: bi('殷商形体灵禽 · 面齿凤疾', 'Shang Body & Fauna · Face, Teeth, Phoenix & Illness'),
    subtitle: bi('面、齿、肉、爪、尾、皮、毛、角、凤、疾、病——殷墟甲骨中直白逼真的五官、兽形与疾疫卜辞', 'Face, teeth, flesh, claws, feathers, horns, phoenix & illness inscribed on Shang oracle bones'),
    accentColor: '#7A4B2A',
    nodes: [
      n5('面', 'miàn', ['脸面；面容', 'face; surface; noodles'], 'pictograph', ['面'], null,
        ['甲骨文在圆润脸庞轮廓中央绘出一只大大的眼睛「目」，一望即知人的「颜面」。', 'Shang Oracle Bone places a clear eye (目) right inside the outline of a human head — immediately recognizable as a face.'],
        make5Ancient('面',
          ['M24 22 L76 22 L72 78 L28 78 Z', 'M34 46 Q50 32 66 46 Q50 60 34 46 Z', 'M50 42 L50 50'],
          ['M18 20 L82 20 M50 20 L44 36', 'M22 36 L78 36 L76 82 L24 82 Z', 'M40 36 L40 82 M60 36 L60 82 M40 52 L60 52 M40 66 L60 66'],
          ['M16 20 L84 20 M50 20 L44 36', 'M22 36 L78 36 L76 84 L24 84 Z', 'M40 36 L40 84 M60 36 L60 84 M40 52 L60 52 M40 66 L60 66']
        )
      ),
      n5('齿', 'chǐ', ['牙齿；齿轮', 'tooth; age; gear'], 'pictograph', ['止', '人'], '面',
        ['甲骨文绘张开的「口」中上下排列着两排尖尖门牙，金文小篆在上方加「止」表声而成「齒」。', 'Shang Oracle Bone draws an open mouth displaying upper and lower rows of teeth; Bronze & Seal added phonetic 止 above.'],
        make5Ancient('齿',
          ['M24 28 L76 28 L76 74 L24 74 Z', 'M34 28 L42 46 L50 28 L58 46 L66 28', 'M34 74 L42 56 L50 74 L58 56 L66 74'],
          ['M50 14 L50 36 M50 24 L68 24 M34 22 L34 36 M20 36 L80 36', 'M26 42 L26 84 L74 84 L74 42 M38 48 L32 62 M46 48 L52 62 M62 48 L56 62 M38 66 L32 78 M62 66 L56 78'],
          ['M50 14 L50 36 M50 24 L68 24 M34 22 L34 36 M18 36 L82 36', 'M24 42 L24 86 L76 86 L76 42 M38 48 L32 62 M46 48 L52 62 M62 48 L56 62 M38 66 L32 78 M62 66 L56 78'],
          { trad: '齒' }
        )
      ),
      n5('肉', 'ròu', ['鲜肉；骨肉', 'meat; flesh'], 'pictograph', ['冂', '人'], '面',
        ['甲骨文象切下的一整块厚实兽肉，中央带肌理斜纹，作偏旁时往往变形为月肉旁「月」。', 'Shang Oracle Bone depicts a thick cut of meat with marbled sinew lines — often turning into radical 月 in compound characters.'],
        make5Ancient('肉',
          ['M30 22 Q50 14 70 22 Q74 54 68 82 Q50 86 32 82 Q26 54 30 22 Z', 'M34 42 L66 36', 'M34 62 L66 56'],
          ['M22 24 L78 24 L78 84 L68 78 M22 24 L22 84', 'M50 16 Q46 42 28 54 M50 40 L68 54', 'M50 46 Q46 68 28 78 M50 64 L68 78'],
          ['M22 22 L78 22 L78 86 L68 78 M22 22 L22 86', 'M50 14 Q46 40 28 54 M50 40 L70 54', 'M50 46 Q46 68 28 80 M50 64 L70 80']
        )
      ),
      n5('爪', 'zhǎo', ['鹰爪；抓握', 'claw; talon; paw'], 'pictograph', ['爪'], '肉',
        ['甲骨文绘一只掌心朝下、五指张开抓物的手爪，作为「采、受、争」等众多动作字的顶部件「爫」。', 'Shang Oracle Bone draws a downward-grasping hand or talon — forming the grasping top component 爫 in 采, 受, and 爱.'],
        make5Ancient('爪',
          ['M50 18 L50 82', 'M50 28 Q32 46 24 74', 'M50 28 Q68 46 76 74'],
          ['M72 16 Q48 24 28 28', 'M28 28 Q26 62 16 84', 'M48 28 L48 86', 'M58 28 Q68 62 84 84'],
          ['M74 16 Q48 24 26 28', 'M26 28 Q24 64 14 86', 'M48 28 L48 88', 'M58 28 Q68 64 86 86']
        )
      ),
      n5('尾', 'wěi', ['尾巴；末尾', 'tail; end'], 'compound', ['尸', '毛'], '爪',
        ['甲骨文绘人或兽的身躯「尸」后方垂挂着一束蓬松长「毛」，直观描绘「尾巴」，引申为末尾。', 'Shang Oracle Bone draws a body (尸) trailing a tuft of hair (毛) behind — tail, and by extension the end.'],
        make5Ancient('尾',
          ['M36 18 L54 18 L54 44 L36 44 M36 18 Q36 56 26 80', 'M50 48 Q64 60 76 82 M42 58 Q56 70 68 84 M58 46 Q72 56 80 72'],
          ['M26 18 L76 18 L72 34 L26 34 M26 18 Q26 62 16 84', 'M68 40 Q52 46 36 48 M34 58 L74 54 M30 70 L80 66 M54 44 L54 80 Q54 86 84 86'],
          ['M26 16 L76 16 L72 34 L26 34 M26 16 Q26 64 14 86', 'M70 40 Q52 46 36 48 M34 58 L76 54 M30 70 L82 66 M54 44 L54 80 Q54 86 86 86']
        )
      ),
      n5('皮', 'pí', ['兽皮；皮肤', 'hide; skin; bark'], 'compound', ['皮'], '肉',
        ['甲骨文绘右手「又」手持工具正从兽体上剥下整张兽皮，本义剥皮与毛皮，引申为皮肤与果皮。', 'Shang Oracle Bone shows a hand (又) peeling a hide cleanly off an animal — originally skinning, then leather, skin, and peel.'],
        make5Ancient('皮',
          ['M34 18 L34 78 M34 26 Q56 20 68 38', 'M48 44 L76 44 L44 82 M50 50 L80 82'],
          ['M28 28 L76 28 L68 42 M28 28 Q28 62 16 84 M52 14 L52 50', 'M36 52 L72 52 Q62 72 32 84 M40 56 Q58 74 84 84'],
          ['M26 26 L78 26 L68 42 M26 26 Q26 64 14 86 M52 14 L52 50', 'M36 52 L74 52 Q62 74 30 86 M40 56 Q58 76 86 86']
        )
      ),
      n5('毛', 'máo', ['羽毛；毛笔', 'hair; fur; feather'], 'pictograph', ['毛'], '皮',
        ['甲骨文象一根轻盈卷曲、分出纤细茸丝的鸟兽之毛，后来成为毛笔与织物的重要意象。', 'Shang Oracle Bone depicts a curving tuft of animal fur or soft feather — later essential to the writing brush (毛笔).'],
        make5Ancient('毛',
          ['M62 18 Q44 30 28 34', 'M24 50 L72 44', 'M20 68 L78 60', 'M48 26 L48 78 Q48 86 82 84'],
          ['M68 16 Q48 24 28 28', 'M24 46 L74 42', 'M18 64 L82 58', 'M48 24 L48 80 Q48 86 84 84 L84 72'],
          ['M70 16 Q48 24 26 28', 'M22 46 L76 42', 'M16 64 L84 58', 'M48 24 L48 80 Q48 86 86 84 L86 72']
        )
      ),
      n5('角', 'jiǎo', ['牛角；号角', 'horn; corner; angle'], 'pictograph', ['⺈', '用'], '皮',
        ['甲骨文绘一只弯尖上翘、带着生长横纹的牛羊犄角，由尖角之形引申出角落与角度。', 'Shang Oracle Bone draws a curved, tapering animal horn scored with growth ridges — extending to corners and angles.'],
        make5Ancient('角',
          ['M50 14 Q30 36 32 76 L68 76 Q70 36 50 14 Z', 'M36 42 L64 42 M34 58 L66 58'],
          ['M46 14 L30 32 M42 22 L66 22 L54 36', 'M28 36 L72 36 L72 86 L62 80 M28 36 Q28 68 18 86 M50 36 L50 72 M28 52 L72 52 M28 68 L72 68'],
          ['M46 12 L28 32 M42 20 L68 20 L54 36', 'M28 36 L74 36 L74 86 L62 80 M28 36 Q28 68 16 86 M50 36 L50 72 M28 52 L74 52 M28 68 L74 68']
        )
      ),
      n5('凤', 'fèng', ['凤凰；龙凤', 'phoenix'], 'pictograph', ['几', '又'], '毛',
        ['甲骨文绘头顶华丽羽冠、尾羽长垂的瑞鸟凤凰，商代卜辞借作「风」（凤飞则生大风），成为龙凤呈祥的祥瑞图腾。', 'Shang Oracle Bone draws a majestic crested bird with sweeping tail plumes — originally also loaned for wind (风), China’s auspicious phoenix.'],
        make5Ancient('凤',
          ['M44 14 L52 24 L62 14', 'M34 28 Q52 20 64 36 Q66 56 44 62 Q30 56 34 28 Z', 'M56 58 Q74 70 80 86 M44 62 L38 82 M52 62 L58 82'],
          ['M26 20 L76 20 L74 82 Q80 88 86 82 M26 20 Q26 66 16 84', 'M38 30 L64 30 L60 54 L38 54 M38 42 L60 42 M38 64 L66 64 L62 78', 'M34 78 L70 78'],
          ['M24 18 L76 18 L74 82 Q80 88 86 82 M24 18 Q24 66 14 86', 'M36 28 L64 28 L60 54 L36 54 M36 41 L60 41 M36 64 L68 64 L62 78', 'M34 78 L70 78'],
          { trad: '鳳' }
        )
      ),
      n5('疾', 'jí', ['疾病；迅疾', 'illness; swift'], 'compound', ['疒', '矢'], '面',
        ['甲骨文绘一人「大」腋下中了一支飞箭「矢」，本义受箭伤而病，又因箭飞极快引申为「迅疾」。', 'Shang Oracle Bone depicts a person struck in the side by a flying arrow (矢) — meaning sudden wound/illness, and swiftness like an arrow.'],
        make5Ancient('疾',
          ['M42 22 L42 60 M28 38 L56 38 M42 60 L30 82 M42 60 L54 82', 'M58 42 L80 42 M66 34 L58 42 L66 50'],
          ['M50 14 L54 20 M24 24 L82 24 M26 24 Q24 62 16 84 M14 38 L22 46 M14 64 L24 56', 'M46 32 L36 48 M42 42 L74 42 M34 60 L82 60 M56 42 Q52 72 34 86 M56 60 L82 86'],
          ['M50 12 L54 20 M24 22 L84 22 M26 22 Q24 64 14 86 M14 38 L22 46 M14 64 L24 56', 'M46 32 L36 48 M42 42 L76 42 M34 60 L84 60 M56 42 Q52 74 32 86 M56 60 L84 86']
        )
      ),
      n5('病', 'bìng', ['生病；重病', 'illness; disease'], 'phono-semantic', ['疒', '丙'], '疾',
        ['甲骨文绘人躺卧在竖立木床「爿」上且身旁点点虚汗，后定型为病字头「疒」加「丙」声，指重病卧床。', 'Shang Oracle Bone shows a feverish person sweating on a bed (爿), standardized as sickbed (疒) + phonetic 丙.'],
        make5Ancient('病',
          ['M30 18 L30 82 M20 30 L30 38 M20 68 L30 60', 'M56 22 L56 78 M46 42 L68 42 M74 34 L78 40 M74 52 L78 58'],
          ['M50 14 L54 20 M24 24 L82 24 M26 24 Q24 62 16 84 M14 38 L22 46 M14 64 L24 56', 'M38 36 L78 36 M40 50 L78 50 L78 84 M40 50 L40 84 M58 36 Q56 66 44 76 M58 60 L74 74'],
          ['M50 12 L54 20 M24 22 L84 22 M26 22 Q24 64 14 86 M14 38 L22 46 M14 64 L24 56', 'M36 36 L80 36 M38 50 L78 50 L78 86 M38 50 L38 86 M58 36 Q56 66 44 76 M58 60 L74 74']
        )
      ),
    ],
  },

  // 2. Human Motion, Posture & Combat in Shang Oracle (20 chars)
  {
    id: 'family-oracle-motion-acts',
    rootComponent: '坐',
    category: 'body',
    title: bi('殷商行止征伐 · 坐奔涉伐', 'Shang Motion & Valor · Sitting, Wading & Battle'),
    subtitle: bi('坐、卧、奔、追、逐、归、至、入、比、并、反、及、涉、降、登、伐、战、射、执、启——商代甲骨中最生动的动态动词', 'Sitting, running, chasing, wading, climbing, archery & battle vividly captured in Shang Oracle Bone'),
    accentColor: '#A83324',
    nodes: [
      n5('坐', 'zuò', ['坐下；席地而坐', 'sit; take a seat'], 'compound', ['人', '人', '土'], null,
        ['甲骨文绘两个人面对面跪坐在大地「土」上促膝交谈，古人席地而坐的礼仪跃然骨上。', 'Shang Oracle Bone depicts two people kneeling face-to-face upon the earth (土) — ancient China’s floor-mat seating posture.'],
        make5Ancient('坐',
          ['M36 22 Q26 42 36 58 M36 44 L44 56', 'M64 22 Q74 42 64 58 M64 44 L56 56', 'M22 76 L78 76 M50 56 L50 76'],
          ['M36 22 Q28 42 18 54 M32 42 L44 52', 'M68 22 Q60 42 52 54 M66 42 L82 54', 'M26 66 L74 66 M50 18 L50 82 M18 82 L82 82'],
          ['M36 20 Q28 42 16 54 M32 42 L44 52', 'M68 20 Q60 42 52 54 M66 42 L84 54', 'M24 66 L76 66 M50 16 L50 84 M16 84 L84 84']
        )
      ),
      n5('卧', 'wò', ['躺卧；卧室', 'lie down; recline'], 'compound', ['臣', '卜'], '坐',
        ['甲骨文绘一人俯身伏案而卧、眼目「臣」低垂闭目休憩，形象刻画躺卧小憩之态。', 'Shang Oracle Bone shows a reclining figure with a lowered eye (臣) resting — literally lying down to rest.'],
        make5Ancient('卧',
          ['M22 30 Q36 20 50 30 Q36 42 22 30 Z M36 26 L36 34', 'M48 56 Q62 46 78 58 L70 76 L46 76'],
          ['M20 22 L48 22 M20 22 L20 82 L48 82 M34 22 L34 40 M20 40 L46 40 L46 60 L20 60 M34 60 L34 82', 'M68 18 Q62 56 46 84 M62 48 L84 84'],
          ['M18 20 L48 20 M18 20 L18 84 L48 84 M34 20 L34 40 M18 40 L46 40 L46 60 L18 60 M34 60 L34 84', 'M68 16 L68 86 M68 46 L86 60']
        )
      ),
      n5('奔', 'bēn', ['奔跑；飞奔', 'run fast; gallop; rush'], 'compound', ['大', '卉'], '坐',
        ['甲骨文上为甩臂跨步的人「大」，下为三只交替疾驰的脚掌「止」，三足生风，动感爆棚！', 'Shang Oracle Bone shows a striding runner (大) propelled by three racing footprints (止) beneath — pure kinetic energy!'],
        make5Ancient('奔',
          ['M50 14 L50 44 M24 30 L76 30 M50 44 L34 54 M50 44 L66 54', 'M50 56 L50 70 M40 66 L60 66', 'M28 70 L28 84 M18 80 L38 80', 'M72 70 L72 84 M62 80 L82 80'],
          ['M22 28 L78 28 M50 14 Q44 40 18 50 M54 28 L82 48', 'M30 54 L70 54 M50 44 L50 64', 'M18 70 L82 70 M36 60 Q34 78 24 86 M66 60 L66 86'],
          ['M20 28 L80 28 M50 14 Q44 40 16 50 M54 28 L84 48', 'M28 54 L72 54 M50 44 L50 64', 'M16 70 L84 70 M36 60 Q34 80 22 86 M66 60 L66 88']
        )
      ),
      n5('追', 'zhuī', ['追赶；追求', 'chase; pursue; trace'], 'compound', ['辶', '𠂤'], '奔',
        ['甲骨文绘脚印「止」紧追敌军驻垒「师/𠂤」，本义军事追击，引申为追求理想。', 'Shang Oracle Bone shows a footstep (止) racing after an army mound (𠂤) — military pursuit, later pursuing one’s dreams.'],
        make5Ancient('追',
          ['M56 18 L56 64 M56 22 Q74 26 72 36 Q68 44 56 44 M56 46 Q74 50 72 60 L56 60', 'M28 46 L28 78 M16 62 L28 62 M40 54 L40 78 M18 78 L46 78'],
          ['M20 20 L28 30 M16 48 L28 48 L24 72 M14 78 Q46 84 86 84', 'M62 14 L52 24 M46 24 L46 74 M46 26 L76 26 L76 44 L46 44 M46 54 L78 54 L78 72 L46 72'],
          ['M20 20 L28 30 M16 48 L28 48 L24 72 M14 78 Q46 84 86 84', 'M62 14 L52 24 M46 24 L46 76 M46 26 L76 26 L76 44 L46 44 M46 54 L78 54 L78 72 L46 72']
        )
      ),
      n5('逐', 'zhú', ['追逐；角逐', 'pursue; chase; compete'], 'compound', ['辶', '豕'], '追',
        ['甲骨文绘一只迈步的脚印「止」紧追前方奔逃的野猪「豕」，直白还原商代围猎追逐场景。', 'Shang Oracle Bone shows a hunter’s footprint (止) chasing a fleeing wild boar (豕) — vivid Shang royal hunting!'],
        make5Ancient('逐',
          ['M36 22 L70 22 M52 22 Q56 42 52 56 M40 34 L52 34 M40 46 L52 46 M66 32 L54 44 M54 44 L72 56', 'M32 62 L32 82 M20 72 L32 72 M44 68 L44 82 M22 82 L50 82'],
          ['M20 20 L28 30 M16 48 L28 48 L24 72 M14 78 Q46 84 86 84', 'M44 24 L80 24 M62 24 L42 40 M54 34 Q68 54 64 78 L54 72 M58 44 L42 60 M62 54 L42 74 M82 36 L68 48 M66 52 L84 74'],
          ['M20 20 L28 30 M16 48 L28 48 L24 72 M14 78 Q46 84 86 84', 'M42 22 L82 22 M62 22 L42 40 M54 34 Q68 54 64 78 L54 72 M58 44 L42 60 M62 54 L42 74 M82 36 L68 48 M66 52 L84 74']
        )
      ),
      n5('归', 'guī', ['归来；回归', 'return home; belong to'], 'compound', ['刂', '彐'], '追',
        ['甲骨文由脚步「止」与女子出嫁所持之「帚」（或营垒「垖」）会意，本义出嫁与返家归来。', 'Shang Oracle Bone combines footstep (止) with a broom/hearth emblem (帚) — returning home where the hearth belongs.'],
        make5Ancient('归',
          ['M30 20 L30 56 M18 38 L30 38 M42 30 L42 56 M18 56 L46 56', 'M64 16 L64 78 M50 32 L78 32 M48 54 L80 54'],
          ['M26 20 L26 82 M26 26 L40 26 L40 44 L26 44 M26 52 L40 52 L40 72 L26 72', 'M52 22 L82 22 L80 42 L52 42 M48 32 L84 32 M50 52 L84 52 M54 62 L80 62 L80 82 M67 52 L67 86'],
          ['M26 18 L26 84 M26 24 L40 24 L40 44 L26 44 M26 52 L40 52 L40 74 L26 74', 'M52 20 L82 20 L80 42 L52 42 M48 32 L86 32 M50 52 L86 52 M54 62 L80 62 L80 84 M67 52 L67 88'],
          { trad: '歸' }
        )
      ),
      n5('至', 'zhì', ['到达；冬至', 'arrive; reach; solstice'], 'ideograph', ['一', '厶', '土'], '归',
        ['甲骨文绘一支利箭从高空倒射直插大地「一」，箭矢落地即为「到达」，亦名夏至、冬至节气。', 'Shang Oracle Bone shows an arrow plunging straight down into the ground (一) — reaching one’s destination (and the solstices).'],
        make5Ancient('至',
          ['M50 16 L50 74', 'M36 52 L50 74 L64 52', 'M38 22 L50 32 L62 22', 'M20 82 L80 82'],
          ['M22 20 L78 20', 'M48 20 L26 44 L72 40 M62 32 L78 46', 'M28 62 L72 62 M50 44 L50 82 M18 82 L82 82'],
          ['M20 20 L80 20', 'M48 20 L24 44 L74 40 M62 32 L80 48', 'M26 62 L74 62 M50 44 L50 84 M16 84 L84 84']
        )
      ),
      n5('入', 'rù', ['进入；入口', 'enter; go into'], 'pictograph', ['入'], '至',
        ['甲骨文绘作上尖下阔的楔子或帐幕入口之形，尖端深入内部，与「出」构成最基础的进出对字。', 'Shang Oracle Bone draws a pointed wedge or tent entrance — entering inward, paired opposite 出 (exit).'],
        make5Ancient('入',
          ['M50 20 L26 80', 'M50 20 L74 80'],
          ['M44 22 Q52 48 80 82', 'M52 44 Q38 66 20 82'],
          ['M40 20 Q52 46 84 84', 'M50 42 Q36 66 16 84']
        )
      ),
      n5('比', 'bǐ', ['并肩；比较', 'side by side; compare'], 'compound', ['匕', '匕'], '坐',
        ['甲骨文绘两个朝同一方向并肩站立的人形，本义亲密并列，两人并立自然可见高下，遂生「比较」。', 'Shang Oracle Bone draws two people standing shoulder-to-shoulder facing the same way — closeness naturally leading to comparison.'],
        make5Ancient('比',
          ['M34 22 Q28 46 28 78 M28 48 L44 48', 'M64 22 Q58 46 58 78 M58 48 L74 48'],
          ['M22 46 L44 46 M22 22 L22 82 L46 72', 'M54 20 L54 78 Q54 84 82 84 L82 72 M80 34 L54 50'],
          ['M22 46 L46 46 M22 20 L22 82 L48 72', 'M54 18 L54 78 Q54 84 84 84 L84 72 M82 32 L54 50']
        )
      ),
      n5('并', 'bìng', ['合并；并行', 'merge; combine; side by side'], 'compound', ['丷', '开'], '比',
        ['甲骨文绘两个并立的大人「大」以横杠紧紧相连，形象呈现合并、并肩同行之意。', 'Shang Oracle Bone links two standing people (大) together with horizontal bars — uniting side by side.'],
        make5Ancient('并',
          ['M36 18 L36 78 M20 34 L52 34 M36 56 L22 78 M36 56 L48 78', 'M64 18 L64 78 M48 34 L80 34 M64 56 L52 78 M64 56 L78 78', 'M26 52 L74 52'],
          ['M34 16 L42 28 M66 16 L58 28', 'M24 36 L76 36 M18 58 L82 58 M40 36 Q38 72 24 86 M62 36 L62 86'],
          ['M34 14 L42 28 M66 14 L58 28', 'M22 36 L78 36 M16 58 L84 58 M40 36 Q38 74 22 86 M62 36 L62 88']
        )
      ),
      n5('反', 'fǎn', ['翻覆；返回', 'turn over; opposite; return'], 'compound', ['厂', '又'], '比',
        ['甲骨文绘一只手「又」抓攀陡峭山崖「厂」或翻转手掌，本义翻转、折返，引申为相反。', 'Shang Oracle Bone shows a hand (又) scaling/turning beneath a steep cliff (厂) — turning over, reversing, and returning.'],
        make5Ancient('反',
          ['M28 20 L74 20 M28 20 Q26 58 20 82', 'M42 44 L72 44 L40 80 M46 48 L78 80'],
          ['M26 22 L78 22 M28 22 Q26 60 16 84', 'M36 44 L74 44 Q62 70 30 84 M40 48 Q58 72 84 84'],
          ['M24 20 L80 20 M26 20 Q24 62 14 86', 'M34 44 L76 44 Q62 72 28 86 M38 48 Q58 74 86 86']
        )
      ),
      n5('及', 'jí', ['追及；以及', 'catch up; reach; and'], 'compound', ['丿', '乃'], '反',
        ['甲骨文极为传神：前方一人「人」迈步前行，后方一只大手「又」恰好伸手抓住了他的衣襟，本义赶上、触及。', 'Shang Oracle Bone is delightfully clear: a hand (又) reaching from behind to catch a walking person (人) — catching up and reaching.'],
        make5Ancient('及',
          ['M46 16 Q36 46 28 78 M42 46 L54 78', 'M52 44 L78 44 L54 78 M60 52 L80 80'],
          ['M42 20 Q36 58 18 84', 'M30 22 L70 22 L56 46 L76 46 Q62 72 32 84 M44 48 L84 84'],
          ['M42 18 Q36 60 16 86', 'M28 20 L72 20 L56 46 L78 46 Q62 74 30 86 M44 48 L86 86']
        )
      ),
      n5('涉', 'shè', ['跋涉；交涉', 'wade across; involve'], 'compound', ['氵', '步'], '追',
        ['甲骨文中间是一条蜿蜒流淌的河流「水」，河流左右两岸各印着一只前行的脚印「止」，徒步渡水即为「涉」。', 'Shang Oracle Bone draws a winding stream (水) flanked by two footprints (止) stepping across — wading through a river on foot.'],
        make5Ancient('涉',
          ['M50 14 Q42 48 52 84', 'M26 28 L26 50 M16 40 L26 40 M36 34 L36 50 M18 50 L38 50', 'M72 48 L72 72 M62 60 L72 60 M82 54 L82 72 M64 72 L84 72'],
          ['M22 20 Q16 38 24 54 Q30 68 18 84', 'M64 16 L64 46 M64 30 L80 30 M50 26 L50 46 M40 46 L86 46 M64 46 L64 72 M52 54 L40 68 M78 58 Q64 78 38 86'],
          ['M20 20 Q16 38 22 54 Q28 68 18 84', 'M64 14 L64 46 M64 30 L82 30 M50 26 L50 46 M38 46 L86 46 M64 46 L64 72 M52 54 L40 68 M80 58 Q64 78 36 86']
        )
      ),
      n5('降', 'jiàng', ['下降；降雨', 'descend; drop; surrender'], 'compound', ['阝', '夅'], '涉',
        ['甲骨文左为拾级而下的山崖台阶「阜」，右为两只脚尖朝下的脚印：顺山阶一步步往下走即为「降」。', 'Shang Oracle Bone shows terraced hillside steps (阜) beside two downward-pointing footprints — stepping down from high ground.'],
        make5Ancient('降',
          ['M28 18 L28 84 M28 24 L42 24 M28 42 L42 42 M28 60 L42 60 M28 78 L42 78', 'M64 20 L52 38 L78 38 M64 24 L64 44', 'M64 52 L52 70 L78 70 M64 56 L64 82'],
          ['M22 20 L22 84 M22 24 L36 24 L28 46 Q38 58 34 70 L22 68', 'M56 16 L44 34 L76 34 L42 52 M52 28 L84 52', 'M48 62 L80 62 M44 74 L84 74 M66 52 L66 86 M52 62 L50 74'],
          ['M22 18 L22 86 M22 22 L36 22 L28 46 Q38 58 34 70 L22 68', 'M56 14 L44 34 L78 34 L42 52 M52 26 L86 52', 'M48 62 L80 62 M42 74 L86 74 M66 52 L66 88 M52 62 L50 74']
        )
      ),
      n5('登', 'dēng', ['登高；五谷丰登', 'ascend; climb; harvest'], 'compound', ['癶', '豆'], '降',
        ['甲骨文绘双手捧起高足礼器「豆」（或双足向上迈步），本义攀登上升，又因祭献新谷引申为“五谷丰登”。', 'Shang Oracle Bone shows twin ascending feet (癶) above a ceremonial footed dish (豆) — climbing upward and offering a bountiful harvest.'],
        make5Ancient('登',
          ['M36 18 L24 38 M44 26 L32 38', 'M64 18 L76 38 M56 26 L68 38', 'M32 46 L68 46 M34 52 L66 52 L62 70 L38 70 Z M50 70 L50 84 M26 84 L74 84'],
          ['M28 18 L46 18 Q36 38 16 50 M26 28 L34 34', 'M54 18 L84 50 M72 18 L60 28 M82 28 L68 36', 'M34 42 L66 42 M34 52 L66 52 L64 68 L36 68 Z M38 70 L44 82 M62 70 L56 82 M20 84 L80 84'],
          ['M26 16 L46 16 Q36 38 14 50 M24 28 L34 34', 'M54 16 L86 50 M74 16 L60 28 M84 28 L68 36', 'M32 42 L68 42 M34 52 L66 52 L64 68 L36 68 Z M38 70 L44 82 M62 70 L56 82 M18 84 L82 84']
        )
      ),
      n5('伐', 'fá', ['征伐；砍伐', 'attack; fell timber'], 'compound', ['亻', '戈'], '降',
        ['甲骨文惊心动魄：一柄锋利长柄青铜「戈」架在人「亻」的颈项上，殷墟卜辞高频用以记录军事征伐。', 'Shang Oracle Bone places a sharp bronze halberd (戈) right across a person’s neck (亻) — military campaigns and cutting timber.'],
        make5Ancient('伐',
          ['M34 22 Q28 48 28 80 M30 44 L44 58', 'M26 36 L76 36 M62 16 L62 84 M76 36 L72 48'],
          ['M34 18 Q24 46 14 60 M26 42 L26 84', 'M42 46 L84 36 M58 16 Q66 60 84 84 M78 48 Q66 72 48 84 M70 20 L78 28'],
          ['M34 16 Q24 46 14 60 M26 40 L26 86', 'M40 46 L86 36 M58 14 Q66 60 86 86 M80 48 Q66 74 46 86 M70 18 L78 28']
        )
      ),
      n5('战', 'zhàn', ['战斗；兵法', 'battle; war; fight'], 'phono-semantic', ['占', '戈'], '伐',
        ['甲骨文「戰」左为带有丫杈的捕猎/作战器械「单」，右为长柄「戈」，两兵相交激战正酣。', 'Shang Oracle Bone 戰 combines a forked weapon/shield (單) with a halberd (戈) — clashing arms in battle.'],
        make5Ancient('战',
          ['M22 20 L34 32 L46 20 M34 32 L34 78 M20 52 L48 52', 'M52 38 L84 34 M68 16 Q72 60 84 84 M82 48 L60 76'],
          ['M20 20 L32 20 L32 30 L20 30 Z M36 20 L48 20 L48 30 L36 30 Z M22 36 L46 36 L46 58 L22 58 Z M16 68 L52 68 M34 36 L34 84', 'M52 42 L84 36 M66 16 Q72 60 84 84 M80 48 Q68 72 52 84'],
          ['M18 18 L32 18 L32 30 L18 30 Z M36 18 L48 18 L48 30 L36 30 Z M20 36 L46 36 L46 58 L20 58 Z M14 68 L52 68 M34 36 L34 86', 'M52 42 L86 36 M66 14 Q72 60 86 86 M82 48 Q68 74 50 86'],
          { trad: '戰' }
        )
      ),
      n5('射', 'shè', ['射箭；君子六艺', 'shoot an arrow; archery'], 'compound', ['身', '寸'], '伐',
        ['甲骨文是一幅完整的射箭图：弯弓搭箭、蓄势待发！金文小篆误将弓箭讹变为「身」旁加手「寸」。', 'Shang Oracle Bone draws a taut bow nocked with an arrow ready to fire! Later Seal stylized the bow into 身 + hand 寸.'],
        make5Ancient('射',
          ['M36 18 Q18 50 36 82', 'M36 18 L36 82', 'M20 50 L82 50 M70 40 L82 50 L70 60'],
          ['M36 16 Q22 46 36 74 M22 46 L52 46', 'M62 32 L84 32 M74 18 L74 84 L62 78 M56 48 L66 56'],
          ['M34 14 L26 22 M24 22 L44 22 L44 84 L34 78 M24 22 L24 62 M24 36 L44 36 M24 48 L44 48 M14 66 L50 52 M48 44 Q34 68 14 82', 'M54 38 L86 38 M74 16 L74 86 L62 78 M58 50 L66 60']
        )
      ),
      n5('执', 'zhí', ['执着；执行', 'grasp; hold firmly; carry out'], 'compound', ['扌', '丸'], '战',
        ['甲骨文绘一人跪坐，双手被沉重木枷铐在一起，本义拘捕拿获，引申为牢牢握持与「执着」。', 'Shang Oracle Bone depicts a kneeling captive with hands locked in wooden stocks — originally seizing/holding, extending to steadfast persistence.'],
        make5Ancient('执',
          ['M46 18 L46 42 M26 30 L66 30 M26 30 L26 44 M66 30 L66 44', 'M36 46 Q48 64 38 82 M58 46 Q46 64 62 82 M28 62 L72 62'],
          ['M18 24 L46 24 M32 14 L32 38 M14 38 L48 38 M22 48 L42 48 M16 62 L46 62 M32 46 L32 84', 'M68 18 Q64 62 46 84 M54 40 L80 40 L76 76 Q80 84 86 80 M58 54 L70 64'],
          ['M16 24 L46 24 M32 14 L32 38 M14 38 L48 38 M22 48 L42 48 M14 62 L46 62 M32 46 L32 86', 'M68 16 Q64 62 44 86 M52 40 L80 40 L76 78 Q80 84 88 80 M58 54 L70 64'],
          { trad: '執' }
        )
      ),
      n5('启', 'qǐ', ['开启；启发', 'open; initiate; enlighten'], 'compound', ['户', '口'], '执',
        ['甲骨文绘一只右手「又」轻轻推开单扇房门「户」，金文再加「口」示教导开启，引申为启发智慧。', 'Shang Oracle Bone shows a hand (又) pushing open a single-leaf door (户) — opening doors and enlightening minds.'],
        make5Ancient('启',
          ['M26 20 L48 20 L46 44 L26 44 M26 20 L26 82', 'M56 38 L80 38 L54 78 M60 44 L82 80'],
          ['M22 18 L46 18 L44 36 L22 36 M22 18 Q22 58 14 82 M26 52 L44 52 L42 74 L28 74 Z', 'M64 16 L54 42 M60 34 L84 34 M76 34 Q68 68 50 84 M58 46 L84 84'],
          ['M22 16 L46 16 L44 36 L22 36 M22 16 Q22 60 14 84 M26 52 L44 52 L42 76 L28 76 Z', 'M64 14 L54 42 M60 34 L86 34 M76 34 Q68 68 48 86 M58 46 L86 86'],
          { trad: '啟' }
        )
      ),
    ],
  },

  // 3. Exchange, Teaching, Governance & Divination (16 chars)
  {
    id: 'family-oracle-exchange',
    rootComponent: '受',
    category: 'human',
    title: bi('殷商教令占卜 · 受教学占', 'Shang Teaching & Oracles · Giving, Learning & Divining'),
    subtitle: bi('受、取、告、求、得、保、令、命、使、教、学、视、占、凶、示、享——商代授受礼节、师徒教学与龟卜文化', 'Giving, receiving, decreeing, teaching, learning & divining attested in Shang Oracle Bone'),
    accentColor: '#1F4E43',
    nodes: [
      n5('受', 'shòu', ['接受；感受', 'receive; accept; endure'], 'compound', ['爫', '冖', '又'], null,
        ['甲骨文绘上方一只手「爪」与下方一只手「又」共同递接中间的器盘「舟」：一手授、一手受，礼尚往来。', 'Shang Oracle Bone shows an upper hand (爪) passing a vessel (舟) into a lower hand (又) — the very gesture of giving and receiving.'],
        make5Ancient('受',
          ['M50 14 L50 32 M34 20 L46 32 M66 20 L54 32', 'M34 38 L66 38 L62 54 L38 54 Z', 'M36 62 L66 62 L34 84 M42 66 L72 84'],
          ['M68 14 Q48 20 26 22 M28 26 L34 34 M48 24 L52 34 M72 24 L64 34', 'M20 40 L80 40 M20 40 L16 50 M80 40 L76 50', 'M32 54 L70 54 Q58 74 24 84 M36 58 Q56 76 82 84'],
          ['M70 14 Q48 20 24 22 M28 26 L34 34 M48 24 L52 34 M74 24 L64 34', 'M18 40 L82 40 M18 40 L14 50 M82 40 L78 50', 'M30 54 L72 54 Q58 76 22 86 M36 58 Q56 78 84 86']
        )
      ),
      n5('取', 'qǔ', ['获取；争取', 'take; fetch; obtain'], 'compound', ['耳', '又'], '受',
        ['甲骨文左为耳朵「耳」，右为右手「又」：古代狩猎或出征以割取猎物左耳计功，由此引申为获取、采取。', 'Shang Oracle Bone depicts a hand (又) grasping an ear (耳) — originally tallying hunting trophies, now “to take or obtain”.'],
        make5Ancient('取',
          ['M22 22 L46 22 M26 22 L26 78 M42 22 L42 78 M26 40 L42 40 M26 58 L42 58', 'M54 38 L80 38 L54 78 M58 46 L82 80'],
          ['M16 22 L48 22 M22 22 L22 72 M42 22 L42 84 M22 38 L42 38 M22 54 L42 54 M14 74 L46 66', 'M54 32 L82 32 Q72 68 48 84 M56 42 Q68 70 86 84'],
          ['M14 20 L48 20 M22 20 L22 72 M42 20 L42 86 M22 38 L42 38 M22 54 L42 54 M14 74 L46 66', 'M52 32 L84 32 Q72 68 46 86 M56 42 Q68 72 86 86']
        )
      ),
      n5('得', 'dé', ['得到；心得', 'obtain; gain; achieve'], 'compound', ['彳', '日', '寸'], '取',
        ['甲骨文绘一只手「又」牢牢拾起一枚珍贵的海贝货币「贝」（后增道路「彳」），走在路上拾得钱贝即为「得」。', 'Shang Oracle Bone shows a hand (又) picking up a cowrie coin (贝) along the road (彳) — acquiring and gaining.'],
        make5Ancient('得',
          ['M36 18 Q50 14 62 28 Q58 46 38 44 Z M42 30 L56 30', 'M42 52 L72 52 L42 84 M48 56 L76 84'],
          ['M30 18 L16 36 M32 38 L14 58 M24 48 L24 84', 'M46 18 L78 18 L76 44 L48 44 Z M48 31 L76 31 M42 54 L84 54 M40 66 L86 66 M72 54 L72 86 L62 80 M52 72 L58 78'],
          ['M30 16 L16 36 M32 38 L14 58 M24 48 L24 86', 'M46 18 L78 18 L76 44 L48 44 Z M48 31 L76 31 M42 54 L84 54 M38 66 L86 66 M72 54 L72 86 L62 80 M52 72 L58 78']
        )
      ),
      n5('求', 'qiú', ['寻求；请求', 'seek; beseech; fur coat'], 'pictograph', ['求'], '得',
        ['甲骨文象一件毛绒绒的动物皮袄（即「裘」的象形初文），后借作祈求、追求之「求」。', 'Shang Oracle Bone draws a shaggy fur coat (the archaic root of 裘), later loaned to mean “seek and beseech”.'],
        make5Ancient('求',
          ['M50 14 L50 86', 'M32 30 L68 30 M28 50 L72 50 M32 70 L68 70', 'M22 24 L28 32 M78 24 L72 32 M20 62 L28 56 M80 62 L72 56'],
          ['M20 34 L80 34 M50 14 L50 86 L40 78 M66 16 L76 24', 'M28 46 L38 54 M20 76 L44 62 M76 44 L58 58 M56 58 L84 82'],
          ['M18 34 L82 34 M50 14 L50 88 L38 78 M66 16 L76 24', 'M28 46 L38 54 M18 78 L44 62 M78 44 L56 58 M54 58 L86 82']
        )
      ),
      n5('告', 'gào', ['告诉；祭告', 'tell; report; announce'], 'compound', ['牛', '口'], '受',
        ['甲骨文上为牛角牛头「牛」，下为张开的「口」：商代以牺牲牛羊向祖先神灵开口禀告，后引申为告诉、宣告。', 'Shang Oracle Bone places an ox head (牛) above a mouth (口) — formally reporting to ancestors with a ritual offering, now “to tell”.'],
        make5Ancient('告',
          ['M30 16 Q50 32 70 16', 'M50 22 L50 54 M30 40 L70 40', 'M34 62 L66 62 L64 84 L36 84 Z'],
          ['M34 18 L22 40 M30 32 L76 32 M18 52 L82 52 M50 14 L50 52', 'M32 62 L68 62 L66 84 L34 84 Z'],
          ['M34 16 L22 40 M30 32 L78 32 M16 52 L84 52 M50 14 L50 52', 'M30 62 L70 62 L68 86 L32 86 Z']
        )
      ),
      n5('保', 'bǎo', ['保护；保佑', 'protect; guard; preserve'], 'compound', ['亻', '呆'], '受',
        ['甲骨文温暖感人：大人「亻」伸出双手，稳稳将娇小的幼童「子」背负在背上细心呵护，这就是「保护」的源头。', 'One of the warmest Oracle glyphs: an adult (亻) carefully carrying a small child (子) upon their back — the origin of protection.'],
        make5Ancient('保',
          ['M34 18 Q26 48 24 82 M32 42 L48 52', 'M62 24 Q70 28 62 36 M52 44 L76 44 M64 36 L64 76'],
          ['M34 18 Q24 46 14 60 M26 42 L26 84', 'M48 20 L78 20 L76 42 L50 42 Z M40 58 L84 58 M63 44 L63 86 M63 58 L40 82 M63 58 L86 82'],
          ['M34 16 Q24 46 14 60 M26 40 L26 86', 'M48 18 L78 18 L76 42 L50 42 Z M38 58 L86 58 M63 44 L63 88 M63 58 L38 82 M63 58 L86 82']
        )
      ),
      n5('令', 'lìng', ['命令；时令', 'command; decree; season'], 'compound', ['人', '卩'], '告',
        ['甲骨文上为屋檐/钟铃「亼」，下为恭敬跪坐聆听的人「卩」：跪受君主号令，本义发号施令。', 'Shang Oracle Bone depicts a kneeling person (卩) beneath a gathering roof/bell (亼) listening respectfully to a royal decree.'],
        make5Ancient('令',
          ['M50 16 L22 44 M50 16 L78 44', 'M44 46 L68 46 L64 70 L56 66 M44 46 L44 84'],
          ['M50 14 L18 46 M50 14 L82 46 M44 38 L56 44', 'M32 54 L72 54 L56 76 M44 68 L62 84'],
          ['M50 14 L16 46 M50 14 L84 46 M44 38 L56 44', 'M30 54 L74 54 L56 76 M44 68 L64 86']
        )
      ),
      n5('命', 'mìng', ['命运；生命', 'mandate; life; destiny'], 'compound', ['人', '口', '卩'], '令',
        ['甲骨文在「令」旁加「口」，表示君主亲口颁布敕命，由“天命”升华为「生命」与「命运」。', 'Shang Oracle Bone adds a mouth (口) beside 令 — a spoken royal/heavenly mandate, expanding into “life” and “destiny”.'],
        make5Ancient('命',
          ['M50 14 L20 42 M50 14 L80 42', 'M26 52 L46 52 L44 74 L28 74 Z', 'M56 48 L76 48 L72 70 M56 48 L56 84'],
          ['M50 14 L18 44 M50 14 L82 44 M34 40 L66 40', 'M24 52 L46 52 L44 76 L26 76 Z', 'M56 52 L78 52 L76 76 L68 72 M56 52 L56 86'],
          ['M50 12 L16 44 M50 12 L84 44 M32 40 L68 40', 'M22 52 L46 52 L44 76 L24 76 Z', 'M56 52 L80 52 L78 76 L68 72 M56 52 L56 88']
        )
      ),
      n5('使', 'shǐ', ['使者；使用', 'envoy; send; cause'], 'compound', ['亻', '吏'], '命',
        ['甲骨文与「史、事」同源，绘手执旗节或简册奔走效命，后加单人旁「亻」专指奉命出使的使者与驱使。', 'Sharing its Oracle root with 史 (scribe), it showed a hand holding a credential rod — later adding person (亻) for royal envoys.'],
        make5Ancient('使',
          ['M50 14 L50 84', 'M34 26 L66 26 L62 46 L38 46 Z', 'M36 58 L68 58 L42 82 M46 62 L74 82'],
          ['M30 16 Q22 46 14 60 M24 42 L24 84', 'M44 26 L80 26 M46 40 L78 40 L76 58 L48 58 Z M62 14 Q62 66 36 86 M46 60 L84 86'],
          ['M30 16 Q22 46 14 60 M24 40 L24 86', 'M42 26 L82 26 M46 40 L78 40 L76 58 L48 58 Z M62 14 Q62 66 34 86 M46 60 L86 86']
        )
      ),
      n5('教', 'jiào', ['教导；教育', 'teach; instruct; educate'], 'compound', ['孝', '攵'], '保',
        ['甲骨文右为师长手持教鞭「攴/攵」，左为孩童「子」在算筹「爻」下勤习算术，记录三千年前的课堂教育。', 'Shang Oracle Bone shows an instructor holding a pointer (攵) guiding a child (子) practicing counting rods (爻) — a 3,000-year-old classroom!'],
        make5Ancient('教',
          ['M22 20 L44 38 M44 20 L22 38', 'M34 46 L44 54 L26 66 M34 56 L34 84 M20 72 L46 66', 'M68 20 L68 52 M56 34 L82 28 M58 58 L82 82 M78 58 L56 82'],
          ['M20 26 L46 26 M34 14 L34 38 M14 38 L50 38 M46 20 L16 54 M26 52 L46 52 L36 60 L36 84 M16 70 L48 62', 'M64 16 L54 40 M60 32 L84 32 M78 32 Q70 68 48 84 M56 44 L86 84'],
          ['M18 26 L46 26 M34 14 L34 38 M14 38 L50 38 M46 18 L14 54 M26 52 L46 52 L36 60 L36 86 M14 70 L48 62', 'M64 14 L54 40 M60 32 L86 32 M78 32 Q70 68 46 86 M56 44 L86 86']
        )
      ),
      n5('学', 'xué', ['学习；学问', 'study; learn; school'], 'compound', ['⺌', '冖', '子'], '教',
        ['甲骨文上为双手「𦥑」在学堂屋顶下摆弄交错的算筹「爻」，后加学童「子」成「學」，简体凝练为「学」。', 'Shang Oracle Bone shows twin hands manipulating crisscrossed counting rods (爻) under a school roof, later adding child (子) below.'],
        make5Ancient('学',
          ['M22 20 L30 44 M78 20 L70 44', 'M38 20 L62 42 M62 20 L38 42', 'M20 56 L50 40 L80 56 M20 56 L20 68 M80 56 L80 68'],
          ['M22 18 L34 18 L34 46 M22 28 L34 28 M78 18 L66 18 L66 46 M78 28 L66 28 M42 18 L58 34 M58 18 L42 34 M20 48 L80 48 M20 48 L16 58 M80 48 L76 58', 'M36 58 L64 58 L50 68 L50 86 M22 74 L78 74'],
          ['M20 16 L34 16 L34 46 M20 28 L34 28 M80 16 L66 16 L66 46 M80 28 L66 28 M42 16 L58 34 M58 16 L42 34 M18 48 L82 48 M18 48 L14 58 M82 48 L78 58', 'M36 58 L64 58 L50 68 L50 88 M20 74 L80 74'],
          { trad: '學' }
        )
      ),
      n5('视', 'shì', ['注视；视野', 'look at; inspect; regard'], 'phono-semantic', ['礻', '见'], '学',
        ['甲骨文绘人睁大眼睛「见」专心凝望，金文加「示」（神坛兼表声）作「視」，本义端详瞻视。', 'Shang Oracle Bone emphasized an oversized watchful eye (见); Bronze added altar/phonetic 示 to form 視 (behold, inspect).'],
        make5Ancient('视',
          ['M28 24 L46 24 M37 24 L37 78 M26 44 L48 44', 'M56 22 L78 22 L76 48 L58 48 Z M62 50 Q58 70 48 82 M70 50 L70 76 Q70 84 86 84'],
          ['M24 18 L34 26 M16 38 L40 38 L16 68 M30 48 L30 84 M30 48 L42 58', 'M52 20 L80 20 L80 56 L52 56 Z M60 58 Q56 76 44 84 M70 58 L70 80 Q70 86 86 86'],
          ['M24 16 L34 26 M14 38 L40 38 L14 68 M30 48 L30 86 M30 48 L42 58', 'M50 18 L82 18 L82 56 L50 56 Z M60 58 Q56 76 42 86 M70 58 L70 80 Q70 86 86 86'],
          { trad: '視' }
        )
      ),
      n5('占', 'zhān', ['占卜；占据', 'divine; foretell; occupy'], 'compound', ['卜', '口'], '告',
        ['甲骨文上为龟甲烧灼出的兆纹「卜」，下为开口问卦与释读的「口」：看兆纹、口判吉凶即为「占」。', 'Shang Oracle Bone pairs a heat-cracked oracle fissure (卜) above a speaking mouth (口) — reading and declaring the omen.'],
        make5Ancient('占',
          ['M50 14 L50 52 M50 32 L72 22', 'M32 58 L68 58 L66 84 L34 84 Z'],
          ['M50 14 L50 54 M50 34 L78 34', 'M28 56 L72 56 L70 84 L30 84 Z'],
          ['M50 14 L50 54 M50 34 L80 34', 'M26 54 L74 54 L72 86 L28 86 Z']
        )
      ),
      n5('凶', 'xiōng', ['凶险；吉凶', 'ominous; fierce; pitfall'], 'ideograph', ['乂', '凵'], '占',
        ['甲骨文绘挖好的深坑陷阱「凵」，内部放置交错尖刺或跌落记号「×」，提醒行路危难，与「吉」相对。', 'Shang Oracle Bone draws a sunken pitfall trap (凵) marked with a warning cross (×) — danger and bad omen, opposite 吉.'],
        make5Ancient('凶',
          ['M24 34 L24 78 L76 78 L76 34', 'M36 32 L64 66 M64 32 L36 66'],
          ['M34 22 L66 66 M66 22 L34 66', 'M22 40 L22 82 L78 82 L78 40'],
          ['M34 20 L66 68 M66 20 L34 68', 'M20 38 L20 84 L80 84 L80 38']
        )
      ),
      n5('示', 'shì', ['神坛；展示', 'altar; display; show'], 'pictograph', ['二', '小'], '占',
        ['甲骨文象一张丁字形石制祭祀神案（两侧有时带酒血滴点），作为全部礼仪祭祀汉字的核心形旁「礻」。', 'Shang Oracle Bone depicts a T-shaped stone sacrificial altar — the root of the ritual radical 礻 in 福, 礼, 祖, and 祥.'],
        make5Ancient('示',
          ['M24 24 L76 24', 'M50 24 L50 84', 'M34 44 L34 64 M66 44 L66 64'],
          ['M28 24 L72 24 M18 46 L82 46', 'M50 46 L50 86 L40 78 M32 58 L20 76 M68 58 L80 76'],
          ['M26 24 L74 24 M16 46 L84 46', 'M50 46 L50 88 L38 78 M32 58 L18 78 M68 58 L82 78']
        )
      ),
      n5('享', 'xiǎng', ['祭享；享受', 'offer sacrifice; enjoy'], 'pictograph', ['亠', '口', '子'], '示',
        ['甲骨文象一座带尖顶与台基的高耸宗庙建筑，商王在此向先祖进献祭品宴享，引申为今日的「享受、分享」。', 'Shang Oracle Bone draws a gabled ancestral temple — offering feasts to ancestors, evolving into “enjoy” and “share”.'],
        make5Ancient('享',
          ['M50 14 L24 38 L76 38 Z', 'M32 38 L32 62 L68 62 L68 38', 'M24 84 L38 62 L62 62 L76 84'],
          ['M48 12 L52 20 M18 24 L82 24', 'M32 32 L68 32 L66 48 L34 48 Z', 'M32 56 L68 56 L50 66 L50 86 L40 80 M22 72 L78 72'],
          ['M48 12 L52 20 M16 24 L84 24', 'M32 32 L68 32 L66 48 L34 48 Z', 'M30 56 L70 56 L50 66 L50 88 L38 80 M20 72 L80 72']
        )
      ),
    ],
  },
];
