# Open Educator Web — Status Matrix

更新：2026-12-11（Asia/Taipei）
依據：Master Project Plan v0.1.0（Approved with amendments）、RS-001 核准決策、GitHub Issues #1–#11、本機與公開站驗證紀錄。

狀態定義：Done＝有可查證據；Partial＝已實作但未完整驗收；Missing＝尚未完成；Blocked＝需人類或外部條件。

## Master Plan P0

| P0 項目 | 狀態 | 證據 | 下一步／負責 |
|---|---|---|---|
| 公開網站 | Done（上一版） | https://open-educator-web.pages.dev/ 已部署；RS-001 版尚未推送部署 | Parent 整合後推送並驗證 |
| 專案願景與使用方式 | Partial | 網站與 README 已呈現；Master Plan 已核准 | 投稿文案定稿 |
| 初步語言教師能力框架 | Done（v0.2） | 十五領域、45 項能力、observable indicators | 專家／教師審查 |
| 師培課程地圖 | Partial | `curriculum-map.json` pilot 版存在，status 為 pilot-pending-human-approval | 人工核准與 UI／agent 整合 |
| 至少一個完整師培模組 | Partial | 逆向設計模組補齊中（平行工作） | 完成模組、實踐任務、rubric 對齊 |
| 真實或模擬教學實踐任務 | Partial | 文法落差案例 A/B 與實踐設計已建立 | 與模組及 demo 串接 |
| 評量規準 | Done（暫定） | 六維度四級 rubric、DQG/ITG、短板／進步 | 專家審查與 pilot 校準 |
| 教師反思與改善流程 | Partial | 成長循環、第二次證據、keep/adjust/stop 設計已實作部分 | 完整 demo cycle 驗收（Issue #3） |
| 結構化教育資源資料 | Partial | framework/resources/curriculum JSON；14 資源 pending approval，D03/D04/D06/D09/D13 無候選資源 | 創作者逐項核准；補資源缺口 |
| Agent discovery | Done（上一版） | manifest、network JSON、CORS、partner check 曾通過 | RS-001 版重新生成後再驗證 |
| 外部 Agent 使用情境 | Partial | bridge 公開 reads 可被呼叫；peer 僅本機 contract preview | peer 獨立 origin 部署與跨站驗證 |
| 來源與授權資訊 | Partial | 六框架授權清冊完成，全部 unverified；UNESCO AI 為 CC BY-SA 3.0 IGO | 不公開未授權 descriptor；必要時取得許可 |
| 公開技術文件 | Partial | README、治理文件、研究文件 | 投稿前整理公開文件 |
| 可重現展示流程 | Partial | guided demo 可重現；合併敘事尚未完整串接 | 完成 demo 腳本與錄影 |

## Phase Gates

| Phase | 狀態 | 說明 |
|---|---|---|
| 00 Governance and Research Setup | Partial | Master Plan、RS-001、決策紀錄已建立；Project Charter、Risk Register、Acceptance Criteria 尚未獨立成文 |
| 01 Research and Discovery | Partial | 六 Tier 1 框架完成；ACTFL/UNESCO Tier 2 補充；教師需求研究未完成 |
| 02 Competency Framework | Partial | 十五領域 v0.2 與 crosswalk 完成；專家驗證未完成 |
| 03 Curriculum and Pilot Module | Partial | 課程地圖 pilot；逆向設計模組補齊中；創作者實踐未完成 |
| 04 Website and Agentic MVP | Partial | 網站與 agent network 已部署上一版；RS-001 版、peer 跨站、BYOK live 未驗證 |
| 05 Validation and Submission | Missing | 教師 pilot、投稿材料、影片、Devpost 提交未完成 |
| 06–10 Expansion | Missing | 長期路線，投稿前不擴張 |

## GitHub Tickets

| Ticket | 狀態 | 證據／缺口 |
|---|---|---|
| #2 Structured workspace and guided-demo diagnosis | Done（本機） | 文法落差 demo、假設確認、短板／進步；待推送部署 |
| #3 Complete guided-demo growth cycle | Partial | 模組／實踐／第二次證據串接中 |
| #4 Live BYOK diagnosis | Partial | 結構驗證完成；真實 provider 未驗證，free-text chat 不經 validator |
| #5 Approved resource library | Blocked | 14 資源 pending-human-approval；五領域無候選資源 |
| #6 Local persistence/export/delete | Done（本機） | 已整合並測試；待推送部署 |
| #7 Peer viewpoint consent | Partial | 本機 contract preview；未部署獨立 origin |
| #8 Bilingual/accessible/resilient | Partial | 失敗降級部分完成；雙語與 WCAG 完整驗收未完成 |
| #9 Public compliance verification | Partial | 上一版通過；RS-001 版與 peer 隔離待驗證 |
| #10 Teacher pilot | Missing | 需至少三位語言教師，其中一位 BYOK |
| #11 Submission package | Missing | 英文文案、截圖、YouTube 影片、Devpost 未完成 |

## 明確未完成（不得宣稱完成）

- Peer 獨立 HTTPS origin 部署與公開跨站證明。
- 14 項資源人工核准。
- 真實 BYOK provider 驗證。
- 教師 pilot。
- 投稿材料與提交。
- 專家內容效度、案例難度校準、人工評分校準。
