import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CSV_PATH =
  '/Users/macbook/.gemini/antigravity/brain/3c960b3d-65f0-448d-be85-e3af466e192d/.user_uploaded/media_1796991453832_8b127938.csv';
const OUT_PATH = path.join(__dirname, 'data-parts', 'human_review_rules.mjs');

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cur);
      cur = '';
    } else if (ch === '\n') {
      row.push(cur.replace(/\r$/, ''));
      rows.push(row);
      row = [];
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur || row.length) {
    row.push(cur.replace(/\r$/, ''));
    rows.push(row);
  }
  return rows.filter((r) => r.length > 1);
}

const VISUAL_COMMENT_RULES = [
  [/留空/, null],
  [/数字\s*8/, 'num:8'],
  [/数字\s*0|阿拉伯数字\s*0/, 'num:0'],
  [/成倍的数字|倍数/, 'num:2x'],
  [/一分为二/, 'math:half'],
  [/加号/, 'math:plus'],
  [/乘号/, 'math:multiply'],
  [/错号|做题错误|十分的同学/, 'math:cross'],
  [/圆圈/, 'math:circle'],
  [/满分试卷|良好等级/, 'obj:exam100'],
  [/减少|降低的折线|下降|缩小|比赛打输|比赛失利/, 'contrast:down'],
  [/上升|增长|扩大|升高|收益|汇率/, 'contrast:up'],
  [/明暗对比.*暗/, 'contrast:dark'],
  [/太阳照亮|光照|光亮/, 'sun'],
  [/高矮.*高|指向高|海拔/, 'contrast:tall'],
  [/高矮.*矮|指向矮/, 'contrast:short'],
  [/宽窄.*宽|指向宽/, 'contrast:wide'],
  [/宽窄.*窄|指向窄/, 'contrast:narrow'],
  [/厚薄.*厚|指向厚/, 'contrast:thick'],
  [/厚薄.*薄|指向薄|单薄/, 'contrast:thin'],
  [/粗细.*粗|指向粗/, 'contrast:coarse'],
  [/粗细/, 'contrast:fine'],
  [/深浅.*深|指向深/, 'contrast:deep'],
  [/深浅.*浅|指向浅/, 'contrast:shallow'],
  [/缓慢|指向慢|快慢.*慢/, 'contrast:slow'],
  [/迅速|跑得.*快|快慢.*快/, 'contrast:fast'],
  [/巨大|身材偏胖/, 'contrast:big'],
  [/向左.*箭头|左侧箭头/, 'dir:left'],
  [/向右.*箭头|右侧箭头/, 'dir:right'],
  [/向下.*箭头/, 'dir:down'],
  [/向上.*箭头/, 'dir:up'],
  [/指向北|北方/, 'dir:north'],
  [/转弯|延长线条|距离/, 'dir:turn'],
  [/黑色/, 'color:black'],
  [/红色/, 'color:red'],
  [/黄色/, 'color:yellow'],
  [/蓝色/, 'color:blue'],
  [/绿色/, 'color:green'],
  [/灰色/, 'color:gray'],
  [/紫色/, 'color:purple'],
  [/粉色/, 'color:pink'],
  [/白色/, 'color:white'],
  [/彩虹/, 'obj:rainbow'],
  [/爸爸|父亲/, 'person:dad'],
  [/妈妈|母亲|阿姨|女性|女方|妻子|新娘|美丽女生/, 'person:woman'],
  [/爷爷|老人/, 'person:grandpa'],
  [/奶奶|老婆婆/, 'person:grandma'],
  [/男性|新郎|兄弟/, 'person:man'],
  [/小女孩|女孩|妹妹/, 'person:girl'],
  [/小孩|儿童|年幼|小男孩/, 'person:boy'],
  [/老师|教师|辅导员|博士|研究生|教书/, 'person:teacher'],
  [/医生|护士|病人|受伤|救援|病毒/, 'health'],
  [/警察|交警|军人|士兵|猎人|官吏/, 'person:police'],
  [/朋友|两人遇见|聚在一起|队伍|一列人|嘉宾|结婚|三个人|居民/, 'person:friends'],
  [/班级|教室|学校|培训|上课|学习/, 'obj:classroom'],
  [/书本|词典|字典|提纲|文件|方案|规则/, 'obj:book'],
  [/钢笔|写字|画画|描红|楷书|汉字|填空|题目|序号|猜字谜|翻译/, 'obj:pen'],
  [/放大镜/, 'obj:magnifier'],
  [/门票|车票|机票|门牌|贴纸/, 'obj:ticket'],
  [/价格标签|实惠|免费/, 'obj:pricetag'],
  [/奖状|夺冠|表扬|胜利|胜出|优秀/, 'obj:award'],
  [/篮球|踢球|投球|羽毛球|乒乓|球/, 'obj:ball'],
  [/蔬菜|青菜|萝卜/, 'food:veg'],
  [/大米|粮食|米粒/, 'food:rice'],
  [/面条/, 'food:noodle'],
  [/水饺|饺子|包子|粽子/, 'food:dumpling'],
  [/猪肉|香肠|卤肉|卤味/, 'food:meat'],
  [/鸡蛋|鸡卵/, 'food:egg'],
  [/糕点|蛋糕|饼干|食物饼|糖/, 'food:cake'],
  [/辣椒/, 'food:chili'],
  [/柠檬/, 'food:lemon'],
  [/盐巴/, 'food:salt'],
  [/香蕉/, 'food:banana'],
  [/酒瓶|啤酒|瓶子|胶水/, 'food:bottle'],
  [/筷子|夹菜|刀叉/, 'food:chopsticks'],
  [/碗|菜汤/, 'food:bowl'],
  [/锅|厨房/, 'food:pot'],
  [/蜂蜜/, 'food:honey'],
  [/咖啡/, 'tea'],
  [/葡萄|橘子|苹果|水果|果核/, 'fruit'],
  [/小狗|狗啃|犬/, 'animal:dog'],
  [/猫/, 'animal:cat'],
  [/黄牛|牛/, 'animal:cow'],
  [/马|骑马/, 'animal:horse'],
  [/羊/, 'animal:sheep'],
  [/猪/, 'animal:pig'],
  [/鸡/, 'animal:chicken'],
  [/鸭|鹅/, 'animal:duck'],
  [/鱼|鲨|捞鱼/, 'animal:fish'],
  [/小鸟|鹰|燕|鸽/, 'bird'],
  [/猴子/, 'animal:monkey'],
  [/老虎|狮|豹/, 'animal:tiger'],
  [/狼/, 'animal:wolf'],
  [/鹿/, 'animal:deer'],
  [/兔/, 'animal:rabbit'],
  [/龙形象/, 'animal:dragon'],
  [/青蛙/, 'animal:frog'],
  [/昆虫|蜜蜂|蝴蝶|虫/, 'animal:bug'],
  [/贝壳|田螺/, 'animal:shell'],
  [/尾巴/, 'animal:dog'],
  [/小动物|爬行/, 'animal:rabbit'],
  [/头部/, 'body:head'],
  [/脸部/, 'body:face'],
  [/大脑/, 'body:brain'],
  [/眉毛/, 'body:brow'],
  [/眨眼/, 'body:blink'],
  [/耳朵/, 'body:ear'],
  [/鼻子|呼吸/, 'body:nose'],
  [/牙齿/, 'body:tooth'],
  [/嘴/, 'body:mouth'],
  [/肩膀|扛/, 'body:shoulder'],
  [/胸口/, 'body:chest'],
  [/腰/, 'body:waist'],
  [/腿部/, 'body:leg'],
  [/脚部|脚步/, 'body:foot'],
  [/肌肉|使劲|强壮/, 'body:muscle'],
  [/身体|皮肤/, 'body:body'],
  [/笑脸|大笑|微笑|咧开嘴|开心|自豪|乐趣/, 'face:smile'],
  [/哭泣|流泪|悲伤/, 'face:cry'],
  [/生气|憎恨|争吵/, 'face:angry'],
  [/惊讶|感叹|激动/, 'face:shock'],
  [/害怕/, 'face:fear'],
  [/着急|急迫|忧虑|忧愁|紧张|疼痛|痛苦|疑惑|迷糊|木讷/, 'face:worry'],
  [/睡觉|做梦|睡醒|困乏|困倦|打瞌睡/, 'face:sleepy'],
  [/沉默|安静/, 'face:silent'],
  [/摇头|摇手拒绝|阻止|抵挡|拦/, 'gesture:no'],
  [/点赞|大拇指|很棒|正确的手势|引导的手势/, 'gesture:thumb'],
  [/鞠躬|拜访/, 'gesture:bow'],
  [/拥抱|搂着|拍手|扶老人|抚摸/, 'gesture:clap'],
  [/说话|讲话|提问|秘密|聊天|倡议|召开会议/, 'speech'],
  [/床|躺|枕头/, 'obj:bed'],
  [/椅子|坐下/, 'obj:chair'],
  [/桌子|衣柜|躲藏在桌子/, 'obj:desk'],
  [/洗衣服|洗澡|淋湿|过滤水/, 'obj:wash'],
  [/游泳/, 'obj:swim'],
  [/跑步|赛跑|追逐|追赶|锻炼|跳舞|平衡木/, 'obj:run'],
  [/电灯/, 'obj:lamp'],
  [/灯笼/, 'obj:lantern'],
  [/帐篷/, 'obj:tent'],
  [/砖头|城墙|墙壁|堡垒|石头|石矿/, 'obj:brick'],
  [/相框/, 'obj:frame'],
  [/竹筐/, 'obj:basket'],
  [/剪刀|裁剪|锯子|针头|铁锹/, 'obj:scissors'],
  [/卷尺|厘米/, 'obj:ruler'],
  [/镜子/, 'obj:mirror'],
  [/雨伞|伞/, 'obj:umbrella'],
  [/帽子/, 'obj:hat'],
  [/鞋子/, 'obj:shoe'],
  [/袜子/, 'obj:sock'],
  [/裤子|裙子|脱衣服|破旧衣服|窟窿|纽扣/, 'clothes'],
  [/毛巾/, 'obj:towel'],
  [/药片/, 'obj:pill'],
  [/楼梯|阶梯|台阶/, 'obj:stairs'],
  [/道路|街道|旅途|迷宫|障碍物/, 'obj:road'],
  [/楼房|城市|县城|企业|邮局|厅堂|庭院|村落|农村|皇陵|寺庙/, 'obj:building'],
  [/桥/, 'obj:bridge'],
  [/停止|禁止/, 'obj:stop'],
  [/苗|小草|树叶|叶子落下|茅草|藤|菊花|玫瑰|牡丹|插花/, 'obj:sprout'],
  [/一棵树|砍树|木柴|树洞|树根/, 'tree'],
  [/吹蜡烛|蜡烛|火炬|烟火/, 'obj:candle'],
  [/垃圾|丢垃圾/, 'obj:trash'],
  [/风筝/, 'obj:kite'],
  [/口罩/, 'obj:mask'],
  [/行李箱/, 'obj:suitcase'],
  [/买东西|卖东西|超市|销售|商品|货物|包裹|拎.*袋子/, 'obj:shop'],
  [/喷泉|水池|河岸|河沟|大海|洪涝/, 'river'],
  [/风景|沙滩|陆地|土地|耕种/, 'field'],
  [/下雪|冬天/, 'snow'],
  [/夏天|晒/, 'sun'],
  [/秋天/, 'obj:sprout'],
  [/阴天|大雾/, 'cloud'],
  [/轮船/, 'boat'],
  [/飞机降落/, 'flight'],
  [/车辆|驾驶|拥挤/, 'transport'],
  [/敲鼓/, 'music'],
  [/金子|钢铁|玉石|存款/, 'money'],
  [/电话号码|网络|键盘|下载|放映|统计表/, 'obj:phone'],
];

