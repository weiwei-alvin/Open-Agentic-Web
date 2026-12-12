#!/usr/bin/env python3
"""MAP-001/002/003 generators. Curated relations; all labels/statuses read from source files.
Re-run: python3 research/mapping/build_mappings.py  (from repo root)
Validates: every site competency (45), CD competency (78), KN node (63) appears;
every referenced CD/concept ID exists; relation vocabulary closed.
"""
import csv, json, collections, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "research/mapping"
def rd(p): return list(csv.DictReader(open(ROOT/p, encoding="utf-8")))
def wr(name, rows, fields):
    with open(OUT/name, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fields); w.writeheader(); w.writerows(rows)
    print(name, len(rows))

site = json.load(open(ROOT/"competency-framework.json", encoding="utf-8"))
core = json.load(open(ROOT/"core-disciplines.json", encoding="utf-8"))
graph = json.load(open(ROOT/"knowledge-graph.json", encoding="utf-8"))
reg = {r["competency_id"]: r for r in rd("research/competency/COMP-001/Competency-Register.csv")}
tax = rd("research/integration/INT-006/Education-Taxonomy.csv")
concept = {r["concept_id"]: r for r in tax}
nodes = rd("research/integration/INT-007/Knowledge-Nodes.csv")
# subject -> taxonomy (OEW-D area, DISC stable id, display number)
subj_tax = {}
for r in tax: subj_tax[r["subject_id"]] = (r["domain_id"], r["domain_label"], r["site_discipline_id"], r["subject_label"])
disc_num = {d["id"]: d.get("number") for d in core["disciplines"]}
def tax_of_subjects(sids):
    areas, discs = [], []
    for s in sids:
        a, al, disc, label = subj_tax[s]
        areas.append(f"{a} {al}"); discs.append(f"{s} {label} [{disc} display {disc_num.get(disc)}]")
    return "; ".join(sorted(set(areas))), "; ".join(discs)

