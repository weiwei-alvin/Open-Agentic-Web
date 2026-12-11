# System 04｜我們怎麼幫助老師學？

## Learning Support System — 學習支援系統

如果我們只提供高品質教材，仍然可能無法解決自主學習者最常遇到的問題：

- 不知道從哪裡開始；
- 不知道自己是否理解；
- 不知道如何應用；
- 不知道自己的成果是否達到專業標準。

因此，**學習支援應是平台的核心功能，而不是附加功能**。System 01 回答老師該學什麼，System 02 回答老師怎麼學，System 03 回答我們怎麼教；System 04 是讓前三者真正運作的支援層。

## 原則

1. **教師自主**：診斷是可推翻的假設，教師逐項接受、修改或拒絕；支援不取代教師判斷。
2. **不排名、不認證**：只呈現維度短板與個人進步，不作績效、聘用或懲處判斷。
3. **證據導向**：支援的產出必須能回到課堂證據，並以第二次證據檢驗。
4. **隱私最小化**：只接受去識別化彙總證據；不收集學生姓名、錄音、影像、成績或學校／班級識別資訊。API key 只保存在瀏覽器工作階段，不進入紀錄、匯出或跨站請求。
5. **AI 是夥伴**：AI 是學習夥伴、導師與反思協作者，不是教師替代者；重要建議附來源與不確定性，教師可拒絕或修正。
6. **核心免費或低成本**：基本診斷與學習地圖不鎖進付費牆。

## 八大學習支援機制

### 1. 專業能力診斷 Diagnostic System

辨識先備知識、現有能力與研修缺口。由去識別化基線證據形成 2–3 個可推翻的診斷假設，對應 D01–D15 能力領域，列出支持／反對證據、缺少資訊與檢驗方式。無基線證據時不診斷，先給最小證據蒐集任務。

### 2. 學習導航 Learning Navigator

依據教師的背景、需求及能力提供建議路徑。支援 System 02 六種學習模式的入口與切換，以知識圖譜遍歷「能力 → 知識節點 → 課程」；路徑是建議不是規定，21 學科是骨架不是固定順序。

### 3. 資源導航 Resource Navigator

整合核心文獻、開放課程、研究與延伸閱讀，標示來源、授權與核准狀態。站內原創微模組為主要學習內容，外部連結只作參考來源；未核准資源不得正式推薦，免費可讀不等於可再利用。

### 4. AI 個人導師 AI Learning Tutor

進行蘇格拉底式提問、概念解說、練習與理解診斷。提問的目的在暴露理解落差，而非直接給答案；事實來自工具結果，不捏造能力 ID、資源或研究。

### 5. 教學設計工作室 Teaching Design Studio

提供課程設計、教案、教材與評量的實作工具，以逆向設計 Stage 1–3 為流程，落到一堂課小型實驗：單一變因、準備不超過 15 分鐘、預定觀察指標與停止／調整條件。

### 6. 評量與回饋中心 Assessment and Feedback

依據明確規準提供維度回饋、修正建議及再次驗收。比較基線、修訂與獨立遷移的進步量；回饋是形成性的，不以單一總分或名次判定教師。AI 評分須以人工樣本校準。

### 7. 專業歷程檔案 Professional Portfolio

保存學習成果、教案、評量、反思及能力證據，以能力架構組織，呈現短板變化與進步軌跡。資料保存在教師瀏覽器，可匯出 Markdown／JSON 並一鍵刪除；MVP 不設帳號、不上雲。

### 8. 教師專業學習社群 Professional Learning Community

促進共同備課、同儕互評、教學研究與資源共享。跨站同儕觀點只傳去識別化摘要、逐次同意，回應是另一種觀點，可接受、修改或忽略；社群不作教師排名或績效比較。

## AI 角色定位：支援層，不是核心產品

**AI chatbot 不是 Open Educator Web 的核心產品。** 核心是能力架構、知識系統與證據導向的成長循環；AI 是貫穿學習歷程（Diagnose → Explore → Understand → Practice → Apply → Assess → Reflect → Share）的支援層，在不同階段扮演不同角色：

