// Isolated contract logic for live BYOK diagnosis.
//
// This module intentionally has no DOM, storage, network, or runtime imports.
// The structured workspace can wire it in after Issue #2 without coupling the
// validation and failure-state rules to a particular interface.

const HYPOTHESIS_FIELDS = new Set([
  "id",
  "statement",
  "supportingEvidence",
  "opposingEvidence",
  "missingInformation",
  "testMethod",
  "competencyIds",
  "resourceIds",
  "citationIds",
  "confidence",
]);

const REQUIRED_HYPOTHESIS_FIELDS = [
  "statement",
  "supportingEvidence",
  "opposingEvidence",
  "missingInformation",
  "testMethod",
  "competencyIds",
];

const QUALITATIVE_CONFIDENCE = new Set(["low", "medium", "high"]);
const SECRET_KEY_PATTERN =
  /^(api[-_]?key|access[-_]?token|authorization|bearer|credential|password|secret|token)$/i;

const FAILURE_DETAILS = {
  "missing-api-key": {
    message: "Add your own API key before starting a live diagnosis.",
    nextStep: "Open AI model settings, add a key for this browser session, and try again.",
    retryable: true,
  },
  "invalid-api-key": {
    message: "The selected provider rejected the API key.",
    nextStep: "Check the key, provider, and model settings, then try again.",
    retryable: true,
  },
  "connection-failure": {
    message: "The live diagnosis could not reach the selected model provider.",
    nextStep: "Check the connection and provider CORS support, then retry without re-entering the draft.",
    retryable: true,
  },
  "insufficient-evidence": {
    message: "There is not enough baseline evidence to form a responsible diagnosis.",
    nextStep: "Add de-identified aggregate evidence, then request a diagnosis again.",
    retryable: true,
  },
  "invalid-model-output": {
    message: "The model returned a diagnosis that did not pass structured validation.",
    nextStep: "Retry the diagnosis; the invalid output was not added to the growth cycle.",
    retryable: true,
  },
};

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function clone(value) {
  return value === undefined ? undefined : structuredClone(value);
}

function addError(errors, code, path, message) {
  errors.push({ code, path, message });
}

function validateStringArray(value, path, errors, { requireNonEmpty = true } = {}) {
  if (!Array.isArray(value)) {
    addError(errors, "invalid-field", path, `${path} must be an array of strings.`);
    return false;
  }
  if (requireNonEmpty && value.length === 0) {
    addError(errors, "missing-field", path, `${path} must not be empty.`);
    return false;
  }
  let valid = true;
  value.forEach((item, index) => {
    if (typeof item !== "string" || item.trim() === "") {
      addError(
        errors,
        "invalid-field",
        `${path}[${index}]`,
        `${path}[${index}] must be a non-empty string.`,
      );
      valid = false;
    }
  });
  return valid;
}

function validateApprovedIds(value, path, approvedIds, code, label, errors) {
  if (!validateStringArray(value, path, errors, { requireNonEmpty: path.endsWith("competencyIds") })) {
    return;
  }
  const approved = new Set(approvedIds ?? []);
  value.forEach((id, index) => {
    if (!approved.has(id)) {
      addError(errors, code, `${path}[${index}]`, `${label} ID is not approved: ${id}`);
    }
  });
}

function validateConfidence(value, path, errors) {
  if (value === undefined) return;
  if (
    typeof value === "number" ||
    (typeof value === "string" && /(?:\d+(?:\.\d+)?\s*%|\bpercent(?:age)?\b)/i.test(value))
  ) {
    addError(
      errors,
      "percentage-confidence",
      path,
      "Confidence must be qualitative (low, medium, or high), not numeric or percentage-based.",
    );
    return;
  }
  if (typeof value !== "string" || !QUALITATIVE_CONFIDENCE.has(value.toLowerCase())) {
    addError(
      errors,
      "invalid-field",
      path,
      "Confidence must be one of: low, medium, high.",
    );
  }
}

/**
 * Extract competency IDs from the public framework document.
 *
 * @param {{domains?: Array<{competencies?: Array<{id?: string}>}>}} framework
 * @returns {string[]}
 */
export function extractCompetencyIds(framework) {
  if (!isPlainObject(framework) || !Array.isArray(framework.domains)) return [];
  return framework.domains.flatMap((domain) =>
    Array.isArray(domain?.competencies)
      ? domain.competencies.map((competency) => competency?.id).filter(Boolean)
      : [],
  );
}

