# Open Educator Web — Status Matrix

更新：2026-12-11（Asia/Taipei）
依據：Master Project Plan v0.1.0（Approved with amendments）、RS-001 核准決策、GitHub Issues #1–#11、本機與公開站驗證紀錄。

狀態定義：Done＝有可查證據；Partial＝已實作但未完整驗收；Missing＝尚未完成；Blocked＝需人類或外部條件。

## Master Plan P0

| P0 項目 | 狀態 | 證據 | 下一步／負責 |
|---|---|---|---|
| 公開網站 | Done（已部署版） | https://open-educator-web.pages.dev/ 與 peer https://open-educator-peer.pages.dev/ 已部署（commit bd46345），雙向 partner check 通過；15 課程核准與新架構待 parent 推送部署 | Parent 推送部署後公開驗證 |
| 專案願景與使用方式 | Partial | 網站與 README 已呈現；Master Plan 已核准 | 投稿文案定稿 |
| 初步語言教師能力框架 | Done（v0.2） | 十五領域、45 項能力、observable indicators | 專家／教師審查 |
| 師培課程地圖 | Done（本機核准） | `curriculum-map.json` status approved（2026-12-11），UI／agent 已整合 | 推送部署與公開驗證 |
| 至少一個完整師培模組 | Done（本機核准） | Backward Design pilot 與 14 微模組已核准，實踐任務與 rubric 已對齊 | 教師 pilot 驗證 |
| 真實或模擬教學實踐任務 | Partial | 文法落差案例 A/B 與實踐設計已建立 | 與模組及 demo 串接 |
| 評量規準 | Done（暫定） | 六維度四級 rubric、DQG/ITG、短板／進步 | 專家審查與 pilot 校準 |
| 教師反思與改善流程 | Partial | 成長循環、第二次證據、keep/adjust/stop 設計已實作部分 | 完整 demo cycle 驗收（Issue #3） |
| 結構化教育資源資料 | Partial | 14 原創微模組已核准；14 外部資源 pending/reference-only，D03/D04/D06/D09/D13 無候選模組 | 補領域缺口；外部再利用另行核准 |
| Agent discovery | Done（已部署版） | manifest、network JSON、CORS、雙向 partner check 通過 | 新架構推送後再驗證 |
| 外部 Agent 使用情境 | Partial | peer 已部署獨立 origin 且 partner check 通過；真實 BYOK 跨站旅程未驗證 | BYOK 驗證 |
| 來源與授權資訊 | Partial | 六框架授權清冊完成，全部 unverified；UNESCO AI 為 CC BY-SA 3.0 IGO | 不公開未授權 descriptor；必要時取得許可 |
| 公開技術文件 | Partial | README、治理文件、研究文件 | 投稿前整理公開文件 |
| 可重現展示流程 | Partial | guided demo 可重現；合併敘事尚未完整串接 | 完成 demo 腳本與錄影 |

## Phase Gates

| Phase | 狀態 | 說明 |
|---|---|---|
| 00 Governance and Research Setup | Partial | Master Plan、RS-001、決策紀錄已建立；Project Charter、Risk Register、Acceptance Criteria 尚未獨立成文 |
| 01 Research and Discovery | Partial | 六 Tier 1 框架完成；ACTFL/UNESCO Tier 2 補充；教師需求研究未完成 |
| 02 Competency Framework | Partial | 十五領域 v0.2 與 crosswalk 完成；專家驗證未完成 |
| 03 Curriculum and Pilot Module | Partial | 課程地圖、pilot 與 14 微模組已核准；教師實踐未完成 |
| 04 Website and Agentic MVP | Partial | 主站與 peer 已部署且 partner check 通過；新架構待推送，BYOK live 未驗證 |
| 05 Validation and Submission | Missing | 教師 pilot、投稿材料、影片、Devpost 提交未完成 |
| 06–10 Expansion | Missing | 長期路線，投稿前不擴張 |

## GitHub Tickets

| Ticket | 狀態 | 證據／缺口 |
|---|---|---|
| #2 Structured workspace and guided-demo diagnosis | Done | 文法落差 demo、假設確認、短板／進步；已部署 |
| #3 Complete guided-demo growth cycle | Partial | 模組／實踐／第二次證據串接中 |
| #4 Live BYOK diagnosis | Partial | 結構驗證完成；真實 provider 未驗證，free-text chat 不經 validator |
| #5 Approved resource library | Partial | 14 原創微模組已核准可推薦；14 外部資源 pending/reference-only；五領域無候選模組 |
| #6 Local persistence/export/delete | Done | 已整合、測試並部署 |
| #7 Peer viewpoint consent | Partial | peer 已部署獨立 origin、partner check 通過；真實 BYOK 旅程未驗證 |
| #8 Bilingual/accessible/resilient | Partial | 失敗降級部分完成；雙語與 WCAG 完整驗收未完成 |
| #9 Public compliance verification | Partial | 已部署版雙向 partner check 通過；新架構推送後需再驗證 |
| #10 Teacher pilot | Missing | 需至少三位語言教師，其中一位 BYOK |
| #11 Submission package | Missing | 英文文案、截圖、YouTube 影片、Devpost 未完成 |

## 明確未完成（不得宣稱完成）

- 新架構（15 課程核准、知識圖譜、Systems 01–04）推送部署與公開再驗證。
- 14 項外部資源再利用核准（目前 reference-only）。
- 真實 BYOK provider 驗證。
- 教師 pilot。
- 投稿材料與提交。
- 專家內容效度、案例難度校準、人工評分校準。
