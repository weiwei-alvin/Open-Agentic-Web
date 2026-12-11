# Regression Test Report — Phase 7 (2026-12-11)

Command: `node --test "tests/*.test.mjs"`

- Baseline before redesign: 112/112 pass.
- After Phase 5–7: **120/120 pass** (8 new tests).
- New: tests/course-finder.test.mjs (5) — real catalog integrity,
  filter behavior, quiz option→course/skill mapping validity,
  recommendation rationale + no ranking, homepage mount order and
  honest labeling, no localStorage/fetch in quiz code.
- New: tests/redesign-ui.test.mjs (3) — Modern Academic shell, tokens/
  fonts/grouped nav/hero, assistant blue removed, site.css token-only,
  functionality anchors preserved.
- Existing banned-terms tests pass: no demo/blueprint/internal language
  in visible copy ("Coming later" used instead of internal status words).
- Agent network, runtime, site actions, persistence, peer consent,
  knowledge graph, micro-module reading: untouched behavior, covered by
  the pre-existing suite.
- Local HTTP smoke: index, CSS, course-finder.js, tokens, data JSON 200.

## Not verified
Live BYOK conversation, real peer cross-origin call, and browser visual
rendering (no browser in VM) — unchanged from pre-redesign status.