# ---------------- MAP-001 curated: site suffix -> [(CD num, relation, rationale)] ----------------
# Relation direction: site -> CD. BROAD=site broader, NARROW=site narrower.
M1 = {
"grammar":[(17,"PARTIAL","文法說明/錯誤診斷與構詞句法語意語用分工重疊，CD 另含語用、網站另含診斷"),(19,"PARTIAL","形式—意義—使用整合練習承載文法教學面"),(20,"PARTIAL","錯誤分析與評判準承載文法診斷面")],
"phonology":[(16,"PARTIAL","聲音系統與可理解性判準；網站另含示範與診斷"),(28,"RELATED","教師自身語音清晰度屬課堂語言面，非音韻知識本身")],
"discourse":[(17,"PARTIAL","語意/語用分工部分承載篇章與語用"),(37,"RELATED","跨文化中介任務應用篇章語用，非等同"),(24,"RELATED","多語整體觀與篇章脈絡相鄰")],
"declarative-procedural-knowledge":[(22,"PARTIAL","顯性/隱性知識與測量落差；網站另含程序化練習規劃"),(12,"RELATED","提取練習是程序化手段之一"),(14,"RELATED","遷移主張與保持測量相鄰")],
"input-interaction-output":[(23,"UNCERTAIN","最接近對應，但 OEW-C-0023 為 needs-review，不得作正式診斷/主張"),(30,"PARTIAL","真實溝通互動承載互動面，未含輸入比例調整"),(32,"RELATED","溝通中形式聚焦相鄰")],
"learner-development":[(21,"PARTIAL","中介語發展證據；網站範圍含一般學習者發展"),(7,"PARTIAL","發展、個別差異與理論透鏡"),(20,"RELATED","錯誤分析提供發展證據")],
"motivation-affect":[(8,"PARTIAL","動機分診與自主支持"),(9,"PARTIAL","精熟經驗、難度校準、心理安全"),(10,"RELATED","自我調節策略與情意相鄰（CD 側無網站直接對應）")],
"cognitive-load":[(11,"PARTIAL","負荷管理教學序列；網站另含工作記憶判讀"),(41,"RELATED","任務/起點瓶頸分析相鄰")],
"memory-retrieval":[(12,"PARTIAL","提取/間隔/交錯安排；網站另含回饋、CD 另含交錯"),(13,"RELATED","共同建構協作與記憶鞏固相鄰（CD 側無網站直接對應）")],
"target-language-proficiency":[(28,"PARTIAL","僅承載語音清晰/語域/多語使用與自我評估；網站『教師自身目標語言能力』無 CD 直接對應，屬殘餘缺口"),(25,"RELATED","指令示範解釋改述是語言能力的課堂表現，非能力本身")],
"classroom-language":[(25,"PARTIAL","指令、示範、解釋、改述"),(26,"PARTIAL","提問等待追問屬課堂語言子集"),(28,"RELATED","語域與多語使用調整相鄰")],
"academic-language":[(18,"PARTIAL","依語域排序優先級與查證用法"),(34,"RELATED","程度難度校準與學科教學知識相鄰"),(24,"RELATED","語言庫支持相鄰")],
"curriculum-alignment":[(40,"PARTIAL","範圍序列與對齊銜接圖"),(39,"PARTIAL","逆向設計含目標證據經驗對齊"),(38,"RELATED","需求情境分析是對齊前置（CD 側無網站直接對應）")],
"backward-design":[(39,"EQ","目標、證據、學習經驗三段規劃近等同；CD 另明示素養雙軸脈絡")],
"sequencing":[(40,"PARTIAL","範圍與序列決定"),(43,"RELATED","活動順序與認知需求相鄰")],
"task-design":[(41,"PARTIAL","任務與起點瓶頸分析"),(31,"PARTIAL","任務型/內容整合流程"),(43,"RELATED","教學模式與認知需求相鄰")],
"scaffolding":[(42,"NARROW","網站僅支架提供與撤除；CD 另含示範與漸隱設計")],
"lesson-structure":[(43,"PARTIAL","教學模式、活動順序、認知需求；無『課堂結構』直接對應"),(44,"RELATED","形成性檢核與即時調適相鄰")],
"practice-design":[(32,"PARTIAL","溝通脈絡形式聚焦"),(12,"RELATED","提取/間隔/交錯練習安排"),(30,"RELATED","真實溝通互動活動"),(29,"RELATED","教學法假設辨析與組合迭代（CD 側無網站直接對應）")],
"questioning":[(26,"EQ","提問、等待、追問近等同")],
"explanation-modeling":[(25,"PARTIAL","示範、解釋、改述"),(42,"PARTIAL","認知示範屬示範鷹架漸隱子集")],
"writing-pedagogy":[(36,"NARROW","網站僅寫作；CD 產出技能含口說與寫作")],
"speaking-pedagogy":[(36,"NARROW","網站僅口說；CD 產出技能含口說與寫作"),(30,"PARTIAL","真實溝通互動承載口說互動面")],
"pronunciation-pedagogy":[(16,"PARTIAL","聲音系統與可理解性判準"),(28,"RELATED","教師語音清晰度相鄰"),(35,"RELATED","接收技能教學含聽辨面（CD 側無網站直接對應，網站缺聽力/閱讀技能能力）")],
"materials-selection":[(45,"UNCERTAIN","最接近對應，但 OEW-C-0045 為 needs-review"),(48,"RELATED","試用證據評估修訂相鄰")],
"materials-adaptation":[(45,"UNCERTAIN","改作面對應 needs-review 的 OEW-C-0045"),(46,"PARTIAL","難度、多媒體、練習回饋結構設計"),(47,"RELATED","無障礙/文化/授權修訂相鄰")],
"resource-evaluation":[(48,"PARTIAL","試用證據評估與偏見反思"),(47,"PARTIAL","文化適切與授權修訂"),(65,"RELATED","數位媒體與證據性質判讀相鄰")],
"assessment-alignment":[(49,"UNCERTAIN","構念/主張界定對應 needs-review 的 OEW-C-0049"),(50,"PARTIAL","效度信度公平反撥審查"),(51,"PARTIAL","藍圖題項表現任務設計"),(55,"RELATED","科技評分與評量後果（CD 側無網站直接對應）")],
"formative-assessment":[(44,"PARTIAL","形成性檢核、即時調適、證據迭代"),(53,"PARTIAL","解讀溝通結果並作教學決策"),(54,"RELATED","可行動回饋與修訂相鄰")],
"feedback":[(54,"EQ","可行動回饋並安排修訂近等同"),(27,"PARTIAL","糾錯回饋類型時機語言屬語言專精子集"),(52,"RELATED","評分規準與量尺是回饋判準來源（CD 側無網站直接對應）")],
"classroom-management":[(56,"PARTIAL","規範程序關鍵流程教會與維持"),(58,"PARTIAL","行為功能描述、去升級、修復"),(59,"RELATED","經營設計遷移與低負擔指標"),(60,"RELATED","經營邊界、轉介、通報時機（CD 側無網站直接對應）")],
"participation-structures":[(57,"PARTIAL","關係、心理安全、公平互動設計"),(2,"PARTIAL","明示隱含規則與公平參與"),(56,"RELATED","規範程序相鄰")],
"pacing":[(59,"RELATED","低負擔指標評估經營設計；網站『節奏與時間分配』無 CD 直接對應，屬殘餘缺口"),(44,"RELATED","即時調適與證據迭代相鄰")],
"learner-variability":[(7,"PARTIAL","發展與個別差異判讀"),(61,"PARTIAL","融合/UDL/差異化/合理調整區分"),(64,"RELATED","層級支持協作監測相鄰")],
"differentiation":[(63,"UNCERTAIN","最接近對應，但 OEW-C-0063 為 needs-review"),(62,"PARTIAL","UDL 共同目標多路徑")],
"inclusion":[(61,"PARTIAL","融合與合理調整區分"),(62,"PARTIAL","UDL 多路徑學習"),(64,"PARTIAL","協作、監測、轉介、公平檢驗"),(47,"RELATED","教材無障礙修訂相鄰")],
"intercultural-communication":[(37,"PARTIAL","整合與跨文化中介任務"),(3,"RELATED","知識資金與文化資源運用相鄰")],
"multilingual-resources":[(24,"PARTIAL","多語整體觀與語言庫支持"),(33,"PARTIAL","多模態與跨語資源")],
"sociocultural-context":[(1,"PARTIAL","教育目的與制度脈絡辨識"),(3,"PARTIAL","知識資金與文化資源"),(4,"RELATED","分布、不均機制、證據強度判讀相鄰")],
"ai-output-evaluation":[(66,"PARTIAL","LLM 限制與輸出查核"),(68,"PARTIAL","護欄式 AI 任務與續用停用評估"),(65,"RELATED","數位媒體與證據性質判讀"),(15,"RELATED","證據邊界與迷思宣稱辨識（CD 側無網站直接對應）")],
"digital-resources":[(65,"PARTIAL","數位媒體、整合框架、證據性質判讀"),(67,"PARTIAL","混成與線上活動設計")],
"privacy-safety":[(69,"PARTIAL","資料最低化、無障礙、誠信公平審查"),(76,"PARTIAL","法規資料最小化與程序邊界")],
"reflection":[(71,"PARTIAL","描述性回饋與批判反思"),(70,"RELATED","觀課演練再教循環相鄰")],
"teacher-inquiry":[(74,"PARTIAL","小規模探究、資料治理、結論限定"),(73,"PARTIAL","研究問題、證據宣稱、批判閱讀"),(72,"RELATED","作品集與改進循環相鄰")],
"professional-growth":[(78,"PARTIAL","認同職涯、負荷分析、持續發展規劃"),(72,"PARTIAL","作品集條目與改進循環")],
}
# CD-side NONE: no site counterpart at all
CD_NONE = {5:"倫理兩難與專業抉擇辯護：網站 D15 僅反思/探究/成長，無倫理抉擇能力（D15 定名含倫理但能力未承載）",
6:"權威邊界與公平分配：網站無對應能力",
35:"接收技能（聽力/閱讀）教學：網站 D08 僅寫作/口說/發音，屬網站缺口（pronunciation 列 RELATED 不構成承載）",
75:"法規層級、權利原則、法源查驗：網站無對應能力",
77:"家長溝通、邊界、同儕支持：網站無對應能力"}
# note: 35 also appears RELATED above; NONE row records no *direct* counterpart. Keep both, flagged.

