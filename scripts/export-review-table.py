import csv
import json
import subprocess
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "public" / "data"
EXPORT_DIR = ROOT / "exports"
EXPORT_DIR.mkdir(parents=True, exist_ok=True)

LEVEL_FILES = [
    ("HSK 1", "hsk-1.json"),
    ("HSK 2", "hsk-2.json"),
    ("HSK 3", "hsk-3.json"),
    ("HSK 4", "hsk-4.json"),
    ("HSK 5", "hsk-5.json"),
    ("HSK 6", "hsk-6.json"),
    ("HSK 7-9", "hsk-7-9.json"),
]

SCENE_LABELS = {
    "river": "江河水流 (river)",
    "water": "水滴清泉 (water)",
    "mountain": "山峰云雾 (mountain)",
    "fire": "火焰光热 (fire)",
    "rain": "云雨降落 (rain)",
    "tree": "树木生长 (tree)",
    "woods": "双木成林 (woods)",
    "forest": "茂密森林 (forest)",
    "sun": "旭日光芒 (sun)",
    "sunmoon": "日月同辉 (sunmoon)",
    "moon": "明月星空 (moon)",
    "field": "田地耕作 (field)",
    "tea": "茗茶热气 (tea)",
    "spring": "春花绽放 (spring)",
    "fu": "福字吉庆 (fu)",
    "campus": "书卷学习 (campus)",
    "transport": "车辆出行 (transport)",
    "cloud": "云风晴空 (cloud)",
    "snow": "冰雪严寒 (snow)",
    "lightning": "雷电风暴 (lightning)",
    "star": "星辰璀璨 (star)",
    "flower": "花草植物 (flower)",
    "fruit": "果实丰收 (fruit)",
    "food": "饮食佳肴 (food)",
    "house": "庭院居所 (house)",
    "door": "门窗启闭 (door)",
    "city": "城楼建筑 (city)",
    "heart": "心灵情感 (heart)",
    "eye": "明眸观察 (eye)",
    "speech": "言语交流 (speech)",
    "hand": "手势动作 (hand)",
    "walk": "行走奔跑 (walk)",
    "bird": "飞鸟翱翔 (bird)",
    "animal": "动物生灵 (animal)",
    "boat": "舟船航海 (boat)",
    "flight": "航空飞翔 (flight)",
    "money": "钱币贸易 (money)",
    "clock": "时间流转 (clock)",
    "music": "音乐律动 (music)",
    "clothes": "衣饰丝织 (clothes)",
    "health": "医疗健康 (health)",
    "people": "人物社群 (people)",
}

HEADERS = [
    "总序号",
    "HSK等级",
    "级内序号",
    "汉字",
    "拼音",
    "部首",
    "笔画数",
    "中文释义",
    "英文释义",
    "常用词 / 成语",
    "日常例句1（中文）",
    "日常例句1（拼音）",
    "日常例句1（英文）",
    "日常例句2（中文）",
    "形近字",
    "形近字辨析提示",
    "易混读音",
    "易混读音提示",
    "字义动态意象",
    "字源家族",
    # --- 人工核查与意见改进区 (Col U..AH, index 21..34) ---
    "核查状态",                     # 21 (U)
    "修改优先级",                   # 22 (V)
    "日常例句评价",                 # 23 (W)
    "例句改进意见",                 # 24 (X)
    "形近字与易混读音评价",         # 25 (Y)
    "形近字与读音改进意见",         # 26 (Z)
    "意象系统初筛（#2参考）",       # 27 (AA)
    "动态意象核查（#2部首分化）",   # 28 (AB)
    "动态意象改进意见",             # 29 (AC)
    "多音字系统初筛（#3参考）",     # 30 (AD)
    "多音字读音核查（#3一致性）",   # 31 (AE)
    "多音字与读音改进意见",         # 32 (AF)
    "其他释义 / 综合改进意见",      # 33 (AG)
    "核查人 / 日期",                # 34 (AH)
]

COL_WIDTHS = [
    8, 10, 9, 8, 11, 7, 8, 22, 26, 28,
    30, 30, 32, 28, 14, 34, 12, 34, 18, 12,
    13, 13, 15, 26, 18, 26, 22, 20, 26, 26,
    20, 26, 26, 16,
]


