# Open Educator Web — Handoff / Decisions Needed

Last updated: 2026-12-12

## Push decision (pending creator)
- Current GitHub repo `weiwei-alvin/Open-Agentic-Web` is PUBLIC; research/ is NOT approved for public release.
- Creator decision: research to PRIVATE repo after agy fix-log re-verification + sensitive-data check; no public push, no website deployment of research.
- Parent agent handles actual GitHub push. PROGRESS.md/HANDOFF.md prepared locally; flag: do not push research publicly.

## GOV-002 result 2026-12-12 (license/privacy/publication, NEEDS REVIEW)
- Private repo CONDITIONAL GO; public/website/JSON/agent/submission NO-GO;
  CC BY 4.0 release of research NO-GO yet. Report:
  `research/governance/GOV-002-license-privacy-publication.md`.
- Pre-push cleanups (GOV-002 §5): exclude `research/prompts/` logs/txt;
  exclude or de-path `governance/QA-001-agy-raw-output.md` (78 local paths);
  replace key-parameter NCL PDF URL in R-12 evidence register + Master
  register; add research/ rights notice; verify private visibility/access.
- Scan: 0 credentials/TW mobile/ID/address, no real student data.
  License: 257/434 rows not-recorded (393 unique sources), UNESCO
  CC BY-SA 3.0 IGO 3 rows/2 works, CAST/OECD non-CC, CEFR/DigCompEdu/
  UNESCO-AI unverified in register (SSOT/register mismatch on UNESCO AI).
- Privacy gaps P-1–P-8 block real evidence collection, not private push.
  Nothing pushed by GOV-002.

## Decided 2026-12-12 (see research/governance/GOV-001-decisions-2026-12-12.md)
- P0 COURSE-11 Backward Design draft pilot approved; P1–P4 hold-scaling; gates NEEDS REVIEW.
- Frameworks layered: OEW-D01–D05 taxonomy / CD01–CD12·78 candidate authority / D01–D15·45 site compatibility.
- Blocked items graded by dependency, records kept. 434 sources accepted ≠ approved.
- Mission retained; Open Educator OS ecosystem; MIT / CC BY 4.0 principles; open-core; D15=教師專業發展與倫理.

## Mapping results 2026-12-12 (MAP-001/002/003, research/mapping/, NEEDS REVIEW)
- Layered frameworks confirmed in mapping: OEW-D01–D05 taxonomy, CD01–CD12/78 candidate authority,
  D01–D15/45 site compatibility retained; crosswalk before any replacement.
- MAP-001: 120 rows; CD directly carried 56/78, needs-review-only 4 (OEW-C-0023/0045/0049/0063),
  RELATED/NONE-only 18 (incl. ethics, law, parent communication, receptive skills);
  site residual gaps: D04 target-language proficiency, D11 pacing, D06 lesson structure.
- MAP-002: candidate anchors Foundation≈L1, Application≈L2, Integration≈L3/L4, Innovation≈L5 ceiling,
  NOT direct conversion of teacher ratings; teacherProgress evidence/state/goal/next spec ready,
  implementation not started.
- MAP-003: 63 KN ↔ 201/760 concepts (210 rows); 1,799/2,000 research nodes unmatched by design;
  86 rows candidate-after-review, public layer stays 63; unverified nodes excluded from formal teaching/agent advice.

## QA-002 result 2026-12-12 (P0 evidence/blockers, NEEDS REVIEW)
- 32 approved-for-draft-pilot items: 24 GO-CONDITIONAL (draft-only, conditions in report), 8 NO-GO = U-0076/U-0077/U-0079/U-0082 lesson-content + case-and-answer-key.
- Formal isolation verified: 0 direct dependency on 6 blocked units, 4 needs-review competencies (OEW-C-0023/0045/0049/0063; note soft dependency C-0039→C-0049 non-gating), 8 gap-blocking (indirect only via R-13-Q5 accessibility). 87 HOLD incl. R-11 9/20 core originals (Tyler/Taba/Bruner/Stenhouse/UbD/Webb/UDL).
- Core finding: concept source_ids are module-shared, several definitions mismatched (e.g. K-0368–0371 cite Biggs/Priestley, K-0365/K-0392 definitions misplaced) — active ≠ sourced. OECD S014 + Kreijkes S020 full texts located; no status upgrades pending INT-001 re-review.
- Blockers graded B-P0 (trace repair; originals HOLD) / B-P1 (expert+license review, causal claims, privacy, rubric trial) / B-P2 / B-P3 in `research/governance/QA-002-p0-evidence-blockers.md`; per-item verdicts `QA-002-p0-pilot-verdicts.csv`. No push, gates NEEDS REVIEW.

