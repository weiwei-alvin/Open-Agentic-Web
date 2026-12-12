**Verdict: ACCEPT-WITH-FIXES（條件接受為草案試行；未完成全部 Critical／Major 修訂並經獨立複驗前，不得交付專家審查或教師試行）**  
**Gate 判定：維持 `NEEDS REVIEW`（明確不可 PASS）** — 即使以下全部編輯性缺陷修復，B-P0-1（逐概念來源追溯修復）、B-P0-2（核心原典 HOLD 裁決）、B-P1-1（學科專家審查＋LIC-001/002 授權回填）、B-P1-4（隱私協議法規審查與撤回流程實測）、B-P1-5（評量判準真人試評）、教師試行與 WCAG 2.2 AA 逐項實測皆尚未發生，依法規與 [QA-002-p0-evidence-blockers.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-evidence-blockers.md#L25-L26) 絕不得將 Gate 升級為 PASS。

**Counts：Critical 2 ／ Major 7 ／ Minor 6**

---

## 一、審查發現（Findings）

### Critical（阻斷草案驗收，必須修訂並複驗）

#### `CRIT-01`｜排除概念 `K-0377`（不教清單）與 `K-0374`（大概念）以異名偷渡並進入實作／評量
- **位置**：
  - [01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L113-L114)、[L133-L135](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L133-L135)、[L171](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L171)
  - [02-analyze-teaching-needs.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md#L47-L49)、[L89](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md#L89)
  - [cases-and-answer-keys.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/cases-and-answer-keys.md#L77-L78)、[L86-L87](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/cases-and-answer-keys.md#L86-L87)
  - [03-practice-studio-ubd.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/03-practice-studio-ubd.md#L33-L35)
- **證據摘錄**：
  - `01` L113–114 宣告「排除概念（不講授、不評量）：K-0374、K-0375、K-0377」，但 L133–135 隨即在 U-0078 課 2.1 教授「涵蓋／接觸／**不涵蓋（本期不教，寫明理由與可能的後續安排）**」三欄，L171 列入檢核題，`02` L47／L89 列為工作表 C 必填完成標準，`cases` 78-A L86–87 答案鍵亦以「不涵蓋欄有理由與後續安排」作為判準。
  - `03` L33–35 教授 **Enduring understanding**：「這個單元背後、換了主題仍成立的一句理解。例如『辨識正確不等於能獨立產出』這類可遷移的判斷」。
- **違反 QA-002／學習危害**：直接違反 [QA-002-p0-pilot-verdicts.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-pilot-verdicts.csv#L14-L17) 與 [QA-002-p0-evidence-blockers.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-evidence-blockers.md#L8-L9) 對 needs-review 概念排除於正式主張與評量之禁令（B-P1-6）。「不涵蓋（本期不教＋理由）」即 U-0078 被排除之 `K-0377 不教清單` 的換名版；「換了主題仍成立的可遷移理解」即 `K-0374 核心概念／大概念`（與 UbD Stage 1）之換名操作化，且 [README.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/README.md#L41-L44) 與 [PILOT-001-execution-record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/PILOT-001-execution-record.md#L40) 均誤稱兩者「未講授、未評量」。
- **具體修正**：
  1. 在 U-0078 課 2.1、工作表 C 與案例 78-A 移出獨立的「不涵蓋（不教清單）」欄位與判準，改僅保留 `K-0376` 的「深度產出涵蓋 vs. 接觸層」兩欄對比；若需紀錄刪減項目，明確歸回 U-0075 `K-0363 刪減分析`（工作表 D）而不於 U-0078 設立與評量「不涵蓋」欄。
  2. 移除 `03` L33–35 對 `Enduring understanding`（可遷移大概念）的講授與必填要求（詳見 `CRIT-02`）。

#### `CRIT-02`｜透過 `studio.js` 偷渡非 MOD-C01 之 UbD（S010 HOLD／著作權模板）Stage 1–2 結構與術語，且缺 HOLD 揭露
- **位置**：
  - [03-practice-studio-ubd.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/03-practice-studio-ubd.md#L4-L6)、[L24-L53](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/03-practice-studio-ubd.md#L24-L53)
  - [accessible-alternative-format.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/accessible-alternative-format.md#L47-L68)
  - [01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L138)
  - [README.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/README.md#L38-L39)、[L81-L83](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/README.md#L81-L83)
  - 對照來源：[backward-design-for-language-teachers.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/docs/modules/backward-design-for-language-teachers.md#L11-L99) 與 [studio.js](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/studio.js#L7-L19)
- **證據摘錄**：
  - `03` 依 `studio.js` 完整列出並講授 Stage 1（**Transfer goal / Enduring understanding / Essential questions / Knowledge and skills**）與 Stage 2（**Performance evidence / Other evidence**）；檔名與內文稱「Studio **UbD** 規劃器」。
  - 對照已核准之 MOD-C01（`backward-design-for-language-teachers.md`），MOD-C01 **完全不含** `Transfer goal`、`Enduring understanding`、`Other evidence`；其 `Essential questions`（L17–20）亦僅為給教師的模組提問，而非 Stage 1 模板欄位。這些欄位實際來自未經 QA-002 核准的網站程式 `studio.js`。
  - `03` L36–37 更自行將 `Essential questions` 定義為「學生能用來自我檢查『我到底會了沒』的問題」（未讀 S010 原典而產生概念失準），且 `03`、`accessible` 與 [source-and-claim-register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/source-and-claim-register.csv#L2) 對上述欄位均無任何 S010 HOLD 揭露。
- **違反 QA-002／學習危害**：違反 [QA-002-p0-evidence-blockers.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-evidence-blockers.md#L144-L145)、[L191-L193](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-evidence-blockers.md#L191-L193)（S010 原典 HOLD、禁止複製 UbD 模板、須逐處二手揭露），同時造成著作權／商標（UbD® 為 ASCD 註冊商標）風險，並使 `README` L82–83「未複製其模板」與「僅用已核准 MOD-C01 程序」的宣稱失實。
- **具體修正**：
  1. 將 `03` 與 `accessible` 純文字模板改以 **MOD-C01 原創欄位**為主軸（預期產出目標、入口假設與必備技能、獨立產出證據與平行任務、過程檢核點、評量判準、活動與鷹架淡出序列、預埋決策點與 keep/adjust/stop），移除對 `Enduring understanding` 與 `Essential questions` 的教學與必填要求；若須對接現有 `studio.js`，僅以附註說明現有工具欄位對照（標示為「待改版之工具相容欄位，可留空或略寫」），並將 `UbD` 自檔名／流程標題移出或補上 ASCD 商標與 S010 HOLD 揭露。
  2. 在 `source-and-claim-register.csv` 補登 `03` 與 `accessible` 的 S010 HOLD 範圍。

---

### Major（顯著合規缺漏或嚴重損害自學體驗，應於驗收前修正）

#### `MAJ-01`｜NO-GO 單元 `U-0077` 之概念 `K-0372 建構對齊` 被講授於 `U-0080`，且錯歸為 `K-0382`
- **位置**：[01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L184-L185)、[L199-L204](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L199-L204)；[source-and-claim-register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/source-and-claim-register.csv#L7)（對照 [OEW-U-0077.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-002/Unit-Specifications/OEW-U-0077.md#L19)、[OEW-U-0080.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-002/Unit-Specifications/OEW-U-0080.md#L15-L18)、[QA-002-p0-evidence-blockers.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-evidence-blockers.md#L146)）
- **證據摘錄**：`01` 課 3.1（U-0080）主文講授「Biggs (1996) 的建構對齊（constructive alignment）」；`source-and-claim-register.csv` P1-C06 將之歸屬 `OEW-U-0080 K-0382`。
- **違反 QA-002／學習危害**：依規格與 QA-002 L146，Biggs S007 支撐的是 **NO-GO 單元 U-0077 的 `K-0372 建構對齊`**，而非 U-0080 的 `K-0382 意圖／實施／評量課程`（雖 QA-002 verdicts CSV 亦在 U-0080 `evidence_basis` 提及 Biggs S007 且 S007 本身屬 PASS-WITH-SCOPE，故判 Major 而非 Critical）。此作法既跨越 NO-GO 單元邊界，又重演 B-P0-1 的概念—來源錯置，且使 `K-0382`（三層課程）本身缺乏正確來源支撐。
- **具體修正**：課 3.1 聚焦於 `K-0382 意圖／實施／評量課程` 的原創對比操作（並誠實標示三層課程概念為概念層原創整理／待追溯修復）；移除將 Biggs (1996) `constructive alignment` 歸入 `K-0382` 的敘述，或若僅作背景參照須明示「屬 U-0077（NO-GO）概念，此處不作正式主張、不歸屬 K-0382」。

#### `MAJ-02`｜排除概念 `K-0389`（實施條件：培訓、時間、資源、考試壓力）滲漏至課 4.3、案例 81-B 與 Rubric 維度 5
- **位置**：[01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L265)、[L312-L317](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L312-L317)；[cases-and-answer-keys.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/cases-and-answer-keys.md#L187-L207)；[04-rubric-review.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/04-rubric-review.md#L62-L70)（對照 [OEW-U-0081.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-002/Unit-Specifications/OEW-U-0081.md#L21)）
- **證據摘錄**：`01` L265 聲明排除 `K-0389 實施條件`；但 `01` L312–316 將「可用時間、培訓、評量壓力」轉化為一般設計檢查規則，案例 81-B 亦直接以「教材量與時間匹配、培訓充足、考試壓力」作核心判讀與不適用條件，`04` 維度 5 更直接評量「時間匹配」。
- **違反 QA-002／學習危害**：Adnan & Prihananto (2022) S018 確可於 `K-0390` 下如實轉述單一個案受訪教師提及之因素，但將該四要素抽離為通則性檢核框架與評量維度時，已實質涵蓋被排除之 `K-0389 實施條件`（B-P1-6），卻未像案例 75-A 對 `K-0361` 那樣明示邊界。
- **具體修正**：在 `01` 課 4.3 與案例 81-B 明示「培訓、資源、考試壓力等一般性實施條件理論框架屬排除概念 `K-0389`，本單元僅就 S018 單一個案敘述與步驟 2 時間算術（K-0362）作邊界檢視」；`04` 維度 5 的時間檢核明示掛鉤 `K-0362` 超載算術，而非實施條件框架。

#### `MAJ-03`｜`source-and-claim-register.csv` 嚴重不全且微幅高估 S020 核驗狀態；S013 掛名未用
- **位置**：[source-and-claim-register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/source-and-claim-register.csv#L1-L14)；[01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L120-L122)、[L356](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L356)
- **證據摘錄**：
  - `source-and-claim-register.csv` P1-C01–C10 僅對應 `01-learn-theory.md`，完全未登錄步驟 `02`–`05` 與 `cases-and-answer-keys.md` 中的具體主張（包含 `03`/`04`/`80-A` 使用 DOK S006 HOLD、`80-B` 引 Porter S009、`81-B` 引 Adnan S018、`03` 之 `C-0049` 軟相依 B-P1-3、`02`/`05` 之隱私邊界 B-P1-4、`accessible` 之 `OEW-R-13-Q5` 間接 gap-blocking B-P2-5）。
  - 正式概念 **`K-0385`（01 課 3.4 垂直與水平銜接）**、`01` 課 4.1（設計／實施／證據三分診斷原創合成）、`01` 課 2.1 廣度—深度取捨，皆缺席於登錄表。
  - P1-C04 將 Kreijkes & Greatorex (2024) S020 標為 `PASS-WITH-SCOPE - full text read QA-002`，**漏標 `pending INT-001`**（`01` L356 亦漏標摘要層／待複驗），與 [QA-002-p0-evidence-blockers.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-evidence-blockers.md#L12-L13)、[L153](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-evidence-blockers.md#L153)「找到全文不等於複驗升級」原則相悖。
  - `01` L120–122、L360–361 與 P1-C05 列入 OECD 2019（S013），但課 2 正文從未引用 S013。
- **違反 QA-002／學習危害**：主張追溯鏈斷裂，無法供獨立審查或專家審查逐檔查核，且 S020 狀態敘述構成微幅核驗層級高估。
- **具體修正**：擴充 `source-and-claim-register.csv` 涵蓋 `01` 課 2.1/3.4/4.1、`02`–`05` 及 `cases-and-answer-keys.md` 全部主張（標明原創合成 vs. 來源支撐）；P1-C04 與 `01` L356 補上 `abstract-scope in register; full text read in QA-002 pending INT-001 re-review`；釐清 S013 於課 2.2 的實際出處或自課 2 標頭／登錄表移出。

#### `MAJ-04`｜五步流程輸入／輸出鏈多處斷裂，自學教師難以順暢走完
- **位置**：[README.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/README.md#L54-L60)；[01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L8)；[02-analyze-teaching-needs.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md#L68-L69)、[L78-L79](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md#L78-L79)；[03-practice-studio-ubd.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/03-practice-studio-ubd.md#L19)、[L70-L73](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/03-practice-studio-ubd.md#L70-L73)；[04-rubric-review.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/04-rubric-review.md#L72-L78)；[05-reflect-revise.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/05-reflect-revise.md#L12)、[L20](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/05-reflect-revise.md#L20)、[L37](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/05-reflect-revise.md#L37)
- **證據摘錄**：
  1. **步驟 2→3 斷裂**：`02` 工作表 A–D 完全未請教師蒐集學習者基線數據，卻在「帶進步驟 3 的三句話」#1（L68–69）突要求附上「嘗試率、正確使用率、常見錯誤型態」；文末合成情境（L78–79）也只寫「嘗試率低」，無基線數字，導致步驟 3（L32 依基線設門檻）與步驟 5（L20 對照三組數字）卡關。
  2. **步驟 3→4→5 時序自相矛盾**：步驟 3 產出為**教學前草案**，步驟 4 立刻對草案做 Rubric 檢視，卻在維度 6（`04` L72–78）要求「引用彙總證據」「對照基線與平行任務證據」——但教學／預演要到步驟 5（`05` L12／L27）才發生！而步驟 5 §3（L37）又要求依步驟 4 選定維度修訂草案，形成時序死結。
  3. **案例檔孤立＋工具／交付物斷鏈**：`01` 四課文末未引導前往 `cases-and-answer-keys.md` 對應案例；`03` 要求使用「Studio」卻無網址／操作指引，亦未連結 `accessible-alternative-format.md` 之純文字模板；`03` 交付物 #2「簡化對齊圖」在全目錄無空白表格式範本。
- **違反 QA-002／學習危害**：直接破壞自學語言教師的可完成性，造成步驟間輸入不足與評量錯時。
- **具體修正**：
  1. 在 `02` 補入「工作表 E（或基線紀錄欄位）：兩分鐘基線任務／既有作業去識別彙總（或合成情境補上具體虛構數字，如嘗試率 30%、正確率 35%）」。
  2. 釐清步驟 4 與步驟 5 時序：步驟 4 維度 6 改為檢視「**教學前預埋之對照與決策計畫**（是否寫明基線／平行任務算法與 keep/adjust/stop 條件）」，教學後／預演後反思品質則於步驟 5 自檢。
  3. 於 `01` 每課末明確指路對應案例（75-A/B…81-A/B）；於 `03` 補上純文字模板連結與「簡化對齊圖」空白 Markdown 表格。

#### `MAJ-05`｜步驟 4 Rubric 存在隱性四級量尺結構且全數缺乏「不適用條件」
- **位置**：[04-rubric-review.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/04-rubric-review.md#L17)、[L25-L78](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/04-rubric-review.md#L25-L78)
- **證據摘錄**：
  - L17 宣稱「下方四級描述僅供定位語言，非量尺」，但六維度全採嚴格遞增四階（如維度 4：`未呈現→部分→可檢視→可交接`；維度 5：`未呈現→**樂觀**→可行→可診斷`；維度 1–3、6 直接去掉 MOD-C01 的 `1–4` 編號保留單調階梯）。
  - 全檔 6 個維度**皆無不適用條件**（相較 `cases-and-answer-keys.md` 每題均有）。
- **違反 QA-002／學習危害**：去數字不改單調遞增結構，實務上仍起隱性序位量尺（covert ordinal scale）之效；「樂觀」具貶抑評斷語氣；更嚴重的是，維度 1–3 硬套 MOD-C01 文法寫作框架（獨立產出＋嘗試率＋平行任務），會誤傷設計**閱讀／聽力理解課**、**口說流暢度課**或**利害關係人知情同意之考試辨識課**（參見 `cases` 78-B L110–112 不適用條件）的語言教師，維度 4「第一週證據」亦不適用於單次／短期工作坊。
- **具體修正**：將四階改為「檢核項目／常見落差型態」（非單調 4 階標籤，並將「樂觀」改為中性描述如「時間估計與可用時間尚未對齊」）；逐維度補上「不適用條件」（如理解型／辨識型目標、短期課程、教學前草案之維度 6）。

#### `MAJ-06`｜步驟 2–5 缺乏任何 Worked Example，且 `accessible-alternative-format.md` 存在兩處不實宣稱；時長估計失準
- **位置**：[accessible-alternative-format.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/accessible-alternative-format.md#L35)、[L40](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/accessible-alternative-format.md#L40)；[README.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/README.md#L103-L106)；[02](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md)–[05](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/05-reflect-revise.md)（對照 [OEW-U-0075.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-002/Unit-Specifications/OEW-U-0075.md#L43) 等四單元規格 Stage 3）
- **證據摘錄**：
  - `accessible` L40 宣稱「答案鍵、判準表、**修訂對照範例**皆在文字版內」，L35 提及「計時任務（如**兩分鐘基線嘗試**）可延長」。實際查核全目錄：既無任何「修訂對照範例」（僅 `05` 空白表），亦無「兩分鐘基線嘗試」活動（該活動存在於 MOD-C01 L55，未寫入本試行）。
  - 步驟 2（工作表 A–D）、步驟 3（Studio 草案＋簡化對齊圖）、步驟 4（Rubric 檢視表）、步驟 5（修訂對照表＋200 字反思）**全無任何完整 worked example**。
  - `README` L103–104 估步驟 3 僅 60–90 分鐘、步驟 5 僅 45 分鐘，卻要求無範例的新手教師在步驟 3 一次產出 10 欄設計＋自訂 3–4 維 Rubric＋平行任務＋簡化對齊圖；步驟 1 估 3–4 小時亦未明示是否包含 `cases-and-answer-keys.md` 8 題作答。
- **違反 QA-002／學習危害**：違反單元規格對「worked example 示範一次完整判斷推理」與「無 AI 替代（附範例修訂對照）」的實質要求，構成文字等值性不實宣稱，大幅推高無指導教師之認知負荷。
- **具體修正**：以步驟 2 合成情境貫穿製作一份簡短端到端 worked example（工作表 A–D 節錄→草案＋簡化對齊圖→一維 Rubric 判讀→一筆修訂對照範例），放入配套檔或附錄；刪除／對齊 `accessible` L35 之幽靈任務；重新區分步驟 5「合成預演（約 45–60 分鐘）」與「實際施教（另計課堂時間）」時長，並明示步驟 1 時長含 8 則案例判讀。

#### `MAJ-07`｜`content-manifest.csv` 處置說明與實際檔案對映多處不精確／跨檔不一致
- **位置**：[content-manifest.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/content-manifest.csv#L4)、[L8-L9](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/content-manifest.csv#L8-L9)、[L12-L13](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/content-manifest.csv#L12-L13)、[L16](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/content-manifest.csv#L16)、[L20-L21](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/content-manifest.csv#L20-L21)、[L24](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/content-manifest.csv#L24)、[L28](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/content-manifest.csv#L28)、[L32-L33](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/content-manifest.csv#L32-L33)；[nogo-practice-accessible-skeletons.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/nogo-practice-accessible-skeletons.md#L24-L25)；[04-rubric-review.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/04-rubric-review.md#L4-L5)；[05-reflect-revise.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/05-reflect-revise.md#L4)
- **證據摘錄**：
  - 8 筆 NO-GO 骨架項（CONT-0007/0008/0011/0012/0019/0020/0031/0032）無論 `practice` 或 `accessible` 皆複製同一字串 `skeleton only (synthetic/provisional practice; format-only accessible)` 且未標段落錨點；實際上 `nogo-practice-accessible-skeletons.md` 僅為空白欄位規格，**並無**任何合成情境練習題或暫定判準內容。
  - GO practice 4 筆位置與各檔標頭互相矛盾：CONT-0003（U-0075）寫整個 `02-analyze-teaching-needs.md`（未限縮工作表 A/B/D，與 U-0078 重疊）；CONT-0015（U-0078）將整個 `03-practice-studio-ubd.md` 歸入 U-0078；CONT-0023（U-0080）指向 `03 對齊圖`（僅 3 行交付指示）與 `04 維度4`（但 `04` L4 卻自稱延伸自 `case-and-answer-key`）；CONT-0027（U-0081）漏列 `04 維度5`；`05` L4 自稱對應四個 GO 單元，但 manifest 僅列於 U-0075 與 U-0081。
  - 4 筆 GO accessible（CONT-0004/0016/0024/0028）共用同一份 85 行規格＋4 列對照表，未於 manifest 註明屬「共用規格＋逐單元對照列」（非 4 份獨立無障礙成品包）。
- **違反 QA-002／學習危害**：使 32 項 backlog 追蹤出現對映漂移與微幅膨脹（將骨架文字說成已具合成練習、將共用檔重複掛載而無段級界線）。
- **具體修正**：區分 NO-GO `practice`（`field-schema skeleton only; no synthetic task content until lesson unlocked`）與 `accessible`（`format-only skeleton; no lesson text to convert`）並補上 `#OEW-U-XXXX` 錨點；將 4 筆 GO practice 精確對映至章節（並與 `03`/`04`/`05` 檔頭、`accessible` L72–77 對照表完全一致）；4 筆 GO accessible 註明「shared spec + per-unit equivalence row」。

---

### Minor（潤飾、邊界強化與一致性修正）

#### `MIN-01`｜少數絕對／決定論措辭殘留（非教學效果宣稱，但須軟化）
- **位置**：[cases-and-answer-keys.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/cases-and-answer-keys.md#L106)、[L201-L202](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/cases-and-answer-keys.md#L201-L202)；[01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L194)、[L294](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L294)；[05-reflect-revise.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/05-reflect-revise.md#L14-L15)
- **證據摘錄**：`cases` L201–202「加強稽核若不改時間與教材量，**只會讓文件更整齊**」（緊接在 L199「更不得宣稱必然」之後）；`cases` L106「**只會**強化辨識證據，與宣稱的目標（活用）距離不變」；`01` L194「實施**必然**因應現場調整」、L294「既然調適**必然**發生」；`05` L14–15「修訂後**改善**的錯誤類型」。
- **危害**：過度決斷的因果預測語氣削弱全課程的保守證據紀律。
- **具體修正**：分別軟化為「可能只增加文件合規壓力而難以處理失衡」、「主要只增加辨識層證據，無法直接檢核獨立活用」、「在多數教學現場中往往會發生調整」、「修訂前後出現頻率下降的錯誤類型」。

#### `MIN-02`｜中英術語對照與未翻譯英文詞不一致
- **位置**：[04-rubric-review.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/04-rubric-review.md#L45)；[01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L66)、[L138](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L138)、[L147](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L147)、[L190](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L190)、[L222](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L222)、[L236](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L236)（對照 [accessible-alternative-format.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/accessible-alternative-format.md#L37)）
- **證據摘錄**：`04` L45「活動只 **rehearses** 辨識」未翻譯；`accessible` L37 宣稱「術語首次出現附中英對照」，但 `01` 漏標單元規格已有英文名的概念（`curriculum overload`、`core foundations`、`intended/enacted/assessed curriculum`、`alignment index`、`vertical/horizontal articulation`）；`01` L138 在步驟 3 之前即未定義使用 `transfer goal`。
- **危害**：影響可讀性與無障礙規格一致性。
- **具體修正**：將 `rehearses` 譯為「反覆演練」；依單元規格補齊已有英文名（zh-only 術語如 K-0363/K-0390 維持不自創，符合 B-P2-4）；統一術語首次定義順序。

#### `MIN-03`｜小班／一對一情境之「間接識別」個資警語不足
- **位置**：[02-analyze-teaching-needs.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md#L6-L9)；[05-reflect-revise.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/05-reflect-revise.md#L14-L18)（對照 [QA-002-p0-evidence-blockers.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/QA-002-p0-evidence-blockers.md#L203-L205)）
- **證據摘錄**：僅要求「去識別的彙總事實（人數、分鐘數、比率、錯誤型態）」，未提醒線上一對一（如案例 80-A）或極小班中，組合資訊仍可能間接識別特定個人，且 `n<5` 非法定安全港。
- **危害**：語言教師（尤以線上家教）可能誤以為寫「彙總」即符合臺灣個資法去識別化標準。
- **具體修正**：於 `02` 與 `05` 隱私段落加註一句小班／一對一間接識別警語，並建議小班預設改用合成情境。

#### `MIN-04`｜案例概念覆蓋不完整、`01` 檢核題缺回饋指引、步驟 3 交付物 #3 未進檢核鏈
- **位置**：[cases-and-answer-keys.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/cases-and-answer-keys.md#L116-L208)；[01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L101-L105)、[L169-L173](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L169-L173)、[L251-L255](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L251-L255)、[L319-L323](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md#L319-L323)；[03-practice-studio-ubd.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/03-practice-studio-ubd.md#L74)、[L79-L85](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/03-practice-studio-ubd.md#L79-L85)
- **證據摘錄**：U-0080 兩案例未檢核「水平銜接」（K-0385 之一半）；U-0081 兩案例未檢核 `K-0388 課程生成`；`01` 共 12 題檢核題無自評提示；`03` L74 交付物 #3（刪減決策反映一句話）未出現於 L79–85 自我檢查或 `04` Rubric。
- **危害**：部分 active 概念有教無評、作業交付物無人檢視。
- **具體修正**：於案例 80-A/B 補入水平銜接檢視點、案例 81-A/B 補入課程生成（enactment）判讀問句；於 `03` 自我檢查補列交付物 #3；於 `01` 檢核題附一句「怎樣算寫清楚」之自檢方向。

#### `MIN-05`｜`02` 對 `K-0359`／`K-0361` 邊界重申不足
- **位置**：[02-analyze-teaching-needs.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md#L25)、[L31-L32](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md#L31-L32)、[L68](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/02-analyze-teaching-needs.md#L68)
- **證據摘錄**：工作表 A/B 實作盤點時間、人力、考試與行政（觸及 `K-0361` 情境約束），L68 寫「辨識會、產出不會（或同型落差）」（易與 `K-0359` 需求落差混淆）。
- **危害**：雖 `01` L43–44 與 `02` L10–11 已有總括聲明，工作表層仍易讓讀者誤把盤點欄位當成正式概念框架。
- **具體修正**：L68 明確錨定 MOD-C01 的「辨識 vs. 獨立產出落差」，移除泛化之「或同型落差」；工作表 A/B 註記僅屬實務事實盤點。

#### `MIN-06`｜文件盤點與細節瑕疵（檔案數、CAST 網址、範例對象錯置）
- **位置**：[PILOT-001-execution-record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/PILOT-001-execution-record.md#L4)；[accessible-alternative-format.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/accessible-alternative-format.md#L9-L13)、[L72-L77](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/accessible-alternative-format.md#L72-L77)；[03-practice-studio-ubd.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/03-practice-studio-ubd.md#L34-L35)
- **證據摘錄**：`PILOT-001-execution-record.md` L4 寫 `9 Markdown + 2 CSV`，但目錄實際為 **10 Markdown + 2 CSV**（漏計自身）；`accessible` 提及 CAST UDL 官方頁未附網址（`udlguidelines.cast.org`），且 L74–77 標「純文字完整」但未含步驟 3 對齊圖純文字表；`03` L34–35 舉「辨識正確不等於能獨立產出」作為單元 Enduring understanding 範例，實為教師教學原則而非學生語言單元理解。
- **具體修正**：更正執行紀錄檔數為 `10 Markdown + 2 CSV`；補齊 CAST URL 與對齊圖純文字表；依 `CRIT-02` 移除該不當範例。

---

## 二、八項查核合規矩陣（Compliance Matrix）

| # | 查核項目 | 判定 | 一行依據 |
|---|---|---|---|
| 1 | QA-002 裁決逐項遵循、NO-GO 不偷渡、六個排除概念不偷渡 | **Fail** | 8 項 NO-GO 正文／案例確實排除，MOD-C01 程序（產出、鷹架淡出、keep/adjust/stop）運用正當；但偷渡 `K-0377`（不涵蓋欄）、`K-0374`（Enduring understanding）、NO-GO U-0077 之 `K-0372`（建構對齊入 U-0080）與 `K-0389`（實施條件），且 via `studio.js` 帶入非 MOD-C01 之 UbD Stage 1–2 教學（`CRIT-01`/`CRIT-02`/`MAJ-01`/`MAJ-02`）。 |
| 2 | 五步流程完整性與自學可行性 | **Partial** | 總體結構清晰，但步驟 2→3 缺基線蒐集斷鏈、步驟 4 維度 6 評量教學後證據與時序矛盾、`cases` 未由 `01` 路由、步驟 3 缺 Studio 入口／對齊圖範本／純文字連結（`MAJ-04`）。 |
| 3 | 來源／HOLD 揭露與 `source-and-claim-register.csv` 完整性 | **Partial** | README 與 `01` 對 S010/S006/S016/S014/S015/S007/S009/S017/S018 揭露到位；但 `03`/`accessible` 缺 S010 揭露，登錄表漏列步驟 02–05、案例檔、`K-0385` 與 `01` 課 4.1，且 S020 漏標 `pending INT-001`（`CRIT-02`/`MAJ-03`）。 |
| 4 | 全程無因果／效果宣稱 | **Pass**（附 Minor 潤飾） | 全目錄無任何教學／對齊／UDL 提升成效之因果宣稱，案例與反思多處主動示範保守歸因；僅 3 處非教學效果之絕對措辭待微調（`MIN-01`）。 |
| 5 | 原創性／著作權／術語風險 | **Fail** | 無 WHERETO、無 OECD/CAST 圖表複製、DOK 守二手標籤；但 `03` 與 `accessible` 複製了 ASCD UbD 2.0 Stage 1–2 模板欄位架構並使用 UbD 品牌稱謂，與「未複製模板」聲明自相矛盾（`CRIT-02`）。 |
| 6 | Rubric／答案鍵（無排名、無總分、無切截、暫定性、不適用條件、隱性量尺） | **Partial** | `cases-and-answer-keys.md` 表現優異（暫定、無分數、8 題皆附不適用條件）；但 `04-rubric-review.md` 具嚴格單調四階隱性量尺（含貶抑標籤「樂觀」）且全數缺乏不適用條件（`MAJ-05`）。 |
| 7 | 學習體驗品質（清晰度、範例、負荷、時長、無障礙誠實度、隱私、L2 上限） | **Partial** | 寫作清晰去模板化、WCAG 目標誠實、L2 上限與大方向隱私紀律佳；但全目錄缺 worked examples、`accessible` 誤稱內含「修訂對照範例」與「兩分鐘基線」、步驟 3/5 時長失準、小班間接識別警語不足（`MAJ-06`/`MIN-02`/`MIN-03`）。 |
| 8 | Manifest 準確度（32 列對照、檔位、不誤將骨架計為完整） | **Partial** | 32 列 ID／裁決／Gate 與 QA-002 CSV 100% 一致且未將骨架混作完整製作；但 8 筆骨架敘述略膨脹且無錨點、4 筆 GO practice 跨檔對映與各檔標頭矛盾（`MAJ-07`）。 |

---

## 三、值得保留的優點（Strengths Worth Keeping）

1. **去模板化、貼近語言教師語境的教學寫作**：[01-learn-theory.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/01-learn-theory.md) 有效擺脫單元規格同構骨架（回應 B-P3-1），以「選擇題辨識 vs. 自由書寫產出」「時間算術比值」等具體語言課堂情境貫穿四課，說理清楚不空泛。
2. **高品質的合成案例與不適用條件設計**：[cases-and-answer-keys.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/cases-and-answer-keys.md) 8 則案例均標明合成虛構、橫跨補習／線上／學校／成人四場域、無計分與切截，且每題明確提供「不適用條件」並承認理由完整之異見屬可討論判讀；特別是案例 75-A 主動標示 `K-0361` 邊界、案例 81-A/B 主動拒絕單次因果與單一個案過度推論，堪為後續範本。
3. **堅守無因果宣稱、L2 上限與 WCAG 目標誠實邊界**：未見任何誇大教學成效或未測即宣稱 WCAG AA 符合之表述；[README.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/README.md) 清楚承認本試行僅為不完整節錄且存先備缺口，未升級任何上游狀態。
4. **8 項 NO-GO 正文／案例確實留白不繞道**：U-0076/0077/0079/0082 之 Tyler/Taba/Stenhouse/Bruner/CIPP 等理論確實未在 [nogo-practice-accessible-skeletons.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/pilot/nogo-practice-accessible-skeletons.md) 或其他檔案中改寫偷渡。

---

## 四、無法靠文字修訂解決之殘餘阻斷（Residual Blockers, B-P0 / B-P1）

即使上述 2 Critical／7 Major／6 Minor 全部修畢並通過複驗，下列阻斷仍無法以單純編輯草案解除，**本課程持續不得 PASS Gate、不得正式發布或推薦**：

1. **B-P0-1（逐概念來源追溯錯位）**：上游 Concept-Inventory 模組共用 `source_ids` 與定義錯置尚未修復並經 INT-001／INT-002 複驗，導致 U-0076／0077／0079／0082 共 8 項維持 NO-GO，課程持續為具先備缺口之不完整節錄。
2. **B-P0-2（核心原典 HOLD 裁決未定）**：Wiggins & McTighe（S010）、Tyler（S001）、Taba（S002）、Bruner（S003）、Stenhouse（S004）等原典未讀，創作者尚未裁決「購書／圖書館原典核驗」或「接受權威二手支撐＋逐處揭露」。
3. **B-P1-1（學科專家審查與授權回填未做）**：32 項 backlog acceptance 必備之真人學科專家審查、以及 GOV-002 指出之 LIC-001／002 授權回填（257 筆未登錄）與 LICENSE／NOTICE 皆未完成。
4. **B-P1-2（因果／效果實證缺席）**：逆向設計、對齊、UDL 皆無充分實證效果支撐，永久限制課程主張邊界（僅能作設計一致性工具，不得宣稱學習成效）。
5. **B-P1-3（C-0049 軟相依）**：Stage 2 證據設計鄰接 needs-review 能力 OEW-C-0049，於該能力審查完成前不得作正式診斷目標。
6. **B-P1-4（隱私協議法規審查與撤回流程實測未做）**：COMP-003 隱私協議未經法務審查，同意／撤回／刪除流程 NOT TESTED，阻斷任何真實教師證據之平台蒐集與正式判讀。
7. **B-P1-5（評量判準未試評）**：Rubric 與答案鍵效度、信度、判讀負荷 NOT TESTED，僅能維持暫定判準。
8. **B-P1-6（排除概念缺口）**：六個 needs-review 概念（K-0359/0361/0374/0375/0377/0389）於補證並經 INT-001 複驗前不得納入正式主張，持續限制 U-0075/0078/0081 完整性。
9. **實測缺席（B-P2-3／WCAG／教師試行）**：時長未校準、WCAG 2.2 AA 與螢幕閱讀器未實測、無真人教師試行回報。

*(說明：本審查嚴格遵守 READ-ONLY 規範，僅讀取工作區既有文字檔，未修改任何檔案、未執行任何指令或程式；未讀及 `backward-design-module.json`，凡引用 MOD-C01 均以直接讀得之 [backward-design-for-language-teachers.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/docs/modules/backward-design-for-language-teachers.md) 為準。)*
