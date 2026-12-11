# COMPETENCY-FRAMEWORK — 我們要培養什麼樣的教師

## 目的

定義「好老師」與教師專業能力架構。**專業能力架構是整個系統的核心，
而非課程目錄**：課程地圖、知識圖譜、資源庫與學習路徑都圍繞能力架構組織，
診斷、短板、進步與評量都以能力為單位。

## 好老師的定義（創作者確認，2026-12-10）

> 好老師不是學歷最高、證照最多或最有魅力的人，而是能在具體情境中理解學習者，
> 設定值得追求的學習目標，設計有效的學習經驗，取得並判讀學習證據，
> 依證據調整教學，並持續反思與精進；同時維護學習者的尊嚴、公平與自主。

逆向設計只是能力架構中的一個模組，不是唯一內容。師培平台的首要任務是
訂定「什麼才是好老師」「好老師該學些什麼」，診斷與學習地圖才有依據。

## 十五能力領域（RS-001，v0.2.0）

| 代碼 | 領域 | 代碼 | 領域 |
|---|---|---|---|
| D01 | Linguistic Knowledge 語言學 | D09 | Materials and Resources 教材設計與資源運用 |
| D02 | Second Language Acquisition 第二語言習得 | D10 | Assessment and Feedback 評量與回饋 |
| D03 | Learning Sciences 教育心理與學習科學 | D11 | Classroom Management 課堂管理 |
| D04 | Teacher Language Proficiency 教師語言能力 | D12 | Differentiation and Inclusion 差異化與融合教育 |
| D05 | Curriculum Design 課程設計 | D13 | Intercultural and Multilingual Education 跨文化與多語教育 |
| D06 | Instructional Design 教學設計 | D14 | Digital and AI Pedagogy 數位科技與 AI 教學 |
| D07 | Language Teaching Methodology 語言教學法 | D15 | Professional Development 教師專業發展（與倫理） |
| D08 | Language Skills Pedagogy 語言技能教學 | | |

- 共 45 項子能力，stable ID 如 `d01-linguistic-knowledge.grammar`，
  每項有 OEW 自行撰寫的 observable indicator。
- 發展階段：Foundation → Application → Integration → Innovation（and Leadership）。
  階段描述某項能力在特定情境的目前狀態，不是對教師整體價值的標籤。
- 能力類型須區分 Knowledge、Skill、Judgment、Disposition、Ethics、Metacognition；
  知道理論不等於能在情境運用。
- 橫向能力：Diagnostic Competence、Pedagogical Reasoning、Pedagogical
  Decision-Making、Research Literacy、Teacher Agency、Reflective Practice、
  Professional Ethics。

## 原則

1. 能力架構是學習地圖，不是排名表；不輸出單一總分或「不合格」結論。
2. 教師要能看到維度短板、baseline→revised、independent transfer 與變化量；
   不轉化為排名、認證或績效判斷。
3. 診斷輸出可推翻假設（最多三個）、支持／反對證據、缺少資訊、優先學習點；
   不使用百分比信心分數。
4. 架構採版本管理；已保存成長循環固定引用當時版本，不被靜默改寫。
5. 未確認授權的外部框架 descriptor 不得進入公開 JSON、agent instructions
   或投稿材料；公開層只放名稱、結構、高層次轉述與官方連結。

## P0 專項：證據導向教學決策

成長循環 Observe → Diagnose → Learn → Decide → Act → Evaluate；
核心原則 Teacher Agency。P0 能力 P0-C01 解讀學習表現、P0-C02 建立診斷假設、
P0-C03 運用 SLA 理論、P0-C04 評估研究證據、P0-C05 選擇介入策略、
P0-C06 設計驗證方式、P0-C07 反思修訂決策。評量以案例決策變化
（DQG／ITG）描述，不單獨證明因果或學生學習成效；AI 評分須以人工樣本校準。

## 目前狀態

- implemented：十五領域、45 能力、observable indicators、短板／進步視圖、
  P0 評量包（Case A/B、六維度 rubric、DQG/ITG）；六個 Tier 1 框架研究與
  crosswalk 54 列完成；ACTFL／UNESCO AI Tier 2 profiles 完成。
- partial：proficiency-level descriptors、evidence requirements、assessment
  rubrics 尚未逐項系統化；crosswalk 待逐列人工審查。
- planned：專家內容效度、雙重編碼、教師 pilot 校準。

## 待確認決策

- 十五領域合併／拆分裁決與專家審查結果。
- D15 名稱（專業發展 vs 專業發展與倫理）定案。
- 架構授權（現行 CC BY 4.0）與第三方框架授權許可。

## 相關文件與資料

- 資料：`../../competency-framework.json`（v0.2.0）
- 研究：RS-001 研究目錄（repo 外 `proactivity/RS-001-Teacher-Competency-Framework/`）
- 下一份：[CURRICULUM-ARCHITECTURE.md](CURRICULUM-ARCHITECTURE.md)