rows1, seen_site, seen_cd = [], set(), set()
for dom in site["domains"]:
    for c in dom["competencies"]:
        suffix = c["id"].split(".",1)[1]; seen_site.add(c["id"])
        assert suffix in M1, suffix
        for num, rel, why in M1[suffix]:
            cid = f"OEW-C-{num:04d}"; r = reg[cid]; seen_cd.add(cid)
            areas, discs = tax_of_subjects(r["subject_ids"].split(";"))
            rows1.append(dict(mapping_id=f"MAP001-{len(rows1)+1:03d}", site_domain_code=dom["code"],
                site_domain=dom["name"], site_competency_id=c["id"], site_competency=c["name"],
                site_description_en=c["description"], cd_domain=r["domain"], cd_competency_id=cid,
                cd_competency=r["label"], cd_scope=r["scope_type"], cd_status=r["status"],
                relation=rel, taxonomy_areas=areas, disciplines=discs,
                cd_concept_ids=r["concept_ids"], rationale=why,
                migration_note="needs-review：排除於正式主張與診斷目標，補證審查前不得啟用" if r["status"]=="needs-review" else "provisional：候選權威，未經專家/試用驗證"))
for num, why in CD_NONE.items():
    cid = f"OEW-C-{num:04d}"; r = reg[cid]; seen_cd.add(cid)
    areas, discs = tax_of_subjects(r["subject_ids"].split(";"))
    rows1.append(dict(mapping_id=f"MAP001-{len(rows1)+1:03d}", site_domain_code="", site_domain="",
        site_competency_id="", site_competency="（無網站對應）", site_description_en="",
        cd_domain=r["domain"], cd_competency_id=cid, cd_competency=r["label"], cd_scope=r["scope_type"],
        cd_status=r["status"], relation="NONE", taxonomy_areas=areas, disciplines=discs,
        cd_concept_ids=r["concept_ids"], rationale=why, migration_note="CD 新增範圍：網站相容層無承載，遷移時為新增能力（no-evidence 起始）"))
