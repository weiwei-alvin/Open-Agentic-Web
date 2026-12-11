import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  createLearningPath,
  recommendResources,
  validateExperiment,
  resourceCoverage,
  validateResourceLibrary,
} from "../resource-library.js";

const library = JSON.parse(
  await readFile(new URL("../resources.json", import.meta.url), "utf8"),
);
const framework = JSON.parse(
  await readFile(new URL("../competency-framework.json", import.meta.url), "utf8"),
);

test("resource library honestly reports fifteen-domain coverage gaps", () => {
  assert.deepEqual(validateResourceLibrary(library, framework), []);
  assert.equal(library.resources.length, 14);
  assert.equal(framework.domains.length, 15);
  const coverage = resourceCoverage(library, framework);
  assert.equal(coverage.totalResources, 14);
  assert.deepEqual(coverage.uncoveredDomainIds, [
    "d03-learning-sciences",
    "d04-teacher-language-proficiency",
    "d06-instructional-design",
    "d09-materials-and-resources",
    "d13-intercultural-and-multilingual-education",
  ]);
  assert.ok(library.resources.every((resource) => resource.approvalStatus === "pending-human-approval"));

  for (const resource of library.resources) {
    assert.match(resource.sourceUrl, /^https:\/\//);
    assert.equal(resource.costStatus, "free");
    assert.ok(resource.estimatedMinutes >= 20 && resource.estimatedMinutes <= 40);
    assert.ok(resource.competencyIds.length > 0);
    assert.ok(resource.practiceTask.length > 20);
    assert.ok(resource.approvalStatus);
    assert.ok(resource.verifiedAt);
    assert.ok(resource.verificationBasis);
  }
});

test("recommendations accept only known approved resource IDs", () => {
  const approved = {
    ...library.resources[0],
    approvalStatus: "approved",
  };
  const pending = {
    ...library.resources[1],
    approvalStatus: "pending-human-approval",
  };
  const fixture = { ...library, resources: [approved, pending] };

  assert.deepEqual(
    recommendResources(fixture, [approved.id]).map((resource) => resource.id),
    [approved.id],
  );
  assert.throws(
    () => recommendResources(fixture, [pending.id]),
    /not approved/i,
  );
  assert.throws(
    () => recommendResources(fixture, ["invented-resource"]),
    /unknown resource/i,
  );
});

test("learning path contains one approved micro-module and constrained experiment", () => {
  const resource = {
    ...library.resources.find(
      (item) => item.domainId === "d11-classroom-management",
    ),
    approvalStatus: "approved",
  };
  const fixture = { ...library, resources: [resource] };
  const experiment = {
    title: "Guided sentence-combining before free writing",
    primaryVariable: "guided sentence-combining practice",
    preparationMinutes: 10,
    purchasesRequired: false,
    measures: ["accurate target-grammar use", "attempt rate"],
    stopConditions: ["Stop if learners cannot understand the task after modelling."],
    adjustmentConditions: ["Shorten rehearsal if pairs finish and become off-task."],
  };

  const path = createLearningPath(fixture, {
    resourceId: resource.id,
    competencyId: resource.competencyIds[0],
    experiment,
  });

  assert.equal(path.microLearning.resourceId, resource.id);
  assert.ok(path.microLearning.estimatedMinutes >= 20);
  assert.ok(path.microLearning.estimatedMinutes <= 40);
  assert.deepEqual(path.experiment, experiment);
  assert.deepEqual(validateExperiment(experiment), []);
});

test("experiment validation rejects scope and preparation violations", () => {
  const errors = validateExperiment({
    title: "Too much change",
    primaryVariable: ["pair work", "new textbook"],
    preparationMinutes: 30,
    purchasesRequired: true,
    measures: [],
    stopConditions: [],
    adjustmentConditions: [],
  });

  assert.ok(errors.some((error) => /one primary variable/i.test(error)));
  assert.ok(errors.some((error) => /15 minutes/i.test(error)));
  assert.ok(errors.some((error) => /purchases/i.test(error)));
  assert.ok(errors.some((error) => /measure/i.test(error)));
  assert.ok(errors.some((error) => /stop/i.test(error)));
  assert.ok(errors.some((error) => /adjustment/i.test(error)));
});
