import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { App } from "../script.js";
import {
  createMicroLearningPath,
  recommendMicroModules,
  validateMicroModules,
} from "../micro-modules.js";
import { MICRO_MODULE_INDEX } from "../micro-modules-index.js";
import { validateExperiment } from "../resource-library.js";
import { buildPublicCatalog } from "../peer/catalog.js";

async function json(name) {
  return JSON.parse(await readFile(new URL(`../${name}`, import.meta.url), "utf8"));
}

test("canonical micro-modules: 14 original modules match resources, creator-approved", async () => {
  const [collection, resources, framework] = await Promise.all([
    json("micro-modules.json"),
    json("resources.json"),
    json("competency-framework.json"),
  ]);
  assert.equal(collection.modules.length, 14);
  assert.equal(collection.status, "approved");
  assert.equal(collection.approvedAt, "2026-12-11");
  assert.equal(collection.approvedBy, "creator");
  assert.deepEqual(
    validateMicroModules(collection, {
      resourceIds: new Set(resources.resources.map((r) => r.id)),
      framework,
    }),
    [],
  );
  assert.equal(new Set(collection.modules.map((m) => m.id)).size, 14);
  assert.deepEqual(
    new Set(collection.modules.map((m) => m.resourceId)),
    new Set(resources.resources.map((r) => r.id)),
  );
  for (const mod of collection.modules) {
    assert.equal(mod.status, "approved");
    assert.equal(mod.approvedAt, "2026-12-11");
    assert.ok(mod.estimatedMinutes >= 20 && mod.estimatedMinutes <= 40);
    assert.ok(mod.authenticTask.preparationMinutes <= 15);
    assert.equal(mod.authenticTask.purchasesRequired, false);
    assert.ok(mod.references.every((r) => r.role === "reference-only"));
  }
  // Metadata index stays in sync with canonical content.
  assert.deepEqual(
    MICRO_MODULE_INDEX.map((m) => m.id),
    collection.modules.map((m) => m.id),
  );
});

test("approval gate: approved modules recommended; synthetic pending never recommended", async () => {
  const collection = await json("micro-modules.json");
  const first = collection.modules[0];
  assert.equal(recommendMicroModules(collection, [first.id])[0].id, first.id);
  const pendingCollection = structuredClone(collection);
  pendingCollection.modules[0].status = "pending-human-approval";
  assert.throws(() => recommendMicroModules(pendingCollection, [first.id]), /not approved/);
  assert.throws(
    () =>
      createMicroLearningPath(
        pendingCollection,
        {
          moduleId: first.id,
          competencyId: first.competencyIds[0],
          experiment: {
            title: "t", primaryVariable: "v", preparationMinutes: 5,
            purchasesRequired: false, measures: ["m"],
            stopConditions: ["s"], adjustmentConditions: ["a"],
          },
        },
        validateExperiment,
      ),
    /not approved/,
  );
  // The creator-approved canonical collection passes the gate.
  const approved = collection;
  const path = createMicroLearningPath(
    approved,
    {
      moduleId: first.id,
      competencyId: first.competencyIds[0],
      experiment: {
        title: "t", primaryVariable: "v", preparationMinutes: 5,
        purchasesRequired: false, measures: ["m"],
        stopConditions: ["s"], adjustmentConditions: ["a"],
      },
    },
    validateExperiment,
  );
  assert.equal(path.microLearning.moduleId, first.id);
});

test("site integration: get_micro_modules metadata and full content", async () => {
  const [collection, resources] = await Promise.all([
    json("micro-modules.json"),
    json("resources.json"),
  ]);
  App.page.setResourceLibrary(resources);
  const set = App.page.setMicroModules(collection);
  assert.equal(set.ok, true);
  assert.equal(set.total, 14);
  assert.equal(set.approved, 14);
  assert.equal(set.pendingHumanApproval, 0);
  const list = App.page.getMicroModules();
  assert.equal(list.modules.length, 14);
  const full = App.page.getMicroModules({ id: collection.modules[0].id });
  assert.equal(full.ok, true);
  assert.ok(full.module.coreConcepts.length > 0);
  assert.equal(App.page.recommendMicroModules([collection.modules[0].id]).ok, true);
});

test("peer catalog includes approved micro-module metadata; external resources pending", async () => {
  const [collection, resources, framework] = await Promise.all([
    json("micro-modules.json"),
    json("resources.json"),
    json("competency-framework.json"),
  ]);
  const catalog = buildPublicCatalog({
    framework, resources, microModules: collection, generatedAt: "2026-12-11T00:00:00Z",
  });
  assert.equal(catalog.counts.microModules, 14);
  assert.equal(catalog.counts.approvedMicroModules, 14);
  assert.equal(catalog.counts.pendingMicroModules, 0);
  assert.equal(catalog.counts.pendingResources, 14);
  const entry = catalog.entries.find((e) => e.kind === "micro-module");
  assert.equal(entry.status, "approved");
  assert.ok(entry.references.every((r) => r.role === "reference-only"));
});