// Explicit phonetic contrast overrides from all 73 phonetic feedback rows
const EXPLICIT_PHONETIC_PEERS = {
  包: ['抛'],
  地: ['意'],
  弟: ['替'],
  第: ['替'],
  点: ['典', '舔'],
  高: ['好'],
  给: ['黑'],
  国: ['活'],
  果: ['火'],
  花: ['发'],
  回: ['肥'],
  教: ['笑'],
  叫: ['笑'],
  觉: ['学'],
  考: ['好'],
  楼: ['留'],
  路: ['漏'],
  妈: ['发'],
  毛: ['忙'],
  没: ['门'],
  妹: ['未'],
  面: ['练'],
  男: ['蓝'],
  南: ['蓝'],
  年: ['连'],
  旁: ['房'],
  请: ['醒'],
  肉: ['漏'],
  绍: ['照'],
  他: ['搭'],
  听: ['盯'],
  文: ['门'],
  先: ['千'],
  样: ['像'],
  最: ['坠'],
  板: ['绑'],
  办: ['棒'],
  报: ['炮'],
  船: ['床'],
  低: ['踢'],
  典: ['舔'],
  度: ['吐'],
  努: ['女'],
  它: ['搭'],
  已: ['几'],
  以: ['几'],
  音: ['英'],
  标: ['飘'],
  产: ['场'],
  营: ['银'],
  俩: ['两', '辆'],
  丢: ['都'],
  畔: ['伴'],
};