/**
 * Validate model-produced diagnosis output before it can enter teacher state.
 *
 * @param {object|string} input Diagnosis object or JSON text.
 * @param {{competencyIds?: string[], resourceIds?: string[], citationIds?: string[]}} approved
 * @returns {{ok: boolean, errors: Array<{code: string, path: string, message: string}>, value: object|null}}
 */
export function validateDiagnosisOutput(input, approved = {}) {
  const errors = [];
  let diagnosis = input;

  if (typeof input === "string") {
    try {
      diagnosis = JSON.parse(input);
    } catch {
      return {
        ok: false,
        errors: [
          {
            code: "malformed-output",
            path: "$",
            message: "Diagnosis output is not valid JSON.",
          },
        ],
        value: null,
      };
    }
  }

  if (!isPlainObject(diagnosis)) {
    return {
      ok: false,
      errors: [
        {
          code: "malformed-output",
          path: "$",
          message: "Diagnosis output must be an object.",
        },
      ],
      value: null,
    };
  }

  for (const field of Object.keys(diagnosis)) {
    if (field !== "hypotheses") {
      addError(errors, "unknown-field", field, `Unknown diagnosis field: ${field}`);
    }
  }

  if (!Array.isArray(diagnosis.hypotheses)) {
    addError(
      errors,
      "missing-field",
      "hypotheses",
      "Diagnosis must contain a hypotheses array.",
    );
    return { ok: false, errors, value: null };
  }

  if (diagnosis.hypotheses.length === 0) {
    addError(
      errors,
      "missing-field",
      "hypotheses",
      "Diagnosis must contain at least one hypothesis.",
    );
  }
  if (diagnosis.hypotheses.length > 3) {
    addError(
      errors,
      "too-many-hypotheses",
      "hypotheses",
      "Diagnosis must contain no more than three hypotheses.",
    );
  }

  const seenIds = new Set();
  diagnosis.hypotheses.forEach((hypothesis, index) => {
    const base = `hypotheses[${index}]`;
    if (!isPlainObject(hypothesis)) {
      addError(errors, "malformed-output", base, `${base} must be an object.`);
      return;
    }

    for (const field of Object.keys(hypothesis)) {
      if (!HYPOTHESIS_FIELDS.has(field)) {
        addError(
          errors,
          "unknown-field",
          `${base}.${field}`,
          `Unknown hypothesis field: ${field}`,
        );
      }
    }

    for (const field of REQUIRED_HYPOTHESIS_FIELDS) {
      if (!(field in hypothesis)) {
        addError(
          errors,
          "missing-field",
          `${base}.${field}`,
          `${base}.${field} is required.`,
        );
      }
    }

    if (hypothesis.id !== undefined) {
      if (typeof hypothesis.id !== "string" || hypothesis.id.trim() === "") {
        addError(errors, "invalid-field", `${base}.id`, "Hypothesis ID must be a non-empty string.");
      } else if (seenIds.has(hypothesis.id)) {
        addError(errors, "duplicate-id", `${base}.id`, `Duplicate hypothesis ID: ${hypothesis.id}`);
      } else {
        seenIds.add(hypothesis.id);
      }
    }

    if (
      "statement" in hypothesis &&
      (typeof hypothesis.statement !== "string" || hypothesis.statement.trim() === "")
    ) {
      addError(
        errors,
        "missing-field",
        `${base}.statement`,
        "Hypothesis statement must be a non-empty string.",
      );
    }

    if ("supportingEvidence" in hypothesis) {
      validateStringArray(
        hypothesis.supportingEvidence,
        `${base}.supportingEvidence`,
        errors,
      );
    }
    if ("opposingEvidence" in hypothesis) {
      // The field is required so absence of counter-evidence is explicit;
      // an empty array is a truthful value, unlike omitting the field.
      validateStringArray(hypothesis.opposingEvidence, `${base}.opposingEvidence`, errors, {
        requireNonEmpty: false,
      });
    }
    if ("missingInformation" in hypothesis) {
      validateStringArray(
        hypothesis.missingInformation,
        `${base}.missingInformation`,
        errors,
      );
    }
    if (
      "testMethod" in hypothesis &&
      (typeof hypothesis.testMethod !== "string" || hypothesis.testMethod.trim() === "")
    ) {
      addError(
        errors,
        "missing-field",
        `${base}.testMethod`,
        "Hypothesis test method must be a non-empty string.",
      );
    }

    if ("competencyIds" in hypothesis) {
      validateApprovedIds(
        hypothesis.competencyIds,
        `${base}.competencyIds`,
        approved.competencyIds,
        "unknown-competency-id",
        "Competency",
        errors,
      );
    }
    if ("resourceIds" in hypothesis) {
      validateApprovedIds(
        hypothesis.resourceIds,
        `${base}.resourceIds`,
        approved.resourceIds,
        "unknown-resource-id",
        "Resource",
        errors,
      );
    }
    if ("citationIds" in hypothesis) {
      validateApprovedIds(
        hypothesis.citationIds,
        `${base}.citationIds`,
        approved.citationIds,
        "unknown-citation-id",
        "Citation",
        errors,
      );
    }

    validateConfidence(hypothesis.confidence, `${base}.confidence`, errors);
  });

  return {
    ok: errors.length === 0,
    errors,
    value: errors.length === 0 ? clone(diagnosis) : null,
  };
}

