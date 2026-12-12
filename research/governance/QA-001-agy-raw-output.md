# 跨 AI 定點複驗報告（三份 Fix Log：INT / COMP / CURR）

- **複驗者**：agy（嚴格唯讀：未修改任何檔案、未執行 repo 內程式／腳本／測試、未執行 `git`）
- **被複驗對象**：Muse 撰寫之三份修復日誌及其底層交付物
  1. [INT-FIX-LOG-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-FIX-LOG-2026-12-12.md)（底層 `INT-001`–`INT-007` 共 29 檔；對照 [INT-001-007-review-by-agy.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/reviews/INT-001-007-review-by-agy.md)）
  2. [COMP-FIX-LOG-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-FIX-LOG-2026-12-12.md)（底層 `COMP-001`–`COMP-005` 共 19 檔；對照 [COMP-001-005-review-by-agy.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/reviews/COMP-001-005-review-by-agy.md)）
  3. [CURR-FIX-LOG-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-FIX-LOG-2026-12-12.md)（底層 `CURR-001`–`CURR-005` 共 177 檔；對照 [CURR-001-005-review-by-agy.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/reviews/CURR-001-005-review-by-agy.md)）

---

## 一、總體結論（Executive Summary）

| Fix Log | 實測底層檔案 | Major 修復落實 | 實測差異（C / M / m） | 判定（Verdict） |
|---|---:|---|---:|---|
| **INT** (`INT-001`–`007`) | 29 檔（14 CSV / 15 MD） | 7/7 均已落實 | 0 / 0 / 1 | **`Verified-with-minor-discrepancies`** |
| **COMP** (`COMP-001`–`005`) | 19 檔（6 CSV / 13 MD） | 6/6 均已落實 | 0 / 0 / 2 | **`Verified-with-minor-discrepancies`** |
| **CURR** (`CURR-001`–`005`) | 177 檔（8 CSV / 169 MD） | 6/6 均已落實 | 0 / 0 / 3 | **`Verified-with-minor-discrepancies`** |