// Explicit visual confusable peer overrides covering ALL 309 confusable feedback rows
const EXPLICIT_CONFUSABLE_PEERS = {
  // HSK 1
  班: { add: ['斑'] },
  半: { add: ['丰'] },
  穿: { set: ['空', '突', '牙'] },
  从: { set: ['丛', '众'] },
  蛋: { set: ['虽', '虫'] },
  得: { set: ['待', '碍'] },
  点: { set: ['占', '热'] },
  动: { set: ['运', '云'] },
  儿: { set: ['几', '八'] },
  二: { set: ['三', '土', '工'] },
  服: { set: ['报', '朋'] },
  关: { add: ['天'] },
  号: { set: ['亏', '考'] },
  话: { set: ['活', '舌'] },
  机: { set: ['肌', '几'] },
  假: { set: ['瑕', '暇'] },
  觉: { set: ['学', '党'] },
  看: { set: ['着', '目'] },
  客: { set: ['容', '额'] },
  课: { set: ['棵', '颗'] },
  口: { set: ['日', '回', '品'] },
  零: { add: ['雾', '雷'] },
  六: { set: ['天', '兴'] },
  毛: { remove: ['髦'], add: ['手'] },
  么: { set: ['吆', '公'] },
  拿: { remove: ['给', '哈'], add: ['合', '手'] },
  脑: { set: ['恼', '胸'] },
  能: { set: ['熊', '态'] },
  女: { set: ['友', '又', '母'] },
  旁: { set: ['榜', '膀'] },
  七: { set: ['匕', '九'] },
  肉: { set: ['内'] },
  商: { set: ['滴', '摘'] },
  上: { set: ['下', '止'] },
  身: { set: ['自', '射'] },
  什: { set: ['仕', '仁'] },
  十: { set: ['干', '千'] },
  时: { set: ['肘', '村'] },
  听: { set: ['盯', '所'] },
  图: { add: ['圆', '国'] },
  外: { add: ['处'] },
  文: { add: ['又', '叉'] },
  习: { add: ['叼', '羽'] },
  下: { add: ['上'] },
  爷: { set: ['爸', '父'] },
  页: { add: ['贝', '顶'] },
  雨: { set: ['两'] },
  再: { add: ['冉', '在'] },
  昨: { add: ['咋', '炸', '作'] },

  // HSK 2
  参: { set: ['惨', '掺'] },
  餐: { set: ['食', '灿'] },
  层: { add: ['屋', '局'] },
  处: { add: ['外'] },
  带: { set: ['滞', '蒂'] },
  而: { add: ['面'] },
  封: { set: ['街', '挂'] },
  护: { add: ['户'] },
  划: { add: ['找', '戏'] },
  画: { add: ['田'] },
  角: { add: ['用'] },
  脚: { set: ['却', '腿'] },
  街: { set: ['衔', '衡'] },
  节: { remove: ['花'], add: ['爷'] },
  哭: { add: ['笑', '器'] },
  乐: { remove: ['久'], add: ['东'] },
  礼: { set: ['扎', '视'] },
  凉: { add: ['晾', '惊'] },
  亮: { set: ['京', '高', '亭'] },
  量: { set: ['里', '重'] },
  且: { add: ['目', '助'] },
  让: { add: ['证', '认'] },
  如: { add: ['奴', '好'] },
  食: { set: ['良', '餐'] },
  所: { add: ['听', '户'] },
  态: { add: ['感', '太'] },
  套: { add: ['夸', '夺'] },
  头: { add: ['天', '犬', '大'] },
  位: { set: ['立', '拉'] },
  务: { add: ['条', '备'] },
  响: { set: ['向', '晌'] },
  向: { set: ['回', '尚', '响'] },
  像: { set: ['象', '橡'] },
  心: { add: ['必'] },
  雪: { set: ['雷', '雨'] },
  言: { set: ['誉', '信'] },
  业: { add: ['亚'] },
  又: { add: ['叉', '双'] },
  于: { add: ['干', '千'] },

  // HSK 3
  标: { set: ['示', '票'] },
  并: { remove: ['瓶'], add: ['开'] },
  补: { set: ['扑', '仆'] },
  步: { remove: ['正'], add: ['涉'] },
  材: { set: ['村', '财'] },
  察: { add: ['祭'] },
  充: { add: ['允', '育'] },
  存: { add: ['仔', '在'] },
  代: { set: ['伐'] },
  断: { set: ['继'] },
  范: { set: ['犯', '苑'] },
  丰: { set: ['半', '王', '艳'] },
  父: { add: ['文', '交'] },
  负: { add: ['贝', '贡'] },
  敢: { set: ['取', '散'] },
  建: { set: ['健', '延'] },
  将: { add: ['奖', '酱'] },
  界: { remove: ['尬'], add: ['介'] },
  金: { set: ['全', '伞'] },
  旧: { set: ['但', '旦'] },
  决: { set: ['缺', '诀', '快'] },
  绝: { set: ['色', '艳'] },
  况: { add: ['兄', '祝'] },
  领: { set: ['玲', '铃', '邻'] },
  落: { set: ['洛', '络', '格'] },
  美: { add: ['羔', '善'] },
  内: { add: ['肉', '丙'] },
  品: { set: ['晶', '众'] },
  器: { remove: ['默'], add: ['哭'] },
  巧: { remove: ['考'], add: ['功'] },
  切: { set: ['刀', '彻'] },
  亲: { add: ['妾', '新'] },
  任: { set: ['廷', '饪', '凭'] },
  仍: { set: ['扔', '乃'] },
  散: { set: ['撒', '敢'] },
  衫: { set: ['杉', '衬'] },
  社: { set: ['吐', '祖', '礼'] },
  深: { set: ['探'] },
  升: { add: ['开'] },
  双: { add: ['又', '奴'] },
  死: { add: ['外', '列'] },
  卫: { add: ['工', '节'] },
  武: { add: ['式'] },
  戏: { remove: ['成'], add: ['找', '划'] },
  乡: { add: ['玄', '互'] },
  幸: { set: ['辛'] },
  性: { set: ['姓'] },
  需: { set: ['雷', '儒'] },
  演: { remove: ['满'], add: ['寅'] },
  义: { add: ['又', '叉'] },
  营: { set: ['宫', '萤', '荣'] },
  杂: { set: ['朵', '染'] },
  章: { remove: ['商'], add: ['早', '音'] },
  整: { set: ['政', '束'] },
  止: { add: ['正', '上'] },
  制: { set: ['到', '刷'] },
  种: { set: ['钟', '肿', '冲'] },
  众: { add: ['从', '品'] },

  // HSK 4–6
  冰: { set: ['水', '永', '泳'] },
  财: { set: ['材', '败'] },
  袋: { set: ['贷', '代'] },
  戴: { set: ['栽', '载', '裁'] },
  担: { set: ['胆', '坦', '但'] },
  敌: { set: ['刮', '乱', '舌'] },
  锻: { set: ['段', '缎'] },
  隔: { remove: ['都'], add: ['融'] },
  毫: { set: ['豪', '高'] },
  临: { set: ['监', '滥', '蓝', '篮'] },
  权: { set: ['仅', '劝', '叹'] },
  拜: { add: ['湃', '掰'] },
  裁: { set: ['载', '栽', '截', '戴'] },
  册: { set: ['删', '栅', '珊'] },
  叉: { set: ['又', '欢', '义'] },
  籍: { set: ['藉', '箱'] },
  肩: { add: ['扁', '房'] },
  貌: { add: ['豹'] },
  耐: { add: ['需', '耍'] },
  卧: { add: ['臣'] },
  幽: { add: ['涵', '函'] },
  衡: { add: ['街', '衔'] },
  鉴: { add: ['签', '览'] },
  杰: { set: ['木', '烈'] },
  捐: { set: ['损', '绢'] },
  菌: { set: ['茵', '困'] },
  牢: { add: ['牛', '宠'] },
  梁: { set: ['粱', '染', '渠'] },
  渠: { add: ['梁', '染'] },
  探: { set: ['深'] },
  挖: { set: ['究', '控'] },
  威: { add: ['成', '咸'] },
  粥: { add: ['弱'] },

  // HSK 7–9
  渺: { set: ['缈', '秒', '妙'] },
  亩: { set: ['苗', '宙', '田'] },
  穆: { set: ['谬', '稼'] },
  恼: { set: ['脑', '胸'] },
  嫩: { set: ['懒', '束'] },
  黏: { remove: ['点'], add: ['粘'] },
  趴: { set: ['扒', '八'] },
  帕: { set: ['怕', '拍', '泊'] },
  抛: { set: ['抱', '泡'] },
  沛: { set: ['肺', '市'] },
  佩: { set: ['佩戴'[0] === '佩' ? '俱' : '俱', '凡'] },
  膨: { set: ['澎', '鼓'] },
  媲: { set: ['比', '皆'] },
  魄: { set: ['魂', '愧', '鬼'] },
  契: { set: ['洁', '切', '害'] },
  虔: { set: ['虎', '虑', '虚'] },
  禽: { set: ['离', '禹'] },
  寝: { set: ['浸', '侵'] },
  骚: { set: ['搔', '驱'] },
  鲨: { set: ['沙', '鱼'] },
  竖: { set: ['坚', '贤'] },
  甩: { set: ['用', '月'] },
  霜: { set: ['雪', '雾', '箱'] },
  丝: { set: ['线', '织'] },
  溯: { set: ['朔', '塑'] },
  倘: { set: ['淌', '躺', '尚'] },
  淌: { set: ['倘', '躺', '滴'] },
  烫: { set: ['汤', '荡'] },
  陶: { set: ['掏', '淘', '萄'] },
  屉: { set: ['届', '尸'] },
  帖: { set: ['贴', '粘', '占'] },
  凸: { set: ['凹', '占'] },
  颓: { set: ['秃', '顽'] },
  妥: { set: ['采', '受'] },
  拓: { set: ['石', '拍'] },
  伪: { set: ['为', '伤'] },
  畏: { set: ['喂', '猥'] },
  涡: { set: ['锅', '祸', '窝'] },
  呜: { set: ['鸣', '乌', '鸟'] },
  侮: { set: ['悔', '海', '每'] },
  捂: { set: ['语', '悟'] },
  雾: { set: ['露', '雷', '零'] },
  稀: { set: ['稚', '称'] },
  溪: { set: ['奚', '河'] },
  熄: { set: ['息', '媳'] },
  嬉: { set: ['喜', '嘻'] },
  媳: { set: ['熄', '息'] },
  瞎: { set: ['害', '割'] },
  掀: { set: ['欣', '锨'] },
  啸: { set: ['肃', '萧'] },
  携: { set: ['镌', '隽'] },
  泄: { set: ['泻', '世'] },
  泻: { set: ['泄', '写'] },
  汹: { set: ['凶', '胸'] },
  羞: { set: ['差', '着', '羊'] },
  嗅: { set: ['臭', '哄'] },
  墟: { set: ['虚', '虑'] },
  恤: { set: ['血', '忧'] },
  喧: { set: ['宣', '暄'] },
  靴: { set: ['鞋', '革'] },
  椰: { set: ['耶', '树'] },
  夷: { set: ['姨', '夹'] },
  姻: { set: ['因', '恩'] },
  佑: { set: ['右', '估'] },
  诱: { set: ['秀', '透'] },
  屿: { set: ['与', '岛'] },
  驭: { set: ['驱', '驳'] },
  郁: { set: ['都', '有'] },
  御: { set: ['卸', '街'] },
  粤: { set: ['奥', '澳'] },
  栽: { set: ['裁', '载', '戴'] },
  攒: { set: ['赞', '钻'] },
  皂: { set: ['白', '泉'] },
  渣: { set: ['查', '楂'] },
  榨: { set: ['窄', '作'] },
  贞: { set: ['侦', '帧', '负'] },
  滞: { set: ['带', '蒂'] },
};

