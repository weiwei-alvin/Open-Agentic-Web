import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { App } from "../script.js";
import {
  GUIDED_DEMO,
  confirmDiagnosis,
  createGuidedDemoState,
  reviewHypothesis,
  selectPrimaryHypothesis,
  selectPriorityCompetency,
} from "../guided-demo.js";
import { bootWorkspace, createWorkspaceController } from "../workspace-integration.js";
import { StubDocument } from "./stub_document.mjs";
import { StubElement } from "./stub_element.mjs";

function fakeStorage() {
  const map = new Map();
  return {
    map,
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: (key) => map.delete(key),
  };
}

function resetApp(storage) {
  App.page.version = 0;
  App.page.savedCycle = null;
  App.page.draft = null;
  App.page.resourceLibrary = null;
  App.page.resourceLibraryErrors = [];
  App.page.persistence = null;
  App.page.configureStorage(storage);
}

function confirmedState() {
  let state = createGuidedDemoState();
  const [first, second, third] = GUIDED_DEMO.hypotheses;
  state = reviewHypothesis(state, first.id, "accepted");
  state = reviewHypothesis(state, second.id, "rejected");
  state = reviewHypothesis(state, third.id, "accepted");
  state = selectPrimaryHypothesis(state, first.id);
  state = selectPriorityCompetency(state, first.competencyIds[0]);
  return confirmDiagnosis(state).state;
}

async function resourceLibrary() {
  return JSON.parse(await readFile(new URL("../resources.json", import.meta.url), "utf8"));
}

test("#6 save requires confirmation, reload restores guided state, export/delete exclude secrets", () => {
  const storage = fakeStorage();
  resetApp(storage);
  let allow = false;
  const downloads = [];
  const controller = createWorkspaceController({
    storage,
    confirm: () => allow,
    download: (filename, content, mimeType) => downloads.push({ filename, content, mimeType }),
  });
  const state = confirmedState();

  assert.equal(controller.saveGuidedDemoCycle(state).ok, false);
  assert.equal(storage.map.size, 0);

  allow = true;
  const saved = controller.saveGuidedDemoCycle(state);
  assert.equal(saved.ok, true);
  assert.doesNotMatch(JSON.stringify([...storage.map.values()]), /apiKey|studentName|schoolName/i);

  // Simulate reload: fresh page state hydrated from the same storage.
  resetApp(storage);
  const reloaded = createWorkspaceController({
    storage,
    confirm: () => true,
    download: (filename, content, mimeType) => downloads.push({ filename, content, mimeType }),
  });
  const restored = reloaded.restoredGuidedDemoState();
  assert.equal(restored.status, "diagnosis-confirmed");
  assert.equal(restored.primaryHypothesisId, state.primaryHypothesisId);
  assert.equal(restored.priorityCompetencyId, state.priorityCompetencyId);

  const md = reloaded.exportSavedCycle("markdown");
  assert.equal(md.ok, true);
  assert.match(md.content, /Schema version:/);
  const json = reloaded.exportSavedCycle("json");
  assert.equal(JSON.parse(json.content).cycle.mode, "guided-demo");

  const deleted = reloaded.deleteAllLocalData();
  assert.equal(deleted.ok, true);
  assert.equal(storage.map.size, 0);
  assert.equal(App.page.savedCycle, null);
});

test("#5 external resources stay pending; approved micro-module learning path succeeds", async () => {
  const storage = fakeStorage();
  resetApp(storage);
  const controller = createWorkspaceController({ storage, confirm: () => true });
  const result = controller.setResourceLibrary(await resourceLibrary());
  assert.equal(result.ok, true);
  assert.equal(result.total, 14);
  assert.equal(result.approved, 0);
  assert.equal(result.pendingHumanApproval, 14);

  const micro = JSON.parse(await readFile(new URL("../micro-modules.json", import.meta.url), "utf8"));
  assert.equal(controller.setMicroModules(micro).approved, 14);
  const path = controller.tryLearningPath({
    competencyId: "d10-assessment-and-feedback.assessment-alignment",
    experiment: {
      title: "Experiment",
      primaryVariable: "guided sentence-combining practice",
      preparationMinutes: 10,
      purchasesRequired: false,
      measures: ["accurate target-grammar use in free writing"],
      stopConditions: ["distress"],
      adjustmentConditions: ["no change"],
    },
  });
  assert.equal(path.ok, true);
  assert.equal(path.learningPath.microLearning.status, "approved");
});

