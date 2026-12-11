import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { CURRICULUM_MAP, PILOT_MODULE } from "../curriculum.js";
import { GUIDED_DEMO, mountGuidedDemo } from "../guided-demo.js";
import { App } from "../script.js";
import { StubDocument } from "./stub_document.mjs";
import { StubElement } from "./stub_element.mjs";

const readJson = async (name) => JSON.parse(await readFile(new URL(`../${name}`, import.meta.url), "utf8"));
function allText(node) {
  return [node.textContent || "", ...(node.children || []).map(allText)].join(" ");
}

test("curriculum map covers five layers and D01-D15 with valid prerequisites", async () => {
  const map = await readJson("curriculum-map.json");
  const framework = await readJson("competency-framework.json");
  assert.deepEqual(map.layers.map((l) => l.id), ["foundation", "core", "applied", "specialization", "advanced"]);
  assert.deepEqual(map.domains.map((d) => d.code), framework.domains.map((d) => d.code));
  assert.equal(map.domains.length, 15);
  const ids = new Set(map.modules.map((m) => m.id));
  for (const mod of map.modules) {
    assert.ok(mod.title && mod.layer && mod.domainCodes.length);
    for (const pre of mod.prerequisites) assert.ok(ids.has(pre), `${mod.id} prerequisite ${pre}`);
    for (const code of mod.domainCodes) assert.ok(map.domains.some((d) => d.code === code));
  }
  assert.ok(map.p0Path.includes("MOD-C01"));
  assert.equal(map.modules.find((m) => m.id === "MOD-C01").p0, true);
  assert.deepEqual(CURRICULUM_MAP.p0Path, map.p0Path);
});

test("pilot module is complete, traceable, and creator-approved; external reading pending", async () => {
  const mod = await readJson("backward-design-module.json");
  const framework = await readJson("competency-framework.json");
  const resources = await readJson("resources.json");
  const competencyIds = new Set(framework.domains.flatMap((d) => d.competencies.map((c) => c.id)));
  const resourceIds = new Set(resources.resources.map((r) => r.id));
  for (const field of ["id","title","targetCompetencies","prerequisites","learningOutcomes","essentialQuestions","theory","researchEvidence","keyConcepts","teachingCase","guidedPractice","independentPractice","authenticTeachingTask","assessmentRubric","reflectionQuestions","improvementPlan","furtherReading","references","licensing","versionHistory"]) {
    assert.ok(mod[field], field);
  }
  assert.equal(mod.approvalStatus, "approved");
  assert.equal(mod.approvedAt, "2026-12-11");
  for (const id of mod.targetCompetencies) assert.ok(competencyIds.has(id), id);
  for (const item of mod.furtherReading) {
    assert.ok(resourceIds.has(item.resourceId), item.resourceId);
    assert.equal(item.approvalStatus, "pending-human-approval");
  }
  assert.ok(mod.references.some((r) => /Wiggins/.test(r.citation)));
  assert.match(mod.teachingCase.baseline, /multiple-choice/);
  assert.match(mod.teachingCase.baseline, /free-writing/);
  assert.equal(PILOT_MODULE.id, mod.id);
  assert.deepEqual(PILOT_MODULE.targetCompetencies, mod.targetCompetencies);
  assert.doesNotMatch(JSON.stringify(mod), /teacherRank|totalScore|percentile/i);
});

test("site actions expose curriculum and pilot module structured data", () => {
  assert.deepEqual(App.page.getCurriculum().p0Path, CURRICULUM_MAP.p0Path);
  const mod = App.page.getPilotModule();
  assert.equal(mod.id, "MOD-C01");
  assert.ok(mod.learningOutcomes.length >= 3);
  assert.ok(mod.sources.length >= 2);
  assert.equal(App.page.getDemo().pilotModule.id, "MOD-C01");
});

test("example case narrative flows shortfall -> module -> practice -> reflection -> progress", () => {
  globalThis.document = new StubDocument();
  const root = new StubElement("div");
  mountGuidedDemo(root);
  const text = allText(root);
  assert.match(text, /Correct on the grammar test/);
  assert.match(text, /Backward Design for Language Teachers/);
  assert.match(text, /Practice task for your next lesson/);
  assert.match(text, /How to judge your design/);
  assert.match(text, /Your reflection/);
  assert.match(text, /Your shortfalls and progress/);
  assert.ok(text.indexOf("Backward Design for Language Teachers") < text.indexOf("Your shortfalls and progress"));
  assert.match(text, /not a ranking, certification/);
  assert.equal(GUIDED_DEMO.teacherProgress.dimensions.length >= 4, true);
});
