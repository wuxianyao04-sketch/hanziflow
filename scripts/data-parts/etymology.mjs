import { loc } from './helpers.mjs';

const ERAS = {
  oracle: loc(['商代 · 约前1300年', 'Shang · c. 1300 BCE', 'Шан · ~1300 до н.э.', '商代・紀元前1300年頃', '상나라 · 약 BC 1300', 'ราชวงศ์ซาง · ~1300 ปีก่อน ค.ศ.']),
  bronze: loc(['西周 · 约前1000年', 'Zhou · c. 1000 BCE', 'Чжоу · ~1000 до н.э.', '西周・紀元前1000年頃', '서주 · 약 BC 1000', 'ราชวงศ์โจว · ~1000 ปีก่อน ค.ศ.']),
  seal: loc(['秦代 · 约前221年', 'Qin · c. 221 BCE', 'Цинь · ~221 до н.э.', '秦代・紀元前221年頃', '진나라 · 약 BC 221', 'ราชวงศ์ฉิน · ~221 ปีก่อน ค.ศ.']),
  clerical: loc(['汉代 · 约公元100年', 'Han · c. 100 CE', 'Хань · ~100 н.э.', '漢代・紀元100年頃', '한나라 · 약 AD 100', 'ราชวงศ์ฮั่น · ~ค.ศ. 100']),
  regular: loc(['魏晋至今 · 标准楷书', 'Modern Standard', 'Современный кайшу', '現代標準楷書', '현대 표준 해서', 'ตัวบรรจงมาตรฐานปัจจุบัน']),
};

function makeStages(oraclePaths, bronzePaths, sealPaths, clericalPaths, regularPaths, notes) {
  return [
    { stage: 'oracle', era: ERAS.oracle, svgPaths: oraclePaths, strokeWidth: 4.5, note: loc(notes[0]) },
    { stage: 'bronze', era: ERAS.bronze, svgPaths: bronzePaths, strokeWidth: 5.5, note: loc(notes[1]) },
    { stage: 'seal', era: ERAS.seal, svgPaths: sealPaths, strokeWidth: 4.5, note: loc(notes[2]) },
    { stage: 'clerical', era: ERAS.clerical, svgPaths: clericalPaths, strokeWidth: 5.2, note: loc(notes[3]) },
    { stage: 'regular', era: ERAS.regular, svgPaths: regularPaths, strokeWidth: 5.0, note: loc(notes[4]) },
  ];
}

// Reusable miniature vector templates for composite trees (shifted/scaled in 0..100 box)
const MU_ORACLE = ['M50 18 L50 84', 'M50 38 C38 30 28 22 22 16', 'M50 38 C62 30 72 22 78 16', 'M50 64 C38 72 28 80 22 86', 'M50 64 C62 72 72 80 78 86'];
const MU_BRONZE = ['M50 16 L50 84', 'M22 36 C36 40 64 40 78 36', 'M50 40 C36 54 26 66 20 82', 'M50 40 C64 54 74 66 80 82'];
const MU_SEAL = ['M50 16 L50 86', 'M20 40 C35 32 65 32 80 40', 'M50 44 C38 56 26 70 20 84', 'M50 44 C62 56 74 70 80 84'];
const MU_CLERICAL = ['M18 40 L82 40', 'M50 16 L50 86', 'M50 40 Q36 62 18 78', 'M50 40 Q66 64 84 78'];
const MU_REGULAR = ['M18 38 L82 38', 'M50 15 L50 86', 'M50 38 Q36 62 18 78', 'M50 38 Q64 62 82 78'];

function transformPaths(paths, sx, sy, tx, ty) {
  return paths.map((p) =>
    p.replace(/([MLQC])([^MLQCZz]+)/g, (_, cmd, nums) => {
      const vals = nums.trim().split(/[\s,]+/).filter(Boolean).map(Number);
      const out = [];
      for (let i = 0; i < vals.length; i += 2) {
        out.push((vals[i] * sx + tx).toFixed(1), (vals[i + 1] * sy + ty).toFixed(1));
      }
      return `${cmd}${out.join(' ')} `;
    }).trim(),
  );
}

const SUN_ORACLE = ['M50 22 C70 22 76 38 76 50 C76 68 66 78 50 78 C32 78 24 66 24 50 C24 34 34 22 50 22 Z', 'M45 50 L55 50'];
const SUN_BRONZE = ['M50 20 C68 20 74 36 74 50 C74 68 64 80 50 80 C34 80 26 66 26 50 C26 34 36 20 50 20 Z', 'M42 50 L58 50'];
const SUN_SEAL = ['M30 22 C30 16 70 16 70 22 L70 78 C70 84 30 84 30 78 Z', 'M32 50 L68 50'];
const SUN_CLERICAL = ['M28 20 L72 20 L72 80 L28 80 Z', 'M28 50 L72 50'];
const SUN_REGULAR = ['M30 20 L70 20 L70 80 L30 80 Z', 'M30 50 L70 50'];

const MOON_ORACLE = ['M62 20 C34 26 28 66 58 80 C44 68 46 36 62 20 Z', 'M44 48 L52 48'];
const MOON_BRONZE = ['M64 18 C32 24 28 70 60 82 C46 68 48 36 64 18 Z', 'M42 46 L54 46'];
const MOON_SEAL = ['M34 20 C34 55 30 72 24 82', 'M34 20 L68 20 L68 78 C68 84 62 84 56 80', 'M36 42 L64 42', 'M35 60 L64 60'];
const MOON_CLERICAL = ['M34 20 L34 74 Q32 82 24 85', 'M34 20 L68 20 L68 82 L58 78', 'M34 42 L68 42', 'M34 60 L68 60'];
const MOON_REGULAR = ['M34 18 L34 66 Q32 78 24 86', 'M34 18 L68 18 L68 84 L58 79', 'M34 40 L68 40', 'M34 58 L68 58'];

const WATER_ORACLE = ['M50 14 Q42 36 52 54 Q60 72 48 86', 'M28 24 Q24 38 30 48', 'M26 60 Q22 72 28 82', 'M72 24 Q76 38 70 48', 'M74 60 Q78 72 72 82'];
const WATER_BRONZE = ['M50 14 Q44 38 52 56 Q56 72 48 86', 'M26 28 Q22 44 28 56', 'M26 64 L30 78', 'M74 28 Q78 44 72 56', 'M74 64 L70 78'];
const WATER_SEAL = ['M50 14 L50 86', 'M26 24 Q34 44 22 66', 'M32 62 Q24 74 20 82', 'M74 24 Q66 44 78 66', 'M68 62 Q76 74 80 82'];
const WATER_CLERICAL = ['M50 14 L50 84 L42 78', 'M20 44 L38 44 Q32 64 18 78', 'M78 30 Q68 42 54 50', 'M54 50 Q68 68 84 80'];
const WATER_REGULAR = ['M50 14 L50 84 L41 77', 'M20 42 L38 42 Q32 64 18 78', 'M78 30 L56 48', 'M52 44 Q66 66 84 80'];

const REN_ORACLE = ['M56 18 C46 36 38 58 26 84', 'M46 44 C56 54 66 66 74 82'];
const REN_BRONZE = ['M54 18 C46 40 36 62 24 84', 'M46 46 C58 58 68 70 76 84'];
const REN_SEAL = ['M52 16 C44 40 34 64 22 84', 'M46 42 C58 56 68 70 78 84'];
const REN_CLERICAL = ['M52 16 Q42 54 20 84', 'M46 44 Q60 66 82 84'];
const REN_REGULAR = ['M52 16 Q42 52 20 84', 'M47 44 Q62 68 82 84'];

const KOU_ORACLE = ['M22 36 C28 72 72 72 78 36 C64 46 36 46 22 36 Z'];
const KOU_BRONZE = ['M24 34 C26 72 74 72 76 34 C62 42 38 42 24 34 Z'];
const KOU_SEAL = ['M26 30 L74 30 C74 70 68 74 50 74 C32 74 26 70 26 30 Z'];
const KOU_CLERICAL = ['M24 28 L76 28 L72 74 L28 74 Z'];
const KOU_REGULAR = ['M26 28 L74 28 L72 74 L28 74 Z'];

const FIRE_ORACLE = ['M50 18 C40 42 32 64 24 82', 'M50 42 C60 56 70 70 78 82', 'M26 38 Q30 48 34 54', 'M74 38 Q70 48 66 54'];
const FIRE_BRONZE = ['M50 16 C44 44 34 66 22 82', 'M50 44 C60 60 70 72 80 82', 'M24 40 L34 52', 'M76 40 L66 52'];
const FIRE_SEAL = ['M50 18 C46 48 34 68 20 82', 'M50 46 C60 62 70 72 82 82', 'M24 42 Q32 50 36 58', 'M76 42 Q68 50 64 58'];
const FIRE_CLERICAL = ['M50 16 Q48 58 20 84', 'M48 48 Q64 68 82 84', 'M24 38 L32 52', 'M76 36 L66 52'];
const FIRE_REGULAR = ['M50 16 Q48 56 20 84', 'M48 48 Q64 68 82 84', 'M24 36 L31 52', 'M76 34 L65 50'];

const SHAN_ORACLE = ['M18 76 L34 38 L46 66 L50 20 L58 66 L70 38 L82 76 Z'];
const SHAN_BRONZE = ['M20 76 L32 36 L44 64 L50 18 L56 64 L68 36 L80 76', 'M18 76 L82 76'];
const SHAN_SEAL = ['M50 18 L50 78', 'M24 38 L24 78 L76 78 L76 38'];
const SHAN_CLERICAL = ['M50 18 L50 78', 'M22 40 L22 78 L78 78', 'M78 38 L78 82'];
const SHAN_REGULAR = ['M50 16 L50 78', 'M22 40 L22 78 L78 78', 'M78 38 L78 82'];

const MEN_ORACLE = ['M26 20 L26 84', 'M26 20 L44 20 L44 48 L26 48', 'M74 20 L74 84', 'M56 20 L74 20 L74 48 L56 48'];
const MEN_BRONZE = ['M24 18 L24 84', 'M24 18 L44 18 L44 46 L24 46', 'M76 18 L76 84', 'M56 18 L76 18 L76 46 L56 46'];
const MEN_SEAL = ['M24 18 L24 84', 'M24 18 L45 18 L45 48 L24 48', 'M76 18 L76 84', 'M55 18 L76 18 L76 48 L55 48'];
const MEN_CLERICAL = ['M26 22 L26 84', 'M28 18 L36 28', 'M42 20 L76 20 L76 84 L66 78'];
const MEN_REGULAR = ['M26 26 L26 84', 'M32 16 L40 26', 'M46 20 L76 20 L76 84 L66 78'];

const XIN_ORACLE = ['M50 24 C30 28 24 54 34 72 C46 84 66 78 72 56 C76 36 66 24 50 24 Z', 'M50 24 L50 64'];
const XIN_BRONZE = ['M48 24 C28 32 24 58 36 74 C50 84 68 74 72 54 C74 36 64 24 48 24 Z', 'M48 34 L48 64'];
const XIN_SEAL = ['M28 32 C22 58 34 76 52 76 C70 76 78 58 72 34', 'M44 28 C44 48 56 48 56 28'];
const XIN_CLERICAL = ['M22 54 L16 74', 'M34 44 C34 76 48 78 72 78 L72 68', 'M50 32 L56 44', 'M74 44 L84 60'];
const XIN_REGULAR = ['M22 52 L16 74', 'M34 44 C34 76 46 78 70 78 L70 66', 'M48 30 L56 44', 'M76 44 L86 60'];

const NV_ORACLE = ['M54 20 C48 44 38 64 34 80', 'M28 48 C48 42 66 44 74 62', 'M36 58 L64 78'];
const NV_BRONZE = ['M52 20 C46 46 36 66 32 82', 'M26 48 C48 44 68 48 72 64', 'M36 58 L66 78'];
const NV_SEAL = ['M50 18 C44 46 34 66 28 82', 'M22 48 L78 48', 'M62 42 C58 64 46 76 30 84', 'M34 60 L70 82'];
const NV_CLERICAL = ['M48 18 L34 62 L74 82', 'M66 44 Q54 70 24 84', 'M18 44 L82 44'];
const NV_REGULAR = ['M48 16 L34 62 L74 82', 'M66 42 Q54 70 24 84', 'M16 44 L84 44'];

const HAND_ORACLE = ['M50 84 L50 34', 'M50 54 L26 28', 'M50 48 L36 20', 'M50 48 L64 20', 'M50 54 L74 28'];
const HAND_BRONZE = ['M50 84 L50 30', 'M50 52 L24 32', 'M50 46 L74 32', 'M34 20 L66 20'];
const HAND_SEAL = ['M52 20 L52 80 L42 74', 'M34 26 Q52 20 68 24', 'M26 42 L74 42', 'M20 58 L80 58'];
const HAND_CLERICAL = ['M68 18 Q48 24 28 28', 'M24 44 L76 44', 'M16 60 L84 60', 'M50 24 L50 82 L40 76'];
const HAND_REGULAR = ['M68 18 Q48 24 28 28', 'M24 42 L76 42', 'M16 58 L84 58', 'M50 24 L50 84 L40 76'];

