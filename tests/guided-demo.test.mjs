import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  GUIDED_DEMO,
  canGenerateLearningPath,
  confirmDiagnosis,
  createGuidedDemoState,
  mountGuidedDemo,
  reviewHypothesis,
  selectPrimaryHypothesis,
  selectPriorityCompetency,
} from "../guided-demo.js";
import { StubDocument } from "./stub_document.mjs";
import { StubElement } from "./stub_element.mjs";

test("guided demo is labelled as reconstructed illustrative data with the agreed context", async () => {
  assert.equal(GUIDED_DEMO.mode, "guided-demo");
  assert.equal(GUIDED_DEMO.requiresApiKey, false);
  assert.match(GUIDED_DEMO.context, /Taiwan junior-high English/);
  assert.match(GUIDED_DEMO.context, /ages 13–15/);
  assert.match(GUIDED_DEMO.context, /CEFR A2/);
  assert.match(GUIDED_DEMO.context, /28 students/);
  assert.match(GUIDED_DEMO.dataStatus, /reconstructed/i);
  assert.match(GUIDED_DEMO.dataStatus, /illustrative/i);

  const page = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.match(page, /Guided demo — no API key required/);
  assert.match(page, /Live BYOK mode/);
  assert.match(page, /reconstructed, illustrative demo data/i);
});

test("baseline evidence separates aggregate observations from interpretations", () => {
  assert.ok(GUIDED_DEMO.baselineEvidence.observations.length >= 3);
  assert.ok(GUIDED_DEMO.baselineEvidence.interpretations.length >= 1);
  assert.match(GUIDED_DEMO.baselineEvidence.observations.join(" "), /5 of 28 students/);
  assert.match(GUIDED_DEMO.baselineEvidence.observations.join(" "), /2–5 words/);
  assert.match(GUIDED_DEMO.baselineEvidence.observations.join(" "), /wait time.*1 second/i);
  assert.doesNotMatch(JSON.stringify(GUIDED_DEMO.baselineEvidence), /student name|school name|class identifier/i);
});

test("diagnosis has at most three complete falsifiable hypotheses and no scoring fields", () => {
  assert.ok(GUIDED_DEMO.hypotheses.length >= 1);
  assert.ok(GUIDED_DEMO.hypotheses.length <= 3);
  for (const hypothesis of GUIDED_DEMO.hypotheses) {
    assert.ok(hypothesis.statement);
    assert.ok(hypothesis.supportingEvidence.length > 0);
    assert.ok(hypothesis.opposingEvidence.length > 0);
    assert.ok(hypothesis.missingInformation.length > 0);
    assert.ok(hypothesis.competencyIds.length > 0);
    assert.ok(hypothesis.testMethod);
  }
  assert.doesNotMatch(JSON.stringify(GUIDED_DEMO), /confidence|teacherScore|teacherRank|percentage/i);
});

test("teacher reviews every hypothesis before learning-path generation is unlocked", () => {
  let state = createGuidedDemoState();
  assert.equal(canGenerateLearningPath(state), false);
  assert.equal(confirmDiagnosis(state).ok, false);

  const [first, second] = GUIDED_DEMO.hypotheses;
  state = reviewHypothesis(state, first.id, "edited", "Edited hypothesis from the teacher.");
  state = reviewHypothesis(state, second.id, "rejected");
  state = selectPrimaryHypothesis(state, first.id);
  state = selectPriorityCompetency(state, first.competencyIds[0]);

  assert.equal(state.hypotheses[0].decision, "edited");
  assert.equal(state.hypotheses[0].statement, "Edited hypothesis from the teacher.");
  assert.equal(state.hypotheses[1].decision, "rejected");
  assert.equal(canGenerateLearningPath(state), false, "confirmation is still required");

  const confirmed = confirmDiagnosis(state);
  assert.equal(confirmed.ok, true);
  assert.equal(confirmed.state.status, "diagnosis-confirmed");
  assert.equal(canGenerateLearningPath(confirmed.state), true);
});

test("a rejected hypothesis cannot become the primary hypothesis", () => {
  let state = createGuidedDemoState();
  const [first, second] = GUIDED_DEMO.hypotheses;
  state = reviewHypothesis(state, first.id, "accepted");
  state = reviewHypothesis(state, second.id, "rejected");
  state = selectPrimaryHypothesis(state, second.id);
  state = selectPriorityCompetency(state, second.competencyIds[0]);
  assert.equal(confirmDiagnosis(state).ok, false);
});

test("workspace renders the diagnosis review and blocks learning path until confirmation", () => {
  globalThis.document = new StubDocument();
  const root = new StubElement("div");
  const workspace = mountGuidedDemo(root);
  const buttons = () => root.querySelectorAll("button");
  const button = (label) => buttons().find((item) => item.textContent === label);

  assert.equal(button("Generate learning path").disabled, true);
  assert.equal(button("Confirm diagnosis").disabled, true);

  // Accept the first hypothesis and reject the second.
  buttons().filter((item) => item.textContent === "Accept")[0].dispatch("click");
  buttons().filter((item) => item.textContent === "Reject")[1].dispatch("click");

  const primary = root.querySelectorAll("input")[0];
  primary.checked = true;
  primary.dispatch("change");

  const priority = root.querySelectorAll("select")[0];
  priority.value = GUIDED_DEMO.hypotheses[0].competencyIds[0];
  priority.dispatch("change");

  assert.equal(button("Generate learning path").disabled, true);
  assert.equal(button("Confirm diagnosis").disabled, false);
  button("Confirm diagnosis").dispatch("click");

  assert.equal(workspace.getState().status, "diagnosis-confirmed");
  assert.equal(button("Generate learning path").disabled, false);
});