| 角色 | 功能 | 主要階段 | 現有 agent | 狀態 |
|---|---|---|---|---|
| AI Researcher 研究員 | 文獻探索、理論比較、來源整理 | Explore、Understand | —（資源導航／catalog） | planned |
| AI Tutor 導師 | 循序教學、提問、理解診斷 | Understand、Practice | growth_companion | partial |
| AI Learning Coach 學習教練 | 學習規劃、自我調節、進度反思 | Diagnose、Reflect | growth_companion、learning_path_designer、reflection_partner | partial |
| AI Teaching Coach 教學教練 | 教案分析、教學決策討論 | Practice、Apply | challenge_diagnoser | partial |
| AI Practice Partner 練習夥伴 | 案例模擬、情境練習 | Practice | —（靜態案例） | planned |
| AI Assessor 評量員 | 依規準初步評量、維度回饋 | Assess | reflection_partner | partial |
| AI Knowledge Assistant 知識助理 | 知識連結、概念整理、檢索 | Explore、Understand、Share | growth_companion | partial |

### AI 使用邊界

- AI 可以解說、陪練與回饋，但 **AI 高分不證明專業能力**，不構成認證。
- 重要實作能力需要**真實教學證據**，加上同儕或合格觀察者的檢視。
- AI 評量只是初步（preliminary），須以人工樣本校準；不得用於排名、認證、聘用或績效判斷。
- 教師可拒絕或修正 AI 建議；AI 揭露來源與不確定性。

### 鷹架淡出：依賴降低才是成功

支援的目標不是黏著，而是**隨著教師能力成長，AI 依賴逐漸降低**：

1. AI 示範與引導提問 →
2. AI 只提問不給答案 →
3. 教師先作答，AI 後回饋 →
4. 教師獨立完成，AI 僅在要求時檢視 →
5. 教師成為同儕的支援者（知識貢獻者）。

獨立性指標是**獨立遷移證據**：教師在無 AI 協助的新情境中完成案例決策或教學設計的維度表現；與有 AI 協助時的落差即依賴指標，落差縮小代表獨立性成長。現有 Case A baseline → revised → Case B independent transfer 與 DQG/ITG 量測即為此設計。

## 狀態矩陣（2026-12-11）

| # | 機制 | 狀態 | 現有資產 | 主要缺口 |
|---|---|---|---|---|
| 1 | 專業能力診斷 | implemented | challenge_diagnoser、workspace 診斷流程、D01–D15、診斷驗證器、P0 評量包 | 真實 BYOK 未驗證；架構未經專家驗證 |
| 2 | 學習導航 | partial | learning_path_designer、課程地圖、知識圖譜遍歷、六種學習模式 | 背景導航介面與模式切換未完整整合；微模組待核准 |
| 3 | 資源導航 | partial | 14 原創微模組、resources.json、peer catalog、核准門檻 | 全部待人工核准；D03/D04/D06/D09/D13 無候選；文獻層未建 |
| 4 | AI 個人導師 | partial | 四 agent 網路、BYOK runtime | 真實 provider／CORS／提問品質未驗證；free-text 不經結構化驗證 |
| 5 | 教學設計工作室 | partial | MOD-C01 逆向設計模組、workspace 草稿、authentic task | 教案／教材編輯工具與範本庫未建 |
| 6 | 評量與回饋中心 | partial | 六維度 rubric、DQG/ITG、reflection_partner、短板／進步視圖 | 專家審查與人工校準未完成 |
| 7 | 專業歷程檔案 | partial | persistence.js 本機保存、匯出、刪除 | 跨裝置、策展介面、分享權限未建（MVP 不上雲） |
| 8 | 教師專業學習社群 | partial | peer 獨立站、逐次同意機制、PLC 四階段規劃 | 真人社群、共同備課與互評流程未建 |

狀態定義：`implemented` 為核心流程已運作且有測試；`partial` 為資產存在但有明確缺口；`planned` 為僅有規劃。本表不把規劃寫成完成。

## MVP 與 post-MVP 順序

**MVP（投稿前）**

1. 單人成長循環完整可走：診斷 → 導航 → 微模組 → 實踐 → 回饋 → 歷程。
2. AI 導師以真實 BYOK key 驗證；peer 逐次同意跨站觀點維持運作。
3. 資源與微模組經人工核准後才正式推薦。

**Post-MVP**

1. 教案／教材設計工具與範本庫（機制 5）。
2. 歷程策展、跨裝置攜帶與分享權限（機制 7）。
3. 真人 PLC：共同備課、互評、協作研究（機制 8，依 Master Plan 四階段）。
4. 文獻層資源（Academic Inquiry）與專家校準評量（機制 3、6）。

## 與其他系統的關係

- System 01 提供知識骨架與圖譜，機制 2、3 在其上導航。
- System 02 六種學習模式與八階段循環，機制 1、4、6 支撐其 Diagnose、Practice、Assess 階段。
- System 03 課程設計標準，機制 5 是其教師端實作場，機制 6 執行其 Stage 2 證據檢驗。
- 能力架構 D01–D15 是八大機制共同的組織核心，不是課程目錄。