export const ETYMOLOGY_FAMILIES = [
  {
    id: 'family-mu',
    rootComponent: '木',
    category: 'plant',
    title: loc(['「木」字家族 · 树木生林', 'Wood Family · Tree to Forest', 'Семья «木» · От дерева к лесу', '「木」の字族・木から森へ', '「木」 자족 · 나무에서 숲으로', 'ตระกูล 「木」 · จากต้นไม้สู่ป่าใหญ่']),
    subtitle: loc(['一木为树，二木成林，三木为森，直观展现会意造字逻辑', '1 tree = 木, 2 trees = 林, 3 trees = 森 — classic compound logic', '1 дерево = 木, 2 = 林 (роща), 3 = 森 (лес)', '木・林・森で体感する会意文字の広がり', '하나의 나무(木)가 숲(林·森)이 되는 회의 원리', '1 ต้นคือ 木 2 ต้นคือ 林 3 ต้นคือ 森 ตัวอย่างอักษรประสมความหมายสุดคลาสสิก']),
    accentColor: '#2F6F5E',
    nodes: [
      {
        char: '木',
        pinyin: 'mù',
        meaning: loc(['树木；木材', 'tree; wood', 'дерево', '木・樹木', '나무', 'ต้นไม้; ไม้']),
        formation: 'pictograph',
        components: ['木'],
        story: loc([
          '甲骨文的「木」像一棵完整的树：上方伸展的是树枝，中间笔直的是树干，下方扎入泥土的是树根。',
          'In Oracle Bone script, 木 depicts a complete tree: branches stretching upward, a straight trunk, and roots gripping the earth.',
          'В цзягувэнь «木» изображает целое дерево: ветви сверху, ствол посередине и корни внизу.',
          '甲骨文字の「木」は上に広がる枝、真ん中の幹、下に張る根をそのまま描いています。',
          '갑골문 「木」은 위로 뻗은 가지, 곧은 줄기, 아래로 내린 뿌리를 그대로 본뜬 상형자입니다.',
          'อักษรกระดูกเสี่ยงทายของ 木 วาดภาพต้นไม้ทั้งต้น มีกิ่งก้านด้านบน ลำต้นตรงกลาง และรากด้านล่าง',
        ]),
        stages: makeStages(MU_ORACLE, MU_BRONZE, MU_SEAL, MU_CLERICAL, MU_REGULAR, [
          ['枝干根须俱全的树木象形', 'Full tree pictograph with crown & roots', 'Пиктограмма дерева с кроной и корнями', '枝と根を備えた樹木の象形', '가지와 뿌리가 뚜렷한 나무 상형', 'ภาพต้นไม้ครบทั้งกิ่ง ลำต้น และราก'],
          ['线条趋于浑厚，树枝渐合', 'Lines thicken as branches simplify', 'Линии утолщаются, ветви упрощаются', '線が太くなり枝が整理される', '획이 굵어지며 가지가 단순화됨', 'เส้นหนาขึ้นและกิ่งก้านเรียบง่ายขึ้น'],
          ['小篆对称圆润，弧度优美', 'Symmetric smooth curves in Small Seal', 'Симметричные плавные изгибы сяочжуань', '左右対称の美しい曲線（小篆）', '좌우 대칭의 둥근 곡선(소전)', 'เส้นโค้งสมมาตรงดงามแบบอักษรตราเล็ก'],
          ['隶变拉直横画，撇捺分明', 'Clerical script straightens the horizontal bar', 'В лишу горизонталь выпрямляется', '隷書で横線が真っ直ぐに整理される', '예서에서 가로획이 직선으로 정돈됨', 'อักษรลี่ซูทำให้ขีดแนวนอนตรงชัดเจน'],
          ['定型为现代标准楷书「木」', 'Standardized modern Regular script 木', 'Современное стандартное начертание 木', '現代の標準楷書「木」に定着', '현대 표준 해서 「木」으로 정착', 'พัฒนาเป็นตัวบรรจงมาตรฐาน 木 ในปัจจุบัน'],
        ]),
      },
      {
        char: '林',
        pinyin: 'lín',
        meaning: loc(['树林；成片的树', 'woods; grove', 'роща; лес', '林・はやし', '수풀', 'ป่าละเมาะ']),
        formation: 'compound',
        components: ['木', '木'],
        parentChar: '木',
        story: loc([
          '两棵「木」并肩而立，会意为成片的树林。在汉字中，重复同一部件常用来表示“多”或“聚”。',
          'Two 木 standing side by side form 林 (woods). Repeating a component in Chinese often expresses abundance.',
          'Два «木» рядом образуют «林» (роща) — повтор компонента передаёт множество.',
          '二つの「木」が並んで「林」。同じ部品を重ねて「多い」意味を表します。',
          '두 그루의 「木」이 나란히 서서 「林(수풀)」을 이룹니다. 반복은 많음을 뜻합니다.',
          'ต้นไม้ 木 สองต้นยืนเคียงข้างกันกลายเป็น 林 (ป่า) การซ้ำส่วนประกอบมักสื่อถึงจำนวนมาก',
        ]),
        stages: makeStages(
          [...transformPaths(MU_ORACLE, 0.48, 0.85, 2, 8), ...transformPaths(MU_ORACLE, 0.48, 0.85, 50, 8)],
          [...transformPaths(MU_BRONZE, 0.48, 0.85, 2, 8), ...transformPaths(MU_BRONZE, 0.48, 0.85, 50, 8)],
          [...transformPaths(MU_SEAL, 0.48, 0.85, 2, 8), ...transformPaths(MU_SEAL, 0.48, 0.85, 50, 8)],
          [...transformPaths(MU_CLERICAL, 0.46, 0.86, 3, 7), ...transformPaths(MU_CLERICAL, 0.48, 0.86, 50, 7)],
          [...transformPaths(MU_REGULAR, 0.45, 0.88, 3, 6), ...transformPaths(MU_REGULAR, 0.48, 0.88, 50, 6)],
          [
            ['两木并列，象征一片林木', 'Two trees side by side', 'Два дерева рядом', '二本の木が並ぶ', '두 나무가 나란히 섬', 'ต้นไม้สองต้นเรียงเคียงกัน'],
            ['金文中两树结构工整对称', 'Balanced twin trees in Bronze script', 'Симметричные деревья в цзиньвэнь', '金文で左右整う', '금문에서 좌우 균형을 이룸', 'อักษรสำริดจัดวางสมดุลซ้ายขวา'],
            ['小篆双木紧靠，形态舒展', 'Close symmetrical Seal trees', 'Плавные парные деревья в сяочжуань', '小篆で優美に並ぶ', '소전에서 우아하게 배치됨', 'อักษรตราเล็กโค้งอ่อนช้อยคู่กัน'],
            ['左木捺画变点，避让右木', 'Left tree shrinks to yield space', 'Левое дерево уступает место правому', '左の木が右に譲る形へ', '왼쪽 나무가 오른쪽에 자리를 양보함', 'ต้นซ้ายย่อขีดหลบให้ต้นขวา'],
            ['左右结构协调的楷书「林」', 'Harmonious left-right Regular 林', 'Современное гармоничное «林»', 'バランスの良い現代楷書「林」', '균형 잡힌 현대 해서 「林」', 'ตัวบรรจง 林 ที่สมดุลสวยงาม'],
          ],
        ),
      },
      {
        char: '森',
        pinyin: 'sēn',
        meaning: loc(['茂密的森林', 'dense forest', 'густой лес', '森・深い森', '울창한 숲', 'ป่าทึบ']),
        formation: 'compound',
        components: ['木', '木', '木'],
        parentChar: '林',
        story: loc([
          '三棵「木」呈品字形叠立，表示树木极其繁茂深密，引申出森林与幽深之感。',
          'Three 木 stacked in a pyramid form 森 — expressing a vast, dense forest. In Chinese culture, “three” often signifies “many”.',
          'Три «木» пирамидой образуют «森» — густой лес; «три» часто значит «много».',
          '三つの「木」が重なって「森」。「三」はたくさんあることを象徴します。',
          '세 그루의 「木」이 모여 울창한 숲 「森」이 됩니다. 숫자 3은 풍성함을 상징합니다.',
          'ต้นไม้ 木 สามต้นเรียงซ้อนกันเป็น 森 สื่อถึงป่าทึบอันอุดมสมบูรณ์ เลขสามในอักษรจีนมักหมายถึงมากมาย',
        ]),
        stages: makeStages(
          [...transformPaths(MU_ORACLE, 0.44, 0.44, 28, 4), ...transformPaths(MU_ORACLE, 0.44, 0.44, 6, 52), ...transformPaths(MU_ORACLE, 0.44, 0.44, 50, 52)],
          [...transformPaths(MU_BRONZE, 0.44, 0.44, 28, 4), ...transformPaths(MU_BRONZE, 0.44, 0.44, 6, 52), ...transformPaths(MU_BRONZE, 0.44, 0.44, 50, 52)],
          [...transformPaths(MU_SEAL, 0.44, 0.44, 28, 4), ...transformPaths(MU_SEAL, 0.44, 0.44, 6, 52), ...transformPaths(MU_SEAL, 0.44, 0.44, 50, 52)],
          [...transformPaths(MU_CLERICAL, 0.44, 0.44, 28, 4), ...transformPaths(MU_CLERICAL, 0.44, 0.44, 6, 52), ...transformPaths(MU_CLERICAL, 0.44, 0.44, 50, 52)],
          [...transformPaths(MU_REGULAR, 0.46, 0.44, 27, 4), ...transformPaths(MU_REGULAR, 0.45, 0.45, 5, 50), ...transformPaths(MU_REGULAR, 0.45, 0.45, 50, 50)],
          [
            ['三木成群，尽显深林气象', 'Three trees forming a dense forest', 'Три дерева символизируют чащу', '三本の木が深い森を描く', '세 나무가 모여 깊은 숲을 그림', 'ต้นไม้สามต้นรวมเป็นป่าทึบ'],
            ['品字布局渐稳，重心下沉', 'Stable triangle composition in Bronze', 'Устойчивая пирамида в цзиньвэнь', '安定した三角形の配置へ', '안정적인 품(品)자 구도', 'จัดวางทรงสามเหลี่ยมมั่นคง'],
            ['小篆三木圆匀相呼应', 'Uniform rhythmic Seal strokes', 'Ровные ритмичные линии сяочжуань', '小篆で三つの木が調和', '소전에서 세 나무가 조화로움', 'เส้นโค้งกลมกลืนกันทั้งสามต้น'],
            ['隶书上方之木舒展覆盖下方', 'Top tree stretches over lower pair', 'Верхнее дерево накрывает нижние', '上の木が下を覆う隷書の形', '위 나무가 아래를 감싸는 예서', 'ต้นบนแผ่คลุมสองต้นล่าง'],
            ['稳重饱满的现代楷书「森」', 'Balanced modern Regular 森', 'Современное чёткое «森»', '安定感のある現代楷書「森」', '안정감 있는 현대 해서 「森」', 'ตัวบรรจง 森 ที่สมดุลสง่างาม'],
          ],
        ),
      },
      {
        char: '本',
        pinyin: 'běn',
        meaning: loc(['根本；书本', 'root; origin; book', 'корень; книга', '本・根元', '근본; 책', 'รากฐาน; หนังสือ'],),
        formation: 'ideograph',
        components: ['木', '一'],
        parentChar: '木',
        story: loc([
          '在「木」字的根部加上一短横（指事符号），指明这里就是树根，引申为“根本、来源”以及“书本”。',
          'Adding a short indicator bar at the root of 木 points directly to the tree’s roots — hence “origin, foundation, book”.',
          'Черта у корня «木» указывает на корень дерева — отсюда «основа, книга».',
          '「木」の根元に印の一横を加えて「根元・根本」を示す指事文字です。',
          '「木」의 뿌리 부분에 한 획을 그어 ‘근본·뿌리’를 가리키는 지사자입니다.',
          'เติมขีดสั้นตรงรากของ 木 เพื่อชี้ให้เห็นรากไม้ จึงหมายถึงรากฐาน ต้นกำเนิด และหนังสือ',
        ]),
        stages: makeStages(
          [...MU_ORACLE, 'M36 74 L64 74'],
          [...MU_BRONZE, 'M36 72 L64 72'],
          [...MU_SEAL, 'M34 72 L66 72'],
          [...MU_CLERICAL, 'M32 68 L68 68'],
          [...MU_REGULAR, 'M32 68 L68 68'],
          [
            ['树根处点画标记根基', 'Marker dots highlight the tree root', 'Отметка у корня дерева', '根元に印をつける', '뿌리 위치에 표시를 더함', 'ทำเครื่องหมายเน้นตรงรากไม้'],
            ['金文根部加粗成肥厚标记', 'Thick root indicator in Bronze', 'Утолщённая отметка в цзиньвэнь', '金文で根の印が明確に', '금문에서 뿌리 표시가 뚜렷해짐', 'เครื่องหมายรากชัดเจนขึ้น'],
            ['小篆根部化为三圆点/横弧', 'Smooth mark at base in Seal', 'Плавная черта внизу в сяочжуань', '小篆で均整な印へ', '소전에서 단정한 표시로 변화', 'เส้นโค้งเรียบร้อยที่โคนต้น'],
            ['隶书简化为干脆的一短横', 'Simplified to one crisp lower bar', 'Упростилось до одной черты', '隷書で一本の横線に統一', '예서에서 한 가로획으로 단순화', 'ลดทอนเป็นขีดแนวนอนสั้นหนึ่งขีด'],
            ['现代楷书「本」清晰易辨', 'Crisp modern Regular 本', 'Современное начертание «本»', '現代楷書「本」が完成', '현대 해서 「本」으로 완성', 'ตัวบรรจง 本 ที่อ่านง่ายชัดเจน'],
          ],
        ),
      },
      {
        char: '休',
        pinyin: 'xiū',
        meaning: loc(['休息；停歇', 'rest; cease', 'отдыхать', '休む', '쉬다', 'พักผ่อน']),
        formation: 'compound',
        components: ['亻', '木'],
        parentChar: '木',
        story: loc([
          '左边是「人（亻）」，右边是「木」：一个人在大树荫下靠着树干歇息，生动形象地表达了“休息”。',
          'A person (亻) leaning against a tree (木) in the cool shade — a vivid picture of “taking a rest”.',
          'Человек (亻), прислонившийся к дереву (木) в тени — живой образ отдыха.',
          '人（亻）が木（木）の陰に寄りかかって休む姿から「休む」を表します。',
          '사람(亻)이 나무(木) 그늘에 기대어 쉬는 모습을 생생하게 담은 회의자입니다.',
          'คน (亻) นั่งพิงต้นไม้ (木) ใต้ร่มเงา สื่อความหมายถึงการพักผ่อนได้อย่างเห็นภาพชัดเจน',
        ]),
        stages: makeStages(
          [...transformPaths(REN_ORACLE, 0.45, 0.85, 2, 8), ...transformPaths(MU_ORACLE, 0.55, 0.85, 42, 8)],
          [...transformPaths(REN_BRONZE, 0.45, 0.85, 2, 8), ...transformPaths(MU_BRONZE, 0.55, 0.85, 42, 8)],
          [...transformPaths(REN_SEAL, 0.42, 0.85, 4, 8), ...transformPaths(MU_SEAL, 0.55, 0.85, 42, 8)],
          ['M30 18 Q22 44 12 58', 'M24 44 L24 84', ...transformPaths(MU_CLERICAL, 0.56, 0.86, 40, 7)],
          ['M30 16 Q22 44 12 56', 'M24 42 L24 86', ...transformPaths(MU_REGULAR, 0.56, 0.88, 40, 6)],
          [
            ['人倚树旁，田间纳凉之景', 'Person resting beside a tree', 'Человек отдыхает у дерева', '人が木に寄りかかる姿', '사람이 나무 옆에 기댄 모습', 'คนยืนพิงพักข้างต้นไม้'],
            ['金文结构紧凑，人木相依', 'Closer person-and-tree pairing', 'Компактное сочетание в цзиньвэнь', '金文で人と木が寄り添う', '금문에서 사람과 나무가 가까워짐', 'จัดวางคนกับต้นไม้ชิดกันขึ้น'],
            ['小篆左边人形收窄成偏旁', 'Person narrows into left radical', 'Человек сужается в левый ключ', '小篆で左が人偏の形へ', '소전에서 왼쪽이 사람인변으로 정리', 'คนด้านซ้ายเรียวลงเป็นหมวดนำ'],
            ['隶书演变为标准单人旁「亻」', 'Evolves into standard 亻 radical', 'Появляется стандартный ключ 亻', '隷書で「亻」と「木」に定着', '예서에서 亻+木 구조 정착', 'กลายเป็นหมวดนำ 亻 คู่กับ 木'],
            ['现代楷书「休」温润安宁', 'Clean modern Regular 休', 'Современное написание «休»', '現代楷書「休」', '현대 해서 「休」', 'ตัวบรรจง 休 ที่เรียบง่าย'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-ri',
    rootComponent: '日',
    category: 'nature',
    title: loc(['「日」字家族 · 光明时序', 'Sun Family · Light & Time', 'Семья «日» · Свет и время', '「日」の字族・光と時', '「日」 자족 · 빛과 시간', 'ตระกูล 「日」 · แสงสว่างและเวลา']),
    subtitle: loc(['由太阳衍生出明亮（明）、早晨（早）与晴朗（晴）', 'From sun (日) grow bright (明), early (早), and sunny (晴)', 'От солнца (日) — светлый (明), утро (早) и ясный (晴)', '太陽の「日」から生まれる「明・早・晴」の物語', '태양(日)에서 뻗어 나온 밝음(明)·아침(早)·맑음(晴)', 'จากดวงอาทิตย์ (日) สู่ความสว่าง (明) ยามเช้า (早) และฟ้าใส (晴)']),
    accentColor: '#C28C2C',
    nodes: [
      {
        char: '日',
        pinyin: 'rì',
        meaning: loc(['太阳；白昼', 'sun; day', 'солнце; день', '太陽・日', '해; 날', 'พระอาทิตย์; วัน']),
        formation: 'pictograph',
        components: ['日'],
        story: loc([
          '甲骨文的「日」画着一轮圆圆的太阳，中间的一点象征太阳中心耀眼的光芒；后来为了便于书写，圆形渐渐拉成了长方形。',
          'Oracle Bone 日 draws a round sun with a center dot representing solar radiance; over time the circle squared into a neat rectangle.',
          'В цзягувэнь «日» — круг солнца с точкой сияния в центре, ставший прямоугольником.',
          '甲骨文字の「日」は丸い太陽と中心の光点。書きやすさのため四角く変化しました。',
          '갑골문 「日」은 둥근 태양과 중심의 빛 점을 그렸으며, 쓰기 편하게 네모꼴로 변했습니다.',
          'อักษรกระดูกเสี่ยงทายของ 日 เป็นวงกลมพระอาทิตย์มีจุดแสงตรงกลาง ต่อมาจึงค่อยๆ ปรับเป็นสี่เหลี่ยมเพื่อเขียนง่ายขึ้น',
        ]),
        stages: makeStages(SUN_ORACLE, SUN_BRONZE, SUN_SEAL, SUN_CLERICAL, SUN_REGULAR, [
          ['圆形太阳与中心光点', 'Round sun with inner dot', 'Круглое солнце с точкой', '丸い太陽と中心の点', '둥근 태양과 중심 점', 'ดวงอาทิตย์กลมมีจุดตรงกลาง'],
          ['金文轮廓略长，古朴厚重', 'Slightly elongated in Bronze', 'Слегка вытянутый контур', '金文でやや縦長に', '금문에서 살짝 길어짐', 'รูปทรงยาวขึ้นเล็กน้อย'],
          ['小篆转为圆角长方与中横', 'Rounded rectangle in Small Seal', 'Скруглённый прямоугольник', '小篆で角丸長方形に', '소전에서 둥근 직사각형화', 'สี่เหลี่ยมมุมมนพร้อมขีดกลาง'],
          ['隶书方折分明，笔画平直', 'Crisp straight box in Clerical', 'Чёткие углы в лишу', '隷書で四角く整う', '예서에서 직각이 뚜렷해짐', 'มุมเหลี่ยมชัดเจนในอักษรลี่ซู'],
          ['现代标准楷书「日」', 'Modern Regular script 日', 'Современное «日»', '現代楷書「日」', '현대 표준 해서 「日」', 'ตัวบรรจงมาตรฐาน 日'],
        ]),
      },
      {
        char: '明',
        pinyin: 'míng',
        meaning: loc(['明亮；清晰', 'bright; clear', 'светлый; ясный', '明るい・明日', '밝다; 명백하다', 'สว่าง; ชัดเจน']),
        formation: 'compound',
        components: ['日', '月'],
        parentChar: '日',
        story: loc([
          '左「日」右「月」，太阳与月亮交相辉映，昼夜皆有光芒，由此会意为“明亮、明白”。',
          'Sun (日) and Moon (月) shining side by side — together illuminating day and night to mean “bright” and “clear”.',
          'Солнце (日) и Луна (月) вместе дают свет днём и ночью — «яркий, ясный».',
          '太陽の「日」と月の「月」が並び、光あふれる「明るい」意味になります。',
          '해(日)와 달(月)이 나란히 빛나며 ‘밝다·명백하다’라는 뜻을 만듭니다.',
          'ดวงอาทิตย์ (日) คู่กับดวงจันทร์ (月) ส่องแสงทั้งกลางวันและกลางคืน สื่อความหมายว่าสว่างไสวและแจ่มชัด',
        ]),
        stages: makeStages(
          [...transformPaths(SUN_ORACLE, 0.45, 0.72, 4, 14), ...transformPaths(MOON_ORACLE, 0.48, 0.82, 48, 9)],
          [...transformPaths(SUN_BRONZE, 0.45, 0.72, 4, 14), ...transformPaths(MOON_BRONZE, 0.48, 0.82, 48, 9)],
          [...transformPaths(SUN_SEAL, 0.45, 0.72, 4, 14), ...transformPaths(MOON_SEAL, 0.48, 0.82, 48, 9)],
          [...transformPaths(SUN_CLERICAL, 0.42, 0.72, 6, 14), ...transformPaths(MOON_CLERICAL, 0.48, 0.84, 48, 8)],
          [...transformPaths(SUN_REGULAR, 0.42, 0.72, 6, 14), ...transformPaths(MOON_REGULAR, 0.48, 0.86, 48, 7)],
          [
            ['日月并辉，昼夜皆明', 'Sun and moon shining together', 'Солнце и луна сияют вместе', '日と月が並び輝く', '해와 달이 함께 빛남', 'ดวงอาทิตย์และดวงจันทร์ส่องแสงคู่กัน'],
            ['金文日月相伴，格局清晰', 'Clear pairing in Bronze script', 'Чёткая пара в цзиньвэнь', '金文で日月が調和', '금문에서 해와 달이 어우러짐', 'คู่กันชัดเจนในอักษรสำริด'],
            ['小篆结构匀称端庄', 'Graceful balanced Seal form', 'Сбалансированная форма сяочжуань', '小篆で均整の取れた形', '소전에서 균형 잡힌 형태', 'สมดุลงดงามในอักษรตราเล็ก'],
            ['左窄右宽的隶书布局', 'Narrow left, taller right in Clerical', 'Левая часть уже правой', '左が狭く右が伸びる隷書', '왼쪽이 좁고 오른쪽이 긴 예서', 'ซ้ายแคบขวาสูงในอักษรลี่ซู'],
            ['现代楷书「明」端正大方', 'Modern Regular script 明', 'Современное «明»', '現代標準楷書「明」', '현대 표준 해서 「明」', 'ตัวบรรจงมาตรฐาน 明'],
          ],
        ),
      },
      {
        char: '早',
        pinyin: 'zǎo',
        meaning: loc(['早晨；提早', 'early; morning', 'рано; утро', '早い・朝', '이르다; 아침', 'เช้า; เร็ว']),
        formation: 'compound',
        components: ['日', '十'],
        parentChar: '日',
        story: loc([
          '太阳（日）刚刚升到草木（十）之上，描绘清晨旭日初升的时刻，表示“早晨、提早”。',
          'The sun (日) rising just above the grass/horizon (十) — capturing the very start of morning.',
          'Солнце (日), поднимающееся над травой (十) — образ раннего утра.',
          '太陽（日）が草木（十）の上に昇る朝の光景から「早い・朝」を表します。',
          '태양(日)이 풀(十) 위로 막 떠오른 새벽 풍경에서 ‘아침·이르다’가 나왔습니다.',
          'ดวงอาทิตย์ (日) เพิ่งโผล่พ้นยอดหญ้า (十) สื่อถึงยามเช้าตรู่',
        ]),
        stages: makeStages(
          [...transformPaths(SUN_ORACLE, 0.56, 0.50, 22, 8), 'M50 56 L50 86', 'M32 68 L68 68'],
          [...transformPaths(SUN_BRONZE, 0.56, 0.50, 22, 8), 'M50 56 L50 86', 'M28 68 L72 68'],
          [...transformPaths(SUN_SEAL, 0.58, 0.48, 21, 8), 'M50 54 L50 86', 'M24 68 L76 68'],
          [...transformPaths(SUN_CLERICAL, 0.62, 0.46, 19, 8), 'M18 68 L82 68', 'M50 54 L50 86'],
          [...transformPaths(SUN_REGULAR, 0.62, 0.46, 19, 8), 'M16 68 L84 68', 'M50 54 L50 88'],
          [
            ['初升太阳悬于草甲之上', 'Rising sun over sprouting grass', 'Восходящее солнце над ростком', '草の上に昇る朝日', '새싹 위로 떠오르는 아침 해', 'อาทิตย์แรกขึ้นเหนือยอดหญ้า'],
            ['上下结构初具雏形', 'Top-bottom form emerges', 'Складывается вертикальная структура', '上下構造が形作られる', '상하 구조가 자리 잡음', 'เริ่มเป็นโครงสร้างบน-ล่าง'],
            ['小篆日形规整，十笔直立', 'Neat Seal sun above vertical 十', 'Ровная форма сяочжуань', '小篆で端正に整う', '소전에서 단정하게 정돈됨', 'จัดวางสมส่วนในอักษรตราเล็ก'],
            ['隶书下方横画舒展稳重', 'Wide stabilizing bar in Clerical', 'Широкая горизонталь в лишу', '隷書で下の横線が広がる', '예서에서 아래 가로획이 넓어짐', 'ขีดแนวนอนล่างแผ่กว้างมั่นคง'],
            ['现代标准楷书「早」', 'Modern Regular script 早', 'Современное «早»', '現代標準楷書「早」', '현대 표준 해서 「早」', 'ตัวบรรจงมาตรฐาน 早'],
          ],
        ),
      },
      {
        char: '晴',
        pinyin: 'qíng',
        meaning: loc(['天气晴朗', 'sunny; clear', 'ясный', '晴れ', '맑다', 'ฟ้าโปร่ง; แดดออก']),
        formation: 'phono-semantic',
        components: ['日', '青'],
        parentChar: '日',
        story: loc([
          '形声字：左边的「日」表示与太阳天气有关，右边的「青」既提示读音（qíng），也让人联想到雨后碧青澄澈的天空。',
          'Phono-semantic: 日 (sun) signals clear weather, while 青 hints at the pronunciation (qíng) and evokes a crisp blue sky.',
          'Фоноидеограмма: 日 (солнце) даёт смысл погоды, а 青 — звучание и образ синего неба.',
          '形声文字：「日」が太陽・天気を表し、「青」が音（qíng）と青空の爽やかさを添えます。',
          '형성자: 「日」은 태양·날씨 뜻을, 「青」은 음(qíng)과 푸른 하늘의 이미지를 담습니다.',
          'อักษรประสมรูป-เสียง: 日 บอกความหมายเกี่ยวกับแดดและอากาศ ส่วน 青 บอกเสียง (qíng) และสื่อถึงท้องฟ้าสีครามใส',
        ]),
        stages: makeStages(
          [...transformPaths(SUN_ORACLE, 0.36, 0.64, 4, 18), 'M68 20 L68 50', 'M50 32 L86 32', 'M46 48 L90 48', 'M54 58 L82 58 L82 84 L54 84 Z'],
          [...transformPaths(SUN_BRONZE, 0.36, 0.64, 4, 18), 'M68 20 L68 50', 'M50 32 L86 32', 'M46 48 L90 48', 'M54 58 L82 58 L82 84 L54 84 Z'],
          [...transformPaths(SUN_SEAL, 0.35, 0.64, 4, 18), 'M68 18 L68 50', 'M50 28 L86 28', 'M52 38 L84 38', 'M44 48 L90 48', 'M54 56 L82 56 L82 84 L54 84 Z', 'M54 70 L82 70'],
          [...transformPaths(SUN_CLERICAL, 0.34, 0.64, 4, 18), 'M68 16 L68 48', 'M48 26 L86 26', 'M52 36 L82 36', 'M44 48 L90 48', 'M52 56 L82 56 L82 86 L74 82', 'M52 56 L52 86', 'M52 68 L82 68'],
          [...transformPaths(SUN_REGULAR, 0.34, 0.62, 4, 18), 'M68 16 L68 46', 'M48 26 L86 26', 'M52 36 L82 36', 'M44 46 L90 46', 'M52 55 L82 55 L82 86 L74 81', 'M52 55 L52 86', 'M52 67 L82 67', 'M52 76 L82 76'],
          [
            ['以日示晴，象征云散日出', 'Sun symbolizes clouds clearing', 'Солнце знаменует ясное небо', '太陽が晴れを示す', '해로 맑은 날씨를 나타냄', 'ดวงอาทิตย์สื่อถึงฟ้าเปิด'],
            ['与表音部件结合的早期形态', 'Early pairing with phonetic element', 'Раннее сочетание с фонетиком', '音符との結合が進む', '소리 부품과의 결합이 시작됨', 'เริ่มจับคู่กับส่วนประกอบบอกเสียง'],
            ['小篆结构工整，形声兼备', 'Well-formed Seal phono-semantic', 'Чёткая фоноидеограмма в сяочжуань', '小篆で形声構造が完成', '소전에서 형성 구조 완성', 'โครงสร้างรูป-เสียงลงตัว'],
            ['隶书左日窄长，右青舒展', 'Compact left 日, spacious right 青', 'Узкое 日 слева, просторное 青 справа', '左の日が細く右の青が整う', '왼쪽 日은 좁고 오른쪽 青은 시원함', '日 ด้านซ้ายเพรียว 青 ด้านขวากว้าง'],
            ['现代标准楷书「晴」', 'Modern Regular script 晴', 'Современное «晴»', '現代標準楷書「晴」', '현대 표준 해서 「晴」', 'ตัวบรรจงมาตรฐาน 晴'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-shui',
    rootComponent: '水',
    category: 'nature',
    title: loc(['「水」字家族 · 川流不息', 'Water Family · Flowing Streams', 'Семья «水» · Течение воды', '「水」の字族・流れる水', '「水」 자족 · 흐르는 물', 'ตระกูล 「水」 · สายน้ำไม่หยุดนิ่ง']),
    subtitle: loc(['水化作三点水「氵」，衍生出河、冰、泉等自然水景', 'Water (水/氵) branches into river (河), ice (冰), and spring (泉)', 'Вода (水/氵) порождает реку (河), лёд (冰) и родник (泉)', '「水・氵」から広がる川（河）・氷（冰）・泉のつながり', '물(水/氵)에서 파생된 강(河)·얼음(冰)·샘(泉)', 'น้ำ (水/氵) แตกแขนงเป็นแม่น้ำ (河) น้ำแข็ง (冰) และน้ำพุ (泉)']),
    accentColor: '#2B4C7E',
    nodes: [
      {
        char: '水',
        pinyin: 'shuǐ',
        meaning: loc(['水；水流', 'water', 'вода', '水・みず', '물', 'น้ำ']),
        formation: 'pictograph',
        components: ['水'],
        story: loc([
          '甲骨文的「水」画着中间一条蜿蜒流动的水波，两侧飞溅着晶莹的小水滴，仿佛能听见潺潺流水声。',
          'Oracle Bone 水 sketches a winding stream down the center flanked by sparkling droplets on both sides.',
          'В цзягувэнь «水» изображает извилистый поток посередине и капли воды по бокам.',
          '甲骨文字の「水」は中央にうねる水流、両脇に飛び散る水しぶきを描いています。',
          '갑골문 「水」는 가운데 굽이치는 물줄기와 양옆으로 튀는 물방울을 그렸습니다.',
          'อักษรกระดูกเสี่ยงทายของ 水 วาดสายน้ำคดเคี้ยวตรงกลางพร้อมหยดน้ำกระเซ็นสองข้าง',
        ]),
        stages: makeStages(WATER_ORACLE, WATER_BRONZE, WATER_SEAL, WATER_CLERICAL, WATER_REGULAR, [
          ['蜿蜒溪流与飞溅水滴', 'Winding stream and water droplets', 'Поток воды и капли', 'うねる流れと水しぶき', '굽이치는 물줄기와 물방울', 'สายน้ำคดเคี้ยวและหยดน้ำ'],
          ['水流曲线更显流畅浑圆', 'Fluid curves in Bronze script', 'Плавные линии в цзиньвэнь', '金文で柔らかな曲線に', '금문에서 부드러운 곡선으로', 'เส้นสายลื่นไหลขึ้น'],
          ['小篆中流拉直，水纹对称', 'Centered vertical flow in Seal', 'Симметричные струи в сяочжуань', '小篆で中央が真っ直ぐに', '소전에서 중심이 곧아짐', 'สายน้ำกลางตั้งตรงสมมาตร'],
          ['隶书化曲线为钩、折、撇、捺', 'Curves become crisp hooks & sweeps', 'Кривые становятся прямыми чертами', '隷書で折れと払いに変化', '예서에서 꺾임과 파임으로 정돈', 'ปรับเส้นโค้งเป็นขีดตวัดคมชัด'],
          ['现代标准楷书「水」', 'Modern Regular script 水', 'Современное «水»', '現代標準楷書「水」', '현대 표준 해서 「水」', 'ตัวบรรจงมาตรฐาน 水'],
        ]),
      },
      {
        char: '河',
        pinyin: 'hé',
        meaning: loc(['河流', 'river', 'река', '川・かわ', '강', 'แม่น้ำ']),
        formation: 'phono-semantic',
        components: ['氵', '可'],
        parentChar: '水',
        story: loc([
          '当「水」作为偏旁位于左侧时，简化成三滴水的「氵」；右边「可」表读音，最初专指奔腾的黄河，后泛指江河。',
          'On the left side, 水 condenses into three water drops 氵; 可 provides the phonetic cue. Originally named the Yellow River, now any river.',
          'Слева «水» превращается в три капли «氵», а «可» даёт звучание — река.',
          '左側の「水」が三滴のさんずい「氵」になり、「可」が音を表す「河」です。',
          '왼쪽에 놓인 「水」가 삼수변 「氵」으로 줄어들고 「可」가 음을 더해 강을 뜻합니다.',
          'เมื่อ 水 อยู่ด้านซ้ายจะย่อเป็นหยดน้ำสามหยด 氵 คู่กับ 可 ที่บอกเสียง หมายถึงแม่น้ำ',
        ]),
        stages: makeStages(
          ['M22 22 L28 32', 'M18 46 L26 56', 'M22 76 L30 62', 'M42 26 L84 26', 'M76 26 L76 80 L66 74', 'M46 44 L64 44 L64 64 L46 64 Z'],
          ['M22 22 L28 32', 'M18 46 L26 56', 'M22 76 L30 62', 'M42 26 L84 26', 'M76 26 L76 80 L66 74', 'M46 44 L64 44 L64 64 L46 64 Z'],
          [...transformPaths(WATER_SEAL, 0.32, 0.80, 4, 10), 'M42 24 L84 24', 'M76 24 L76 80 L66 74', 'M46 44 L64 44 L64 64 L46 64 Z'],
          ['M22 24 L30 32', 'M18 48 L28 56', 'M20 78 L30 64', 'M40 24 L86 24', 'M76 24 L76 82 L66 76', 'M44 44 L64 44 L64 64 L44 64 Z'],
          ['M22 22 L30 30', 'M18 46 L27 54', 'M20 78 L30 62', 'M38 24 L86 24', 'M76 24 L76 82 L66 76', 'M44 44 L64 44 L64 64 L44 64 Z'],
          [
            ['水旁加可，最初特指黄河', 'Water + 可, originally Yellow River', 'Вода + 可, изначально река Хуанхэ', '水と可で元は黄河を指した', '물과 可가 만나 본래 황하를 뜻함', 'น้ำคู่กับ 可 เดิมใช้เรียกแม่น้ำหวงเหอ'],
            ['金文形声结构稳定成熟', 'Mature phono-semantic in Bronze', 'Устойчивая структура в цзиньвэнь', '金文で構造が安定', '금문에서 구조가 안정됨', 'โครงสร้างคงที่ในอักษรสำริด'],
            ['小篆左边保留完整水纹', 'Full water curve in Small Seal', 'Полный контур воды в сяочжуань', '小篆では左が「水」の形', '소전에서는 왼쪽에 물결이 남음', 'อักษรตราเล็กยังคงเส้นสายน้ำด้านซ้าย'],
            ['隶书简化为干练的三点水「氵」', 'Condensed to 3-drop 氵 in Clerical', 'Сократилось до трёх капель «氵»', '隷書で三点の「氵」へ簡略化', '예서에서 삼수변 「氵」으로 간소화', 'ย่อเป็นหยดน้ำสามจุด 氵'],
            ['现代标准楷书「河」', 'Modern Regular script 河', 'Современное «河»', '現代標準楷書「河」', '현대 표준 해서 「河」', 'ตัวบรรจงมาตรฐาน 河'],
          ],
        ),
      },
      {
        char: '冰',
        pinyin: 'bīng',
        meaning: loc(['冰块；寒冷', 'ice', 'лёд', '氷・こおり', '얼음', 'น้ำแข็ง']),
        formation: 'compound',
        components: ['冫', '水'],
        parentChar: '水',
        story: loc([
          '左边的「冫（两点水）」原像水结冰时的裂纹，与右边的「水」合在一起，表示水遇冷凝结成坚硬的冰。',
          'Two dots 冫 (ice crystal cracks) beside 水 (water) depict water freezing solid into ice.',
          'Две капли «冫» (лёд) рядом с «水» (вода) — вода, замёрзшая в лёд.',
          '氷の割れ目を表すにすい「冫」と「水」を合わせ、水が凍った「氷」を表します。',
          '얼음 결정을 뜻하는 이수변(冫)과 물(水)이 합쳐져 물이 언 ‘얼음’을 뜻합니다.',
          'จุดสองจุด 冫 (รอยผลึกน้ำแข็ง) คู่กับ น้ำ 水 สื่อถึงน้ำที่จับตัวแข็งเป็นน้ำแข็ง',
        ]),
        stages: makeStages(
          ['M22 30 L30 42', 'M20 72 L32 56', ...transformPaths(WATER_ORACLE, 0.62, 0.85, 34, 8)],
          ['M22 30 L30 42', 'M20 72 L32 56', ...transformPaths(WATER_BRONZE, 0.62, 0.85, 34, 8)],
          ['M22 28 L30 42', 'M20 74 L32 56', ...transformPaths(WATER_SEAL, 0.62, 0.85, 34, 8)],
          ['M20 30 L30 40', 'M18 76 L32 58', ...transformPaths(WATER_CLERICAL, 0.62, 0.86, 34, 7)],
          ['M20 28 L30 38', 'M18 76 L32 58', ...transformPaths(WATER_REGULAR, 0.62, 0.88, 34, 6)],
          [
            ['以冰凌之纹会意凝水成冰', 'Ice crack strokes beside water', 'Трещины льда рядом с водой', '氷の結晶と水の組み合わせ', '얼음 무늬와 물의 결합', 'ลายผลึกน้ำแข็งคู่กับน้ำ'],
            ['两点水象征寒气凝结', 'Two strokes denote freezing cold', 'Две черты передают холод', '二点が冷気を象徴', '두 점이 차가운 기운을 상징', 'สองขีดสื่อถึงความหนาวเย็น'],
            ['小篆冰水并立，层次清晰', 'Clear side-by-side Seal form', 'Чёткая форма сяочжуань', '小篆で左右が整う', '소전에서 좌우가 명료함', 'ซ้ายขวาสมดุลในอักษรตราเล็ก'],
            ['隶书两点水与楷体接近', 'Clerical 冫 approaches modern look', 'В лишу близко к современному', '隷書で現代の形に近づく', '예서에서 현대 형태에 가까워짐', 'ใกล้เคียงรูปแบบปัจจุบัน'],
            ['现代标准楷书「冰」', 'Modern Regular script 冰', 'Современное «冰»', '現代標準楷書「冰」', '현대 표준 해서 「冰」', 'ตัวบรรจงมาตรฐาน 冰'],
          ],
        ),
      },
      {
        char: '泉',
        pinyin: 'quán',
        meaning: loc(['泉水；源泉', 'spring; fountain', 'родник; источник', '泉・いずみ', '샘; 원천', 'น้ำพุ']),
        formation: 'pictograph',
        components: ['白', '水'],
        parentChar: '水',
        story: loc([
          '古字像山岩洞口涌出清澈洁白的泉水；楷书将上部写作「白」、下部写作「水」，好似清白甘甜的流水。',
          'Ancient forms drew pure water gushing from a rock crevice; Regular script renders it as 白 (white/pure) over 水 (water).',
          'Древний знак рисовал воду, бьющую из скалы; в кайшу — «白» (чистый) над «水» (вода).',
          '岩間から清らかな水が湧き出る象形。楷書では澄んだ水を「白＋水」で表します。',
          '바위틈에서 맑은 물이 솟아오르는 모습으로, 해서에서는 「白(맑다)+水(물)」로 씁니다.',
          'อักษรโบราณวาดภาพน้ำใสพุ่งออกจากซอกหิน ตัวบรรจงเขียนเป็น 白 (ขาวใส) อยู่เหนือ 水 (น้ำ)',
        ]),
        stages: makeStages(
          ['M36 18 C36 42 64 42 64 18', 'M50 38 L50 84', 'M36 52 Q30 68 24 80', 'M64 52 Q70 68 76 80'],
          ['M34 18 C34 44 66 44 66 18', 'M50 40 L50 84', 'M34 52 Q28 68 22 80', 'M66 52 Q72 68 78 80'],
          ['M34 18 L66 18 L66 44 L34 44 Z', 'M34 32 L66 32', ...transformPaths(WATER_SEAL, 0.72, 0.50, 14, 46)],
          ['M50 12 L44 20', 'M30 20 L70 20 L70 46 L30 46 Z', 'M30 33 L70 33', ...transformPaths(WATER_CLERICAL, 0.78, 0.50, 11, 46)],
          ['M50 10 L44 19', 'M30 19 L70 19 L70 46 L30 46 Z', 'M30 33 L70 33', ...transformPaths(WATER_REGULAR, 0.80, 0.52, 10, 45)],
          [
            ['石穴涌水，生机盎然', 'Water gushing from a stone opening', 'Вода бьёт из скального отверстия', '岩の穴から水が湧き出る象形', '바위 구멍에서 물이 솟는 모습', 'น้ำพุ่งออกจากโพรงหิน'],
            ['金文泉口圆润，水流舒展', 'Smooth spring mouth in Bronze', 'Плавный исток в цзиньвэнь', '金文で泉の口が丸みを帯びる', '금문에서 샘 입구가 둥글어짐', 'ปากบ่อน้ำพุโค้งมน'],
            ['小篆上部渐成「白」形', 'Upper part turns into 白 in Seal', 'Верхняя часть становится «白»', '小篆で上部が「白」の形へ', '소전에서 윗부분이 「白」으로 변함', 'ส่วนบนเริ่มกลายเป็นรูป 白'],
            ['隶书上下分工明确：白+水', 'Clear 白 over 水 in Clerical', 'Чёткое деление 白 + 水', '隷書で「白」と「水」に整う', '예서에서 白+水 구조 확정', 'แบ่งชัดเจนเป็น 白 เหนือ 水'],
            ['现代标准楷书「泉」', 'Modern Regular script 泉', 'Современное «泉»', '現代標準楷書「泉」', '현대 표준 해서 「泉」', 'ตัวบรรจงมาตรฐาน 泉'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-ren',
    rootComponent: '人',
    category: 'human',
    title: loc(['「人」字家族 · 众志成城', 'Person Family · Together We Stand', 'Семья «人» · Единство людей', '「人」の字族・人から大衆へ', '「人」 자족 · 사람에서 대중으로', 'ตระกูล 「人」 · จากหนึ่งคนสู่ผู้คน']),
    subtitle: loc(['人→从→众，以及张开双臂的「大」与头顶苍穹的「天」', '人→从→众 (1, 2, 3 people), plus 大 (wide arms) & 天 (sky above)', '人→从→众 (1, 2, 3 человека), а также 大 и 天', '人・从・众の重なりと「大」「天」への展開', '人→从→众의 결합과 두 팔 벌린 大·하늘 天', '人→从→众 (1, 2, 3 คน) พร้อม 大 (กางแขน) และ 天 (ฟ้าเหนือศีรษะ)']),
    accentColor: '#B83B2A',
    nodes: [
      {
        char: '人',
        pinyin: 'rén',
        meaning: loc(['人；人类', 'person; human', 'человек', '人・ひと', '사람', 'คน; มนุษย์']),
        formation: 'pictograph',
        components: ['人'],
        story: loc([
          '甲骨文的「人」像一个侧面站立、微微鞠躬的人影，展现谦逊有礼的姿态；后来演变为一撇一捺相互支撑的两笔。',
          'Oracle Bone 人 outlines a standing person in profile with a gentle bow; later it became two mutually supporting strokes.',
          'В цзягувэнь «人» — профиль стоящего человека; позже стал двумя взаимно опирающимися чертами.',
          '甲骨文字の「人」は横向きに立つ人の姿。のちに支え合う二画になりました。',
          '갑골문 「人」은 옆으로 서서 인사하는 사람 모습이며, 두 획이 서로 기대어 지탱합니다.',
          'อักษรกระดูกเสี่ยงทายของ 人 วาดภาพคนยืนด้านข้าง ต่อมาจึงกลายเป็นสองขีดที่ค้ำจุนซึ่งกันและกัน',
        ]),
        stages: makeStages(REN_ORACLE, REN_BRONZE, REN_SEAL, REN_CLERICAL, REN_REGULAR, [
          ['侧面垂臂站立的人形', 'Side profile of a standing person', 'Профиль стоящего человека', '横向きに立つ人の象形', '옆으로 선 사람의 모습', 'ภาพคนยืนมองจากด้านข้าง'],
          ['线条柔韧，身姿挺拔', 'Graceful posture in Bronze', 'Плавный силуэт в цзиньвэнь', '金文でしなやかな姿へ', '금문에서 부드러운 선으로', 'ท่วงท่ายืนสง่างาม'],
          ['小篆呈弧线人字形', 'Curved arch form in Small Seal', 'Дуги в сяочжуань', '小篆で柔らかな曲線', '소전에서 둥근 아치형', 'เส้นโค้งอ่อนช้อยในอักษรตราเล็ก'],
          ['隶书一撇一捺彼此支撑', 'Mutually supporting strokes in Clerical', 'Две опирающиеся черты в лишу', '隷書で支え合う二画に', '예서에서 두 획이 서로 받침', 'สองขีดค้ำยันกันชัดเจน'],
          ['现代标准楷书「人」', 'Modern Regular script 人', 'Современное «人»', '現代標準楷書「人」', '현대 표준 해서 「人」', 'ตัวบรรจงมาตรฐาน 人'],
        ]),
      },
      {
        char: '从',
        pinyin: 'cóng',
        meaning: loc(['跟随；从…起', 'follow; from', 'следовать; от', '従う・〜から', '따르다; ~부터', 'ติดตาม; จาก']),
        formation: 'compound',
        components: ['人', '人'],
        parentChar: '人',
        story: loc([
          '两个「人」一前一后相随而行，本义就是“跟随、听从”，后来也常用来表示起点“从……到……”。',
          'One person walking right behind another — originally meaning “follow”, and also used as “from”.',
          'Два человека идут друг за другом — «следовать», а также предлог «от».',
          '二人の「人」が前後に続いて歩く姿から「従う・〜から」の意味になります。',
          '두 사람(人)이 앞뒤로 따라 걷는 모습에서 ‘따르다’와 ‘~부터’라는 뜻이 생겼습니다.',
          'คนสองคนเดินตามกันเป็นแถว ความหมายเดิมคือติดตาม และใช้เป็นคำบุพบทว่า จาก',
        ]),
        stages: makeStages(
          [...transformPaths(REN_ORACLE, 0.48, 0.84, 4, 8), ...transformPaths(REN_ORACLE, 0.48, 0.84, 48, 8)],
          [...transformPaths(REN_BRONZE, 0.48, 0.84, 4, 8), ...transformPaths(REN_BRONZE, 0.48, 0.84, 48, 8)],
          [...transformPaths(REN_SEAL, 0.48, 0.84, 4, 8), ...transformPaths(REN_SEAL, 0.48, 0.84, 48, 8)],
          [...transformPaths(REN_CLERICAL, 0.46, 0.82, 4, 10), ...transformPaths(REN_CLERICAL, 0.50, 0.86, 46, 7)],
          ['M36 22 Q28 54 14 78', 'M30 50 L44 68', ...transformPaths(REN_REGULAR, 0.52, 0.88, 44, 6)],
          [
            ['二人相随，一前一后', 'Two people walking in single file', 'Двое идут друг за другом', '二人が続いて歩く姿', '두 사람이 뒤따라 걷는 모습', 'คนสองคนเดินตามกัน'],
            ['金文双人步调一致', 'Synchronized pair in Bronze', 'Слаженная пара в цзиньвэнь', '金文で歩調が揃う', '금문에서 보폭이 맞춰짐', 'ก้าวเดินพร้อมเพรียงกัน'],
            ['小篆双人并列柔和', 'Smooth twin figures in Seal', 'Плавные фигуры в сяочжуань', '小篆で柔らかな二人の形', '소전에서 부드러운 쌍인 형태', 'เส้นโค้งคู่กันอย่างอ่อนโยน'],
            ['左人略收，右人舒展', 'Left person yields to right', 'Левая фигура компактнее правой', '左が控えめ、右が伸びやか', '왼쪽 사람은 작고 오른쪽은 큼', 'คนซ้ายย่อลงหลบให้คนขวา'],
            ['现代标准楷书「从」', 'Modern Regular script 从', 'Современное «从»', '現代標準楷書「从」', '현대 표준 해서 「从」', 'ตัวบรรจงมาตรฐาน 从'],
          ],
        ),
      },
      {
        char: '众',
        pinyin: 'zhòng',
        meaning: loc(['众人；大众', 'crowd; masses', 'толпа; публика', '大衆・多い', '대중; 무리', 'ฝูงชน; มวลชน']),
        formation: 'compound',
        components: ['人', '人', '人'],
        parentChar: '从',
        story: loc([
          '三个「人」汇聚在一起，像「木→林→森」一样，以“三”表“多”，表示许许多多的人，即“大众、观众”。',
          'Just like 木→林→森, three 人 gather together to mean a multitude — “crowd” and “audience”.',
          'Как 木→林→森, три «人» вместе означают множество людей — «публика, массы».',
          '「木・林・森」と同じく三つの「人」でたくさんの人々「大衆」を表します。',
          '「木·林·森」처럼 세 사람(人)이 모여 수많은 사람인 ‘대중’을 나타냅니다.',
          'เช่นเดียวกับ 木→林→森 คนสามคนมารวมกันสื่อถึงผู้คนจำนวนมากหรือมวลชน',
        ]),
        stages: makeStages(
          [...transformPaths(REN_ORACLE, 0.44, 0.44, 28, 6), ...transformPaths(REN_ORACLE, 0.44, 0.44, 6, 50), ...transformPaths(REN_ORACLE, 0.44, 0.44, 50, 50)],
          [...transformPaths(REN_BRONZE, 0.44, 0.44, 28, 6), ...transformPaths(REN_BRONZE, 0.44, 0.44, 6, 50), ...transformPaths(REN_BRONZE, 0.44, 0.44, 50, 50)],
          [...transformPaths(REN_SEAL, 0.44, 0.44, 28, 6), ...transformPaths(REN_SEAL, 0.44, 0.44, 6, 50), ...transformPaths(REN_SEAL, 0.44, 0.44, 50, 50)],
          [...transformPaths(REN_CLERICAL, 0.54, 0.44, 23, 6), ...transformPaths(REN_CLERICAL, 0.44, 0.45, 6, 50), ...transformPaths(REN_CLERICAL, 0.44, 0.45, 50, 50)],
          [...transformPaths(REN_REGULAR, 0.56, 0.44, 22, 6), ...transformPaths(REN_REGULAR, 0.44, 0.45, 5, 50), ...transformPaths(REN_REGULAR, 0.44, 0.45, 51, 50)],
          [
            ['三人成众，人声鼎沸', 'Three people represent a crowd', 'Трое образуют толпу', '三人の人で大勢を表現', '세 사람이 모여 무리를 이룸', 'คนสามคนสื่อถึงฝูงชน'],
            ['金文三人并聚，意蕴丰厚', 'Clustered trio in Bronze', 'Сплочённая тройка в цзиньвэнь', '金文で三人が集う', '금문에서 세 사람이 어우러짐', 'รวมกลุ่มแน่นแฟ้น'],
            ['小篆结构均衡舒朗', 'Balanced triangle in Seal', 'Сбалансированный треугольник', '小篆で均整ある三角形', '소전에서 균형 잡힌 삼각형', 'ทรงสามเหลี่ยมสมส่วน'],
            ['上方之人展开罩住下方二人', 'Top figure arches over lower two', 'Верхняя фигура шире нижних', '上の人が下二人を包む配置', '위 사람이 아래 둘을 감싸는 구도', 'คนด้านบนแผ่คลุมสองคนด้านล่าง'],
            ['现代标准楷书「众」', 'Modern Regular script 众', 'Современное «众»', '現代標準楷書「众」', '현대 표준 해서 「众」', 'ตัวบรรจงมาตรฐาน 众'],
          ],
        ),
      },
      {
        char: '大',
        pinyin: 'dà',
        meaning: loc(['大；宽广', 'big; great', 'большой', '大きい', '크다', 'ใหญ่']),
        formation: 'pictograph',
        components: ['大'],
        parentChar: '人',
        story: loc([
          '正面站立、张开双臂与双腿的成年人形象，展示“高大、宽广”的体态，是「太、天、夫」共同的母字。',
          'A front-facing adult stretching arms and legs wide — depicting “big” and serving as the root of 太, 天, and 夫.',
          'Человек анфас, широко раскинувший руки и ноги — образ «большого».',
          '両手両足を大きく広げた正面の人の姿から「大きい」を表します。',
          '정면으로 서서 양팔과 다리를 활짝 벌린 어른 모습에서 ‘크다’가 유래했습니다.',
          'ภาพผู้ใหญ่ยืนหันหน้ากางแขนกางขากว้าง สื่อถึงความใหญ่โต และเป็นรากของ 太, 天, 夫',
        ]),
        stages: makeStages(
          ['M20 42 Q50 34 80 42', 'M50 18 L50 52', 'M50 52 Q36 70 24 84', 'M50 52 Q64 70 76 84'],
          ['M18 40 Q50 36 82 40', 'M50 16 L50 50', 'M50 50 Q36 68 22 84', 'M50 50 Q64 68 78 84'],
          ['M18 40 L82 40', 'M50 16 L50 48', 'M50 48 Q36 68 20 84', 'M50 48 Q64 68 80 84'],
          ['M16 42 L84 42', 'M50 16 Q46 58 18 84', 'M48 44 Q64 68 84 84'],
          ['M16 42 L84 42', 'M50 16 Q46 58 18 84', 'M48 44 Q64 68 84 84'],
          [
            ['正面伸臂张腿的成年人', 'Front-facing person with open arms', 'Человек с раскинутыми руками', '両手を広げた正面の人', '팔다리를 벌린 정면 사람', 'คนกางแขนกางขาหันหน้าตรง'],
            ['双臂微弧，气势宽展', 'Broad open stance in Bronze', 'Широкий размах в цзиньвэнь', '金文で力強い広がり', '금문에서 넓고 힘찬 자세', 'ท่วงท่าผึ่งผายกว้างขวาง'],
            ['小篆对称舒朗', 'Symmetric Seal lines', 'Симметрия в сяочжуань', '小篆で左右対称に', '소전에서 좌우 대칭', 'สมมาตรในอักษรตราเล็ก'],
            ['隶书一横一撇一捺极简有力', 'Crisp 3-stroke Clerical form', 'Три чёткие черты в лишу', '隷書で力強い三画に', '예서에서 힘찬 세 획으로', 'สามขีดเรียบง่ายทรงพลัง'],
            ['现代标准楷书「大」', 'Modern Regular script 大', 'Современное «大»', '現代標準楷書「大」', '현대 표준 해서 「大」', 'ตัวบรรจงมาตรฐาน 大'],
          ],
        ),
      },
      {
        char: '天',
        pinyin: 'tiān',
        meaning: loc(['天空；一天', 'sky; heaven; day', 'небо; день', '天・空・日', '하늘; 날', 'ท้องฟ้า; วัน']),
        formation: 'ideograph',
        components: ['一', '大'],
        parentChar: '大',
        story: loc([
          '在正面站立的「大」字头顶加上一横，原本指人的头顶，随后引申为人们仰望时头顶上无边无际的「天空」。',
          'Adding a top line over 大 (a standing person) originally marked the crown of the head, then expanded to the vast sky above us.',
          'Черта над головой «大» сначала означала макушку, а затем — бескрайнее небо над головой.',
          '「大」の頭上に一横を加え、頭の上、さらには見上げる「空・天」を表します。',
          '「大」의 머리 위에 한 획을 더해 정수리를 가리키다, 머리 위 드넓은 ‘하늘’을 뜻하게 되었습니다.',
          'เติมขีดบนเหนือศีรษะของ 大 เดิมหมายถึงกระหม่อม แล้วขยายความหมายเป็นท้องฟ้ากว้างใหญ่เหนือศีรษะ',
        ]),
        stages: makeStages(
          ['M38 14 C38 28 62 28 62 14 C62 8 38 8 38 14 Z', 'M22 44 L78 44', 'M50 28 L50 54', 'M50 54 L26 84', 'M50 54 L74 84'],
          ['M30 20 L70 20', 'M20 44 L80 44', 'M50 20 L50 52', 'M50 52 L24 84', 'M50 52 L76 84'],
          ['M26 22 L74 22', 'M20 46 L80 46', 'M50 22 L50 54', 'M50 54 Q36 72 20 84', 'M50 54 Q64 72 80 84'],
          ['M24 22 L76 22', 'M16 48 L84 48', 'M50 22 Q46 62 18 84', 'M48 48 Q64 70 84 84'],
          ['M24 22 L76 22', 'M16 48 L84 48', 'M50 22 Q46 62 18 84', 'M48 48 Q64 70 84 84'],
          [
            ['甲骨文突出人的圆头顶', 'Emphasized head above standing body', 'Выделенная голова над фигурой', '人の頭部を大きく描いた甲骨文', '사람의 머리를 강조한 갑골문', 'เน้นส่วนศีรษะเหนือร่างคน'],
            ['金文圆头渐化为一短横', 'Head turns into a top horizontal bar', 'Голова превращается в верхнюю черту', '金文で頭が一横へ変化', '금문에서 머리가 윗가로획으로 변함', 'ส่วนศีรษะกลายเป็นขีดบน'],
            ['小篆上横如苍穹覆盖', 'Top bar vaults like the sky', 'Верхняя черта словно небосвод', '小篆で天を覆う一横へ', '소전에서 하늘처럼 덮는 윗획', 'ขีดบนเปรียบเสมือนผืนฟ้า'],
            ['隶书四笔舒展大方', 'Four open, balanced Clerical strokes', 'Четыре просторные черты', '隷書で四画が堂々と整う', '예서에서 네 획이 시원하게 정돈', 'สี่ขีดสง่างามในอักษรลี่ซู'],
            ['现代标准楷书「天」', 'Modern Regular script 天', 'Современное «天»', '現代標準楷書「天」', '현대 표준 해서 「天」', 'ตัวบรรจงมาตรฐาน 天'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-kou',
    rootComponent: '口',
    category: 'human',
    title: loc(['「口」字家族 · 言谈品尝', 'Mouth Family · Speech & Taste', 'Семья «口» · Речь и вкус', '「口」の字族・言葉と味', '「口」 자족 · 말과 맛', 'ตระกูล 「口」 · การพูดและลิ้มรส']),
    subtitle: loc(['由嘴巴「口」延伸出三口品尝的「品」、开口询问的「问」与「吃」', 'Mouth (口) grows into savor (品), ask (问), and eat (吃)', 'Рот (口) образует «品» (пробовать), «问» (спрашивать) и «吃» (есть)', '「口」から広がる「品・问・吃」の仲間', '입(口)에서 이어지는 맛보다(品)·묻다(问)·먹다(吃)', 'ปาก (口) แตกแขนงเป็น ชิม (品) ถาม (问) และ กิน (吃)']),
    accentColor: '#A34832',
    nodes: [
      {
        char: '口',
        pinyin: 'kǒu',
        meaning: loc(['嘴巴；出入口', 'mouth; opening', 'рот; вход', '口・くち', '입', 'ปาก; ทางเข้า']),
        formation: 'pictograph',
        components: ['口'],
        story: loc([
          '甲骨文的「口」像一张微微向上翘起的嘴巴，简洁传神；凡与说话、饮食、呼喊有关的字大多带「口」旁。',
          'Oracle Bone 口 resembles a smiling open mouth; characters related to speaking, eating, and calling mostly carry 口.',
          'В цзягувэнь «口» похож на улыбающийся рот; ключ речи и еды.',
          '甲骨文字の「口」は上向きの口の形。話す・食べる漢字の多くに使われます。',
          '갑골문 「口」는 살짝 웃는 입 모양이며, 말하기·먹기 관련 한자의 핵심 부수입니다.',
          'อักษรกระดูกเสี่ยงทายของ 口 เหมือนปากที่ยิ้มอยู่ เป็นหมวดนำหลักของอักษรเกี่ยวกับการพูดและการกิน',
        ]),
        stages: makeStages(KOU_ORACLE, KOU_BRONZE, KOU_SEAL, KOU_CLERICAL, KOU_REGULAR, [
          ['嘴角微扬的嘴巴象形', 'Smiling mouth pictograph', 'Пиктограмма рта', '口角の上がった口の象形', '입꼬리가 올라간 입 상형', 'ภาพปากที่มุมปากยกขึ้น'],
          ['金文轮廓圆浑饱满', 'Rounded contours in Bronze', 'Округлые линии в цзиньвэнь', '金文で丸みのある形', '금문에서 둥글고 풍만함', 'เส้นโค้งมนในอักษรสำริด'],
          ['小篆上平下圆', 'Flat top, curved bottom in Seal', 'Ровный верх и округлый низ', '小篆で上が平らに', '소전에서 위가 평평해짐', 'ด้านบนเรียบด้านล่างโค้ง'],
          ['隶书化为方正三笔', 'Squared into 3 crisp strokes', 'Чёткий квадрат в лишу', '隷書で四角い三画に', '예서에서 네모난 세 획으로', 'เป็นกรอบสี่เหลี่ยมสามขีด'],
          ['现代标准楷书「口」', 'Modern Regular script 口', 'Современное «口»', '現代標準楷書「口」', '현대 표준 해서 「口」', 'ตัวบรรจงมาตรฐาน 口'],
        ]),
      },
      {
        char: '品',
        pinyin: 'pǐn',
        meaning: loc(['品尝；物品；品质', 'taste; quality; product', 'пробовать; качество', '品・味わう', '품; 맛보다', 'ชิม; คุณภาพ; สินค้า']),
        formation: 'compound',
        components: ['口', '口', '口'],
        parentChar: '口',
        story: loc([
          '三个「口」叠加成「品」，本义为众多之物，又引申为小口慢饮细细「品尝」（如品茶），以及衡量「品质」。',
          'Three 口 stacked together express multitude, careful savoring (like sipping tea slowly), and judging quality.',
          'Три «口» вместе — множество, дегустация (как чаепитие) и оценка качества.',
          '三つの「口」でたくさんの物や、お茶をじっくり「味わう」意味を表します。',
          '세 개의 「口」가 모여 여럿을 뜻하고, 차를 천천히 음미하는 ‘품(品)’으로 확장됐습니다.',
          '口 สามตัวซ้อนกัน สื่อถึงสิ่งของมากมาย การค่อยๆ ลิ้มรส (เช่น จิบชา) และคุณภาพ',
        ]),
        stages: makeStages(
          [...transformPaths(KOU_ORACLE, 0.44, 0.44, 28, 6), ...transformPaths(KOU_ORACLE, 0.44, 0.44, 6, 50), ...transformPaths(KOU_ORACLE, 0.44, 0.44, 50, 50)],
          [...transformPaths(KOU_BRONZE, 0.44, 0.44, 28, 6), ...transformPaths(KOU_BRONZE, 0.44, 0.44, 6, 50), ...transformPaths(KOU_BRONZE, 0.44, 0.44, 50, 50)],
          [...transformPaths(KOU_SEAL, 0.44, 0.44, 28, 6), ...transformPaths(KOU_SEAL, 0.44, 0.44, 6, 50), ...transformPaths(KOU_SEAL, 0.44, 0.44, 50, 50)],
          [...transformPaths(KOU_CLERICAL, 0.44, 0.44, 28, 6), ...transformPaths(KOU_CLERICAL, 0.44, 0.44, 6, 50), ...transformPaths(KOU_CLERICAL, 0.44, 0.44, 50, 50)],
          [...transformPaths(KOU_REGULAR, 0.44, 0.44, 28, 6), ...transformPaths(KOU_REGULAR, 0.44, 0.44, 6, 50), ...transformPaths(KOU_REGULAR, 0.44, 0.44, 50, 50)],
          [
            ['三口相叠，示意众多与品鉴', 'Three mouths signifying abundance', 'Три рта — множество и вкус', '三つの口が重なる象形', '입 세 개가 겹친 모습', 'ปากสามอันซ้อนกัน'],
            ['金文呈稳固三角形布局', 'Steady pyramid in Bronze', 'Устойчивая пирамида', '安定した三角配置', '안정적인 삼각 구도', 'จัดวางสามเหลี่ยมมั่นคง'],
            ['小篆三口圆润一致', 'Uniform rounded mouths in Seal', 'Ровные контуры в сяочжуань', '小篆で均等に整う', '소전에서 고르게 정돈됨', 'กลมกลืนเท่ากันทั้งสามอัน'],
            ['隶书化作三个方正小口', 'Three crisp squares in Clerical', 'Три чётких квадрата', '隷書で三つの四角い口に', '예서에서 네모난 세 입으로', 'เป็นสี่เหลี่ยมคมชัดสามช่อง'],
            ['现代标准楷书「品」', 'Modern Regular script 品', 'Современное «品»', '現代標準楷書「品」', '현대 표준 해서 「品」', 'ตัวบรรจงมาตรฐาน 品'],
          ],
        ),
      },
      {
        char: '问',
        pinyin: 'wèn',
        meaning: loc(['询问；请教', 'ask; inquire', 'спрашивать', '問う・尋ねる', '묻다', 'ถาม']),
        formation: 'phono-semantic',
        components: ['门', '口'],
        parentChar: '口',
        story: loc([
          '在「门」里放一张「口」：站在门口张口打听消息或请教问题，既表形又会意，非常好记！',
          'A mouth (口) inside a doorway (门): standing at the door opening your mouth to ask a question!',
          'Рот (口) в дверях (门): стоять у порога и спрашивать — легко запомнить!',
          '「門」の中に「口」：門の前で口を開いて尋ねる様子そのままの漢字です。',
          '문(门) 안에 입(口): 문 앞에서 입을 열어 물어보는 모습이라 아주 쉽게 기억됩니다.',
          'ปาก (口) อยู่ในประตู (门): ยืนหน้าประตูแล้วเปิดปากถาม จำง่ายสุดๆ!',
        ]),
        stages: makeStages(
          [...MEN_ORACLE, ...transformPaths(KOU_ORACLE, 0.34, 0.34, 33, 50)],
          [...MEN_BRONZE, ...transformPaths(KOU_BRONZE, 0.34, 0.34, 33, 50)],
          [...MEN_SEAL, ...transformPaths(KOU_SEAL, 0.34, 0.34, 33, 50)],
          [...MEN_CLERICAL, ...transformPaths(KOU_CLERICAL, 0.36, 0.36, 32, 42)],
          [...MEN_REGULAR, ...transformPaths(KOU_REGULAR, 0.36, 0.36, 32, 42)],
          [
            ['双扇大门内张口发问', 'Mouth speaking inside double gates', 'Рот внутри двустворчатых ворот', '両開き門の中の口', '양문 안에서 묻는 입', 'ปากเอ่ยถามในประตูบานคู่'],
            ['金文门框方整，口居其中', 'Centered mouth in Bronze gate', 'Рот по центру ворот', '門の中央に口が収まる', '문 중앙에 입이 자리 잡음', 'ปากอยู่กลางกรอบประตู'],
            ['小篆结构对称庄重', 'Symmetric Seal composition', 'Симметрия в сяочжуань', '小篆で均整の取れた形', '소전에서 균형 잡힘', 'สมมาตรในอักษรตราเล็ก'],
            ['隶书门框简明，口居中稳固', 'Simplified 门 framing 口', 'Упрощённая рамка 门', '簡体「门」の枠へ移行', '간결한 「门」 틀로 정착', 'กรอบประตูเรียบง่ายขึ้น'],
            ['现代标准楷书「问」', 'Modern Regular script 问', 'Современное «问»', '現代標準楷書「问」', '현대 표준 해서 「问」', 'ตัวบรรจงมาตรฐาน 问'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-huo',
    rootComponent: '火',
    category: 'nature',
    title: loc(['「火」字家族 · 温暖光明', 'Fire Family · Warmth & Glow', 'Семья «火» · Тепло и свет', '「火」の字族・炎と明かり', '「火」 자족 · 불과 온기', 'ตระกูล 「火」 · เปลวไฟและแสงสว่าง']),
    subtitle: loc(['跃动的火焰「火」，两火叠「炎」，还有四点底的「热」与照亮的「灯」', 'Dancing flames (火) double into blazing (炎), hot (热), and lamp (灯)', 'Огонь (火) удваивается в зной (炎), жар (热) и лампу (灯)', '揺らめく「火」から「炎・热・灯」への広がり', '타오르는 불(火)에서 炎(무더움)·热(뜨거움)·灯(등불)으로', 'เปลวไฟ (火) ซ้อนสองเป็น 炎 (ร้อนจัด) ร้อน (热) และโคมไฟ (灯)']),
    accentColor: '#C84B31',
    nodes: [
      {
        char: '火',
        pinyin: 'huǒ',
        meaning: loc(['火焰；热情', 'fire; flame', 'огонь; пламя', '火・ほのお', '불', 'ไฟ; เปลวไฟ']),
        formation: 'pictograph',
        components: ['火'],
        story: loc([
          '甲骨文的「火」宛如熊熊燃烧、向上跳跃的火苗，两侧还带着飞扬的火星，极具动感。',
          'Oracle Bone 火 captures flickering flames leaping upward with glowing sparks flying off both sides.',
          'В цзягувэнь «火» — языки пламени, взлетающие вверх с искрами по бокам.',
          '甲骨文字の「火」は燃え上がる炎と飛び散る火の粉を生き生きと描いています。',
          '갑골문 「火」는 활활 타오르는 불꽃과 양옆으로 튀는 불티를 생동감 있게 그렸습니다.',
          'อักษรกระดูกเสี่ยงทายของ 火 เหมือนเปลวไฟที่กำลังลุกโชนพร้อมประกายไฟพุ่งออกสองข้าง',
        ]),
        stages: makeStages(FIRE_ORACLE, FIRE_BRONZE, FIRE_SEAL, FIRE_CLERICAL, FIRE_REGULAR, [
          ['跃动升腾的火苗与火星', 'Leaping flames and sparks', 'Языки пламени и искры', '燃え上がる炎と火の粉', '타오르는 불꽃과 불티', 'เปลวไฟลุกโชนและสะเก็ดไฟ'],
          ['金文火焰饱满对称', 'Fuller flames in Bronze', 'Насыщенное пламя в цзиньвэнь', '金文で炎が豊かに', '금문에서 불꽃이 풍성해짐', 'เปลวไฟชัดเจนขึ้น'],
          ['小篆火势盘旋向上', 'Swirling upward Seal strokes', 'Вихревые линии сяочжуань', '小篆で上昇する曲線', '소전에서 위로 솟는 곡선', 'เส้นโค้งพุ่งขึ้นด้านบน'],
          ['隶书简化为点、撇、撇、捺', 'Crisp 4-stroke Clerical form', 'Четыре чёткие черты в лишу', '隷書で四画に整理', '예서에서 네 획으로 정돈', 'สี่ขีดชัดเจนในอักษรลี่ซู'],
          ['现代标准楷书「火」', 'Modern Regular script 火', 'Современное «火»', '現代標準楷書「火」', '현대 표준 해서 「火」', 'ตัวบรรจงมาตรฐาน 火'],
        ]),
      },
      {
        char: '炎',
        pinyin: 'yán',
        meaning: loc(['炎热；火焰升腾', 'blazing hot', 'знойный; жаркий', '炎・猛暑', '무덥다; 불꽃', 'ร้อนระอุ']),
        formation: 'compound',
        components: ['火', '火'],
        parentChar: '火',
        story: loc([
          '上下两团「火」熊熊叠烧，火势冲天，由此会意为盛夏的「炎热」。',
          'Two flames (火) stacked one above another blaze intensely — vividly conveying scorching summer heat.',
          'Два огня (火) один над другим передают сильный летний зной.',
          '二つの「火」が上下に重なって燃え盛る姿から「炎・猛暑」を表します。',
          '두 개의 「火」가 위아래로 겹쳐 타오르며 ‘무더움’을 나타냅니다.',
          'ไฟ 火 สองกองซ้อนกันลุกโชนขึ้นไป สื่อความหมายว่าร้อนระอุ',
        ]),
        stages: makeStages(
          [...transformPaths(FIRE_ORACLE, 0.56, 0.44, 22, 4), ...transformPaths(FIRE_ORACLE, 0.62, 0.48, 19, 48)],
          [...transformPaths(FIRE_BRONZE, 0.56, 0.44, 22, 4), ...transformPaths(FIRE_BRONZE, 0.62, 0.48, 19, 48)],
          [...transformPaths(FIRE_SEAL, 0.56, 0.44, 22, 4), ...transformPaths(FIRE_SEAL, 0.62, 0.48, 19, 48)],
          [...transformPaths(FIRE_CLERICAL, 0.56, 0.44, 22, 4), ...transformPaths(FIRE_CLERICAL, 0.66, 0.48, 17, 48)],
          [...transformPaths(FIRE_REGULAR, 0.58, 0.44, 21, 4), ...transformPaths(FIRE_REGULAR, 0.68, 0.48, 16, 48)],
          [
            ['双火叠燃，烈焰冲天', 'Twin flames blazing upward', 'Двойное пламя ввысь', '二つの炎が重なり燃える', '두 불꽃이 겹쳐 타오름', 'เปลวไฟสองชั้นลุกโชน'],
            ['金文上小下大，重心稳固', 'Steadier base flame in Bronze', 'Нижнее пламя шире верхнего', '下の火が大きく安定', '아래 불이 커져 안정적임', 'ไฟล่างกว้างขึ้นเพื่อความมั่นคง'],
            ['小篆双火匀称飘逸', 'Graceful twin flames in Seal', 'Плавные парные огни', '小篆で均整な二火', '소전에서 단정한 두 불꽃', 'เส้นสายอ่อนช้อยทั้งสองชั้น'],
            ['上火收捺，下火舒展', 'Compact top, wide bottom in Clerical', 'Верх компактный, низ широкий', '上が小さく下が広がる', '위는 오므리고 아래는 펼침', 'ไฟบนกระชับ ไฟล่างแผ่กว้าง'],
            ['现代标准楷书「炎」', 'Modern Regular script 炎', 'Современное «炎»', '現代標準楷書「炎」', '현대 표준 해서 「炎」', 'ตัวบรรจงมาตรฐาน 炎'],
          ],
        ),
      },
      {
        char: '灯',
        pinyin: 'dēng',
        meaning: loc(['灯火；电灯', 'lamp; lantern', 'лампа; фонарь', '灯・ライト', '등; 전등', 'โคมไฟ; หลอดไฟ']),
        formation: 'phono-semantic',
        components: ['火', '丁'],
        parentChar: '火',
        story: loc([
          '古人用油灯照明，因此左边带「火」；右边「丁」既像灯架又提示读音（dēng），是极具生活气息的常用字。',
          'Ancient lamps burned oil flames (火), while 丁 evokes a lamp stand and signals the sound (dēng).',
          'Древние лампы горели огнём (火), а 丁 напоминает подставку и задаёт чтение dēng.',
          '明かりの「火」と、音と燭台を連想させる「丁」からなる親しみやすい字です。',
          '불빛을 뜻하는 「火」에 등잔대와 발음(dēng)을 연상시키는 「丁」이 결합했습니다.',
          'โคมไฟโบราณใช้เปลวไฟ (火) ส่วน 丁 เหมือนขาตั้งตะเกียงและช่วยบอกเสียงอ่าน dēng',
        ]),
        stages: makeStages(
          [...transformPaths(FIRE_ORACLE, 0.46, 0.80, 4, 10), 'M50 26 L88 26', 'M72 26 L72 82 L60 76'],
          [...transformPaths(FIRE_BRONZE, 0.46, 0.80, 4, 10), 'M50 26 L88 26', 'M72 26 L72 82 L60 76'],
          [...transformPaths(FIRE_SEAL, 0.46, 0.80, 4, 10), 'M48 26 L88 26', 'M72 26 L72 82 L60 76'],
          [...transformPaths(FIRE_CLERICAL, 0.46, 0.82, 2, 9), 'M48 26 L88 26', 'M72 26 L72 82 L60 76'],
          [...transformPaths(FIRE_REGULAR, 0.46, 0.84, 2, 8), 'M48 26 L88 26', 'M72 26 L72 84 L60 76'],
          [
            ['火光与灯台之意象结合', 'Flame paired with lamp stand', 'Пламя и подставка светильника', '火の光と灯台の結合', '불빛과 등대의 결합', 'เปลวไฟคู่กับขาตั้งโคม'],
            ['左火右丁结构清晰', 'Clear left-right 火 + 丁', 'Чёткая структура 火 + 丁', '左に火、右に丁の配置', '좌측 火, 우측 丁 구도', 'โครงสร้างซ้ายขวาชัดเจน'],
            ['小篆线条柔和平衡', 'Balanced smooth Seal form', 'Сбалансированный сяочжуань', '小篆でバランスが整う', '소전에서 균형 잡힘', 'สมดุลในอักษรตราเล็ก'],
            ['火旁收窄，右丁挺立', 'Narrow 火 radical, tall 丁', 'Узкий ключ 火 и высокий 丁', '火へんが引き締まり丁が立つ', '화변이 좁아지고 丁이 곧게 섬', 'หมวด 火 กระชับ 丁 ตั้งตรง'],
            ['现代标准楷书「灯」', 'Modern Regular script 灯', 'Современное «灯»', '現代標準楷書「灯」', '현대 표준 해서 「灯」', 'ตัวบรรจงมาตรฐาน 灯'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-shan',
    rootComponent: '山',
    category: 'nature',
    title: loc(['「山」字家族 · 峰峦叠翠', 'Mountain Family · Peaks & Beyond', 'Семья «山» · Горные вершины', '「山」の字族・峰々の連なり', '「山」 자족 · 산봉우리', 'ตระกูล 「山」 · ยอดเขาและกาลเวลา']),
    subtitle: loc(['三峰连绵的「山」，连带出「出」与「岁」等高频常用字', 'Three peaks (山) connect to exit (出) and age/year (岁)', 'Три пика (山) связаны с «出» (выходить) и «岁» (возраст)', '三つの峰の「山」と関連する「出・岁」', '세 봉우리 「山」과 이어지는 「出·岁」', 'ยอดเขาสามลูก (山) เชื่อมโยงสู่ ออก (出) และ อายุ/ปี (岁)']),
    accentColor: '#3E6B5C',
    nodes: [
      {
        char: '山',
        pinyin: 'shān',
        meaning: loc(['山峰；山脉', 'mountain; hill', 'гора', '山・やま', '산', 'ภูเขา']),
        formation: 'pictograph',
        components: ['山'],
        story: loc([
          '甲骨文的「山」直接画出三座高低错落、连绵起伏的山峰，中峰高耸、两峰相伴，是最容易被外国学习者一眼认出的象形字之一！',
          'Oracle Bone 山 literally draws three rising mountain peaks — one of the most instantly recognizable pictographs for learners worldwide!',
          'В цзягувэнь «山» — буквально три горные вершины, одна из самых узнаваемых пиктограмм!',
          '甲骨文字の「山」は連なる三つの峰そのまま。最も直感的な象形文字の一つです。',
          '갑골문 「山」은 나란히 솟은 세 산봉우리를 그대로 그려 한눈에 알아볼 수 있습니다.',
          'อักษรกระดูกเสี่ยงทายของ 山 วาดยอดเขาสามลูกเรียงกัน เป็นอักษรภาพที่ผู้เรียนทั่วโลกจำได้ทันที',
        ]),
        stages: makeStages(SHAN_ORACLE, SHAN_BRONZE, SHAN_SEAL, SHAN_CLERICAL, SHAN_REGULAR, [
          ['三峰并立的写实山峦', 'Three realistic mountain peaks', 'Три реалистичные вершины', '三つの峰を描く象形', '세 봉우리가 솟은 상형', 'ภาพยอดเขาสามลูกเสมือนจริง'],
          ['峰顶渐尖，山脚相连', 'Sharper peaks, joined base', 'Острые пики и общее основание', '峰が際立ち麓がつながる', '봉우리가 뚜렷하고 산기슭이 이어짐', 'ยอดแหลมชัดและฐานเชื่อมต่อกัน'],
          ['小篆三峰化作三道竖线', 'Peaks become three vertical lines', 'Вершины стали тремя вертикалями', '小篆で三本の縦線へ', '소전에서 세 세로획으로 변화', 'ยอดเขากลายเป็นเส้นตั้งสามเส้น'],
          ['隶书底座平直稳重', 'Flat stable baseline in Clerical', 'Прямое основание в лишу', '隷書で底辺が真っ直ぐに', '예서에서 바닥이 평평해짐', 'ฐานด้านล่างตรงและมั่นคง'],
          ['现代标准楷书「山」', 'Modern Regular script 山', 'Современное «山»', '現代標準楷書「山」', '현대 표준 해서 「山」', 'ตัวบรรจงมาตรฐาน 山'],
        ]),
      },
      {
        char: '出',
        pinyin: 'chū',
        meaning: loc(['出去；出现', 'go out; exit', 'выходить', '出る・出す', '나가다', 'ออก']),
        formation: 'compound',
        components: ['山', '山'],
        parentChar: '山',
        story: loc([
          '楷书看起来像两座「山」上下叠加（极易联想“走出大山”）；古文字原本画着一只脚迈出洞口，意为「出去、出发」。',
          'In Regular script 出 looks like two stacked mountains (great mnemonic: stepping out beyond the mountains!), originally showing a foot exiting a cave.',
          'В кайшу похоже на две горы друг на друге (легко запомнить: выйти за горы!), изначально — нога, выходящая из пещеры.',
          '現代字は二つの「山」が重なる形で覚えやすく、元は足が洞穴から踏み出す姿です。',
          '현대 글자는 두 산(山)이 겹친 모양이라 기억하기 쉬우며, 본래 발이 동굴 밖으로 나가는 모습입니다.',
          'ตัวบรรจงดูเหมือนภูเขา 山 สองลูกซ้อนกัน (ช่วยจำว่าก้าวออกจากภูเขา) เดิมเป็นภาพเท้าก้าวออกจากถ้ำ',
        ]),
        stages: makeStages(
          ['M50 18 L50 76', 'M32 34 L50 50 L68 34', 'M24 56 C24 80 76 80 76 56'],
          ['M50 16 L50 76', 'M30 34 L50 48 L70 34', 'M24 56 L24 78 L76 78 L76 56'],
          ['M50 16 L50 78', 'M28 28 L28 48 L72 48 L72 28', 'M22 56 L22 78 L78 78 L78 56'],
          ['M50 14 L50 78', 'M28 28 L28 48 L72 48 L72 28', 'M22 56 L22 78 L78 78 L78 56'],
          ['M50 14 L50 78', 'M28 28 L28 48 L72 48 L72 28', 'M22 56 L22 78 L78 78 L78 56'],
          [
            ['足步迈出洞穴之象', 'Foot stepping out of a dwelling', 'Нога выходит из пещеры', '足が穴から踏み出す象形', '발이 동굴 밖으로 나가는 모습', 'เท้าก้าวออกจากปากถ้ำ'],
            ['金文轮廓对称方正', 'Symmetrical contour in Bronze', 'Симметричный контур', '金文で左右対称に', '금문에서 좌우 대칭화', 'โครงร่างสมมาตรขึ้น'],
            ['小篆演变为双山相叠形态', 'Evolves into twin-山 silhouette', 'Становится похож на две горы', '小篆で二山が重なる形へ', '소전에서 두 산이 겹친 모습으로', 'กลายเป็นรูปคล้ายภูเขาสองชั้น'],
            ['隶书笔画平直利落', 'Clean horizontal & vertical strokes', 'Прямые чёткие линии в лишу', '隷書で直線が整う', '예서에서 직선이 깔끔해짐', 'เส้นตรงคมชัดในอักษรลี่ซู'],
            ['现代标准楷书「出」', 'Modern Regular script 出', 'Современное «出»', '現代標準楷書「出」', '현대 표준 해서 「出」', 'ตัวบรรจงมาตรฐาน 出'],
          ],
        ),
      },
      {
        char: '岁',
        pinyin: 'suì',
        meaning: loc(['岁数；年岁', 'age; year', 'год (возраста)', '歳・とし', '살; 세', 'ขวบ; ปี']),
        formation: 'compound',
        components: ['山', '夕'],
        parentChar: '山',
        story: loc([
          '简体「岁」由上「山」下「夕（傍晚月亮）」组成，仿佛日落西山、时光流转，自然用来记录人的「年龄岁数」。',
          'Simplified 岁 pairs 山 (mountain) above 夕 (evening crescent) — evoking sunset over mountains as years pass, hence “age”.',
          'Упрощённый «岁» сочетает 山 (гора) и 夕 (вечер): закат за горами — течение лет и возраст.',
          '簡体字「岁」は「山」と夕暮れの「夕」で、山に日が沈む歳月の流れを連想させます。',
          '간체자 「岁」는 산(山) 아래 저녁(夕)이 있어 해 지는 세월과 나이를 떠올리게 합니다.',
          'อักษรย่อ 岁 ประกอบด้วยภูเขา (山) เหนือยามเย็น (夕) ให้นึกถึงตะวันลับเขาและวันเวลาที่ผ่านไปจึงหมายถึงอายุ',
        ]),
        stages: makeStages(
          [...transformPaths(SHAN_ORACLE, 0.64, 0.36, 18, 6), 'M50 48 Q38 66 24 80', 'M46 54 L70 54 Q58 74 30 88', 'M44 64 L54 70'],
          [...transformPaths(SHAN_BRONZE, 0.64, 0.36, 18, 6), 'M48 48 Q38 66 24 80', 'M46 54 L70 54 Q58 74 30 88', 'M44 64 L54 70'],
          [...transformPaths(SHAN_SEAL, 0.66, 0.36, 17, 6), 'M48 46 Q36 66 24 78', 'M46 52 L72 52 Q56 76 28 88', 'M44 64 L54 70'],
          [...transformPaths(SHAN_CLERICAL, 0.68, 0.34, 16, 6), 'M48 46 Q36 64 24 76', 'M46 52 L72 52 Q56 76 28 88', 'M44 62 L54 70'],
          [...transformPaths(SHAN_REGULAR, 0.70, 0.34, 15, 6), 'M48 44 Q36 62 24 74', 'M44 52 L74 52 Q56 76 26 88', 'M42 62 L54 70'],
          [
            ['古形关联天象纪年', 'Linked to ancient astronomical years', 'Связан с древним счётом лет', '古形は暦と歳月に関係', '고대 역법과 세월에서 유래', 'เชื่อมโยงกับการนับปีตามดาราศาสตร์'],
            ['逐渐演变出上下意象', 'Top-bottom form develops', 'Складывается верх и низ', '上下の構造へ整理', '상하 구도가 형성됨', 'เริ่มจัดวางโครงสร้างบนล่าง'],
            ['线条趋于简洁流畅', 'Lines become smoother', 'Линии становятся проще', '線が簡潔に整う', '획이 간결해짐', 'เส้นสายเรียบง่ายขึ้น'],
            ['山与夕的组合一目了然', '山 over 夕 mnemonic crystallizes', 'Сочетание 山 и 夕', '「山」と「夕」の覚えやすい形へ', '산과 저녁의 결합이 명료함', 'ผสาน 山 เหนือ 夕 ชัดเจน'],
            ['现代标准楷书「岁」', 'Modern Regular script 岁', 'Современное «岁»', '現代標準楷書「岁」', '현대 표준 해서 「岁」', 'ตัวบรรจงมาตรฐาน 岁'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-men',
    rootComponent: '门',
    category: 'object',
    title: loc(['「门」字家族 · 门庭生趣', 'Gate Family · Inside the Doorway', 'Семья «门» · За дверью', '「门」の字族・門の中の物語', '「门」 자족 · 문 안의 이야기', 'ตระกูล 「门」 · เรื่องราวในบานประตู']),
    subtitle: loc(['一扇门框，放进「日」成间，放进「口」成问，放进「耳」成闻', 'Inside 门: 日(sun)→间(room), 口(mouth)→问(ask), 耳(ear)→闻(hear)', 'Внутри 门: 日→间 (комната), 口→问 (спрашивать), 耳→闻 (слышать)', '門の中に「日→间」「口→问」「耳→闻」で一目瞭然', '문 안에 日(间)·口(问)·耳(闻)이 들어가 뜻이 완성됨', 'ในประตู 门 ใส่ 日→间 (ห้อง) ใส่ 口→问 (ถาม) ใส่ 耳→闻 (ได้ยิน)']),
    accentColor: '#7A5438',
    nodes: [
      {
        char: '门',
        pinyin: 'mén',
        meaning: loc(['大门；门户', 'door; gate', 'дверь; ворота', '門・ドア', '문', 'ประตู']),
        formation: 'pictograph',
        components: ['门'],
        story: loc([
          '甲骨文的「门」像左右对称的双扇大门，带有门轴和门扉；简体「门」源自草书的灵动一笔，依然保留大门轮廓。',
          'Oracle Bone 门 draws symmetric double doors; simplified 门 grew out of flowing cursive calligraphy while keeping the doorway frame.',
          'В цзягувэнь «门» — двустворчатые ворота; упрощённый знак пришёл из скорописи.',
          '甲骨文字の「门（門）」は両開きの門。簡体字は草書から生まれました。',
          '갑골문 「门(門)」은 양쪽 여닫이문 모양이며, 간체자는 초서에서 발전했습니다.',
          'อักษรกระดูกเสี่ยงทายของ 门 คือประตูบานคู่สมมาตร อักษรย่อพัฒนามาจากลายมือหวัดแต่ยังคงโครงกรอบประตู',
        ]),
        stages: makeStages(MEN_ORACLE, MEN_BRONZE, MEN_SEAL, MEN_CLERICAL, MEN_REGULAR, [
          ['左右对称的双扇大门', 'Symmetric double wooden gates', 'Двустворчатые ворота', '両開きの大きな門', '좌우 대칭 양여닫이문', 'ประตูไม้บานคู่สมมาตร'],
          ['金文门框厚重古朴', 'Sturdy gate frame in Bronze', 'Массивная рама ворот', '重厚な門構え（金文）', '묵직한 문틀(금문)', 'กรอบประตูหนักแน่น'],
          ['小篆两扇门扉工整清晰', 'Neat paired leaves in Seal', 'Чёткие створки в сяочжуань', '小篆で均整の取れた両扉', '소전에서 단정한 양쪽 문짝', 'บานประตูเรียบร้อย'],
          ['由草书提炼出简洁「门」框', 'Cursive streamlines into 门', 'Скоропись упрощает до «门»', '草書から簡潔な「门」へ', '초서에서 간결한 「门」으로', 'ลดรูปจากลายมือหวัดเป็น 门'],
          ['现代标准楷书「门」', 'Modern Regular script 门', 'Современное «门»', '現代標準楷書「门」', '현대 표준 해서 「门」', 'ตัวบรรจงมาตรฐาน 门'],
        ]),
      },
      {
        char: '间',
        pinyin: 'jiān',
        meaning: loc(['房间；时间；中间', 'room; space; between', 'комната; время', '間・部屋', '사이; 방', 'ห้อง; ระหว่าง; เวลา']),
        formation: 'compound',
        components: ['门', '日'],
        parentChar: '门',
        story: loc([
          '透过微微打开的门缝（门），看见一缕阳光或月光（日/月）照进屋里，这就是「间」——原指门缝空间，后引申为房间与时间。',
          'Sunlight (日) peeking through a doorway (门) captures the space inside — giving rise to “room”, “between”, and “time”.',
          'Луч света (日) сквозь дверь (门) — пространство комнаты и промежуток времени.',
          '門の隙間から差し込む光（日）から「空間・部屋・時間」を表す「间」が生まれました。',
          '문틈(门) 사이로 햇살(日)이 비치는 모습에서 ‘방·사이·시간’이라는 뜻이 나왔습니다.',
          'แสงอาทิตย์ (日) ลอดผ่านช่องประตู (门) สื่อถึงพื้นที่ภายใน จึงกลายเป็นห้อง ช่องว่าง และเวลา',
        ]),
        stages: makeStages(
          [...MEN_ORACLE, ...transformPaths(SUN_ORACLE, 0.34, 0.34, 33, 50)],
          [...MEN_BRONZE, ...transformPaths(SUN_BRONZE, 0.34, 0.34, 33, 50)],
          [...MEN_SEAL, ...transformPaths(SUN_SEAL, 0.34, 0.34, 33, 50)],
          [...MEN_CLERICAL, ...transformPaths(SUN_CLERICAL, 0.36, 0.42, 33, 38)],
          [...MEN_REGULAR, ...transformPaths(SUN_REGULAR, 0.36, 0.42, 33, 38)],
          [
            ['门缝透光，空间初现', 'Light shining through the gate', 'Свет сквозь щель ворот', '門の隙間から光が差す', '문틈으로 빛이 들어옴', 'แสงส่องลอดช่องประตู'],
            ['门内见光，意境幽美', 'Poetic doorway light in Bronze', 'Свет внутри ворот в цзиньвэнь', '門内の光が美しい金文', '문 안의 빛이 서정적임', 'ภาพแสงในประตูอันงดงาม'],
            ['小篆结构清朗对称', 'Clear Seal proportions', 'Ясные пропорции сяочжуань', '小篆で端正に整う', '소전에서 단정해짐', 'สมส่วนในอักษรตราเล็ก'],
            ['隶楷定型为门中藏日', 'Standardized 门 enclosing 日', 'Закрепилась форма 门 + 日', '「门」の中に「日」で定着', '门 안에 日이 자리 잡음', 'คงรูป 门 ครอบ 日'],
            ['现代标准楷书「间」', 'Modern Regular script 间', 'Современное «间»', '現代標準楷書「间」', '현대 표준 해서 「间」', 'ตัวบรรจงมาตรฐาน 间'],
          ],
        ),
      },
      {
        char: '闻',
        pinyin: 'wén',
        meaning: loc(['听闻；新闻', 'hear; news; smell', 'слышать; новости', '聞く・ニュース', '듣다; 뉴스', 'ได้ยิน; ข่าว']),
        formation: 'compound',
        components: ['门', '耳'],
        parentChar: '门',
        story: loc([
          '「门」里面是一只「耳」朵：贴在门边侧耳倾听屋里的动静，本义就是「听见」，如「新闻」即新听到的消息。',
          'An ear (耳) inside a door (门): pressing an ear to the doorway to listen — hence “hear” and “news” (新闻).',
          'Ухо (耳) у двери (门): прислушиваться к звукам — отсюда «слышать» и «новости» (新闻).',
          '「门」の中に「耳」：扉に耳を当てて聴く姿から「聞く・ニュース（新闻）」を意味します。',
          '문(门) 안에 귀(耳): 문에 귀를 대고 듣는 모습에서 ‘듣다·뉴스(新闻)’가 나왔습니다.',
          'หู (耳) อยู่ในประตู (门): แนบหูฟังเสียงที่ประตู จึงหมายถึงได้ยิน และข่าวสาร (新闻)',
        ]),
        stages: makeStages(
          [...MEN_ORACLE, 'M40 44 L60 44', 'M44 44 L44 74', 'M56 44 L56 76', 'M44 54 L56 54', 'M44 64 L56 64', 'M38 74 L62 68'],
          [...MEN_BRONZE, 'M40 44 L60 44', 'M44 44 L44 74', 'M56 44 L56 76', 'M44 54 L56 54', 'M44 64 L56 64', 'M38 74 L62 68'],
          [...MEN_SEAL, 'M38 42 L62 42', 'M43 42 L43 74', 'M57 42 L57 78', 'M43 52 L57 52', 'M43 62 L57 62', 'M38 74 L62 68'],
          [...MEN_CLERICAL, 'M36 38 L64 38', 'M42 38 L42 70', 'M58 38 L58 78', 'M42 49 L58 49', 'M42 60 L58 60', 'M36 72 L64 66'],
          [...MEN_REGULAR, 'M36 38 L64 38', 'M42 38 L42 70', 'M58 38 L58 80', 'M42 49 L58 49', 'M42 60 L58 60', 'M36 72 L64 66'],
          [
            ['耳贴门扉，侧耳倾听', 'Ear listening at the doorway', 'Ухо прислушивается у двери', '門に耳を傾ける姿', '문에 귀를 대고 듣는 모습', 'เงี่ยหูฟังข้างประตู'],
            ['金文形义兼备', 'Rich meaning and form in Bronze', 'Выразительный знак в цзиньвэнь', '金文で形と意味が鮮明', '금문에서 뜻이 선명함', 'รูปและความหมายชัดเจน'],
            ['小篆门耳呼应工整', 'Balanced gate and ear in Seal', 'Гармония 门 и 耳 в сяочжуань', '小篆で門と耳が整う', '소전에서 문과 귀가 조화로움', 'ประตูและหูสมดุลกัน'],
            ['外简内细，清晰易认', 'Simple outer 门, crisp inner 耳', 'Простая рамка и чёткое «耳»', '外は簡潔、中は明瞭', '바깥은 간결, 안쪽은 또렷', 'กรอบนอกเรียบง่าย หูด้านในชัด'],
            ['现代标准楷书「闻」', 'Modern Regular script 闻', 'Современное «闻»', '現代標準楷書「闻」', '현대 표준 해서 「闻」', 'ตัวบรรจงมาตรฐาน 闻'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-nv',
    rootComponent: '女',
    category: 'life',
    title: loc(['「女」字家族 · 温情家园', 'Woman Family · Warmth & Home', 'Семья «女» · Тепло и дом', '「女」の字族・温もりと家族', '「女」 자족 · 사랑과 가정', 'ตระกูล 「女」 · ความอบอุ่นและครอบครัว']),
    subtitle: loc(['女旁衍生出「好」（母子相拥）、「安」（屋下宁静）与「妈」', '女 inspires 好 (love/good), 安 (peace under a roof), and 妈 (mom)', 'Ключ 女 даёт «好» (хорошо), «安» (покой под крышей) и «妈» (мама)', '「女」から生まれる「好・安・妈」の温かい世界', '「女」에서 비롯된 「好(좋다)·安(편안)·妈(엄마)」', 'หมวด 「女」 ก่อเกิด 好 (ดี/รัก) 安 (สงบใต้หลังคา) และ 妈 (แม่)']),
    accentColor: '#9E425C',
    nodes: [
      {
        char: '女',
        pinyin: 'nǚ',
        meaning: loc(['女性；女儿', 'woman; female', 'женщина', '女・おんな', '여자', 'ผู้หญิง']),
        formation: 'pictograph',
        components: ['女'],
        story: loc([
          '甲骨文的「女」描绘一位端庄跪坐、双手优雅交叠于身前的女子，展现古代礼仪之美。',
          'Oracle Bone 女 portrays a graceful woman kneeling neatly with hands folded politely in front of her.',
          'В цзягувэнь «女» — грациозная женщина, сидящая с аккуратно сложенными руками.',
          '甲骨文字の「女」は両手を前で重ねて静かに座る女性の優雅な姿です。',
          '갑골문 「女」는 두 손을 앞으로 다소곳이 모으고 앉은 여성의 단아한 모습입니다.',
          'อักษรกระดูกเสี่ยงทายของ 女 วาดภาพหญิงสาวนั่งอย่างสง่างามพร้อมประสานมือไว้ด้านหน้า',
        ]),
        stages: makeStages(NV_ORACLE, NV_BRONZE, NV_SEAL, NV_CLERICAL, NV_REGULAR, [
          ['端庄敛手跪坐的女子象形', 'Graceful kneeling woman', 'Женщина со сложенными руками', '手を重ねて座る女性の象形', '두 손을 모으고 앉은 여성', 'ภาพหญิงสาวนั่งประสานมือ'],
          ['金文曲线温婉柔美', 'Soft flowing Bronze lines', 'Плавные мягкие линии', '金文で柔らかな曲線', '금문에서 부드러운 곡선', 'เส้นโค้งอ่อนช้อยงดงาม'],
          ['小篆线条舒展均衡', 'Balanced curves in Small Seal', 'Гармоничные изгибы сяочжуань', '小篆で均整ある姿へ', '소전에서 균형 잡힌 형태', 'สมส่วนในอักษรตราเล็ก'],
          ['隶书提炼为三笔舒展结构', 'Distilled into 3 graceful strokes', 'Три изящные черты в лишу', '隷書で三画に洗練', '예서에서 세 획으로 정제됨', 'กลั่นกรองเหลือสามขีดสง่างาม'],
          ['现代标准楷书「女」', 'Modern Regular script 女', 'Современное «女»', '現代標準楷書「女」', '현대 표준 해서 「女」', 'ตัวบรรจงมาตรฐาน 女'],
        ]),
      },
      {
        char: '好',
        pinyin: 'hǎo',
        meaning: loc(['美好；友好', 'good; well; fond', 'хороший', '良い・好き', '좋다', 'ดี']),
        formation: 'compound',
        components: ['女', '子'],
        parentChar: '女',
        story: loc([
          '左边是「女」，右边是「子」：母亲怀抱着可爱的孩子，或儿女双全的家庭图景，象征世间最温暖的「美好」。',
          'Woman (女) beside Child (子): a mother holding her child — symbolizing warmth, affection, and all things “good”.',
          'Женщина (女) и ребёнок (子): мать с малышом — символ всего доброго и хорошего.',
          '「女」と「子」が寄り添い、母と子の温かな愛から「良い・好き」を表します。',
          '어머니(女)와 아이(子)가 함께 있는 모습에서 가장 따뜻한 ‘좋다’가 탄생했습니다.',
          'ผู้หญิง (女) เคียงข้างเด็ก (子): ภาพแม่โอบกอดลูก สื่อถึงความรักความอบอุ่นและสิ่งดีงาม',
        ]),
        stages: makeStages(
          [...transformPaths(NV_ORACLE, 0.48, 0.84, 2, 8), 'M68 20 C60 20 60 32 68 32 C76 32 76 20 68 20 Z', 'M68 32 L68 82', 'M52 44 L84 44'],
          [...transformPaths(NV_BRONZE, 0.48, 0.84, 2, 8), 'M68 20 C60 20 60 32 68 32 C76 32 76 20 68 20 Z', 'M68 32 L68 82', 'M52 44 L84 44'],
          [...transformPaths(NV_SEAL, 0.48, 0.84, 2, 8), 'M56 22 L80 22 L68 38 L68 80 L60 74', 'M50 50 L86 50'],
          [...transformPaths(NV_CLERICAL, 0.46, 0.84, 2, 8), 'M54 22 L80 22 L68 38 L68 82 L58 76', 'M48 52 L88 52'],
          [...transformPaths(NV_REGULAR, 0.46, 0.84, 2, 8), 'M54 22 L80 22 L68 38 L68 82 L58 76', 'M48 52 L88 52'],
          [
            ['母子相依，尽显温情', 'Mother and child side by side', 'Мать и дитя рядом', '母と子が寄り添う姿', '어머니와 아이가 함께함', 'แม่และลูกเคียงข้างกัน'],
            ['金文女与子呼应和谐', 'Harmonious pairing in Bronze', 'Гармоничная пара в цзиньвэнь', '金文で調和が取れる', '금문에서 조화를 이룸', 'สอดคล้องกลมกลืน'],
            ['小篆右子清晰端正', 'Clear Seal 子 on the right', 'Чёткое «子» справа в сяочжуань', '小篆で右の「子」が整う', '소전에서 오른쪽 「子」가 단정함', '子 ด้านขวาชัดเจน'],
            ['左女收提，右子舒展', 'Compact 女 yielding to 子', 'Узкое 女 уступает 子', '左の女が締まり子が伸びる', '왼쪽 女는 좁고 子는 시원함', '女 ด้านซ้ายกระชับ 子 ด้านขวาโปร่ง'],
            ['现代标准楷书「好」', 'Modern Regular script 好', 'Современное «好»', '現代標準楷書「好」', '현대 표준 해서 「好」', 'ตัวบรรจงมาตรฐาน 好'],
          ],
        ),
      },
      {
        char: '安',
        pinyin: 'ān',
        meaning: loc(['平安；安宁', 'safe; peaceful; calm', 'спокойный; безопасный', '安全・安心', '평안하다; 안전하다', 'ปลอดภัย; สงบสุข']),
        formation: 'compound',
        components: ['宀', '女'],
        parentChar: '女',
        story: loc([
          '上面是房屋的屋顶「宀（宝盖头）」，下面是端坐的「女」：家中有亲人安坐于屋檐之下，正是「平安、安心」的画面。',
          'A roof (宀) sheltering a woman (女) sitting serenely indoors — the quintessential image of “peace” and “safety”.',
          'Крыша дома (宀) над спокойно сидящей женщиной (女) — образ покоя и безопасности.',
          '屋根（宀）の下で「女」が穏やかに過ごす姿から「安心・安全」を表します。',
          '지붕(宀) 아래 여성(女)이 편안히 앉아 있는 집의 풍경에서 ‘평안·안전’이 나왔습니다.',
          'หลังคาบ้าน (宀) ปกป้องหญิงสาว (女) ที่นั่งอย่างสงบอยู่ภายใน สื่อถึงความสงบสุขและปลอดภัย',
        ]),
        stages: makeStages(
          ['M20 34 L50 14 L80 34', ...transformPaths(NV_ORACLE, 0.68, 0.56, 16, 36)],
          ['M18 36 L50 16 L82 36', ...transformPaths(NV_BRONZE, 0.68, 0.56, 16, 36)],
          ['M18 36 L18 24 L82 24 L82 36', 'M50 14 L50 24', ...transformPaths(NV_SEAL, 0.68, 0.56, 16, 36)],
          ['M50 14 L54 24', 'M20 24 L80 24 L76 34', 'M20 24 L16 36', ...transformPaths(NV_CLERICAL, 0.72, 0.56, 14, 34)],
          ['M50 14 L54 24', 'M18 24 L82 24 L76 34', 'M18 24 L15 36', ...transformPaths(NV_REGULAR, 0.74, 0.56, 13, 34)],
          [
            ['尖顶屋檐下静坐安宁', 'Sitting calmly under a roof', 'Покой под крышей дома', '屋根の下で安らぐ姿', '지붕 아래 고요히 앉은 모습', 'นั่งอย่างสงบใต้ชายคาบ้าน'],
            ['屋宇稳固，祥和温润', 'Protective roof in Bronze', 'Надёжный кров в цзиньвэнь', '金文で屋根がしっかり包む', '금문에서 지붕이 아늑히 감쌈', 'หลังคาคุ้มกันอย่างอบอุ่น'],
            ['小篆宝盖头轮廓定型', 'Roof radical 宀 takes shape', 'Формируется ключ крыши «宀»', '小篆でうかんむり「宀」へ', '소전에서 갓머리(宀) 형태 완성', 'หมวดหลังคา 宀 เป็นรูปเป็นร่าง'],
            ['隶书宝盖舒展覆盖「女」', 'Wide 宀 shelters 女 below', 'Широкая крыша «宀» над «女»', '隷書で広く「女」を覆う', '예서에서 宀이 女를 포근히 덮음', 'หลังคาแผ่ปกคลุม 女 อย่างงดงาม'],
            ['现代标准楷书「安」', 'Modern Regular script 安', 'Современное «安»', '現代標準楷書「安」', '현대 표준 해서 「安」', 'ตัวบรรจงมาตรฐาน 安'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-xin',
    rootComponent: '心',
    category: 'life',
    title: loc(['「心」字家族 · 思绪情感', 'Heart Family · Thought & Feeling', 'Семья «心» · Мысли и чувства', '「心」の字族・思いと感情', '「心」 자족 · 생각과 감정', 'ตระกูล 「心」 · ความคิดและความรู้สึก']),
    subtitle: loc(['古人认为“心之官则思”，于是「想、思、忘」底部都藏着一颗「心」', 'Ancient Chinese saw the heart as the seat of thought: 想, 思, 忘 all rest on 心', 'Сердце считалось центром мысли: 想, 思, 忘 содержат «心» внизу', '思考や感情を司る「心」を下にもつ「想・思・忘」', '생각과 감정의 중심인 「心」이 담긴 「想·思·忘」', 'คนจีนโบราณเชื่อว่าหัวใจคือศูนย์กลางความคิด อักษร 想, 思, 忘 จึงมี 心 อยู่ด้านล่าง']),
    accentColor: '#8E261A',
    nodes: [
      {
        char: '心',
        pinyin: 'xīn',
        meaning: loc(['心脏；内心', 'heart; mind', 'сердце; душа', '心・こころ', '마음', 'หัวใจ; จิตใจ']),
        formation: 'pictograph',
        components: ['心'],
        story: loc([
          '甲骨文的「心」直接勾勒出心脏的外形与心房轮廓；古人不仅用它指心脏，更用它表达一切情感与思考。',
          'Oracle Bone 心 sketches the anatomical outline of a heart — representing both emotions and thoughts in Chinese culture.',
          'В цзягувэнь «心» повторяет контур сердца — символ эмоций и мыслей.',
          '甲骨文字の「心」は心臓の形そのもの。感情と思考の両方を表します。',
          '갑골문 「心」은 심장의 외형을 본뜬 글자로, 감정과 사고를 모두 담습니다.',
          'อักษรกระดูกเสี่ยงทายของ 心 วาดโครงร่างหัวใจโดยตรง ใช้แทนทั้งอารมณ์และความคิด',
        ]),
        stages: makeStages(XIN_ORACLE, XIN_BRONZE, XIN_SEAL, XIN_CLERICAL, XIN_REGULAR, [
          ['写实的心脏轮廓象形', 'Anatomical heart pictograph', 'Контур сердца в цзягувэнь', '心臓の形そのままの象形', '심장 외형을 본뜬 상형', 'ภาพโครงร่างหัวใจ'],
          ['金文线条饱满柔和', 'Smooth heart outline in Bronze', 'Плавный контур в цзиньвэнь', '金文で柔らかな輪郭', '금문에서 부드러운 윤곽', 'เส้นโค้งนุ่มนวลขึ้น'],
          ['小篆渐化为对称心形', 'Symmetrical curves in Seal', 'Симметричные линии сяочжуань', '小篆で均整ある曲線へ', '소전에서 대칭 곡선으로', 'เส้นโค้งสมมาตรในอักษรตราเล็ก'],
          ['隶书提炼为卧钩与三点', 'Distilled to curved hook + 3 dots', 'Крюк и три точки в лишу', '隷書で臥鉤と三点に整理', '예서에서 와구와 점 셋으로 정돈', 'ลดรูปเป็นตะขอโค้งกับสามจุด'],
          ['现代标准楷书「心」', 'Modern Regular script 心', 'Современное «心»', '現代標準楷書「心」', '현대 표준 해서 「心」', 'ตัวบรรจงมาตรฐาน 心'],
        ]),
      },
      {
        char: '思',
        pinyin: 'sī',
        meaning: loc(['思考；思念', 'think; reflect', 'мыслить; думать', '思う・思考', '생각하다', 'คิด; ครุ่นคิด']),
        formation: 'compound',
        components: ['田', '心'],
        parentChar: '心',
        story: loc([
          '上部的「田」原本是头颅大脑（囟）的象形，下部是「心」：大脑与内心共同运转，正是深度「思考」与「思念」。',
          'The top 田 originally depicted the cranium/brain, resting above 心 (heart): mind and heart working together to “think”.',
          'Верхнее «田» изначально изображало голову, а «心» — сердце: ум и душа в раздумье.',
          '上の「田」は本来「頭脳（囟）」の象形。頭と「心」を働かせて「思う・思考」します。',
          '위의 「田」은 본래 두뇌(囟)를 본뜬 것으로, 머리와 마음(心)이 함께 움직여 ‘생각하다’를 뜻합니다.',
          '田 ด้านบนเดิมคือภาพศีรษะและสมอง อยู่เหนือหัวใจ (心) สมองและใจทำงานร่วมกันจึงหมายถึงการคิดไตร่ตรอง',
        ]),
        stages: makeStages(
          ['M32 16 L68 16 L68 46 L32 46 Z', 'M50 16 L50 46', 'M32 31 L68 31', ...transformPaths(XIN_ORACLE, 0.72, 0.44, 14, 52)],
          ['M30 16 L70 16 L70 46 L30 46 Z', 'M50 16 L50 46', 'M30 31 L70 31', ...transformPaths(XIN_BRONZE, 0.72, 0.44, 14, 52)],
          ['M28 16 L72 16 L72 48 L28 48 Z', 'M50 16 L50 48', 'M28 32 L72 32', ...transformPaths(XIN_SEAL, 0.76, 0.44, 12, 52)],
          ['M28 16 L72 16 L72 48 L28 48 Z', 'M50 16 L50 48', 'M28 32 L72 32', ...transformPaths(XIN_CLERICAL, 0.80, 0.46, 10, 50)],
          ['M28 16 L72 16 L72 48 L28 48 Z', 'M50 16 L50 48', 'M28 32 L72 32', ...transformPaths(XIN_REGULAR, 0.82, 0.46, 9, 50)],
          [
            ['上脑下心，神思交汇', 'Brain above heart', 'Разум над сердцем', '頭脳と心が響き合う', '두뇌와 마음이 하나로', 'สมองและหัวใจประสานกัน'],
            ['金文轮廓清晰饱满', 'Clear Bronze structure', 'Чёткий контур в цзиньвэнь', '金文で輪郭が明瞭に', '금문에서 윤곽이 뚜렷함', 'โครงร่างชัดเจน'],
            ['小篆上形渐化作「田」', 'Upper form stylizes into 田', 'Верх стилизуется в «田»', '小篆で上部が「田」へ', '소전에서 윗부분이 「田」으로', 'ส่วนบนปรับเป็นรูป 田'],
            ['隶书田心上下稳固', 'Balanced 田 over 心 in Clerical', 'Устойчивая пара 田 и 心', '隷書で上下バランスが完成', '예서에서 상하 균형 완성', '田 เหนือ 心 สมดุลลงตัว'],
            ['现代标准楷书「思」', 'Modern Regular script 思', 'Современное «思»', '現代標準楷書「思」', '현대 표준 해서 「思」', 'ตัวบรรจงมาตรฐาน 思'],
          ],
        ),
      },
      {
        char: '忘',
        pinyin: 'wàng',
        meaning: loc(['忘记；遗忘', 'forget', 'забывать', '忘れる', '잊다', 'ลืม']),
        formation: 'phono-semantic',
        components: ['亡', '心'],
        parentChar: '心',
        story: loc([
          '上面是「亡」（消失、离开），下面是「心」：事情从「心」里消失不见了，就是「忘记」——画面感十足！',
          '亡 (disappear/gone) over 心 (heart/mind): when something vanishes from your heart, you “forget” it!',
          '亡 (исчезнуть) над 心 (сердце): когда что-то исчезает из сердца — значит «забыть»!',
          '「亡（消える）」の下に「心」：心から消えてしまうので「忘れる」。覚えやすいですね！',
          '사라질 「亡」 아래 마음 「心」: 마음에서 사라져 버리면 ‘잊다(忘)’가 됩니다!',
          '亡 (หายไป) อยู่เหนือ 心 (หัวใจ): เมื่อบางอย่างหายไปจากใจก็คือการ "ลืม" จำง่ายมาก!',
        ]),
        stages: makeStages(
          ['M50 12 L50 22', 'M22 22 L78 22', 'M32 22 L32 46 L74 46', ...transformPaths(XIN_ORACLE, 0.72, 0.44, 14, 52)],
          ['M50 12 L50 22', 'M22 22 L78 22', 'M32 22 L32 46 L74 46', ...transformPaths(XIN_BRONZE, 0.72, 0.44, 14, 52)],
          ['M50 12 L50 24', 'M20 24 L80 24', 'M32 24 L32 48 L74 48', ...transformPaths(XIN_SEAL, 0.76, 0.44, 12, 52)],
          ['M50 12 L50 24', 'M20 24 L80 24', 'M32 24 L32 48 L76 48', ...transformPaths(XIN_CLERICAL, 0.80, 0.46, 10, 50)],
          ['M50 12 L50 24', 'M18 24 L82 24', 'M32 24 L32 48 L76 48', ...transformPaths(XIN_REGULAR, 0.82, 0.46, 9, 50)],
          [
            ['亡与心合，寓意心中消逝', 'Gone from the heart', 'Исчезло из сердца', '心から消え去る意味', '마음에서 사라짐을 뜻함', 'หายไปจากดวงใจ'],
            ['金文上下呼应鲜明', 'Clear top-bottom in Bronze', 'Выразительный верх и низ', '金文で上下が鮮明', '금문에서 상하가 뚜렷함', 'บนล่างชัดเจน'],
            ['小篆线条柔和规整', 'Smooth Seal strokes', 'Ровные линии сяочжуань', '小篆で柔らかに整う', '소전에서 부드럽게 정돈', 'เส้นโค้งเรียบร้อย'],
            ['隶书亡字平直，心底舒展', 'Flat 亡 over wide 心', 'Прямое «亡» над «心»', '隷書で心が広く支える', '예서에서 心이 넉넉히 받침', '亡 ตรงชัด 心 รองรับกว้าง'],
            ['现代标准楷书「忘」', 'Modern Regular script 忘', 'Современное «忘»', '現代標準楷書「忘」', '현대 표준 해서 「忘」', 'ตัวบรรจงมาตรฐาน 忘'],
          ],
        ),
      },
    ],
  },

  {
    id: 'family-shou',
    rootComponent: '手',
    category: 'human',
    title: loc(['「手」字家族 · 举手投足', 'Hand Family · Actions & Gestures', 'Семья «手» · Жесты и действия', '「手」の字族・手のしぐさ', '「手」 자족 · 손의 동작', 'ตระกูล 「手」 · การกระทำด้วยมือ']),
    subtitle: loc(['五指张开的「手」，把手搭在眼睛上看远方就是「看」，双手合拢就是「拿」', 'Five fingers (手) shade the eyes to look (看) or clasp together to hold (拿)', 'Пять пальцев (手) прикрывают глаза в «看» (смотреть) и берут в «拿»', '五本指の「手」を目の上にかざす「看」、合わせて掴む「拿」', '손(手)을 눈 위에 얹어 보는 「看」, 모아 쥐는 「拿」', 'มือห้านิ้ว (手) ยกป้องตาดูไกลเป็น 看 (มอง) หรือประกบจับเป็น 拿 (ถือ)']),
    accentColor: '#3B5998',
    nodes: [
      {
        char: '手',
        pinyin: 'shǒu',
        meaning: loc(['手掌；双手', 'hand', 'рука (кисть)', '手・て', '손', 'มือ']),
        formation: 'pictograph',
        components: ['手'],
        story: loc([
          '甲骨文的「手」清晰画出五根伸展的手指和手腕；当它作为偏旁放在左边时，常变成简洁的提手旁「扌」（如打、找）。',
          'Oracle Bone 手 clearly draws five outstretched fingers and a wrist; on the left side of characters it streamlines into 扌.',
          'В цзягувэнь «手» рисует пять пальцев; слева в иероглифах сокращается до «扌».',
          '甲骨文字の「手」は五本の指そのまま。左の部首では手へん「扌」になります。',
          '갑골문 「手」는 다섯 손가락을 그대로 그렸으며, 왼쪽에 올 때는 재방변 「扌」이 됩니다.',
          'อักษรกระดูกเสี่ยงทายของ 手 วาดนิ้วทั้งห้าชัดเจน เมื่ออยู่ด้านซ้ายจะย่อเป็นหมวดมือ 扌',
        ]),
        stages: makeStages(HAND_ORACLE, HAND_BRONZE, HAND_SEAL, HAND_CLERICAL, HAND_REGULAR, [
          ['五指张开的手掌象形', 'Five-fingered hand pictograph', 'Кисть руки с пятью пальцами', '五本指を開いた手の象形', '다섯 손가락을 편 손 상형', 'ภาพฝ่ามือกางห้านิ้ว'],
          ['金文指节趋于简化', 'Fingers simplify in Bronze', 'Пальцы упрощаются в цзиньвэнь', '金文で指が整理される', '금문에서 손가락이 단순화됨', 'นิ้วมือลดทอนให้เรียบง่าย'],
          ['小篆柔弧如手掌舒展', 'Graceful Seal strokes', 'Плавные линии сяочжуань', '小篆で柔らかな曲線に', '소전에서 부드러운 곡선', 'เส้นโค้งอ่อนช้อย'],
          ['隶书化作一撇二横一竖钩', 'Distilled to 4 crisp strokes', 'Четыре чёткие черты в лишу', '隷書で四画に定型化', '예서에서 네 획으로 정착', 'เหลือสี่ขีดชัดเจน'],
          ['现代标准楷书「手」', 'Modern Regular script 手', 'Современное «手»', '現代標準楷書「手」', '현대 표준 해서 「手」', 'ตัวบรรจงมาตรฐาน 手'],
        ]),
      },
      {
        char: '看',
        pinyin: 'kàn',
        meaning: loc(['观看；阅读', 'look; watch; read', 'смотреть; читать', '見る・読む', '보다; 읽다', 'ดู; อ่าน']),
        formation: 'compound',
        components: ['手', '目'],
        parentChar: '手',
        story: loc([
          '上面是「手」，下面是眼睛「目」：把手掌遮在额头眼睛上方，挡住刺眼的阳光向远方眺望，生动传神！',
          'A hand (手) raised above the eye (目) to shield out sunlight while gazing into the distance — pure visual storytelling!',
          'Рука (手) над глазом (目) — заслониться от солнца и смотреть вдаль!',
          '「目」の上に「手」をかざし、日差しを遮って遠くを眺める姿そのままの「看」です。',
          '눈(目) 위에 손(手)을 얹어 햇빛을 가리고 멀리 바라보는 생생한 회의자입니다.',
          'ยกมือ (手) ป้องเหนือดวงตา (目) เพื่อบังแดดและมองไปไกลๆ เห็นภาพชัดเจนมาก!',
        ]),
        stages: makeStages(
          [...transformPaths(HAND_ORACLE, 0.72, 0.44, 14, 6), 'M30 56 L70 56 L70 84 L30 84 Z', 'M30 66 L70 66', 'M30 75 L70 75'],
          [...transformPaths(HAND_BRONZE, 0.72, 0.44, 14, 6), 'M30 56 L70 56 L70 84 L30 84 Z', 'M30 66 L70 66', 'M30 75 L70 75'],
          [...transformPaths(HAND_SEAL, 0.74, 0.44, 13, 6), 'M32 54 L68 54 L68 86 L32 86 Z', 'M32 65 L68 65', 'M32 75 L68 75'],
          ['M66 14 Q46 20 26 22', 'M22 34 L76 34', 'M16 46 L84 46', 'M48 20 Q42 54 16 74', 'M36 52 L70 52 L70 86 L36 86 Z', 'M36 63 L70 63', 'M36 74 L70 74'],
          ['M66 14 Q46 20 26 22', 'M22 34 L76 34', 'M16 46 L84 46', 'M48 20 Q42 54 16 74', 'M36 52 L70 52 L70 86 L36 86 Z', 'M36 63 L70 63', 'M36 74 L70 74'],
          [
            ['手搭凉棚，举目远眺', 'Hand shading the eye to look afar', 'Рука над глазом — смотреть вдаль', '目元に手をかざして見る', '눈 위에 손을 얹어 멀리 봄', 'มือป้องตาเพื่อมองไกล'],
            ['手目相叠，意象直观', 'Hand over eye clearly depicted', 'Рука над глазом в цзиньвэнь', '手と目の重なりが明瞭', '손과 눈의 결합이 직관적임', 'มือเหนือตาเห็นภาพชัด'],
            ['小篆结构端庄流丽', 'Graceful Seal arrangement', 'Гармоничный сяочжуань', '小篆で端正な姿', '소전에서 단정한 구도', 'สมส่วนในอักษรตราเล็ก'],
            ['隶书手笔向左舒展罩住目', 'Hand sweeps left over 目', 'Рука обнимает «目» сверху', '手が左に伸び「目」を包む', '손이 왼쪽으로 뻗어 目을 감쌈', 'มือโค้งซ้ายปกคลุม 目'],
            ['现代标准楷书「看」', 'Modern Regular script 看', 'Современное «看»', '現代標準楷書「看」', '현대 표준 해서 「看」', 'ตัวบรรจงมาตรฐาน 看'],
          ],
        ),
      },
      {
        char: '拿',
        pinyin: 'ná',
        meaning: loc(['用手拿取', 'hold; take; grasp', 'брать; держать', '持つ・取る', '잡다; 들다', 'ถือ; หยิบ']),
        formation: 'compound',
        components: ['合', '手'],
        parentChar: '手',
        story: loc([
          '上面是「合」（合拢），下面是「手」：手指合拢抓紧东西，就是「拿」，结构一目了然！',
          '合 (close together) over 手 (hand): closing your fingers around something to “hold” or “take” it.',
          '合 (сомкнуть) над 手 (рука): сомкнуть пальцы, чтобы «взять» предмет.',
          '「合（合わせる）」の下に「手」：指を合わせて掴む「拿（持つ・取る）」です。',
          '모을 「合」 아래 손 「手」: 손가락을 모아 쥐는 동작이 바로 「拿(잡다)」입니다.',
          '合 (ประกบเข้าด้วยกัน) อยู่เหนือ 手 (มือ): กุมมือเข้าด้วยกันเพื่อจับหรือถือ',
        ]),
        stages: makeStages(
          ['M50 12 L22 34', 'M50 12 L78 34', 'M34 30 L66 30', 'M34 38 L66 38 L66 50 L34 50 Z', ...transformPaths(HAND_ORACLE, 0.72, 0.42, 14, 52)],
          ['M50 12 L20 34', 'M50 12 L80 34', 'M34 30 L66 30', 'M34 38 L66 38 L66 50 L34 50 Z', ...transformPaths(HAND_BRONZE, 0.72, 0.42, 14, 52)],
          ['M50 12 L18 34', 'M50 12 L82 34', 'M34 28 L66 28', 'M34 36 L66 36 L66 48 L34 48 Z', ...transformPaths(HAND_SEAL, 0.76, 0.44, 12, 50)],
          ['M50 12 L18 34', 'M50 12 L82 34', 'M34 28 L66 28', 'M34 36 L66 36 L66 48 L34 48 Z', ...transformPaths(HAND_CLERICAL, 0.78, 0.44, 11, 50)],
          ['M50 12 L16 34', 'M50 12 L84 34', 'M34 28 L66 28', 'M34 36 L66 36 L66 48 L34 48 Z', ...transformPaths(HAND_REGULAR, 0.80, 0.44, 10, 50)],
          [
            ['合掌抓握之意象', 'Closing hands to grasp', 'Сомкнутые руки', '手を合わせて掴む姿', '손을 모아 쥐는 모습', 'ประกบมือเพื่อจับถือ'],
            ['上合下手机巧清晰', 'Clear 合 over 手 logic', 'Ясная логика 合 + 手', '上の合と下の手が明確', '위 合과 아래 手가 뚜렷함', '合 เหนือ 手 ชัดเจน'],
            ['小篆结构紧凑和谐', 'Compact Seal harmony', 'Компактная гармония сяочжуань', '小篆で引き締まる', '소전에서 탄탄한 균형', 'กระชับลงตัวในอักษรตราเล็ก'],
            ['隶书舒展稳重', 'Balanced Clerical form', 'Устойчивая форма лишу', '隷書で安定感ある形', '예서에서 안정감 있게 정돈', 'มั่นคงในอักษรลี่ซู'],
            ['现代标准楷书「拿」', 'Modern Regular script 拿', 'Современное «拿»', '現代標準楷書「拿」', '현대 표준 해서 「拿」', 'ตัวบรรจงมาตรฐาน 拿'],
          ],
        ),
      },
    ],
  },
];
