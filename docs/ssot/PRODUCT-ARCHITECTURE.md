# PRODUCT-ARCHITECTURE — 網站功能、資料模型及開發路線

## 目的

將前七份文件的教育需求轉化為軟體產品。功能區域不是八個獨立產品，
而是共享同一套知識、能力、資源與學習證據資料模型。
先驗證教育設計，再逐步擴張技術功能：第一版不開發完整 LMS、AI 導師、
社群、評量系統及 21 門學科。

## 八個功能區域 + AI 支援層

| 區域 | 功能 | 現況 |
|---|---|---|
| Academy 專業課程 | 21 門核心學科與專業分流 | partial：學科大綱、14 微模組與 pilot 已建並於 2026-12-11 核准，待推送部署新架構 |
| Knowledge 知識圖譜 | 概念、理論、方法與關聯 | partial：48 節點圖譜與檢視已建，內容待審 |
| Library 開放資源庫 | 文獻、書籍、課程與教材 | partial：原創微模組與 catalog，文獻層未建 |
| Pathways 學習路徑 | 完整研修與個人化學習 | partial：診斷→路徑邏輯已建，模式介面未完整 |
| Studio 教學工作室 | 課程、教材、教案與評量 | partial：workspace 已建，教案編輯工具未建 |
| Assessment 能力評量 | 診斷、實作與精熟驗收 | partial：rubric 與案例評量已建，校準未完成 |
| Portfolio 專業歷程 | 個人學習與教學證據 | partial：本機保存匯出已建，策展分享未建 |
| Community 專業社群 | 協作、研究與知識共享 | planned：僅 peer 觀點，真人社群未建 |
| AI Learning Support | 橫跨所有區域的智慧學習支援層 | partial：四 agents + peer，角色未完整 |

## 共享資料模型

核心實體：Educator、Competency（D01–D15 為核心）、Domain／Discipline／
Module／Course／Unit／Knowledge Node（L1–L6）、LearningResource、
ResearchEvidence、TeachingCase、PracticeTask、AssessmentRubric、
EvidenceArtifact、Reflection、Feedback、ProfessionalGoal、Community、
Agent／AgentCapability。公開資料（架構、圖譜、課程、資源）以靜態 JSON
發布並允許 CORS；教師本機資料（循環、證據、診斷、反思、同意紀錄）
預設存瀏覽器，不進公開層。API key 不進入任何資料模型。

Agentic web 規格：公開 agent-manifest.json、network JSON、browser runtime、
site actions、bridge 公開 reads、peer 逐次同意；詳見 interoperability 文件。

## 開發路線圖

| 階段 | 內容 | 門檻 |
|---|---|---|
| Phase 0 Foundation 教育架構與治理 | 理念憲章、21 學科知識架構、能力框架、課程設計標準、授權與知識治理規範 | 本目錄八份文件定案 |
| Phase 1 MVLP 最小可行學習產品 | Backward Design 示範課程、核心文獻與知識地圖、完整自主學習流程、實作任務與評量規準、Markdown 教材與成果匯出 | 參考實作擴展門檻通過 |
| Phase 2 Core Learning Platform 核心學習平台 | Academy、Knowledge、Library、學習路徑與能力診斷、學習紀錄與專業歷程、AI 學習支援 | 教師 pilot 證據 |
| Phase 3 Professional Practice Platform 專業實作平台 | Teaching Design Studio、教學設計與評量工具、同儕回饋、真實課室應用與研究 | 實作證據與互評品質 |
| Phase 4 Open Education Ecosystem 開放教育生態系統 | 逐步擴充 21 學科、專業分流、開放教材貢獻、社群協作與知識治理 | 治理機制運作 |

黑客松 MVP 是 Phase 0–1 的子集：投稿截止 2027-01-12 00:00（Asia/Taipei），
內部完成日 2027-01-09。投稿前不擴張七大子系統／八大區域的完整實作。

## 與 Master Plan 的關係與衝突註記

- Master Plan 七大子系統（Academy、Knowledge Commons、Practice Lab、
  Portfolio、Community、AI Mentor、Agent Network）與本文件八大區域
  大致對應；差異：Knowledge Commons 拆為 Knowledge + Library，
  Practice Lab 對應 Studio，AI Mentor 降為跨區支援層（非獨立產品），
  新增 Pathways 與 Assessment 為獨立區域。**待創作者裁決以何者為準**；
  本文件建議以八大區域為產品 IA，七大子系統保留為長期治理分工。
- Master Plan Phase 00–10 與本文件 Phase 0–4 粒度不同：
  前者含黑客松投稿排程，後者是產品演進階段；兩者並行，前者管時程，
  後者管擴展門檻。
- Status-Matrix 部分狀態已落後於實際部署（主站與 peer 已公開部署、
  雙向 partner check 通過），應更新後再引用。

## 目前狀態

- implemented：公開主站與 peer 站、agent network/runtime/site actions、
  guided demo 成長循環、知識圖譜檢視、微模組站內閱讀、本機保存匯出。
- partial：八大區域多為 partial（見上表）；真實 BYOK、教師 pilot、
  投稿材料未完成；模組與圖譜內容待人工核准。
- planned：完整 LMS、真人社群、21 學科完整課程、專業分流。

## 待確認決策

- 八大區域 vs 七大子系統的最終 IA 裁決。
- 功能區域劃分本身（架構草案，待確認）。
- Phase 1 MVLP 範圍與黑客松投稿範圍的取捨。

## 相關文件與資料

- 細節：`../reference-implementation-and-architecture.md`、`../interoperability.md`、
  `../governance/Master_Project_Plan.md`、`../governance/Status-Matrix.md`
- 資料：`../../product-architecture.json`、`../../reference-implementation.json`
- 索引：[README.md](README.md)