test("#4 invalid live diagnosis is rejected at workspace and site-action seams, draft preserved", () => {
  const storage = fakeStorage();
  resetApp(storage);
  const controller = createWorkspaceController({ storage, confirm: () => true });
  const draft = { challenge: "Students cannot use target grammar accurately in free writing.", evidenceSummary: "Accurate free-writing use was 32%." };
  const invalid = {
    hypotheses: [{
      statement: "Practice does not require productive grammar use.",
      supportingEvidence: ["Accurate free-writing use was 32%."],
      opposingEvidence: [],
      missingInformation: ["writing task conditions"],
      testMethod: "Add guided sentence-combining and compare accurate use.",
      competencyIds: ["not-a-competency"],
      confidence: "80%",
    }],
  };
  const rejected = controller.submitLiveDiagnosis(draft, invalid);
  assert.equal(rejected.ok, false);
  assert.equal(rejected.liveDiagnosis.diagnosis, null);
  assert.equal(rejected.liveDiagnosis.draft.challenge, draft.challenge);

  const draftResult = App.page.setDraft({ ...draft, priorityCompetencyIds: ["d08-language-skills-pedagogy.writing-pedagogy"], diagnosis: invalid });
  assert.equal(draftResult.ok, false);
  assert.equal(App.page.draft, null);

  const valid = structuredClone(invalid);
  valid.hypotheses[0].competencyIds = ["d08-language-skills-pedagogy.writing-pedagogy"];
  delete valid.hypotheses[0].confidence;
  const accepted = controller.submitLiveDiagnosis(draft, JSON.stringify(valid));
  assert.equal(accepted.ok, true);
  assert.equal(accepted.liveDiagnosis.mode, "live-byok");
  assert.equal(accepted.liveDiagnosis.diagnosis.hypotheses.length, 1);
});

test("#7 peer preview/consent is per-attempt, local, and decision does not replace diagnosis", async () => {
  const storage = fakeStorage();
  resetApp(storage);
  const sent = [];
  const controller = createWorkspaceController({
    storage,
    confirm: () => true,
    peerDestination: "http://localhost:8080/peer/",
    peerTransport: async (payload) => {
      sent.push(payload);
      const { createPeerViewpoint } = await import("../peer/peer.js");
      return createPeerViewpoint(payload);
    },
  });
  const state = confirmedState();
  const preview = controller.buildPeerPreview(state);
  assert.equal(preview.destination, "http://localhost:8080/peer/");
  assert.match(preview.purpose, /Nothing leaves this browser/);
  assert.match(preview.previewText, /aggregateEvidence/);
  assert.doesNotMatch(preview.previewText, /apiKey|studentName|savedCycle|draft/i);

  const result = await controller.executePeerCall(state);
  assert.equal(result.ok, true);
  assert.equal(sent.length, 1);
  assert.equal(result.draft.guidedDemoState.status, "diagnosis-confirmed");

  // Consent consumed: a second attempt without a fresh preview is refused.
  const retry = await controller.executePeerCall(state);
  assert.equal(retry.ok, false);
  assert.equal(sent.length, 1);

  const decision = controller.decidePeer("ignore");
  assert.equal(decision.ok, true);
  assert.equal(decision.decision.replacesConfirmedDiagnosis, false);
});

test("workspace UI renders approval, validation, and peer-preview labels", async () => {
  const storage = fakeStorage();
  resetApp(storage);
  globalThis.document = new StubDocument();
  const guidedRoot = new StubElement("div");
  const toolsRoot = new StubElement("div");
  const downloads = [];
  await bootWorkspace({
    guidedRoot,
    toolsRoot,
    storage,
    confirm: () => true,
    download: (filename, content) => downloads.push({ filename, content }),
    loadResources: resourceLibrary,
    peerDestination: "http://localhost:8080/peer/",
  });
  const text = () => JSON.stringify(toolsRoot.querySelectorAll("p").map((node) => node.textContent));
  assert.match(text(), /Read a short course here/);
  assert.match(text(), /Nothing leaves this browser until you consent/);
  assert.doesNotMatch(text(), /pending|approval|contract preview|micro-module/i);

  const buttons = () => toolsRoot.querySelectorAll("button");
  const click = async (label) => {
    buttons().find((item) => item.textContent === label).dispatch("click");
    await new Promise((resolve) => setImmediate(resolve));
  };
  await click("Preview what would be shared");
  const preview = toolsRoot.querySelectorAll("pre")[0].textContent;
  assert.match(preview, /Destination: http:\/\/localhost:8080\/peer\//);
  assert.match(preview, /Exact payload:/);
  await click("Consent and get the viewpoint");
  assert.match(text(), /Peer viewpoint received/);
  await click("Ignore peer viewpoint");
  assert.match(text(), /Peer viewpoint ignored/);
});

test("library, assessment, community and portfolio tools mount in separate page containers", async () => {
  const storage = fakeStorage();
  resetApp(storage);
  globalThis.document = new StubDocument();
  const guidedRoot = new StubElement("div");
  const toolsRoot = new StubElement("div");
  const mounts = Object.fromEntries(["persistence","resource","assessment","community"].map(k => [k, new StubElement("div")]));
  await bootWorkspace({ guidedRoot, toolsRoot, mounts, storage, confirm: () => true, loadResources: resourceLibrary,
    loadMicroModules: async () => JSON.parse(await readFile(new URL("../micro-modules.json", import.meta.url), "utf8")) });
  assert.equal(toolsRoot.children.length, 0);
  for (const [name, id] of Object.entries({persistence:"portfolio-tools",resource:"library",assessment:"assessment",community:"community"})) {
    assert.equal(mounts[name].children.length, 1);
    assert.equal(mounts[name].children[0].id, id);
    assert.equal(mounts[name].querySelectorAll("p").filter(n => n.attributes.role === "status").length, 1);
  }
});