// Metadata for non-HSK-3000 look-alike chars explicitly requested by reviewers so cards show real pinyin & meaning
const EXTRA_NON_HSK_PEER_META = {
  斑: ['bān', '斑点、斑纹 (spot; stripe)'],
  丛: ['cóng', '草丛、丛林 (thicket; cluster)'],
  吆: ['yāo', '吆喝 (to shout/cry wares)'],
  匕: ['bǐ', '匕首 (dagger; ancient spoon)'],
  仕: ['shì', '仕途、官仕 (official)'],
  冉: ['rǎn', '冉冉升起 (slowly rising)'],
  饪: ['rèn', '烹饪 (cooking)'],
  妾: ['qiè', '古代女子谦称 (concubine)'],
  藉: ['jiè', '慰藉、狼藉 (comfort; scattered)'],
  湃: ['pài', '澎湃 (surging waves)'],
  掰: ['bāi', '用手掰开 (break apart with hands)'],
  栅: ['zhà', '栅栏 (fence; railings)'],
  珊: ['shān', '珊瑚 (coral)'],
  寅: ['yín', '寅时、地支第三 (3rd earthly branch)'],
  缈: ['miǎo', '缥缈 (misty; indistinct)'],
  搔: ['sāo', '搔痒 (to scratch)'],
  锨: ['xiān', '铁锨 (shovel)'],
  暄: ['xuān', '寒暄 (exchange greetings)'],
  镌: ['juān', '镌刻 (to engrave)'],
  隽: ['juàn', '隽永 (meaningful and lasting)'],
  楂: ['zhā', '山楂 (hawthorn)'],
  帧: ['zhēn', '画帧、帧率 (frame)'],
  暇: ['xiá', '闲暇 (leisure)'],
  晌: ['shǎng', '半晌、晌午 (noon; part of day)'],
  苑: ['yuàn', '花园、艺苑 (garden; realm of art)'],
  杉: ['shān', '杉树 (fir tree)'],
  儒: ['rú', '儒家 (Confucian)'],
  绢: ['juàn', '丝绢、手绢 (silk handkerchief)'],
  茵: ['yīn', '绿草如茵 (lush green lawn)'],
  粱: ['liáng', '高粱 (sorghum)'],
  猥: ['wěi', '猥琐 (wretched; vulgar)'],
};