assert len(seen_site)==45 and len(seen_cd)==78, (len(seen_site), len(seen_cd), set(reg)-seen_cd)
wr("MAP-001-competency-crosswalk.csv", rows1, list(rows1[0].keys()))

# ---------------- MAP-002 per-competency (78) ----------------
lev = rd("research/competency/COMP-002/Competency-Level-Descriptors.csv")
ev = rd("research/competency/COMP-003/Competency-Evidence-Matrix.csv")
ev_ids = collections.defaultdict(list)
for r in ev: ev_ids[(r["competency_id"], r["level_code"])].append(r["evidence_id"])
applic = {(r["competency_id"], r["level_code"]): r["applicability"] for r in lev}
site_of_cd = collections.defaultdict(list)
for r in rows1:
    if r["site_competency_id"]: site_of_cd[r["cd_competency_id"]].append(f"{r['site_domain_code']} {r['site_competency']} [{r['relation']}]")
rows2 = []
for cid in sorted(reg):
    r = reg[cid]
    special = []
    if r["status"]=="needs-review": special.append("needs-review-blocked：不得作正式診斷目標/主張，狀態僅 needs-review-blocked")
    if "conditional" in applic.get((cid,"L5"),""): special.append("L5 合規替代：目標代碼 L5-compliance-alt，不得出現一般 supported-L5")
    rows2.append(dict(cd_competency_id=cid, cd_domain=r["domain"], cd_competency=r["label"],
        cd_status=r["status"], site_counterparts="; ".join(site_of_cd.get(cid,["（無）"])),
        candidate_anchor="Foundation≈L1; Application≈L2（引導下）; Integration≈L3/L4（依獨立性/複雜度）; Innovation≈L5（僅系統探究+同儕採用時）",
        conversion_rule="NOT direct conversion：舊階段紀錄保留原架構版本與 OLD- 前綴；新等級須以新證據依 COMP-002/003 重新判讀，起始狀態 no-evidence/insufficient",
        L1_evidence="案例辨識+概念說明（含理由與知識邊界）；完成率/選擇題分數不得單獨認定",
        L2_evidence="引導下產出+回饋修訂對照（申報範本/他人/AI 協助）",
        L3_evidence="真實產出+實施紀錄+去識別學習者證據+調整紀錄互照",
        L4_evidence="決策紀錄（選項/取捨/預測）+複雜情境監測+遷移再驗證（含不如預期處理）",
        L5_evidence="探究紀錄（含負面結果）+可採用資源+同儕試用回饋修訂",
        evidence_matrix_ids="; ".join(f"{k}:{'/'.join(ev_ids[(cid,k)])}" for k in ["L1","L2","L3","L4","L5"]),
        special_flags="; ".join(special) or "—"))
wr("MAP-002-per-competency-migration.csv", rows2, list(rows2[0].keys()))