def run_node_prescreen() -> dict:
    """Uses Node + pinyin-pro + enrichment_engine heuristics to pre-screen #2 visual scenes and #3 polyphones."""
    node_code = r"""
import fs from 'node:fs';
import { pinyin } from 'pinyin-pro';
import { stripTone } from './scripts/data-parts/helpers.mjs';
import { VISUAL_SCENE_MAP } from './scripts/data-parts/v2_enrichments.mjs';

const files = ['hsk-1.json','hsk-2.json','hsk-3.json','hsk-4.json','hsk-5.json','hsk-6.json','hsk-7-9.json'];

// Known explicit/keyword-backed scenes vs pure radical fallback check
const EN_KEYWORD_SCENE = [
  [/\b(sun|solar|bright|shine|dawn|noon|warm|daytime)\b/i, 'sun'],
  [/\b(moon|lunar|midnight|night|evening)\b/i, 'moon'],
  [/\b(star|galaxy|universe|sparkle|glitter)\b/i, 'star'],
  [/\b(cloud|wind|air|sky|fog|mist|breeze|atmosphere)\b/i, 'cloud'],
  [/\b(snow|ice|freeze|cold|winter|frost|chill)\b/i, 'snow'],
  [/\b(rain|drizzle|wet|damp|dew|shower)\b/i, 'rain'],
  [/\b(thunder|lightning|electric|storm|shock)\b/i, 'lightning'],
  [/\b(river|stream|wave|tide|flow|swim|lake|pond|flood)\b/i, 'river'],
  [/\b(sea|ocean|ship|boat|sail|harbor|port|island)\b/i, 'boat'],
  [/\b(water|drink|wash|soup|liquid|tear|sweat)\b/i, 'water'],
  [/\b(mountain|hill|peak|cliff|rock|stone|cave)\b/i, 'mountain'],
  [/\b(fire|flame|burn|heat|hot|cook|roast|lamp|smoke)\b/i, 'fire'],
  [/\b(forest|woods|jungle)\b/i, 'forest'],
  [/\b(tree|wood|timber|branch|root|desk|chair|bridge)\b/i, 'tree'],
  [/\b(flower|blossom|grass|leaf|plant|herb|garden|fragrant)\b/i, 'flower'],
  [/\b(fruit|apple|peach|grain|rice|wheat|harvest|crop|seed)\b/i, 'fruit'],
  [/\b(field|farm|soil|earth|land|ground|mud)\b/i, 'field'],
  [/\b(eat|food|meal|dish|meat|bread|sugar|salt|hungry|taste|kitchen)\b/i, 'food'],
  [/\b(tea|cup|coffee)\b/i, 'tea'],
  [/\b(house|home|room|roof|live|dwell|family|palace|hall|hotel)\b/i, 'house'],
  [/\b(door|gate|window|open|close|shut|lock)\b/i, 'door'],
  [/\b(city|town|village|street|tower|building|country|capital|wall)\b/i, 'city'],
  [/\b(heart|love|feel|emotion|happy|sad|angry|fear|worry|think|wish|mind|hope|soul)\b/i, 'heart'],
  [/\b(eye|see|look|watch|view|observe|sleep|dream|blind|glance)\b/i, 'eye'],
  [/\b(speak|say|talk|word|language|ask|answer|sing|laugh|cry|voice|sound|hear|listen)\b/i, 'speech'],
  [/\b(hand|hit|hold|push|pull|catch|grab|throw|carry|lift|write|draw|paint|touch|finger)\b/i, 'hand'],
  [/\b(walk|run|jump|step|road|path|chase|enter|return|arrive|far|near|travel|trip|pass)\b/i, 'walk'],
  [/\b(bird|wing|feather|chicken|duck|eagle|dove|fly|soar)\b/i, 'bird'],
  [/\b(horse|cow|sheep|dog|cat|tiger|dragon|fish|insect|bee|butterfly|animal|beast|pet)\b/i, 'animal'],
  [/\b(car|train|vehicle|bus|wheel|station|drive|transport|traffic)\b/i, 'transport'],
  [/\b(airplane|flight|aviation|wing|airport)\b/i, 'flight'],
  [/\b(money|gold|silver|coin|buy|sell|price|rich|wealth|trade|business|bank|tax|pay|cost)\b/i, 'money'],
  [/\b(time|clock|hour|minute|second|year|season|autumn|summer|moment|period|history|calendar)\b/i, 'clock'],
  [/\b(music|song|melody|drum|dance|rhythm|tune|play instrument|concert)\b/i, 'music'],
  [/\b(clothes|shirt|dress|shoe|hat|silk|cloth|cotton|wear|weave|thread)\b/i, 'clothes'],
  [/\b(doctor|medicine|ill|sick|pain|health|body|blood|bone|strong|exercise|cure|hospital)\b/i, 'health'],
  [/\b(book|study|learn|school|class|exam|teacher|student|read|poem|article|paper|pen|library)\b/i, 'campus'],
  [/\b(person|people|friend|child|man|woman|father|mother|brother|sister|team|crowd|guest)\b/i, 'people'],
];

const hasToneMark = (s) => /[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/.test(s);
const result = {};

for (const f of files) {
  for (const e of JSON.parse(fs.readFileSync('public/data/' + f, 'utf8'))) {
    // #2 Scene pre-screen
    let sceneHint = '暂无意象（可评估补充）';
    if (e.visualSceneKey) {
      const en = e.meanings?.en || '';
      const kwMatched = EN_KEYWORD_SCENE.some(([re, key]) => key === e.visualSceneKey && re.test(en));
      if (VISUAL_SCENE_MAP[e.char] || kwMatched) {
        sceneHint = '核心/释义匹配';
      } else {
        sceneHint = '按部首映射（请复核部首义分化）';
      }
    }

    // #3 Polyphone card vs example1 pre-screen
    let polyHint = '读音一致';
    const ex = e.examples?.[0]?.zh || '';
    const idx = ex.indexOf(e.char);
    if (idx >= 0) {
      const arr = pinyin(ex, { type: 'array', toneType: 'symbol', v: true });
      const sentPy = (arr[idx] || '').toLowerCase();
      const cardPy = (e.pinyin || '').split(/[\s/,]+/)[0].toLowerCase();
      if (sentPy && cardPy && sentPy !== cardPy) {
        const samePlain = stripTone(sentPy) === stripTone(cardPy);
        if ((e.char === '一' || e.char === '不') || (samePlain && !hasToneMark(sentPy))) {
          polyHint = `轻声/变调（卡片 ${cardPy} → 例句 ${sentPy}）`;
        } else {
          polyHint = `疑似多音不一致（卡片 ${cardPy} ≠ 例句 ${sentPy}）`;
        }
      }
    }
    result[e.char] = { sceneHint, polyHint };
  }
}
process.stdout.write(JSON.stringify(result));
"""
    proc = subprocess.run(
        ["node", "--input-type=module", "-e", node_code],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(proc.stdout)


def format_words(entry: dict) -> str:
    parts = []
    for w in entry.get("words") or []:
        word = w.get("word", "")
        py = w.get("pinyin", "")
        en = (w.get("translations") or {}).get("en", "")
        if py:
            parts.append(f"{word}({py}) {en}".strip())
        else:
            parts.append(f"{word} {en}".strip())
    for idiom in entry.get("idioms") or []:
        word = idiom.get("word", "")
        py = idiom.get("pinyin", "")
        parts.append(f"[成语]{word}({py})" if py else f"[成语]{word}")
    return "；".join(parts)


def entry_to_row(global_idx: int, level_label: str, level_idx: int, entry: dict, prescreen: dict) -> list:
    examples = entry.get("examples") or []
    ex1 = examples[0] if len(examples) > 0 else {}
    ex2 = examples[1] if len(examples) > 1 else {}
    scene_key = entry.get("visualSceneKey") or ""
    scene_text = SCENE_LABELS.get(scene_key, scene_key)
    ps = prescreen.get(entry.get("char", ""), {})

    return [
        global_idx,
        level_label,
        level_idx,
        entry.get("char", ""),
        entry.get("pinyin", ""),
        entry.get("radical", ""),
        entry.get("strokes", ""),
        (entry.get("meanings") or {}).get("zh", ""),
        (entry.get("meanings") or {}).get("en", ""),
        format_words(entry),
        ex1.get("zh", ""),
        ex1.get("pinyin", ""),
        (ex1.get("translations") or {}).get("en", ""),
        ex2.get("zh", ""),
        " / ".join(entry.get("confusables") or []),
        (entry.get("confusableTip") or {}).get("zh", ""),
        " / ".join(entry.get("phoneticConfusables") or []),
        (entry.get("phoneticTip") or {}).get("zh", ""),
        scene_text,
        entry.get("etymologyFamilyId") or "",
        # --- Review & Improvement columns (U..AH) ---
        "",                                 # U: 核查状态
        "",                                 # V: 修改优先级
        "",                                 # W: 日常例句评价
        "",                                 # X: 例句改进意见
        "",                                 # Y: 形近字与易混读音评价
        "",                                 # Z: 形近字与读音改进意见
        ps.get("sceneHint", ""),            # AA: 意象系统初筛（#2参考）
        "",                                 # AB: 动态意象核查（#2部首分化）
        "",                                 # AC: 动态意象改进意见
        ps.get("polyHint", ""),             # AD: 多音字系统初筛（#3参考）
        "",                                 # AE: 多音字读音核查（#3一致性）
        "",                                 # AF: 多音字与读音改进意见
        "",                                 # AG: 其他释义 / 综合改进意见
        "",                                 # AH: 核查人 / 日期
    ]


def style_char_sheet(ws, row_count: int):
    header_fill = PatternFill("solid", fgColor="2F6F5E")
    review_header_fill = PatternFill("solid", fgColor="B83B2A")
    special_header_fill = PatternFill("solid", fgColor="8A5A10")  # Highlight #2 & #3 check columns
    alt_fill = PatternFill("solid", fgColor="FAF6EE")
    review_cell_fill = PatternFill("solid", fgColor="FFFBF0")
    warn_fill = PatternFill("solid", fgColor="FDECE8")

    header_font = Font(name="PingFang SC", size=11, bold=True, color="FFFFFF")
    body_font = Font(name="PingFang SC", size=10, color="1F1D1A")
    hanzi_font = Font(name="PingFang SC", size=14, bold=True, color="1F1D1A")
    pinyin_font = Font(name="PingFang SC", size=10, bold=True, color="B83B2A")
    warn_font = Font(name="PingFang SC", size=10, bold=True, color="9E2A1B")

    thin = Side(border_style="thin", color="E2D8C8")
    border = Border(left=thin, right=thin, top=thin, bottom=thin)

    ws.freeze_panes = "F2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(HEADERS))}{row_count + 1}"
    ws.row_dimensions[1].height = 32

    for col_idx, width in enumerate(COL_WIDTHS, start=1):
        ws.column_dimensions[get_column_letter(col_idx)].width = width
        cell = ws.cell(row=1, column=col_idx)
        cell.font = header_font
        if 27 <= col_idx <= 32:
            cell.fill = special_header_fill
        elif col_idx >= 21:
            cell.fill = review_header_fill
        else:
            cell.fill = header_fill
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = border

    center_cols = {1, 2, 3, 4, 5, 6, 7, 15, 17, 20, 21, 22, 23, 25, 27, 28, 30, 31, 34}

    for r in range(2, row_count + 2):
        ws.row_dimensions[r].height = 36
        is_alt = r % 2 == 0
        for c in range(1, len(HEADERS) + 1):
            cell = ws.cell(row=r, column=c)
            val_str = str(cell.value or "")
            is_suspect = (c == 27 and "部首映射" in val_str) or (c == 30 and "疑似多音不一致" in val_str)

            if c == 4:
                cell.font = hanzi_font
            elif c == 5:
                cell.font = pinyin_font
            elif is_suspect:
                cell.font = warn_font
            else:
                cell.font = body_font

            if is_suspect:
                cell.fill = warn_fill
            elif c >= 21:
                cell.fill = review_cell_fill
            elif is_alt:
                cell.fill = alt_fill

            cell.alignment = Alignment(
                horizontal="center" if c in center_cols else "left",
                vertical="center",
                wrap_text=True,
            )
            cell.border = border

    # Dropdown validations for every human review column
    validations = [
        ("U", '"通过,需修改,待补充,未核查"'),
        ("V", '"高-必改,中-建议改,低-可优化"'),
        ("W", '"自然地道,偏书面,不自然,难度不符"'),
        ("Y", '"准确贴切,形近字不准,易混读音不准,均需修改"'),
        ("AB", '"画面贴切,部首义分化误匹配,建议更换意象,建议留空,待补充意象"'),
        ("AE", '"单音字无问题,多音字一致,卡片与例句读音不一致,需补充多音标注"'),
    ]
    for col_let, formula in validations:
        dv = DataValidation(type="list", formula1=formula, allow_blank=True)
        ws.add_data_validation(dv)
        dv.add(f"{col_let}2:{col_let}{row_count + 1}")


def build_feedback_sheet(wb: Workbook):
    ws = wb.create_sheet(title="意见改进区")

    thin = Side(border_style="thin", color="E2D8C8")
    border = Border(left=thin, right=thin, top=thin, bottom=thin)

    ws.merge_cells("A1:H1")
    banner = ws["A1"]
    banner.value = "墨韵汉字 · HanziFlow 全局意见改进区（用于记录界面、交互、动态意象规则、多音字规则、字源动画与批量字库改进建议）"
    banner.font = Font(name="PingFang SC", size=12, bold=True, color="FFFFFF")
    banner.fill = PatternFill("solid", fgColor="B83B2A")
    banner.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.row_dimensions[1].height = 34

    ws.merge_cells("A2:H2")
    tip = ws["A2"]
    tip.value = "填写说明：单字评价与改进意见（含#2动态意象部首分化、#3多音字读音一致性）请填在对应字表右侧 U~AH 列；全局共性问题与功能优化请记录在本表。"
    tip.font = Font(name="PingFang SC", size=10, color="5A4A3A")
    tip.fill = PatternFill("solid", fgColor="FAF3E6")
    tip.alignment = Alignment(horizontal="left", vertical="center", indent=1, wrap_text=True)
    ws.row_dimensions[2].height = 24

    fb_headers = [
        "建议编号",
        "所属模块",
        "关联汉字 / 范围（可选）",
        "问题现状描述",
        "具体改进方案 / 期望效果",
        "优先级",
        "处理状态",
        "提出人 / 日期 / 备注",
    ]
    fb_widths = [12, 20, 22, 36, 42, 15, 14, 22]

    ws.append(fb_headers)
    ws.row_dimensions[3].height = 28
    for c_idx, width in enumerate(fb_widths, start=1):
        ws.column_dimensions[get_column_letter(c_idx)].width = width
        cell = ws.cell(row=3, column=c_idx)
        cell.font = Font(name="PingFang SC", size=11, bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor="2F6F5E")
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = border

    # Pre-seed 2 concrete starter entries for #2 and #3 so reviewers have an immediate template
    seed_rows = [
        [
            "FB-001",
            "动态意象（部首分化）",
            "按部首映射的字（如：脑/错/才）",
            "部分字因部首与现代常用义已分化（如「脑」从月配月亮、「错」从钅配钱币），导致意象画面与当前字义不贴切。",
            "在总表筛选 AA 列「按部首映射（请复核部首义分化）」，对误匹配字在 AB/AC 列填写应改换的意象或建议留空，后续统一批量修正。",
            "P1-重要优化",
            "待评估",
            "系统预置核查项 #2",
        ],
        [
            "FB-002",
            "多音字读音一致性",
            "多音字（如：假/觉/累/倒/空）",
            "部分高频多音字单字卡片展示主读音，但例句中出现的是另一读音（如「假 jiǎ」配「暑假 jià」），易令初级学习者困惑。",
            "在总表筛选 AD 列「疑似多音不一致」，在 AE/AF 列标注需更换例句或补充多音提示，确保单字注音与例句读音一致。",
            "P0-紧急必改",
            "待评估",
            "系统预置核查项 #3",
        ],
    ]

    body_font = Font(name="PingFang SC", size=10, color="1F1D1A")
    id_font = Font(name="PingFang SC", size=10, bold=True, color="8C7E6E")
    fill_even = PatternFill("solid", fgColor="FFFDF9")
    fill_odd = PatternFill("solid", fgColor="FFFBF0")
    seed_fill = PatternFill("solid", fgColor="F4F9F6")

    for i in range(1, 101):
        r = i + 3
        if i <= len(seed_rows):
            ws.append(seed_rows[i - 1])
            ws.row_dimensions[r].height = 46
            row_fill = seed_fill
        else:
            ws.append([f"FB-{i:03d}", "", "", "", "", "", "", ""])
            ws.row_dimensions[r].height = 30
            row_fill = fill_odd if i % 2 == 1 else fill_even

        for c_idx in range(1, 9):
            cell = ws.cell(row=r, column=c_idx)
            cell.font = id_font if c_idx == 1 else body_font
            cell.fill = row_fill
            cell.alignment = Alignment(
                horizontal="center" if c_idx in {1, 2, 6, 7} else "left",
                vertical="center",
                wrap_text=True,
            )
            cell.border = border

    ws.freeze_panes = "A4"
    ws.auto_filter.ref = "A3:H103"

    dv_module = DataValidation(
        type="list",
        formula1='"动态意象（部首分化）,多音字读音一致性,首页与导航,汉字识记,字源探索,自我检测与游戏,生词本与复习,多语翻译,动效与视觉,全库数据共性,其他"',
        allow_blank=True,
    )
    dv_prio = DataValidation(type="list", formula1='"P0-紧急必改,P1-重要优化,P2-锦上添花"', allow_blank=True)
    dv_state = DataValidation(type="list", formula1='"待评估,待修改,修改中,已完成,暂不处理"', allow_blank=True)
    ws.add_data_validation(dv_module)
    ws.add_data_validation(dv_prio)
    ws.add_data_validation(dv_state)
    dv_module.add("B4:B103")
    dv_prio.add("F4:F103")
    dv_state.add("G4:G103")


def main():
    prescreen = run_node_prescreen()

    all_rows = []
    per_level_rows = []
    global_idx = 0

    for label, filename in LEVEL_FILES:
        entries = json.loads((DATA_DIR / filename).read_text(encoding="utf-8"))
        lvl_rows = []
        for level_idx, entry in enumerate(entries, start=1):
            global_idx += 1
            row = entry_to_row(global_idx, label, level_idx, entry, prescreen)
            all_rows.append(row)
            lvl_rows.append(row)
        per_level_rows.append((label, lvl_rows))

    # 1. Write UTF-8 with BOM CSV
    csv_path = EXPORT_DIR / "HSK3.0_3000字人工核查评价表.csv"
    with csv_path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(HEADERS)
        writer.writerows(all_rows)

    # 2. Write multi-sheet styled Excel Workbook
    wb = Workbook()

    # Sheet 1: Master sheet
    ws_all = wb.active
    ws_all.title = "全部3000字总表"
    ws_all.append(HEADERS)
    for row in all_rows:
        ws_all.append(row)
    style_char_sheet(ws_all, len(all_rows))

    # Sheet 2: Dedicated Global Improvement & Feedback Sheet
    build_feedback_sheet(wb)

    # Sheets 3-9: Per-HSK-level tabs
    for label, lvl_rows in per_level_rows:
        ws = wb.create_sheet(title=label)
        ws.append(HEADERS)
        for row in lvl_rows:
            ws.append(row)
        style_char_sheet(ws, len(lvl_rows))

    # Sheet 10: Live Review & Feedback Progress Summary
    ws_sum = wb.create_sheet(title="核查进度统计")
    sum_headers = [
        "HSK等级",
        "字数",
        "初筛:部首映射意象",
        "初筛:疑似多音不一致",
        "已通过(总表)",
        "需修改(总表)",
        "高优先级必改",
        "#2意象需改(人工)",
        "#3多音字需改(人工)",
    ]
    ws_sum.append(sum_headers)
    sum_header_fill = PatternFill("solid", fgColor="1F1D1A")
    sum_header_font = Font(name="PingFang SC", size=10, bold=True, color="FFFFFF")
    body_font = Font(name="PingFang SC", size=10, color="1F1D1A")
    thin = Side(border_style="thin", color="E2D8C8")
    border = Border(left=thin, right=thin, top=thin, bottom=thin)

    for c_idx in range(1, len(sum_headers) + 1):
        ws_sum.column_dimensions[get_column_letter(c_idx)].width = 18
        cell = ws_sum.cell(row=1, column=c_idx)
        cell.fill = sum_header_fill
        cell.font = sum_header_font
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = border
    ws_sum.row_dimensions[1].height = 30

    for idx, (label, lvl_rows) in enumerate(per_level_rows, start=2):
        rad_mapped = sum(1 for r in lvl_rows if "部首映射" in str(r[26]))
        poly_sus = sum(1 for r in lvl_rows if "疑似多音不一致" in str(r[29]))
        ws_sum.append([
            label,
            len(lvl_rows),
            rad_mapped,
            poly_sus,
            f'=COUNTIFS(全部3000字总表!$B$2:$B$3001, A{idx}, 全部3000字总表!$U$2:$U$3001, "通过")',
            f'=COUNTIFS(全部3000字总表!$B$2:$B$3001, A{idx}, 全部3000字总表!$U$2:$U$3001, "需修改")',
            f'=COUNTIFS(全部3000字总表!$B$2:$B$3001, A{idx}, 全部3000字总表!$V$2:$V$3001, "高-必改")',
            f'=COUNTIFS(全部3000字总表!$B$2:$B$3001, A{idx}, 全部3000字总表!$AB$2:$AB$3001, "部首义分化误匹配")+COUNTIFS(全部3000字总表!$B$2:$B$3001, A{idx}, 全部3000字总表!$AB$2:$AB$3001, "建议更换意象")+COUNTIFS(全部3000字总表!$B$2:$B$3001, A{idx}, 全部3000字总表!$AB$2:$AB$3001, "建议留空")',
            f'=COUNTIFS(全部3000字总表!$B$2:$B$3001, A{idx}, 全部3000字总表!$AE$2:$AE$3001, "卡片与例句读音不一致")+COUNTIFS(全部3000字总表!$B$2:$B$3001, A{idx}, 全部3000字总表!$AE$2:$AE$3001, "需补充多音标注")',
        ])
        ws_sum.row_dimensions[idx].height = 24
        for c_idx in range(1, len(sum_headers) + 1):
            cell = ws_sum.cell(row=idx, column=c_idx)
            cell.font = body_font
            cell.alignment = Alignment(horizontal="center", vertical="center")
            cell.border = border

    total_row = len(per_level_rows) + 2
    ws_sum.append([
        "合计",
        f"=SUM(B2:B{total_row-1})",
        f"=SUM(C2:C{total_row-1})",
        f"=SUM(D2:D{total_row-1})",
        f"=SUM(E2:E{total_row-1})",
        f"=SUM(F2:F{total_row-1})",
        f"=SUM(G2:G{total_row-1})",
        f"=SUM(H2:H{total_row-1})",
        f"=SUM(I2:I{total_row-1})",
    ])
    ws_sum.row_dimensions[total_row].height = 26
    for c_idx in range(1, len(sum_headers) + 1):
        cell = ws_sum.cell(row=total_row, column=c_idx)
        cell.font = Font(name="PingFang SC", size=10, bold=True, color="B83B2A")
        cell.fill = PatternFill("solid", fgColor="FAF6EE")
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = border

    # Global Feedback Summary Mini-Table
    fb_start = total_row + 3
    ws_sum.cell(row=fb_start, column=1, value="全局意见改进区统计").font = Font(
        name="PingFang SC", size=11, bold=True, color="B83B2A"
    )
    fb_sum_headers = ["已填写建议总数", "P0-紧急必改", "P1-重要优化", "待修改 / 修改中", "已完成"]
    fb_sum_formulas = [
        "=COUNTA(意见改进区!D4:D103)",
        '=COUNTIF(意见改进区!F4:F103, "P0-紧急必改")',
        '=COUNTIF(意见改进区!F4:F103, "P1-重要优化")',
        '=COUNTIF(意见改进区!G4:G103, "待修改")+COUNTIF(意见改进区!G4:G103, "修改中")',
        '=COUNTIF(意见改进区!G4:G103, "已完成")',
    ]
    ws_sum.row_dimensions[fb_start + 1].height = 26
    ws_sum.row_dimensions[fb_start + 2].height = 26
    for c_idx, (h, fml) in enumerate(zip(fb_sum_headers, fb_sum_formulas), start=1):
        hc = ws_sum.cell(row=fb_start + 1, column=c_idx, value=h)
        hc.fill = PatternFill("solid", fgColor="2F6F5E")
        hc.font = Font(name="PingFang SC", size=10, bold=True, color="FFFFFF")
        hc.alignment = Alignment(horizontal="center", vertical="center")
        hc.border = border

        vc = ws_sum.cell(row=fb_start + 2, column=c_idx, value=fml)
        vc.font = Font(name="PingFang SC", size=11, bold=True, color="1F1D1A")
        vc.fill = PatternFill("solid", fgColor="FFFBF0")
        vc.alignment = Alignment(horizontal="center", vertical="center")
        vc.border = border

    xlsx_path = EXPORT_DIR / "HSK3.0_3000字人工核查评价表.xlsx"
    wb.save(xlsx_path)

    rad_total = sum(1 for r in all_rows if "部首映射" in str(r[26]))
    poly_total = sum(1 for r in all_rows if "疑似多音不一致" in str(r[29]))
    print(f"Exported {len(all_rows)} rows! Auto-flagged #2 radical-scene={rad_total}, #3 polyphone-mismatch={poly_total}")
    print(f"XLSX: {xlsx_path} ({xlsx_path.stat().st_size / 1024:.1f} KB)")
    print(f"CSV:  {csv_path} ({csv_path.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
