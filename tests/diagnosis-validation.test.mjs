import assert from "node:assert/strict";
import test from "node:test";
import {
  classifyDiagnosisFailure,
  createDiagnosisFailureState,
  createLiveDiagnosisState,
  extractCompetencyIds,
  sanitizeDiagnosisArtifacts,
  validateDiagnosisOutput,
} from "../diagnosis-validation.js";

const competencyIds = [
  "d10-assessment-and-feedback.assessment-alignment",
  "d02-second-language-acquisition.declarative-procedural-knowledge",
];
const resourceIds = ["resource-backward-design-1"];
const citationIds = ["citation-approved-1"];

function validDiagnosis() {
  return {
    hypotheses: [
      {
        id: "hypothesis-1",
        statement: "Practice stops at recognition before productive writing.",
        supportingEvidence: ["Accurate target-grammar use in free writing was 32%."],
        opposingEvidence: ["Students spoke more during pair work."],
        missingInformation: ["Student safety feedback"],
        testMethod: "Add guided sentence-combining and compare accurate use using the same measure.",
        competencyIds: ["d10-assessment-and-feedback.assessment-alignment"],
        resourceIds: ["resource-backward-design-1"],
        citationIds: ["citation-approved-1"],
        confidence: "medium",
      },
    ],
  };
}

test("accepts a structured diagnosis with approved IDs and qualitative confidence", () => {
  const result = validateDiagnosisOutput(validDiagnosis(), {
    competencyIds,
    resourceIds,
    citationIds,
  });

  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
  assert.equal(result.value.hypotheses[0].id, "hypothesis-1");
});

test("accepts JSON text from a model but rejects malformed JSON", () => {
  assert.equal(
    validateDiagnosisOutput(JSON.stringify(validDiagnosis()), {
      competencyIds,
      resourceIds,
      citationIds,
    }).ok,
    true,
  );

  const malformed = validateDiagnosisOutput("{not json", { competencyIds });
  assert.equal(malformed.ok, false);
  assert.equal(malformed.errors[0].code, "malformed-output");
});

test("rejects more than three hypotheses and missing required fields", () => {
  const diagnosis = validDiagnosis();
  diagnosis.hypotheses = [1, 2, 3, 4].map((number) => ({
    ...diagnosis.hypotheses[0],
    id: `hypothesis-${number}`,
  }));
  delete diagnosis.hypotheses[0].opposingEvidence;
  diagnosis.hypotheses[1].missingInformation = [];
  diagnosis.hypotheses[2].testMethod = "";

  const result = validateDiagnosisOutput(diagnosis, {
    competencyIds,
    resourceIds,
    citationIds,
  });
  const codes = result.errors.map((error) => error.code);

  assert.equal(result.ok, false);
  assert.ok(codes.includes("too-many-hypotheses"));
  assert.ok(codes.includes("missing-field"));
});

test("rejects unknown competency, resource, and citation IDs", () => {
  const diagnosis = validDiagnosis();
  diagnosis.hypotheses[0].competencyIds = ["invented.competency"];
  diagnosis.hypotheses[0].resourceIds = ["invented-resource"];
  diagnosis.hypotheses[0].citationIds = ["invented-citation"];

  const result = validateDiagnosisOutput(diagnosis, {
    competencyIds,
    resourceIds,
    citationIds,
  });
  const codes = result.errors.map((error) => error.code);

  assert.equal(result.ok, false);
  assert.ok(codes.includes("unknown-competency-id"));
  assert.ok(codes.includes("unknown-resource-id"));
  assert.ok(codes.includes("unknown-citation-id"));
});

test("rejects percentage or numeric confidence and unapproved citation fields", () => {
  for (const confidence of [0.8, "80%", "80 percent"]) {
    const diagnosis = validDiagnosis();
    diagnosis.hypotheses[0].confidence = confidence;
    const result = validateDiagnosisOutput(diagnosis, {
      competencyIds,
      resourceIds,
      citationIds,
    });
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.code === "percentage-confidence"));
  }

  const diagnosis = validDiagnosis();
  diagnosis.hypotheses[0].citations = ["A study the model invented"];
  const result = validateDiagnosisOutput(diagnosis, {
    competencyIds,
    resourceIds,
    citationIds,
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.code === "unknown-field"));
});

test("extracts competency IDs from the public framework shape", () => {
  assert.deepEqual(
    extractCompetencyIds({
      domains: [
        { competencies: [{ id: "a.one" }, { id: "a.two" }] },
        { competencies: [{ id: "b.one" }] },
      ],
    }),
    ["a.one", "a.two", "b.one"],
  );
});

test("live BYOK state starts blank and distinct from guided demo", () => {
  const state = createLiveDiagnosisState();

  assert.equal(state.mode, "live-byok");
  assert.equal(state.status, "idle");
  assert.deepEqual(state.draft, {
    challenge: "",
    context: "",
    evidenceSummary: "",
  });
  assert.equal(state.diagnosis, null);
});

test("failure states preserve the draft and explain the next step", () => {
  const draft = {
    challenge: "Students understand grammar but rarely speak.",
    context: "Group class",
    evidenceSummary: "Accurate target-grammar use in free writing was 32%.",
  };

  for (const kind of [
    "missing-api-key",
    "invalid-api-key",
    "connection-failure",
    "insufficient-evidence",
    "invalid-model-output",
  ]) {
    const state = createDiagnosisFailureState(kind, draft);
    assert.equal(state.mode, "live-byok");
    assert.equal(state.status, "error");
    assert.deepEqual(state.draft, draft);
    assert.notEqual(state.draft, draft);
    assert.equal(state.error.code, kind);
    assert.ok(state.error.message.length > 0);
    assert.ok(state.error.nextStep.length > 0);
  }
});

test("classifies common BYOK failures without exposing credentials", () => {
  assert.equal(classifyDiagnosisFailure({ apiKey: "" }), "missing-api-key");
  assert.equal(classifyDiagnosisFailure({ status: 401 }), "invalid-api-key");
  assert.equal(classifyDiagnosisFailure({ status: 403 }), "invalid-api-key");
  assert.equal(
    classifyDiagnosisFailure(new TypeError("Failed to fetch")),
    "connection-failure",
  );
  assert.equal(
    classifyDiagnosisFailure({ code: "insufficient-evidence" }),
    "insufficient-evidence",
  );
});

test("sanitizes API keys from records, exports, URLs, logs, and peer payloads", () => {
  const apiKey = "sk-test-secret-value";
  const artifacts = sanitizeDiagnosisArtifacts(
    {
      record: { challenge: "Keep this", apiKey, nested: { note: `key=${apiKey}` } },
      exportData: { diagnosis: "Keep this too", authorization: `Bearer ${apiKey}` },
      url: `https://example.test/cycle?api_key=${apiKey}&mode=live`,
      log: `request failed for ${apiKey}`,
      peerPayload: { summary: "De-identified summary", token: apiKey },
    },
    apiKey,
  );

  const serialized = JSON.stringify(artifacts);
  assert.equal(serialized.includes(apiKey), false);
  assert.equal(artifacts.record.challenge, "Keep this");
  assert.equal(artifacts.exportData.diagnosis, "Keep this too");
  assert.equal(artifacts.url, "https://example.test/cycle?mode=live");
  assert.equal(artifacts.peerPayload.summary, "De-identified summary");
});
