# CURRICULUM-ARCHITECTURE — 16 門核心學科與知識架構

## 目的

回答 System 01「老師們該學什麼？」：建立完整的專業知識領域與知識圖譜。
16 門核心學科是 OEW 的**知識骨架，而不是固定修課順序**。

## 四個知識領域、16 門核心學科

| 知識領域 | 核心學科 |
|---|---|
| 教育基礎 | 01 教育學基礎、02 教育心理學、03 學習科學、04 教育哲學與倫理 |
| 語言教學基礎 | 05 英語語言學、06 第二語言習得、07 語言教學法、08 英語學科教學專業 |
| 課程與教學 | 09 課程設計、10 教學設計、11 教材設計與教育科技、12 教育評量與語言測驗 |
| 課室與專業發展 | 13 班級經營與課室互動、14 差異化與融合教育、15 教育研究方法、16 教學實習與反思實踐 |

每學科含中英標題、定義、核心問題、關鍵概念、可觀察成果、先備關係與建議順序；
建議順序只是先備參考，不要求 01→16 依序修完。

## 六層資料架構

| 層級 | 名稱 | 範例 |
|---|---|---|
| L1 | Domain｜知識領域 | 課程與教學 |
| L2 | Discipline｜核心學科 | 課程設計 |
| L3 | Module｜課程模組 | 課程設計理論與架構 |
| L4 | Course｜課程 | Backward Design |
| L5 | Unit｜學習單元 | UbD Stage 1 |
| L6 | Knowledge Node｜知識節點 | Transfer Goals、Essential Questions、Understanding |

每節點（L1 除外）只有一個上一層 parentId。D01–D15 能力領域是**橫向能力層**，
對應到各學科，不是階層層級（見 COMPETENCY-FRAMEWORK）。

## 知識圖譜，而不只是課程目錄

教育知識高度交互關聯：例如「學習遷移」不只屬於學習科學，也涉及課程設計、
評量及語言習得。因此同一 L6 知識節點只建置一次，以 id 被不同學科、課程及
學習路徑引用，不重複建置；節點間以 typed edges 連結
（prerequisite／part-of／applies-to／assessed-by／supports／contrasts）並附理由。

系統同時具備五個組成部分，**專業能力架構為核心**：

- Curriculum Map 課程地圖
- Knowledge Graph 知識圖譜
- Competency Framework 專業能力架構（核心）
- Resource Library 開放教育資源庫
- Learning Pathways 個人化學習路徑

## 原則

1. 路徑由教師的課堂證據、能力短板與脈絡生成，不由目錄順序決定。
2. 知識節點單一建置、多處引用；課程引用節點 ID，不複製內容。
3. 外部資源改寫為 OEW 原創微學習模組，外部連結只作參考來源；
   15 門課程已於 2026-12-11 核准可正式推薦；未來未核准模組可讀但不得正式推薦。外部資源仍為 reference-only。
4. 先驗證教育設計，再擴張：Backward Design 參考實作通過擴展門檻前，
   不大量製作 16 學科教材（見 PRODUCT-ARCHITECTURE）。

## 目前狀態

- implemented：4 領域 × 16 學科大綱與能力對應（D01–D15 全覆蓋）、
  知識圖譜 48 節點／42 邊、網站圖譜檢視與 `get_knowledge_graph` site action、
  14 個原創微模組（L4）與 Backward Design pilot（L4，DISC-09）。
- partial：L3 課程模組與 L5 單元除 Backward Design 範例分支外未逐學科建置；
  微模組 parent 暫掛 L2；DISC-01、04 無相關模組；
  D03、D04、D06、D09、D13 無候選資源模組。
- planned：16 學科完整課程、專業分流、文獻層。

## 待確認決策

- 知識節點已於 2026-12-11 核准（approved）；後續擴充節點仍需審查。
- 14 微模組與 pilot module 人工核准。
- L3 模組逐學科建置順序（受參考實作擴展門檻約束）。

## 相關文件與資料

- 細節：`../system-01-curriculum-system.md`、`../core-disciplines.md`、`../curriculum-map.md`
- 資料：`../../core-disciplines.json`、`../../knowledge-graph.json`、
  `../../curriculum-map.json`、`../../micro-modules.json`、`../../resources.json`
- 下一份：[LEARNING-FRAMEWORK.md](LEARNING-FRAMEWORK.md)
