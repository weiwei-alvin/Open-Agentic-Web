import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { KNOWLEDGE_GRAPH, courseIdsForCompetency, nodesForCompetency } from "../knowledge-graph.js";
import { App } from "../script.js";

const readJson = async (name) => JSON.parse(await readFile(new URL(`../${name}`, import.meta.url), "utf8"));

test("knowledge graph: >=40 unique L6 nodes across 16 disciplines, stored once", async () => {
  const kg = await readJson("knowledge-graph.json");
  const cd = await readJson("core-disciplines.json");
  assert.ok(kg.nodes.length >= 40, kg.nodes.length);
  const ids = kg.nodes.map((n) => n.id);
  assert.equal(new Set(ids).size, ids.length, "node ids unique, no duplicate definitions");
  const titles = kg.nodes.map((n) => n.titleZh);
  assert.equal(new Set(titles).size, titles.length, "no duplicate node titles");
  const discIds = new Set(cd.disciplines.map((d) => d.id));
  const primary = new Set();
  for (const node of kg.nodes) {
    assert.equal(node.level, 6, node.id);
    assert.ok(node.titleZh && node.titleEn && node.definitionZh, node.id);
    assert.ok(discIds.has(node.primaryDisciplineId), node.id);
    assert.ok(node.referencedByDisciplineIds.includes(node.primaryDisciplineId), node.id);
    for (const d of node.referencedByDisciplineIds) assert.ok(discIds.has(d), `${node.id} ${d}`);
    primary.add(node.primaryDisciplineId);
  }
  assert.equal(primary.size, 16, "every discipline is primary for at least one node");
  // Disciplines reference nodes by id only.
  for (const disc of cd.disciplines) {
    assert.ok(Array.isArray(disc.knowledgeNodeIds) && disc.knowledgeNodeIds.length, disc.id);
    for (const id of disc.knowledgeNodeIds) assert.ok(ids.includes(id), `${disc.id} ${id}`);
  }
});

test("edges are typed with existing endpoints and rationale", async () => {
  const kg = await readJson("knowledge-graph.json");
  const ids = new Set(kg.nodes.map((n) => n.id));
  assert.ok(kg.edges.length >= 30);
  for (const edge of kg.edges) {
    assert.ok(ids.has(edge.from) && ids.has(edge.to), JSON.stringify(edge));
    assert.ok(kg.relationTypes.includes(edge.type), edge.type);
    assert.ok(edge.rationaleZh, JSON.stringify(edge));
    assert.notEqual(edge.from, edge.to);
  }
  const types = new Set(kg.edges.map((e) => e.type));
  for (const t of ["prerequisite", "part-of", "applies-to", "assessed-by", "supports", "contrasts"]) {
    assert.ok(types.has(t), t);
  }
});

test("transfer node is referenced across DISC-03/09/12/06", async () => {
  const kg = await readJson("knowledge-graph.json");
  const transfer = kg.nodes.find((n) => n.id === "KN-TRANSFER");
  assert.ok(transfer);
  for (const d of ["DISC-03", "DISC-09", "DISC-12", "DISC-06"]) {
    assert.ok(transfer.referencedByDisciplineIds.includes(d), d);
  }
});

test("competency codes valid D01-D15; course ids exist; doctrine present", async () => {
  const kg = await readJson("knowledge-graph.json");
  const framework = await readJson("competency-framework.json");
  const micro = await readJson("micro-modules.json");
  const codes = new Set(framework.domains.map((d) => d.code));
  assert.equal(codes.size, 15);
  const courseIds = new Set([...micro.modules.map((m) => m.id), "MOD-C01"]);
  for (const node of kg.nodes) {
    assert.ok(node.competencyDomainCodes.length, node.id);
    for (const c of node.competencyDomainCodes) assert.ok(codes.has(c), `${node.id} ${c}`);
    for (const c of node.courseIds) assert.ok(courseIds.has(c), `${node.id} ${c}`);
  }
  assert.match(kg.doctrine.skeletonNotFixedOrder, /不是固定修課順序/);
  assert.match(kg.doctrine.competencyCore, /核心/);
  assert.deepEqual(kg.doctrine.components.map((c) => c.id),
    ["curriculum-map", "knowledge-graph", "competency-framework", "resource-library", "learning-pathways"]);
});

test("pathway hook traverses competency -> nodes -> courses; site action reads graph", () => {
  assert.ok(nodesForCompetency("D10").length >= 3);
  assert.ok(courseIdsForCompetency("D10").includes("MOD-C01"));
  assert.equal(KNOWLEDGE_GRAPH.nodeCount, KNOWLEDGE_GRAPH.nodes.length);
  const summary = App.page.getKnowledgeGraph();
  assert.equal(summary.id, "oew-knowledge-graph");
  const one = App.page.getKnowledgeGraph({ id: "KN-TRANSFER" });
  assert.equal(one.ok, true);
  assert.ok(one.node.referencedByDisciplineIds.includes("DISC-09"));
  const byComp = App.page.getKnowledgeGraph({ competencyCode: "D05" });
  assert.ok(byComp.nodes.length && byComp.courseIds.length);
  assert.match(byComp.approvalGate, /approved courses may be recommended/);
  assert.match(byComp.approvalGate, /pending-human-approval courses are review-only/);
  assert.equal(App.page.getKnowledgeGraph({ id: "KN-NOPE" }).ok, false);
});