# ---------------- MAP-003 curated: KN -> [(concept num, relation, rationale)] ----------------
M3 = {
"KN-EDUCATION-PURPOSE":[(40,"BROAD","教育三功能是目的的子集框架"),(1,"BROAD","資格化為目的面向之一"),(3,"BROAD","主體化為目的面向之一"),(4,"RELATED","教育即生長相鄰")],
"KN-EDUCATIONAL-EQUITY":[(22,"PARTIAL","公平與包容"),(37,"PARTIAL","實質 vs 形式平等"),(15,"RELATED","平均 vs 分布判讀相鄰")],
"KN-TEACHER-AGENCY":[(373,"EQ","教師能動性近等同（課程脈絡）"),(148,"PARTIAL","可辯護自主"),(118,"RELATED","專業判斷相鄰")],
"KN-LEARNER-MOTIVATION":[(50,"PARTIAL","自主/勝任/關係需求"),(51,"BROAD","內在動機為子集"),(60,"RELATED","動機分診為應用面")],
"KN-SELF-EFFICACY":[(79,"EQ","自我效能近等同"),(61,"PARTIAL","四來源"),(56,"RELATED","成功期望相鄰")],
"KN-PSYCHOLOGICAL-SAFETY":[(73,"EQ","心理安全近等同"),(70,"RELATED","師生關係品質"),(72,"RELATED","學校歸屬感")],
"KN-COGNITIVE-LOAD":[(89,"PARTIAL","內在負荷與元素互動性"),(90,"PARTIAL","外在負荷"),(84,"RELATED","工作記憶模型"),(86,"RELATED","容量邊界條件")],
"KN-RETRIEVAL-PRACTICE":[(92,"EQ","提取練習近等同"),(93,"RELATED","分散/間隔練習"),(116,"PARTIAL","練習安排組合")],
"KN-TRANSFER":[(117,"EQ","學習遷移近等同"),(98,"PARTIAL","遷移向度分類"),(99,"PARTIAL","近/遠遷移"),(113,"RELATED","遷移測量設計")],
"KN-LEARNER-DIGNITY":[(125,"PARTIAL","非壓制"),(126,"PARTIAL","非歧視"),(693,"RELATED","學習者權利"),(35,"RELATED","匱乏模式對照")],
"KN-TEACHER-POWER":[(135,"PARTIAL","教師權力邊界"),(134,"RELATED","權力來源"),(123,"RELATED","專業權威"),(745,"RELATED","權力不對等")],
"KN-VALUES-IN-CURRICULUM":[(19,"PARTIAL","隱性課程承載價值選擇"),(365,"RELATED","素養與核心素養"),(374,"UNCERTAIN","核心概念/大概念為 needs-review 概念")],
"KN-FORM-MEANING-USE":[(196,"UNCERTAIN","四層分類（形式/意義/使用/變體）為 needs-review 概念"),(172,"PARTIAL","搭配承載形式意義連結"),(182,"PARTIAL","語用/社會語言能力"),(214,"RELATED","形式聚焦相鄰")],
"KN-PHONOLOGY-CONTRAST":[(155,"UNCERTAIN","音素/最小對立組為 needs-review 概念"),(192,"PARTIAL","LFC 與可接受發音變異"),(160,"RELATED","CEFR 音韻控制")],
"KN-DISCOURSE-STRUCTURE":[(180,"UNCERTAIN","銜接與連貫為 needs-review 概念"),(181,"UNCERTAIN","主題推進與指稱鏈為 needs-review 概念"),(177,"RELATED","言語行為與間接請求")],
"KN-DECLARATIVE-PROCEDURAL":[(212,"PARTIAL","顯性知識"),(213,"UNCERTAIN","隱性知識為 needs-review 概念"),(220,"PARTIAL","程序化與自動化")],
"KN-COMPREHENSIBLE-INPUT":[(200,"UNCERTAIN","可理解輸入概念本身為 needs-review"),(201,"UNCERTAIN","攝入為 needs-review 概念"),(215,"PARTIAL","輸入處理")],
"KN-INTERLANGUAGE":[(199,"EQ","中介語近等同"),(206,"PARTIAL","石化"),(217,"RELATED","自然順序"),(221,"RELATED","學習者變異")],
"KN-TASK-BASED-LEARNING":[(243,"PARTIAL","任務界定四標準"),(244,"PARTIAL","任務型 vs 任務輔助"),(245,"PARTIAL","三階段任務循環")],
"KN-SCAFFOLDING":[(396,"EQ","鷹架近等同"),(81,"PARTIAL","引導淡出"),(416,"PARTIAL","鷹架意圖與手段矩陣"),(417,"RELATED","結構化/數位/口語鷹架")],
"KN-QUESTIONING":[(307,"PARTIAL","展示性 vs 參照性問題"),(308,"PARTIAL","等待時間"),(310,"RELATED","闡述與質疑")],
"KN-PEDAGOGICAL-CONTENT-KNOWLEDGE":[(290,"EQ","PCK 定義近等同"),(292,"PARTIAL","按主題累積難點知識"),(293,"RELATED","PCK 研究缺口")],
"KN-ERROR-TREATMENT":[(228,"PARTIAL","糾錯回饋"),(229,"PARTIAL","重述"),(230,"PARTIAL","提示"),(195,"RELATED","錯誤 vs 失誤"),(197,"RELATED","嚴重度評估")],
"KN-TEACHER-LANGUAGE":[(299,"PARTIAL","課堂語言能力"),(298,"PARTIAL","教學專用語言"),(306,"RELATED","分步指令與理解檢查")],
"KN-BACKWARD-DESIGN":[(371,"EQ","逆向設計三階段近等同"),(372,"PARTIAL","建構對齊")],
"KN-CURRICULUM-ALIGNMENT":[(372,"PARTIAL","建構對齊"),(384,"PARTIAL","對齊指數"),(382,"RELATED","意圖/實施/評量課程")],
"KN-LEARNING-PROGRESSION":[(380,"EQ","學習進程近等同"),(381,"RELATED","先備關係"),(358,"RELATED","螺旋課程")],
"KN-TASK-DESIGN":[(399,"PARTIAL","多元任務分析取向"),(411,"PARTIAL","任務認知需求與降階"),(243,"RELATED","任務界定標準")],
"KN-CHECKPOINTS":[(423,"PARTIAL","全班代表性形成性檢核"),(115,"PARTIAL","形成性檢核時機"),(424,"RELATED","預埋分流決策點")],
"KN-LESSON-STRUCTURE":[(408,"PARTIAL","Merrill 首要五原則；無課堂結構直接概念"),(414,"RELATED","由簡入繁任務類別排序"),(422,"RELATED","整合與公開遷移表現")],
"KN-MATERIALS-ADAPTATION":[(441,"PARTIAL","真實素材難度調整 vs 改寫失真"),(442,"RELATED","四維難度"),(427,"RELATED","詞彙覆蓋率")],
"KN-AI-OUTPUT-AUDIT":[(522,"PARTIAL","幻覺"),(523,"PARTIAL","偏誤來源"),(529,"UNCERTAIN","引用核對為 needs-review 概念"),(530,"UNCERTAIN","重算與在地化檢查為 needs-review 概念"),(143,"RELATED","AI 誤判與程序")],
"KN-ACCESSIBILITY":[(448,"PARTIAL","數位無障礙 WCAG 2.2 AA"),(536,"PARTIAL","數位無障礙與通用設計"),(577,"PARTIAL","通用學習設計"),(686,"RELATED","合理調整")],
"KN-VALIDITY":[(489,"PARTIAL","一般評量效度"),(502,"PARTIAL","構念效度威脅"),(341,"PARTIAL","評量使用論證（語言測驗脈絡）"),(464,"RELATED","一般評量構念")],
"KN-FORMATIVE-ASSESSMENT":[(456,"EQ","形成性評量近等同"),(497,"RELATED","多重證據"),(499,"RELATED","行動"),(500,"RELATED","再檢核")],
"KN-ACTIONABLE-FEEDBACK":[(484,"EQ","回饋（目標—現況—下一步）近等同"),(488,"PARTIAL","修訂機會"),(485,"RELATED","任務聚焦")],
"KN-PARTICIPATION-STRUCTURES":[(564,"UNCERTAIN","發言分布監測為 needs-review 概念"),(562,"UNCERTAIN","探索性談話地面規則為 needs-review 概念"),(547,"RELATED","對話式教學"),(105,"RELATED","ICAP 參與模式")],
"KN-CLASSROOM-ROUTINES":[(549,"PARTIAL","程序教學（示範—練習—回饋）"),(548,"PARTIAL","規範 vs 規則")],
"KN-BEHAVIOR-SUPPORT":[(560,"PARTIAL","PBIS 三層級"),(561,"PARTIAL","功能本位介入與證據限度"),(565,"RELATED","去升級步驟"),(567,"RELATED","修復式對話")],
"KN-LEARNER-VARIABILITY":[(44,"PARTIAL","個別差異可診斷面向"),(583,"PARTIAL","準備度"),(221,"RELATED","學習者變異（SLA 脈絡）")],
"KN-UNIVERSAL-DESIGN":[(577,"EQ","通用學習設計近等同"),(588,"PARTIAL","UDL 多種表徵"),(587,"PARTIAL","多種參與"),(589,"PARTIAL","多種行動與表達")],
"KN-TIERED-SUPPORT":[(600,"PARTIAL","MTSS/RTI 四要素"),(601,"PARTIAL","層級＝支持強度非身分"),(560,"RELATED","PBIS 三層級")],
"KN-EVIDENCE-QUALITY":[(82,"PARTIAL","證據強度判讀"),(110,"RELATED","舉證責任在主張者"),(649,"RELATED","問題類型"),(673,"RELATED","效應量與信賴區間")],
"KN-CORRELATION-CAUSATION":[(664,"UNCERTAIN","反事實為 needs-review 概念；無『相關 vs 因果』直接概念"),(661,"PARTIAL","準實驗與迴歸不連續"),(660,"RELATED","RCT")],
"KN-ACTION-RESEARCH":[(678,"UNCERTAIN","計畫—行動—觀察—反思螺旋為 needs-review 概念"),(610,"PARTIAL","授課研究"),(680,"RELATED","DBR 迭代")],
"KN-REFLECTIVE-CYCLE":[(629,"PARTIAL","行動中/行動後反思"),(633,"PARTIAL","ALACT 五階段"),(632,"RELATED","Kolb 循環")],
"KN-PEER-FEEDBACK":[(625,"UNCERTAIN","互惠式同儕觀察為 needs-review 概念"),(624,"UNCERTAIN","描述性回饋為 needs-review 概念"),(487,"UNCERTAIN","同儕回饋概念為 needs-review")],
"KN-GROWTH-PLAN":[(758,"UNCERTAIN","目標—證據—反思鏈為 needs-review 概念"),(643,"PARTIAL","電子作品集"),(759,"RELATED","職涯課題定位")],
"KN-CLASSROOM-LANGUAGE":[(299,"PARTIAL","課堂語言能力"),(300,"PARTIAL","課堂互動能力"),(306,"PARTIAL","分步指令與理解檢查")],
"KN-TEACHER-LANGUAGE-DEVELOPMENT":[(296,"PARTIAL","語言覺察；無教師語言發展軌跡直接概念，殘餘缺口"),(297,"RELATED","一般語言能力"),(323,"PARTIAL","以學生反應為證據的自我評估")],
"KN-LANGUAGE-PROFICIENCY-SCALES":[(324,"PARTIAL","CEFR 描述語與級別"),(355,"PARTIAL","標準設定與切截分數"),(354,"RELATED","連結 vs 等值")],
"KN-DIGITAL-TOOL-CHOICE":[(510,"PARTIAL","TPACK"),(511,"PARTIAL","SAMR"),(514,"UNCERTAIN","工具—目標對齊為 needs-review 概念"),(515,"UNCERTAIN","不使用科技的選項為 needs-review 概念")],
"KN-LEARNING-DATA-PRIVACY":[(503,"PARTIAL","資料最小化"),(706,"PARTIAL","個人資料與特種個資"),(711,"PARTIAL","錄影/學習分析/AI 工具")],
"KN-HUMAN-AI-BOUNDARY":[(149,"PARTIAL","人類最終責任"),(538,"PARTIAL","護欄式家教"),(541,"PARTIAL","學習者自主"),(542,"UNCERTAIN","無 AI 驗收表現為 needs-review 概念")],
"KN-STUDENT-RIGHTS":[(693,"PARTIAL","學習權/受教育權/身體自主/人格發展"),(692,"PARTIAL","教育權主體"),(701,"PARTIAL","表意權")],
"KN-TEACHER-RIGHTS-DUTIES":[(718,"PARTIAL","專業自主與義務底線"),(713,"PARTIAL","教師申訴/再申訴"),(722,"RELATED","紀錄與證據保存")],
"KN-DUE-PROCESS":[(137,"PARTIAL","程序正義"),(716,"UNCERTAIN","程序迴避/保密/陳述意見為 needs-review 概念"),(717,"PARTIAL","期限管理")],
"KN-PARENT-COMMUNICATION":[(738,"PARTIAL","家長參與"),(740,"PARTIAL","可行動訊息"),(744,"RELATED","關係專業邊界")],
"KN-PROFESSIONAL-COMMUNITY":[(733,"EQ","專業學習社群近等同"),(734,"PARTIAL","合作品質"),(736,"RELATED","共同探究")],
"KN-TEACHER-WELLBEING":[(750,"PARTIAL","工作要求—資源模型"),(752,"PARTIAL","情緒勞動"),(754,"RELATED","組織支持"),(732,"RELATED","教師韌性")],
"KN-LANGUAGE-TEST-CONSTRUCT":[(325,"UNCERTAIN","語言測驗構念概念本身為 needs-review"),(327,"UNCERTAIN","構念代表不足為 needs-review"),(328,"UNCERTAIN","構念無關變異為 needs-review"),(464,"RELATED","一般評量構念")],
"KN-WASHBACK":[(348,"PARTIAL","反撥與影響"),(361,"UNCERTAIN","情境約束（含 washback）為 needs-review 概念")],
"KN-SCORING-CONSISTENCY":[(351,"PARTIAL","評分者效應"),(352,"PARTIAL","一致性指標 κ/ICC"),(483,"PARTIAL","校準"),(353,"RELATED","多面向 Rasch（進階）")],
}
rows3, mapped_concepts = [], set()
for n in graph["nodes"]:
    assert n["id"] in M3, n["id"]
    for num, rel, why in M3[n["id"]]:
        cid = f"OEW-K-{num:04d}"; t = concept[cid]; mapped_concepts.add(cid)
        if n["status"] != "approved": elig = "hold-site-pending-review（網站節點 structure-adopted-content-pending-review）"
        elif t["status"] != "active": elig = f"hold-concept-{t['status']}（未驗證概念不得作正式教學/agent 建議）"
        elif rel in ("RELATED","UNCERTAIN"): elig = "research-link-only（關係太弱，不作公開層等同呈現）"
        else: elig = "candidate-after-review（仍須專家審查+授權查核+創作者核准；現行公開層維持 63 節點，研究圖不部署）"
        rows3.append(dict(mapping_id=f"MAP003-{len(rows3)+1:03d}", site_node_id=n["id"],
            site_node_zh=n["titleZh"], site_node_en=n["titleEn"], site_status=n["status"],
            site_primary_discipline=n["primaryDisciplineId"],
            site_referenced_disciplines=";".join(n.get("referencedByDisciplineIds",[])),
            site_competency_domains=";".join(n.get("competencyDomainCodes",[])),
            research_concept_id=cid, research_concept_zh=t["concept_label_zh"],
            research_concept_en=t["concept_label_en"], research_status=t["status"],
            taxonomy_area=f"{t['domain_id']} {t['domain_label']}",
            discipline=f"{t['subject_id']} {t['subject_label']} [{t['site_discipline_id']} display {disc_num.get(t['site_discipline_id'])}]",
            module=f"{t['module_id']} {t['module_label']}", relation=rel, rationale=why,
            public_layer_eligibility=elig))