## PILOT-001 result 2026-12-12 (draft course, NEEDS REVIEW)
- `research/pilot/` five-step Backward Design draft-pilot course complete: theory (MOD-C01 + U-0075/0078/0080/0081
  only) → needs analysis → Studio UbD practice → provisional rubric review → reflect/revise; 8 synthetic cases
  with provisional keys, accessible spec, source/claim register, 32-item manifest, execution record.
- 24 GO-CONDITIONAL items produced (NO-GO units' practice/accessible as skeletons only); 8 NO-GO lesson/case
  excluded without workarounds; HOLD disclosed, no causal claims, Wiggins & McTighe bibliographic only.
- Acceptance NOT passed: expert review, license backfill (LIC-001/002), teacher pilot, WCAG test all pending.
  Next: PILOT-002 by different AI. No push, no deployment, gates NEEDS REVIEW.

## PILOT-002 result 2026-12-12 (agy acceptance, NEEDS REVIEW)
- ACCEPT-WITH-FIXES (Critical 2 / Major 7 / Minor 6); gate NOT PASS.
  Raw: `research/pilot/PILOT-002-agy-raw-output.md`; synthesis/fix log:
  `research/pilot/PILOT-002-acceptance.md`.
- Critical/Major fixes applied (scope two-column removing K-0377 leakage;
  step 3 MOD-C01 fields only, Studio template fields disclosed as S010 HOLD
  tool labels and no longer required; Biggs/K-0372 removed from U-0080;
  K-0389 boundaries; baseline worksheet; rubric de-scaled with
  non-applicability conditions; worked example added; register/manifest
  repaired). Substantial fixes → independent re-review required before
  expert review or teacher pilot. Website Studio fields themselves still
  carry template terminology (site work, not done here).
- Residual: B-P0-1/B-P0-2, expert review, LIC-001/002, privacy legal
  review, rubric trial, teacher pilot, WCAG test. No push/deployment.

## Still needing creator decision (after mapping/pilot evidence)
0. QA-002 B-P0-2: verify UbD/Tyler/Taba/Stenhouse/Bruner originals, or accept authoritative-secondary support with per-place disclosure (no template reproduction); approve per-concept trace-repair work order before PILOT-001 NO-GO items.
1. Crosswalk results: when CD01–CD12 replaces D01–D15 on site; teacherProgress implementation;
   fate of site-only D04 target-language proficiency / D11 pacing; whether CD01 ethics backfills site layer.
2. 6 blocked units / 4 needs-review competencies / 87 HOLD / 8 gap-blocking: supplement, remove, or downgrade (graded plan in GOV-001).
3. Private research repo creation + push timing (QA-001 + GOV-002 done;
   execute GOV-002 §5 cleanups, then push private + verify visibility).
4. Expert review and teacher pilot recruitment (no AI substitute).
5. Phase gate PASS criteria reassessment after PILOT-002 fix re-review.

## Directive reconciliation 2026-12-12
- DEC-01..07 resolved per OEW-DEC-20261212-01.
- Creator override "都推送": research/ pushed to public GitHub main by parent; recorded, not undone.
- Open (not decided by DEC file): D15 name, Open Educator OS branding, 7 subsystems vs 8 areas final, ENG/EDU phase mapping, paid pricing, real-teacher pilot, hold-scaling release.
- B-P0-2 decision needed: obtain UbD etc. originals for verification OR accept authoritative secondary support with per-item disclosure; approve per-concept traceability repair to unlock 8 NO-GO items.

## 2026-12-12 創作者裁決：維持公開

創作者確認「都推送」為覆寫 DEC-03「研究暫留內部」之裁決，research/ 維持公開於 GitHub main。