const rawCsv = fs.readFileSync(CSV_PATH, 'utf8');
const rows = parseCSV(rawCsv).slice(1);

// Snapshot the exact visualSceneKey that reviewers saw when marking 已验证无问题
const DATA_DIR = path.resolve(__dirname, '../public/data');
const verifiedSnapshot = new Map();
for (const file of ['hsk-1.json', 'hsk-2.json', 'hsk-3.json', 'hsk-4.json', 'hsk-5.json', 'hsk-6.json', 'hsk-7-9.json']) {
  const fp = path.join(DATA_DIR, file);
  if (!fs.existsSync(fp)) continue;
  for (const entry of JSON.parse(fs.readFileSync(fp, 'utf8'))) {
    verifiedSnapshot.set(entry.char, entry.visualSceneKey ?? null);
  }
}

const visualOverrides = {}; // ch -> sceneKey string | null
const exampleFlagged = [];

for (const r of rows) {
  const [, , , ch, , vSt, vCmRaw, eSt, eCmRaw] = r;
  if (!ch) continue;
  const vCm = (vCmRaw || '').trim();
  const eCm = (eCmRaw || '').trim();

  if (eSt === '有问题反馈' || eCm) {
    exampleFlagged.push(ch);
  }

  if (vSt === '已验证无问题') {
    visualOverrides[ch] = verifiedSnapshot.get(ch) ?? null;
  } else if (vSt === '有问题反馈' || vCm) {
    let mapped = null; // default to blank when reviewer flagged mismatch & no concrete visual applies
    for (const [re, sceneKey] of VISUAL_COMMENT_RULES) {
      if (re.test(vCm)) {
        mapped = sceneKey;
        break;
      }
    }
    visualOverrides[ch] = mapped;
  }
}