assert len(graph["nodes"])==63
wr("MAP-003-graph-mapping.csv", rows3, list(rows3[0].keys()))

# unmatched research side: every INT-007 node not directly mapped
unmatched = []
for r in nodes:
    if r["node_id"] in mapped_concepts: continue
    kind = r["node_type"]
    reason = {"concept":"概念未被 63 導航節點承載（研究層細粒度，保留研究層）",
      "domain":"分類層節點：經 OEW-D01–D05 ↔ AREA 對照承載，非 KN 對應",
      "subject":"學科節點：經 OEW-R ↔ DISC 對照承載，非 KN 對應",
      "module":"研究知識模組：不等同網站課程模組，保留研究層",
      "research_question":"研究問題節點：非公開導航節點",
      "claim":"主張節點：證據層，非公開導航節點；HOLD/conditional 不得支撐正式主張",
      "source":"來源節點：證據層，非公開導航節點；授權未逐筆查核",
      "knowledge_gap":"知識缺口節點：治理層，非公開導航節點"}[kind]
    unmatched.append(dict(research_node_id=r["node_id"], node_type=kind, label=r["label"],
        status=r["status"], owner_subject_id=r["owner_subject_id"], unmatched_reason=reason,
        public_layer="not-eligible（研究層；未驗證/證據/治理節點不得作正式教學或 agent 建議）"))