- **總判定**：**`Verified-with-minor-discrepancies`**（Critical 0、Major 0、Minor 6；未發現任何虛報、未落實之 Major 修復或擅自升級 gate 情事）。
- **是否可解除「fix log 待複驗」狀態**：**是，可解除「fix log 待複驗」狀態**（滿足 [GOV-001-decisions-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/GOV-001-decisions-2026-12-12.md#L102-L106) 推送私人 repo 前之定點複驗前置；實際推送前仍須完成敏感檢查，並建議補記下方 `CURR-005` 受 `GOV-001` 更名後的最新指紋）。
- **明確界線**：解除「fix log 待複驗」**絕不等於**任何 Phase gate PASS；經實測確認全部 17 張工單及 Phase 2／3／4 gate 仍維持 **`NEEDS REVIEW`（未 PASS）**。

---

## 二、INT-FIX-LOG-2026-12-12.md 複驗詳情

### (a) Major 修復落實抽查（7/7 皆實查）
1. **M-1（邊層級排除降級＋`OEW-R-13-Q2`／`R-19-Q5` 重評）— 已落實**：
   - [Knowledge-Edges.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Knowledge-Edges.csv)：實測全表 `evidenced_by_claim`（573 邊）與 `addresses_concept`（904 邊）中，指向 `excluded-hold`（120 邊）、`background-only`（25 邊）、`needs-review`（190 邊）的邊全數已同步降級，**covered／covered-with-limits／partial 洩漏邊＝0**（實測）。
   - [Coverage-Matrix.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-003/Coverage-Matrix.csv)：`OEW-R-13-Q2` 現為 `partial（部分覆蓋）`，`OEW-R-19-Q5` 現為 `covered-with-limits（覆蓋但有限制）`；[Knowledge-Gap-Backlog.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-003/Knowledge-Gap-Backlog.csv) 已新增 `INT003-G-105`（`重要缺漏`，載明 4 筆非 HOLD 全為 CONDITIONAL 且 M3 四概念 `OEW-K-0436`–`0439` 全為 `background-only`）。
2. **M-2 & R-12 新增 3 來源（S021–S023）專項查核 — 已落實且誠實揭露**：
   - **R-12 磁碟現況（實測）**：[06-evidence-register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/disciplines/OEW-R-12/06-evidence-register.csv) 確已擴增至 **23 筆**，末 3 筆為 `OEW-R-12-S021`（Implementing the four-component instructional design…）、`S022`（A Meta-analysis of the Worked Examples Effect…）、`S023`（新竹縣十二年國教公開授課與素養教學評量政策評估調查研究）。
   - **未偷偷計入（實測）**：[Master-Source-Register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-001/Master-Source-Register.csv)（431 列）、[Claim-Evidence-Audit.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-001/Claim-Evidence-Audit.csv)（431 列）與 [Knowledge-Nodes.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Knowledge-Nodes.csv)（391 個 `source` 節點）中，**S021–S023 來源／主張筆數皆為 0**。唯一提及字樣僅在 `OEW-R-12-Q1`–`Q6` 節點 `note` 欄明示「整合快照尚未攝入其新版與新增來源（OEW-R-12-S021–S023）…不計入本矩陣」，另於 [Academic-QA-Report.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-001/Academic-QA-Report.md#L119) 與 [INT-FIX-LOG-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-FIX-LOG-2026-12-12.md#L6) 誠實揭露。
   - **快照指紋與補登（實測）**：[Input-Manifest.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-001/Input-Manifest.csv) 共 **195 列**，已補登 `research/reviews/OEW-R-12-review-by-agy.md`（sha256 前 12 碼 `c6be347c3125` 吻合實檔）；全表 195 列中**恰僅 `OEW-R-12` 8 檔指紋與現行磁碟不符**（如 `06-evidence-register.csv` 登載 `7261f58b54a2` vs 實檔 `f9c02397f67d`），其餘 187 列全數吻合，與 fix log 宣稱一致。
   - **裸簡碼與 R-12 覆蓋（實測）**：Phase 1 現行磁碟裸簡碼 `S0xx` 共 **44 處**（`OEW-R-07`: 39、`OEW-R-05`: 4、`OEW-R-04`: 1、`OEW-R-12`: 0）；[Coverage-Matrix.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-003/Coverage-Matrix.csv) `OEW-R-12` Q1–Q6 分布為 `covered: 1 (Q3)`、`covered-with-limits: 5 (Q1/Q2/Q4/Q5/Q6)`、`partial: 0`、`gap-blocking: 0`；`INT003-G-016`/`017`/`018`/`040` 均已改寫。
3. **M-3（跨學科 locator 14 處錯位）— 已落實**：
   - [Claim-Evidence-Audit.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-001/Claim-Evidence-Audit.csv) 中 7 筆主張（`INT001-C-0274`/`0277`/`0278`/`0280`/`0281`/`0282`/`0288`）皆已加註 `OEW-R-14/` 與 `OEW-R-12/` 前綴（如 `INT001-C-0274` 含 `OEW-R-14/01-research-report.md:L13` 及 `OEW-R-12/01-research-report.md:L143`）。
4. **M-4（8 個合成概念所有權與漏邊）— 已落實**：
   - [Concept-Crosswalk.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-002/Concept-Crosswalk.csv)：`OEW-K-0040`/`0079`/`0502`/`0263` 引用列之 `relation` 均改為 `citing-application`。
   - [Knowledge-Sequence.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-005/Knowledge-Sequence.csv)：8 個合成概念（`0040`/`0078`/`0079`/`0116`/`0117`/`0263`/`0502`/`0577`）之 `owner_subject_id` 與 `module_key` 100% 對齊 [Concept-Inventory.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-002/Concept-Inventory.csv) 與 [Education-Taxonomy.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-006/Education-Taxonomy.csv)。
   - [Knowledge-Relations.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-005/Knowledge-Relations.csv)：補建 `applied_in` 4 條（`0040→R-04-M1`、`0079→R-21-M1`、`0502→R-19-M5`、`0263→R-17-M2`，總計 65 條全 `active`）、`broader_than` **14 條**（全 `provisional`）、`related_to` 1 條（`OEW-K-0078`→`OEW-K-0067`）；[Education-Taxonomy.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-006/Education-Taxonomy.csv) `cross_subject_tags` 同步。
5. **M-5（漏併 2 組來源＋混合等級聚合規則）— 已落實**：
   - [Master-Source-Register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-001/Master-Source-Register.csv) 與 [Knowledge-Nodes.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Knowledge-Nodes.csv)：`OEW-SRC-0041`（`OEW-R-02-S021`）已併入 `OEW-SRC-0020`（4 筆）、`OEW-SRC-0209`（`OEW-R-11-S016`）已併入 `OEW-SRC-0243`（3 筆），兩廢止節點均已自節點表移除；[Knowledge-Release-Manifest.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Knowledge-Release-Manifest.md#L48) 明載最高已核驗等級規則與 87 vs 78 差額（實測混合群組確為 6 組）。
6. **M-6（13 列異常英文首選詞）— 已落實**：
   - [Terminology-Register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-004/Terminology-Register.csv) 13 列（`OEW-T-0244`/`0270`/`0280`/`0392`/`0413`/`0561`/`0585`/`0733` 與 `0303`/`0380`/`0384`/`0393`/`0612`）全數改標 `needs-review-en`，[Education-Taxonomy.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-006/Education-Taxonomy.csv) 同步。
7. **M-7（Phase 3 進入條件硬煞車）— 已落實**：
   - [Knowledge-Release-Manifest.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Knowledge-Release-Manifest.md#L4)、[Master-Education-Knowledge-Map.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Master-Education-Knowledge-Map.md#L110)、[INT-007/Execution-Record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Execution-Record.md#L26) 均已明載「Phase 2 gate 未 PASS 前，Phase 3 僅得建立非阻斷草案，不得宣稱 `COMP-005` 通過或啟動 Phase 4 正式移交」。
   - Minor m-1–m-7 亦全數實查到位（`label_en` 空 397、U+FFFD 0、`primary-placement` 752、`INT-005` 空白模組標題 0／前導冒號 0、近義表標點黏連 0、Retraction Watch `NOT TESTED`、`owner_subject_id` 欄位語意說明）。

### (b) 獨立重算計數對照（均為本複驗實測）

| 指標 | Fix Log 宣稱 | 獨立實測 | 一致性 |
|---|---:|---:|---|
| 檔案數／U+FFFD | 29 檔／0 | **29 檔（14 CSV、15 MD）／0** | ✅ |
| `Input-Manifest.csv` 列數 | 195 | **195** | ✅ |
| Canonical 來源（重複群／列） | 391（30 群／70 筆） | **391（30 群／70 筆）** | ✅ |
| 覆蓋狀態（covered／with-limits／partial／blocking） | 58／39／20／8 | **58／39／20／8**（共 125） | ✅ |
| Backlog（核心／重要／延伸） | 105（13／68／24） | **105（13／68／24）** | ✅ |
| 術語（preferred-provisional／needs-review-en） | 289／18 | **289／18**（INT-006 同步 289／18） | ✅ |
| `INT-005` 關係（active／provisional；applied_in／broader_than） | 405（298／107；65／14） | **405（298／107；65／14）** | ✅ |
| `INT-007` 節點（source／gap／excluded-hold src／claim） | 1,995（391／105／78／87） | **1,995（391／105／78／87）** | ✅ |
| `INT-007` 邊（evidenced／applied_in／broader_than） | 6,161（573／65／14） | **6,161（573／65／14）** | ✅ |
| `INT-006` `primary-placement` | 752 | **752** | ✅ |
| `INT-007` Manifest 24 檔 sha256／位元組 | 0 不符 | **24/24 精確吻合（0 不符）** | ✅ |

### (c) 引用／Locator／外鍵抽查（全量實測）
- [Claim-Evidence-Audit.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-001/Claim-Evidence-Audit.csv) 全量 **2,192 處 locator** 逐行回查磁碟實檔：**0 處無效**（行號皆在範圍內且該行含所引 `source_id` 或簡碼尾）。
- [Coverage-Matrix.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-003/Coverage-Matrix.csv) `concept_ids`/`claim_ids` 外鍵對照 `INT-007`：**0 無效**；[Knowledge-Edges.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Knowledge-Edges.csv) 6,161 邊端點外鍵：**0 無效、0 重複三元組**；`required_prerequisite`（INT-005 與 INT-007 各 226 邊）DFS **0 循環**；`active` 概念→`excluded-hold` 來源邊：**0**。

### (d) Gate／Status 與 (e) 延後事項誠實性
- `INT-001`–`INT-007` 七份 `Execution-Record.md` 皆維持 **`NEEDS REVIEW`**，[INT-007/Execution-Record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Execution-Record.md#L26) 驗收條目維持 `FAIL（gate 未 PASS）`，未升級 PASS。
- 4 項延後事項（R-12 新版重攝入、44 處殘留裸簡碼、13+1 英文全稱／8 合成概念／broader_than 審定、證據層缺口本身）均誠實揭露，未假裝完成。

### 發現之差異
- **Minor 1 項（Critical 0、Major 0）**：[Claim-Evidence-Audit.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-001/Claim-Evidence-Audit.csv) 中 `INT001-C-0281`（`OEW-R-14-S008`）的 `locator` 末項收錄了 `OEW-R-12/fix-log.md:L11`。該行確存在且含 `OEW-R-14-S008`，但 `fix-log.md` 屬維護日誌而非 `Input-Manifest.csv` 所列 8 份 Phase 1 學科主檔；且因 fix log L14 已明示 R-12 20 筆主張與跨引 locator 係對齊全碼化新版重算，導致 `Claim-Evidence-Audit.csv`（新版行號）與 `Input-Manifest.csv`（R-12 舊快照指紋）間存在輕微混合基準，建議下次重新攝入 R-12 時一併排除 `fix-log.md` 並統一快照基準。

- **INT Verdict**：**`Verified-with-minor-discrepancies`**（核心修復與所有數據 100% 吻合，R-12 未攝入揭露誠實）。

---

## 三、COMP-FIX-LOG-2026-12-12.md 複驗詳情

### (a) Major 修復落實抽查（6/6 皆實查）
1. **M-1（COMP-002 L5 條件不適用 5 列改寫＋錨定去重＋19 門 05 檔補萃）— 已落實**：
   - [Competency-Level-Descriptors.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-002/Competency-Level-Descriptors.csv) 中 `OEW-C-0015`/`0060`/`0069`/`0075`/`0076` 的 `L5` 列，`evidence` 已改寫為「`流程改進／倡議文件＋規範依據查驗紀錄＋同儕試用回饋與修訂紀錄（對照 COMP-003 合規替代證據）…`」，`boundary` 已明示 `conditional-not-applicable-as-innovation 之合規替代`；390 列四欄唯一值實測各由 5 → **390**。
   - [Competency-Evidence-Matrix.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-003/Competency-Evidence-Matrix.csv) `criterion`/`minimum_evidence`/`limitation` 唯一值實測各 **780/780**（完全重複 **0**）；[Assessment-Rubrics.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-003/Assessment-Rubrics.md) §9 實測已列出全部 21 門（`OEW-R-01`–`21`）05 專項型態。
2. **M-2（COMP-003 applicability 10 列＋COMP-004 Schema 合規替代代碼）— 已落實**：
   - [Competency-Evidence-Matrix.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-003/Competency-Evidence-Matrix.csv)：實測 `applicability` 分布為 `provisional` **730**／`needs-review` **40**／`conditional-not-applicable-as-innovation（合規替代，未經真人試評驗證）` **10**，`evidence_type` 殘留前綴 **0**。
   - [Growth-Record-Schema.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-004/Growth-Record-Schema.md#L37-L47) 與 [Competency-Diagnostic-Spec.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-004/Competency-Diagnostic-Spec.md) 均已補入 `L5-compliance-alt`、`supported-L5-compliance-alt`、`risk-blocked`。
3. **M-3（COMP-004 三處規則衝突）— 已落實**：
   - [Growth-Record-Schema.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-004/Growth-Record-Schema.md#L167) 規則 1 已收緊至涵蓋所有 `supported-*`；JSON 範例實測 **1/1 可解析**。
   - [Diagnostic-Decision-Table.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-004/Diagnostic-Decision-Table.csv) 已新增 `competency_id`/`level_code`/`expected_disposition`/`confidence_cap`/`notes` 五欄；`SYN-12` 改為 `expected_status=insufficient`、`confidence_cap=low`；`SYN-14` 改為 `risk-blocked`；`SYN-20` 改為系統拒答碼 `request-refused-ranking`；全表 20 列 `expected_status` 全數收斂至合法代碼。
4. **M-4（needs-review 警告去污染＋鄰近概念揭露＋`OEW-C-0048`）— 已落實**：
   - [Competency-Register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-001/Competency-Register.csv) 新增 `status_note` 欄；實測狀態警告字串在 `Register.observable_performance` 為 **0**、在 `COMP-003` 全表為 **0**、在 `COMP-002` 正文欄為 **0**（僅正當存於 `COMP-002` 的 `applicability` 狀態欄 20 列）。`OEW-C-0023`/`0045`/`0049`/`0063` 於 `status_note` 明示鄰近背景參考性質，`OEW-C-0048` 納入證據較薄警示且維持 `provisional`。
5. **M-5（Crosswalk 理由、dependencies 外鍵、Traceability 20 SYN 回連）— 已落實**：
   - [Competency-Crosswalk.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-001/Competency-Crosswalk.csv) `rationale` 實測 **220/220 唯一**；`Register.dependencies` **78/78** 結構化為 `soft:`/`none;`，含 **28** 個 `OEW-C-xxxx` 外鍵全數有效（0 無效）；[Competency-Traceability.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-005/Competency-Traceability.csv) `diagnostic_refs` 實測涵蓋 **20/20** 個 `SYN-01`–`20`，且 `SYN-14` 僅連 `('OEW-C-0060', 'L5')`。
6. **M-6（Phase 4 硬煞車＋合成概念追蹤）— 已落實**：
   - [Competency-QA-Report.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-005/Competency-QA-Report.md#L4)（含新增 `D-11`）、[Master-Teacher-Competency-Framework.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-005/Master-Teacher-Competency-Framework.md) 與 [COMP-005/Execution-Record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-005/Execution-Record.md#L26) 均載明 Phase 4 `draft-only` 與不得宣稱 `CURR-005` 通過之硬煞車。
   - Minor m-1–m-7 均已實查到位（`CD09 五項`、`accentedness`、§4 多餘空欄 0、`OEW-C-0053` 補 `OEW-R-08`、`OEW-C-0004` 補「線上」使線上達 77/78、`OEW-C-0022` 改『會解釋但不會用』且全套件殘留 0、`level_code` 與 `evidence_id` 780 唯一、`COMP-001/Execution-Record.md` 補自身 3 檔指紋）。

### (b) 獨立重算計數對照（均為本複驗實測）

| 指標 | Fix Log 宣稱 | 獨立實測 | 一致性 |
|---|---:|---:|---|
| 檔案數／U+FFFD／6 CSV 空欄 | 19 檔／0／0 | **19 檔（6 CSV、13 MD）／0／0** | ✅ |
| 19 檔修訂後 sha256（表列） | 19/19 相符 | **19/19 精確吻合（0 不符）** | ✅ |
| 能力／Descriptors／Evidence／Traceability／Crosswalk／決策表 | 78／390／780／390／220／20 | **78（74/4）／390／780／390／220／20** | ✅ |
| Descriptors 四欄唯一值 | 各 390 | **390／390／390／390** | ✅ |
| Evidence `criterion`/`minimum_evidence`/`limitation` 唯一值 | 各 780（重複 0） | **780／780／780（重複 0）** | ✅ |
| Evidence `applicability` 分布 | 730／40／10 | **730／40／10** | ✅ |

### (c) 外鍵抽查（全量實測）
- `COMP-001` [Competency-Register.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-001/Competency-Register.csv) 全量 **313 筆** `concept_ids` 引用（305 唯一）對照現行 `INT-007 v0.2` [Knowledge-Nodes.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Knowledge-Nodes.csv)：**313/313 均存在且皆為 `active`（0 無效）**。
- `COMP-005` [Competency-Traceability.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-005/Competency-Traceability.csv) 全量 **780 筆** `evidence_refs`（格式 `COMP-003:OEW-E-xxxx-Lx-n`），剝除 `COMP-003:` 命名空間前綴後 **780/780 精確 join** `COMP-003` `evidence_id`（0 無效）。

### (d) Gate／Status 與 (e) 延後事項誠實性
- `COMP-001`–`COMP-005` 五份 `Execution-Record.md` 皆維持 **`NEEDS REVIEW`**，`COMP-005` 驗收條目維持 `FAIL（gate 未 PASS）`，未升級 PASS。
- 6 項延後事項（含專家去骨架 D-04、INT-002 合成概念 D-11、4 項 needs-review 與 `OEW-C-0048`、軟相依窮舉圖、真人驗證、agy 複驗）均誠實且標明 owner。

### 發現之差異
- **Minor 2 項（Critical 0、Major 0）**：
  1. **上游輸入指紋漂移揭露不完整**：[COMP-FIX-LOG-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-FIX-LOG-2026-12-12.md#L63) 僅註記上游 `INT-007/Knowledge-Nodes.csv` 指紋漂移（`06d92abb6259`），未同步點出 [COMP-001/Execution-Record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-001/Execution-Record.md#L12-L14) 與 [COMP-002/Execution-Record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/competency/COMP-002/Execution-Record.md#L15) 中尚有 3 處上游輸入指紋與現行磁碟不符：`INT-007/Knowledge-Release-Manifest.md`（載 `8937ec42d30a` vs 實檔 `198eaff28483`）、`OEW-R-12/03-competency-framework.md`（載 `c728d833ddfb` vs 全碼化新版 `ffe24fda3057`），以及後續 `GOV-001` 修訂的 `docs/ssot/COMPETENCY-FRAMEWORK.md`（載 `675dbc8fc67e` vs 實檔 `f2a7f176acc6`）。屬外部並行／後發變動，不影響結構與外鍵。
  2. **命名空間前綴格式**：`COMP-005` `evidence_refs` 採 `COMP-003:OEW-E-0001-L1-1` 而非裸 ID，機讀程式直接等值 join 須先剝除 `COMP-003:`（剝除後 780/780 吻合）。

- **COMP Verdict**：**`Verified-with-minor-discrepancies`**（本套件 19 檔指紋與所有修復宣稱全數落實，僅上游輸入指紋註記有輕微遺漏）。

---

## 四、CURR-FIX-LOG-2026-12-12.md 複驗詳情

### (a) Major 修復落實抽查（6/6 皆實查）
1. **M-1（上游 v0.2 同步與 `evidence_id` 升級）— 已落實**：
   - 上游 INT／COMP v0.2 輸入指紋全數對齊現行實檔（`ffb7a2602b51`、`c8a8108af55c`、`198eaff28483`、`191f68824e72`、`f350b07f6f79` 等）；全套件 177 檔實測舊統計（`1,996`、`6,129`、`partial 22`、`92 條`）、`v0.1-needs-review`、`「會解釋但不會用」` 皆為 **0 處**。
   - [Course-Assessment-Blueprint.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-004/Course-Assessment-Blueprint.csv) 實測 **474/480 列**已升級為 `COMP-003` `evidence_id`（725 筆引用 0 無效；6 列 blocked 單元合成走查刻意不掛）；`OEW-C-0048` 相關 6 列全數於 `criterion` 標示 `conditional` 限制，[Completion-and-Portfolio-Policy.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-004/Completion-and-Portfolio-Policy.md#L12) §1.5 與 §9（21 門 05 檔）已同步；[Unit-Catalog.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-002/Unit-Catalog.csv) `OEW-U-0013` 補 `OEW-COURSE-21`、`OEW-U-0049` 補 `OEW-COURSE-17`。
2. **M-2（Phase 5 硬煞車與 Backlog 分流）— 已落實（惟後續經 `GOV-001` 更名 P0 狀態，見差異 1）**：
   - [CURR-005/Execution-Record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-005/Execution-Record.md#L56)、[Master-Curriculum-Blueprint.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-005/Master-Curriculum-Blueprint.md)、[Curriculum-QA-and-Handoff.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-005/Curriculum-QA-and-Handoff.md) 均已寫入硬煞車；全套件 177 檔 `ready-for-writing` 實測 **0 處**。
3. **M-3（6 份 blocked 規格、U-0067 凍結、COURSE-16、時數拆列）— 已落實**：
   - 6 份 blocked 單元規格（`OEW-U-0067`/`0090`/`0091`/`0092`/`0120`/`0124.md`）實測均已移除「每單元必備」「最高支持 L2」「（待補證概念）」（**0 殘留**），並全數寫入「不支持任何等級主張」；`OEW-U-0067` `referenced_by_course_ids` 已清空（活動跨課引用單元實測 **75**）；[Course-Catalog.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-001/Course-Catalog.csv) `OEW-COURSE-16` 已改 `provisional-needs-review-exclusions-apply`（exclusions-apply 課程實測 **7**）；時數拆列實測總規劃 **29,760 分（496.0h）**、blocked **525 分（8.75h**：COURSE-10 75、13 270、16 105、17 75）、可修習 **29,235 分（487.25h）**。
4. **M-4（結業任務去越界＋誠實 gate）— 已落實**：
   - [Practice-Task-Specifications.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-004/Practice-Task-Specifications.md) 與 [Course-Assessment-Blueprint.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-004/Course-Assessment-Blueprint.csv) 均已改寫 `COURSE-06`/`13`/`17` 結業實踐任務正文（明示被排除能力／blocked 主題不在任務範圍）；實測 `Practice-Task-Specifications.md` 已有 **7 門**掛 `⚠ 誠實 gate`（`05`/`06`/`10`/`13`/`14`/`16`/`17`）。
5. **M-5（錨定式去模板化）— 已落實**：
   - `CURR-004` 形成性／表現／實踐三類 `criterion` 唯一值實測各 **151/151**；`CURR-005` Backlog `acceptance` 唯一值 **610/610**（`learning_objective`、`material_requirements` 皆 **610/610** 非空）；`CURR-002` P0+P1 38 份規格目標 3 與形成性檢核實測各 **38/38 唯一**。
6. **M-6（機讀外鍵與 760 概念全量追溯）— 已落實**：
   - [Unit-Catalog.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-002/Unit-Catalog.csv) `excluded_concept_ids` 已清為純 `OEW-K-xxxx`（206/206），`excluded_concept_statuses` 逐項對位；`Course-Assessment-Blueprint.csv` 新增 `assessment_id`（`OEW-A-0001`–`0480`）；[Curriculum-Traceability.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-005/Curriculum-Traceability.csv) 擴充至 **760 列**（active 554＋blocked 23＋非 blocked 183［178 `needs-review`＋5 `background-only`］）。
   - Minor m-1–m-7 均實查到位（`COURSE-01` 統一 `L1`、`tier` 標準化 12/6/3、`Master` §6 補 `OEW-COURSE-12` 範例、`Unit-Design-Standard.md` §9 補空值規約、`QA` §5.1 補 `OEW-R-09`–`19` vs `DISC-xx` 錯位表）。

### (b) 獨立重算計數對照（均為本複驗實測）

| 指標 | Fix Log 宣稱 | 獨立實測 | 一致性 |
|---|---:|---:|---|
| 檔案數／U+FFFD | 177 檔／0 | **177 檔（8 CSV、169 MD 含 157 單元）／0** | ✅ |
| 課程／單元／blocked／路徑（必備／推薦） | 21／157／6／6（170／89） | **21／157／6／6（170／89，blocked 0）** | ✅ |
| 總規劃／可修習／blocked 時數 | 496h／487.25h／525 分 | **496.0h（29,760 分）／487.25h／525 分** | ✅ |
| 評量藍圖／`evidence_id` 引用列（筆數） | 480／474（725 筆） | **480／474（725 筆，0 無效）** | ✅ |
| 追溯表（active／blocked／nr／bg） | 760（554／23／178／5） | **760（554／23／178／5）** | ✅ |
| 先備圖（單元必要／建議／課程建議；循環） | 226／37／22；0 循環 | **226／37／22；DFS 循環全 0** | ✅ |
| Backlog 狀態分流（P0／P1–P4／blocked） | `draft-pilot-candidate-pending-gate` 32／572／6 | **`approved-for-draft-pilot` 32**／572／6 | ⚠️ 見差異 1 |
| Fix Log 單檔指紋表（20 份單檔） | 20/20 相符 | **19/20 相符**（`Backlog.csv` 變動） | ⚠️ 見差異 1 |

### (c) 外鍵抽查（全量實測）
- `Unit-Catalog.csv` 554 active 概念＋206 排除概念（合計 760 唯一）對照 `INT-007 v0.2` [Knowledge-Nodes.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/integration/INT-007/Knowledge-Nodes.csv)：**0 無效 FK、狀態對位 0 不符**；`Curriculum-Traceability.csv` 概念集合與 `INT-007` 760 概念完全相等。
- `CURR-004` 725 筆 `evidence_id` 引用對照 `COMP-003`：**725/725 有效（0 無效）**。
- `CURR-005` `Curriculum-Traceability.csv` 非 `none-excluded` 之 `assessment_ref` 共 **2,262 筆**（剝除 `CURR-004:` 後）與 `Backlog` **1,818 筆** `OEW-A-xxxx` 對照 `CURR-004` `assessment_id`：**0 無效**。

### (d) Gate／Status 與 (e) 延後事項誠實性
- `CURR-001`–`CURR-005` 五份 `Execution-Record.md` 皆維持 **`NEEDS REVIEW`**，`CURR-005` Phase 4 gate 維持未 PASS（且 [GOV-001-decisions-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/GOV-001-decisions-2026-12-12.md#L45-L48) 亦明示 `approved-for-draft-pilot` 不構成 gate PASS）。
- 5 項延後事項（P2–P4 113 單元與骨架專家改寫、6 blocked 與 4 needs-review 補證、真人驗證、三套代碼與 15 門衝突、agy 複驗）均誠實且具 owner。

### 發現之差異
- **Minor 3 項（Critical 0、Major 0）**：
  1. **後發 `GOV-001` 裁決導致 `Content-Development-Backlog.csv` 狀態與指紋未回寫至 `CURR-FIX-LOG` 及 `CURR-005` MD（非 fix log 虛報）**：
     - **實測證據**：[CURR-FIX-LOG-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-FIX-LOG-2026-12-12.md#L16)（及 L37、L108）與 [CURR-005/Execution-Record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-005/Execution-Record.md#L68)、`Master`、`QA` 均記載 P0 32 列狀態為 `draft-pilot-candidate-pending-gate`、指紋 `d14a128e6e55`；實檔 [Content-Development-Backlog.csv](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-005/Content-Development-Backlog.csv) 現為 `approved-for-draft-pilot`（32 列）、指紋 **`20d69a9cc012`**。
     - **因果實證**：在記憶體唯讀將 32 列 `approved-for-draft-pilot` 還原為 `draft-pilot-candidate-pending-gate` 後，sha256 **精確還原為 `d14a128e6e55`**；對照 [GOV-001-decisions-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/governance/GOV-001-decisions-2026-12-12.md#L35-L41)（及 L227–228）可確證係 `CURR-FIX-LOG` 完成後，創作者另於 `GOV-001.1` 核准 P0 草案試行並僅改動 CSV 狀態欄，尚未同步更新 `CURR-005` MD 指紋與註記。
  2. **`COURSE-13`／`17` 結業證據清單殘留輕微舊措辭**：[Practice-Task-Specifications.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-004/Practice-Task-Specifications.md) 雖已改寫 `COURSE-13`／`17`「結業實踐任務」排除 blocked 主題，但下一行「結業證據（最低組合）」仍留舊稱（`COURSE-13` 寫「教材評估表…」、`COURSE-17` 與 `OEW-A-0476` 寫「差異化計畫＋去識別進展彙總＋調整紀錄」），宜微調措辭以完全呼應非 blocked 任務範圍。
  3. **157 份單元規格彙總指紋算法未明示**：[CURR-002/Execution-Record.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-002/Execution-Record.md#L69) 與 [CURR-FIX-LOG-2026-12-12.md](file:///home/hatch/workspace/proactivity/open-educator-web-agentified/research/curriculum/CURR-FIX-LOG-2026-12-12.md#L96) 載 `Unit-Specifications/` 彙總指紋 `9adcbe76de81`，因未註明串接序列化格式（實測 7 種常見串接法均無法獨立重現），建議補註計算公式以利外部獨立核驗。

- **CURR Verdict**：**`Verified-with-minor-discrepancies`**（全部 6 項 Major 與 7 項 Minor 修復確實落實；`Content-Development-Backlog.csv` 差異經 sha256 精確證實為後發 `GOV-001` 創作者裁決所致之同步落差）。

---

## 五、最終裁決與後續建議

1. **三份 Fix Log 複驗判定**：均為 **`Verified-with-minor-discrepancies`**（0 Critical、0 Major、共 6 項 Minor）。
2. **「fix log 待複驗」狀態**：**可解除**（三份 fix log 之 Major 修復、計數、外鍵、R-12 誠實邊界與延後聲明均經底層實檔獨立驗證成立）。
3. **Phase Gate 維持不變**：解除「fix log 待複驗」**不等於**任何 Phase gate PASS；Phase 2（`INT-007`）、Phase 3（`COMP-005`）、Phase 4（`CURR-005`）維持 **`NEEDS REVIEW`（未 PASS）**。
4. **順手可補之輕量清理（非阻斷）**：
   - 於 `CURR-005/Execution-Record.md` 與 `CURR-FIX-LOG` 補記 `GOV-001.1` 更名後的 `Content-Development-Backlog.csv` 最新指紋（`20d69a9cc012`）；
   - 下次重新攝入 `OEW-R-12`（含 S021–S023）時，統一 R-12 快照基準並排除 `OEW-R-12/fix-log.md` 進入 `Claim-Evidence-Audit.csv` locator；
   - 於 `CURR-002/Execution-Record.md` 補註 157 檔彙總指紋計算公式，並微調 `COURSE-13`/`17` 結業證據清單舊措辭。