const fileContent = `// AUTO-GENERATED from 2,995-row human review CSV (HanziFlow_汉字核查评价汇总_合并.csv)
// Run \`node scripts/generate-review-rules.mjs\` to regenerate.

export const VISUAL_SCENE_OVERRIDES = ${JSON.stringify(visualOverrides, null, 2)};

export const EXAMPLE_FLAGGED_CHARS = new Set(${JSON.stringify([...new Set(exampleFlagged)])});

export const EXPLICIT_PHONETIC_PEERS = ${JSON.stringify(EXPLICIT_PHONETIC_PEERS, null, 2)};

export const EXPLICIT_CONFUSABLE_PEERS = ${JSON.stringify(EXPLICIT_CONFUSABLE_PEERS, null, 2)};

export const EXTRA_NON_HSK_PEER_META = ${JSON.stringify(EXTRA_NON_HSK_PEER_META, null, 2)};
`;

fs.writeFileSync(OUT_PATH, fileContent, 'utf8');

const counts = { keep: 0, concrete: 0, blank: 0 };
for (const val of Object.values(visualOverrides)) {
  if (val === 'KEEP') counts.keep += 1;
  else if (val === null) counts.blank += 1;
  else counts.concrete += 1;
}
console.log('Generated human_review_rules.mjs!', {
  visualTotal: Object.keys(visualOverrides).length,
  ...counts,
  exampleFlagged: new Set(exampleFlagged).size,
  phoneticOverrides: Object.keys(EXPLICIT_PHONETIC_PEERS).length,
  confusableOverrides: Object.keys(EXPLICIT_CONFUSABLE_PEERS).length,
});