wr("MAP-003-research-unmatched.csv", unmatched, list(unmatched[0].keys()))

summary = dict(map001_rows=len(rows1), map001_relations=dict(collections.Counter(r["relation"] for r in rows1)),
  site_covered=len(seen_site), cd_covered=len(seen_cd),
  cd_direct=sum(1 for cid in reg if any(r["cd_competency_id"]==cid and r["relation"] in ("EQ","BROAD","NARROW","PARTIAL") for r in rows1)),
  cd_uncertain_only=[cid for cid in sorted(reg) if {r["relation"] for r in rows1 if r["cd_competency_id"]==cid}=={"UNCERTAIN"}],
  cd_related_or_none=[cid for cid in sorted(reg) if not any(r["cd_competency_id"]==cid and r["relation"] in ("EQ","BROAD","NARROW","PARTIAL","UNCERTAIN") for r in rows1)],
  map002_rows=len(rows2),
  map003_rows=len(rows3), map003_relations=dict(collections.Counter(r["relation"] for r in rows3)),
  kn_covered=len({r["site_node_id"] for r in rows3}), concepts_mapped=len(mapped_concepts),
  concepts_total=sum(1 for r in nodes if r["node_type"]=="concept"),
  research_nodes=len(nodes), unmatched=len(unmatched),
  unmatched_by_type=dict(collections.Counter(r["node_type"] for r in unmatched)),
  eligibility=dict(collections.Counter(r["public_layer_eligibility"].split("（")[0] for r in rows3)),
  kn_status=dict(collections.Counter(n["status"] for n in graph["nodes"])),
  concept_status_mapped=dict(collections.Counter(concept[c]["status"] for c in mapped_concepts)))
json.dump(summary, open(OUT/"mapping-summary.json","w",encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(summary, ensure_ascii=False, indent=1))
