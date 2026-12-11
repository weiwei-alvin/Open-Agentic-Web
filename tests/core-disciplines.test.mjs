import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { CORE_DISCIPLINES } from "../core-disciplines.js";
import { App } from "../script.js";

const readJson = async (name) => JSON.parse(await readFile(new URL(`../${name}`, import.meta.url), "utf8"));

test("core disciplines: 4 knowledge areas (L1) and 16 disciplines (L2)", async () => {
  const data = await readJson("core-disciplines.json");
  assert.equal(data.knowledgeAreas.length, 4);
  assert.equal(data.disciplines.length, 16);
  assert.deepEqual(data.disciplines.map((d) => d.id),
    Array.from({ length: 16 }, (_, i) => `DISC-${String(i + 1).padStart(2, "0")}`));
  for (const area of data.knowledgeAreas) {
    assert.equal(area.level, 1);
    assert.equal(area.parentId, null);
    assert.equal(area.disciplineIds.length, 4);
  }
  for (const disc of data.disciplines) {
    assert.equal(disc.level, 2);
    assert.ok(data.knowledgeAreas.some((a) => a.id === disc.parentId), disc.id);
    assert.ok(disc.titleZh && disc.titleEn && disc.definition, disc.id);
    assert.ok(disc.coreQuestions.length >= 3, disc.id);
    assert.ok(disc.keyConcepts.length >= 4, disc.id);
    assert.ok(disc.observableOutcomes.length >= 3, disc.id);
    assert.equal(disc.status, "approved", disc.id);
  }
  const sequences = data.disciplines.map((d) => d.suggestedSequence).sort((a, b) => a - b);
  assert.deepEqual(sequences, Array.from({ length: 16 }, (_, i) => i + 1));
});

test("discipline competency mapping uses valid D01-D15 ids; prerequisites acyclic", async () => {
  const data = await readJson("core-disciplines.json");
  const framework = await readJson("competency-framework.json");
  const micro = await readJson("micro-modules.json");
  const domainIds = new Set(framework.domains.map((d) => d.id));
  const domainCodes = new Set(framework.domains.map((d) => d.code));
  const moduleIds = new Set([...micro.modules.map((m) => m.id), "MOD-C01"]);
  const discIds = new Set(data.disciplines.map((d) => d.id));
  for (const disc of data.disciplines) {
    assert.ok(disc.competencyDomains.length >= 1, disc.id);
    assert.equal(disc.competencyDomains[0].relation, "primary", disc.id);
    for (const c of disc.competencyDomains) {
      assert.ok(domainIds.has(c.id), `${disc.id} ${c.id}`);
      assert.ok(domainCodes.has(c.code), `${disc.id} ${c.code}`);
    }
    for (const id of disc.relatedModuleIds) assert.ok(moduleIds.has(id), `${disc.id} ${id}`);
    for (const pre of disc.prerequisiteDisciplineIds) assert.ok(discIds.has(pre), `${disc.id} ${pre}`);
  }
  // Every D01-D15 domain is mapped by at least one discipline.
  const mapped = new Set(data.disciplines.flatMap((d) => d.competencyDomains.map((c) => c.code)));
  assert.deepEqual([...mapped].sort(), [...domainCodes].sort());
  // Acyclic prerequisites (DFS).
  const byId = new Map(data.disciplines.map((d) => [d.id, d]));
  const state = new Map();
  const visit = (id) => {
    assert.notEqual(state.get(id), "visiting", `cycle at ${id}`);
    if (state.get(id) === "done") return;
    state.set(id, "visiting");
    for (const pre of byId.get(id).prerequisiteDisciplineIds) visit(pre);
    state.set(id, "done");
  };
  for (const id of discIds) visit(id);
});

test("six-level hierarchy: levels, parents, Backward Design branch, asset classification", async () => {
  const data = await readJson("core-disciplines.json");
  assert.deepEqual(data.hierarchy.levels.map((l) => l.level), [1, 2, 3, 4, 5, 6]);
  assert.match(data.hierarchy.competencyLayer, /cross-cutting/);
  const nodes = data.hierarchy.exampleBranch.nodes;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const pilot = byId.get("MOD-C01");
  assert.equal(pilot.level, 4);
  assert.equal(pilot.parentDisciplineId, "DISC-09");
  assert.equal(byId.get(pilot.parentId).level, 3);
  assert.equal(byId.get(pilot.parentId).parentId, "DISC-09");
  const units = nodes.filter((n) => n.level === 5);
  assert.equal(units.length, 3);
  for (const unit of units) assert.equal(unit.parentId, "MOD-C01");
  const knodes = nodes.filter((n) => n.level === 6);
  assert.ok(knodes.some((n) => n.titleEn === "Transfer Goals"));
  assert.ok(knodes.some((n) => n.titleEn === "Essential Questions"));
  assert.ok(knodes.some((n) => n.titleEn === "Understanding"));
  for (const kn of knodes) assert.equal(byId.get(kn.parentId).level, 5, kn.id);
  // All 14 micro-modules classified as L4 courses with a discipline parent.
  const micro = await readJson("micro-modules.json");
  assert.equal(data.assetClassification.length, micro.modules.length);
  const discIds = new Set(data.disciplines.map((d) => d.id));
  for (const asset of data.assetClassification) {
    assert.equal(asset.level, 4, asset.assetId);
    assert.ok(discIds.has(asset.parentDisciplineId), asset.assetId);
    assert.ok(micro.modules.some((m) => m.id === asset.assetId), asset.assetId);
  }
});

test("site action data and curriculum-map cross-reference", async () => {
  const summary = App.page.getCoreDisciplines();
  assert.equal(summary.disciplines.length, 16);
  assert.equal(summary.knowledgeAreas.length, 4);
  assert.equal(CORE_DISCIPLINES.dataUrl, "core-disciplines.json");
  const map = await readJson("curriculum-map.json");
  assert.equal(map.coreDisciplines.disciplineIds.length, 16);
  assert.equal(App.page.getCurriculum().coreDisciplines.id, "oew-core-disciplines");
  const manifest = await readJson("agent-manifest.json");
  assert.ok(manifest.actions.agentTools.includes("get_core_disciplines"));
});
