import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = async (name) =>
  JSON.parse(await readFile(new URL(name, root), "utf8"));

const ref = await read("reference-implementation.json");
const arch = await read("product-architecture.json");
const disciplines = await read("core-disciplines.json");
const pilot = await read("backward-design-module.json");

const allowedStatus = new Set(["implemented", "partial", "planned"]);
const allowedGateStatus = new Set(["met", "partial", "not-met"]);

test("reference implementation is MOD-C01 under DISC-09 with final competency", () => {
  assert.equal(ref.role, "reference-implementation");
  assert.equal(ref.course.courseId, "MOD-C01");
  assert.equal(ref.course.courseId, pilot.id);
  assert.equal(ref.course.disciplineId, "DISC-09");
  assert.ok(
    disciplines.disciplines.some((d) => d.id === "DISC-09"),
    "DISC-09 must exist in core-disciplines.json",
  );
  assert.deepEqual(ref.course.competencyDomainCodes, ["D05", "D06", "D10"]);
  assert.match(ref.course.finalCompetencyZh, /獨立運用逆向課程設計/);
  assert.match(ref.doctrine.scalingRuleZh, /擴展到其他課程/);
});

test("journey has seven ordered stages with evidence, supports, honest status", () => {
  assert.deepEqual(
    ref.journey.map((s) => s.stage),
    [1, 2, 3, 4, 5, 6, 7],
  );
  assert.deepEqual(
    ref.journey.map((s) => s.id),
    [
      "entry-diagnosis",
      "theory-foundation",
      "case-analysis",
      "staged-practice",
      "integrated-design",
      "independent-transfer",
      "teaching-practice-reflection",
    ],
  );
  const supportIds = new Set(ref.supports.map((s) => s.id));
  for (const stage of ref.journey) {
    assert.ok(stage.teacherBehaviorZh.length > 10, stage.id);
    assert.ok(stage.evidenceZh.length > 10, stage.id);
    assert.ok(allowedStatus.has(stage.status), stage.id);
    assert.ok(stage.currentAssets.length >= 1, stage.id);
    assert.ok(stage.gapZh.length > 5, stage.id);
    for (const id of stage.supportIds) {
      assert.ok(supportIds.has(id), `${stage.id} -> ${id}`);
    }
  }
  const transfer = ref.journey.find((s) => s.id === "independent-transfer");
  assert.match(transfer.teacherBehaviorZh, /無 AI 代作/);
});

test("eight supports and seven validation gates gate scaling", () => {
  assert.equal(ref.supports.length, 8);
  for (const support of ref.supports) {
    assert.ok(allowedStatus.has(support.status), support.id);
    assert.ok(support.currentAsset && support.gapZh, support.id);
  }
  assert.equal(ref.validationGates.length, 7);
  for (const gate of ref.validationGates) {
    assert.ok(allowedGateStatus.has(gate.status), gate.id);
    assert.ok(gate.criterionZh && gate.evidence, gate.id);
  }
  // Scaling stays held until every gate is met, even though the course is approved.
  const allMet = ref.validationGates.every((g) => g.status === "met");
  assert.equal(allMet, false);
  assert.equal(ref.scalingDecision.currentDecision, "hold-scaling");
  assert.equal(ref.course.approvalStatus, "approved");
});

test("product IA defines eight areas sharing one data model plus AI layer", () => {
  assert.deepEqual(
    arch.areas.map((a) => a.id),
    [
      "academy",
      "knowledge",
      "library",
      "pathways",
      "studio",
      "assessment",
      "portfolio",
      "community",
    ],
  );
  const areaIds = new Set(arch.areas.map((a) => a.id));
  for (const area of arch.areas) {
    assert.ok(area.titleZh && area.scopeZh, area.id);
    assert.ok(allowedStatus.has(area.status), area.id);
    assert.ok(area.currentAssets.length >= 1, area.id);
    assert.ok(area.gapZh.length > 5, area.id);
  }
  assert.ok(arch.sharedDataModel.entities.length >= 6);
  for (const entity of arch.sharedDataModel.entities) {
    assert.ok(entity.source, entity.id);
    for (const usedBy of entity.usedBy) {
      assert.ok(areaIds.has(usedBy), `${entity.id} -> ${usedBy}`);
    }
  }
  assert.equal(arch.aiLearningSupportLayer.crossCutting, true);
  assert.equal(arch.aiLearningSupportLayer.roles.length, 7);
  assert.match(arch.doctrine.aiRoleZh, /不等於專業能力證明/);
  assert.match(arch.doctrine.retentionZh, /無法帶走資料/);
});

test("openness checklist covers twelve requirements with honest status", () => {
  assert.equal(arch.opennessChecklist.length, 12);
  const ids = new Set(arch.opennessChecklist.map((o) => o.id));
  for (const required of [
    "open-reading",
    "no-forced-registration",
    "oer-license-version",
    "resource-source-license",
    "data-portability",
    "knowledge-management",
    "ai-vendor-choice",
    "no-ai-learning",
    "privacy-by-default",
    "accessibility",
    "knowledge-governance",
    "sustainability",
  ]) {
    assert.ok(ids.has(required), required);
  }
  for (const item of arch.opennessChecklist) {
    assert.ok(allowedGateStatus.has(item.status) || item.status === "planned", item.id);
    assert.ok(item.requirementZh && item.evidence && item.gapZh, item.id);
  }
  const byId = Object.fromEntries(arch.opennessChecklist.map((o) => [o.id, o]));
  assert.equal(byId["no-forced-registration"].status, "met");
  assert.equal(byId["knowledge-management"].status, "planned");
  assert.match(byId["data-portability"].gapZh, /CSV/);
});