/**
 * Create the blank live-mode state. Guided demo state is deliberately separate.
 */
export function createLiveDiagnosisState(draft) {
  return {
    mode: "live-byok",
    status: "idle",
    draft: clone(draft ?? { challenge: "", context: "", evidenceSummary: "" }),
    diagnosis: null,
    error: null,
  };
}

/**
 * Create a failure state that preserves the teacher's draft.
 */
export function createDiagnosisFailureState(kind, draft) {
  const detail = FAILURE_DETAILS[kind] ?? FAILURE_DETAILS["connection-failure"];
  const code = FAILURE_DETAILS[kind] ? kind : "connection-failure";
  return {
    mode: "live-byok",
    status: "error",
    draft: clone(draft ?? { challenge: "", context: "", evidenceSummary: "" }),
    diagnosis: null,
    error: { code, ...detail },
  };
}

/**
 * Map common provider and input failures to stable diagnosis failure codes.
 */
export function classifyDiagnosisFailure(input) {
  if (isPlainObject(input) && "apiKey" in input && !String(input.apiKey ?? "").trim()) {
    return "missing-api-key";
  }
  const code = input?.code;
  if (typeof code === "string" && FAILURE_DETAILS[code]) return code;

  const status = Number(input?.status ?? input?.statusCode);
  if (status === 401 || status === 403) return "invalid-api-key";

  const message = String(input?.message ?? input ?? "").toLowerCase();
  if (message.includes("insufficient evidence")) return "insufficient-evidence";
  if (
    message.includes("invalid api key") ||
    message.includes("incorrect api key") ||
    message.includes("unauthorized")
  ) {
    return "invalid-api-key";
  }
  if (
    input instanceof TypeError ||
    message.includes("failed to fetch") ||
    message.includes("network") ||
    message.includes("cors")
  ) {
    return "connection-failure";
  }
  return "connection-failure";
}

function sanitizeValue(value, apiKey) {
  if (typeof value === "string") {
    return apiKey ? value.split(apiKey).join("[redacted]") : value;
  }
  if (Array.isArray(value)) return value.map((item) => sanitizeValue(item, apiKey));
  if (!isPlainObject(value)) return value;

  const sanitized = {};
  for (const [key, item] of Object.entries(value)) {
    if (SECRET_KEY_PATTERN.test(key)) continue;
    sanitized[key] = sanitizeValue(item, apiKey);
  }
  return sanitized;
}

function sanitizeUrl(value, apiKey) {
  if (typeof value !== "string") return value;
  try {
    const url = new URL(value);
    for (const key of [...url.searchParams.keys()]) {
      if (SECRET_KEY_PATTERN.test(key) || url.searchParams.get(key) === apiKey) {
        url.searchParams.delete(key);
      }
    }
    return apiKey ? url.toString().split(apiKey).join("[redacted]") : url.toString();
  } catch {
    return sanitizeValue(value, apiKey);
  }
}

/**
 * Remove a session API key from artifacts that may be saved or shared.
 * Secret-shaped fields are removed even when the exact key is unavailable.
 */
export function sanitizeDiagnosisArtifacts(artifacts, apiKey = "") {
  const source = isPlainObject(artifacts) ? artifacts : {};
  return {
    record: sanitizeValue(source.record, apiKey),
    exportData: sanitizeValue(source.exportData, apiKey),
    url: sanitizeUrl(source.url, apiKey),
    log: sanitizeValue(source.log, apiKey),
    peerPayload: sanitizeValue(source.peerPayload, apiKey),
  };
}
