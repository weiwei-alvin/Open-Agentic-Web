import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (name) => JSON.parse(readFileSync(new URL(name, root), "utf8"));
const system = read("instructional-system.json");
const micro = read("micro-modules.json");
const pilot = read("backward-design-module.json");

test("design order is competency -> assessment -> materials, never content-first", () => {
  assert.deepEqual(system.doctrine.designOrder, [
    "define-competency",
    "design-assessment-evidence",
    "select-materials-and-activities",
  ]);
  assert.ok(system.antiPatterns.some((a) => a.id === "content-first"));
  assert.ok(system.antiPatterns.some((a) => a.id === "quiz-only"));
  assert.ok(system.antiPatterns.some((a) => a.id === "video-dump"));
});

test("three backward-design stages carry the required fields", () => {
  const stages = system.courseDesignStandard.stages;
  assert.equal(stages.length, 3);
  const fields = stages.map((s) => s.requiredFields.map((f) => f.field));
  for (const f of ["independentPerformance", "competencyIds", "transferGoals",
    "enduringUnderstandings", "essentialQuestions", "knowledgeAndSkills"])
    assert.ok(fields[0].includes(f), `Stage 1 missing ${f}`);
  for (const f of ["performanceTask", "authenticTeachingOutcome", "rubric",
    "caseAnalysis", "independentApplication"])
    assert.ok(fields[1].includes(f), `Stage 2 missing ${f}`);
  for (const f of ["diagnosticEntry", "literature", "modeling", "scaffolding",
    "practice", "feedback", "reflection", "transferActivity"])
    assert.ok(fields[2].includes(f), `Stage 3 missing ${f}`);
});

test("quality gates and audit checklist have pass criteria", () => {
  assert.ok(system.qualityGates.length >= 8);
  for (const gate of system.qualityGates) assert.ok(gate.rule && gate.pass, gate.id);
  assert.ok(system.auditChecklist.length >= 6);
  for (const item of system.auditChecklist) assert.ok(item.check && item.pass, item.id);
  for (const key of ["cognitiveLoad", "activeLearning", "formativeAssessment"])
    assert.ok(system.designRules[key].length >= 3, key);
});

test("eight-stage learning cycle is fully mapped", () => {
  assert.deepEqual(system.learningCycleMapping.map((m) => m.cycleStage), [
    "Diagnose", "Explore", "Understand", "Practice",
    "Apply", "Assess", "Reflect", "Share",
  ]);
});

test("audit covers all 14 micro-modules plus the pilot with gaps", () => {
  const audited = system.audit.courses.map((c) => c.id);
  assert.equal(audited.length, 15);
  for (const mod of micro.modules) assert.ok(audited.includes(mod.id), mod.id);
  assert.ok(audited.includes(pilot.id), pilot.id);
  for (const course of system.audit.courses) {
    assert.ok(course.strengths.length > 0, course.id);
    assert.ok(course.gaps.length > 0, course.id);
    for (const stage of ["stage1", "stage2", "stage3"])
      assert.ok(["strong", "substantial", "partial"].includes(course[stage]), course.id);
  }
});
