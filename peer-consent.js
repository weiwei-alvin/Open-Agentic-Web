const REQUEST_SCHEMA_VERSION = "peer-viewpoint-request.v1";

const SUMMARY_FIELDS = new Set([
  "challenge",
  "teachingSetting",
  "learnerContext",
  "aggregateEvidence",
  "confirmedHypothesis",
  "priorityCompetencyIds",
]);

const SENSITIVE_KEY_FRAGMENTS = [
  "apikey",
  "accesstoken",
  "authorization",
  "password",
  "secret",
  "teachername",
  "teacheremail",
  "teacherid",
  "studentname",
  "studentemail",
  "studentid",
  "schoolname",
  "schoolid",
  "classname",
  "classid",
  "rawevidence",
  "draft",
  "savedcycle",
  "recordpatch",
];

const IDENTIFIER_TEXT_PATTERNS = [
  /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i,
  /\bbearer\s+[A-Za-z0-9._~+/=-]{12,}\b/i,
  /\bsk-[A-Za-z0-9_-]{16,}\b/,
  /\bapi[_ -]?key\s*[:=]\s*\S+/i,
];

function normalizeKey(key) {
  return String(key).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function assertNoSensitiveFields(value, path = "input") {
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoSensitiveFields(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== "object") return;

  for (const [key, nested] of Object.entries(value)) {
    const normalized = normalizeKey(key);
    if (SENSITIVE_KEY_FRAGMENTS.some((fragment) => normalized.includes(fragment))) {
      throw new TypeError(`Sensitive field is not allowed in a peer payload: ${path}.${key}`);
    }
    assertNoSensitiveFields(nested, `${path}.${key}`);
  }
}

function assertNoIdentifierText(value, path = "input") {
  if (typeof value === "string") {
    if (IDENTIFIER_TEXT_PATTERNS.some((pattern) => pattern.test(value))) {
      throw new TypeError(`Identifier-like text is not allowed in a peer payload: ${path}`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoIdentifierText(item, `${path}[${index}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      assertNoIdentifierText(nested, `${path}.${key}`);
    }
  }
}

function requireText(value, field, maxLength) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new TypeError(`${field} must be a non-empty string.`);
  }
  const text = value.trim();
  if (text.length > maxLength) {
    throw new TypeError(`${field} must be at most ${maxLength} characters.`);
  }
  return text;
}

function validateDestination(destination) {
  const text = requireText(destination, "destination", 500);
  let url;
  try {
    url = new URL(text);
  } catch {
    throw new TypeError("destination must be a valid URL.");
  }

  const isLocalhost = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && isLocalhost)) {
    throw new TypeError("destination must use HTTPS, except for localhost development.");
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new TypeError("destination must not contain credentials, a query string, or a fragment.");
  }
  return url.toString();
}

function validateSummary(summary) {
  if (!summary || typeof summary !== "object" || Array.isArray(summary)) {
    throw new TypeError("summary must be an object.");
  }

  for (const key of Object.keys(summary)) {
    if (!SUMMARY_FIELDS.has(key)) {
      throw new TypeError(`Unexpected peer summary field: ${key}`);
    }
  }

  const validated = {
    challenge: requireText(summary.challenge, "summary.challenge", 2000),
    teachingSetting: requireText(summary.teachingSetting, "summary.teachingSetting", 32),
    learnerContext: requireText(summary.learnerContext, "summary.learnerContext", 1000),
    aggregateEvidence: requireText(summary.aggregateEvidence, "summary.aggregateEvidence", 3000),
  };

  if (!["group", "one-to-one"].includes(validated.teachingSetting)) {
    throw new TypeError('summary.teachingSetting must be "group" or "one-to-one".');
  }

  if (summary.confirmedHypothesis !== undefined) {
    validated.confirmedHypothesis = requireText(
      summary.confirmedHypothesis,
      "summary.confirmedHypothesis",
      2000,
    );
  }

  if (summary.priorityCompetencyIds !== undefined) {
    if (!Array.isArray(summary.priorityCompetencyIds) || summary.priorityCompetencyIds.length > 4) {
      throw new TypeError("summary.priorityCompetencyIds must be an array of at most four IDs.");
    }
    validated.priorityCompetencyIds = summary.priorityCompetencyIds.map((id, index) => {
      const text = requireText(id, `summary.priorityCompetencyIds[${index}]`, 100);
      if (!/^[a-z0-9]+(?:[._-][a-z0-9]+)*$/i.test(text)) {
        throw new TypeError(`summary.priorityCompetencyIds[${index}] is not a valid competency ID.`);
      }
      return text;
    });
  }

  return validated;
}

function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

export function buildPeerPayloadPreview(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("Peer payload input must be an object.");
  }

  assertNoSensitiveFields(input);
  assertNoIdentifierText(input);

  const destination = validateDestination(input.destination);
  const purpose = requireText(
    input.purpose ?? "Request an alternative diagnostic viewpoint and one practice from another teaching context.",
    "purpose",
    500,
  );
  const payload = deepFreeze({
    schemaVersion: REQUEST_SCHEMA_VERSION,
    summary: validateSummary(input.summary),
  });

  return deepFreeze({
    destination,
    purpose,
    payload,
    previewText: JSON.stringify(payload, null, 2),
  });
}

export function validatePeerResponse(response) {
  if (!response || typeof response !== "object" || Array.isArray(response)) {
    throw new TypeError("Peer response must be an object.");
  }
  assertNoSensitiveFields(response, "response");

  const allowed = new Set(["kind", "alternativeViewpoint", "practice"]);
  for (const key of Object.keys(response)) {
    if (!allowed.has(key)) {
      throw new TypeError(`Unexpected peer response field is not allowed: ${key}`);
    }
  }
  if (response.kind !== "alternative-viewpoint") {
    throw new TypeError('Peer response kind must be "alternative-viewpoint".');
  }
  if (!response.practice || typeof response.practice !== "object" || Array.isArray(response.practice)) {
    throw new TypeError("Peer response practice must be an object.");
  }

  const practiceAllowed = new Set(["title", "description", "context"]);
  for (const key of Object.keys(response.practice)) {
    if (!practiceAllowed.has(key)) {
      throw new TypeError(`Unexpected peer practice field is not allowed: ${key}`);
    }
  }

  return deepFreeze({
    kind: "alternative-viewpoint",
    alternativeViewpoint: requireText(response.alternativeViewpoint, "alternativeViewpoint", 3000),
    practice: {
      title: requireText(response.practice.title, "practice.title", 200),
      description: requireText(response.practice.description, "practice.description", 3000),
      context: requireText(response.practice.context, "practice.context", 1000),
    },
  });
}

export function applyPeerDecision(response, decision, editedViewpoint) {
  const validated = validatePeerResponse(response);

  if (decision === "ignore") {
    return deepFreeze({
      status: "ignored",
      viewpoint: null,
      practice: null,
      modifiesRecord: false,
      replacesConfirmedDiagnosis: false,
    });
  }
  if (decision === "accept") {
    return deepFreeze({
      status: "accepted",
      viewpoint: validated.alternativeViewpoint,
      practice: validated.practice,
      modifiesRecord: false,
      replacesConfirmedDiagnosis: false,
    });
  }
  if (decision === "edit") {
    return deepFreeze({
      status: "edited",
      viewpoint: requireText(editedViewpoint, "editedViewpoint", 3000),
      practice: validated.practice,
      modifiesRecord: false,
      replacesConfirmedDiagnosis: false,
    });
  }
  throw new TypeError('decision must be "accept", "edit", or "ignore".');
}

export class PeerCallSession {
  #preview;
  #consentedPreviewText = null;

  constructor(preview) {
    if (!preview?.destination || !preview?.purpose || !preview?.payload || !preview?.previewText) {
      throw new TypeError("PeerCallSession requires a payload preview.");
    }
    if (preview.previewText !== JSON.stringify(preview.payload, null, 2)) {
      throw new TypeError("Peer payload preview text does not match the exact payload.");
    }
    this.#preview = preview;
  }

  grantConsent() {
    this.#consentedPreviewText = this.#preview.previewText;
    return deepFreeze({
      destination: this.#preview.destination,
      purpose: this.#preview.purpose,
      previewText: this.#preview.previewText,
      oneTime: true,
    });
  }

  async execute(send, { draft } = {}) {
    if (this.#consentedPreviewText !== this.#preview.previewText) {
      throw new Error("Fresh teacher consent is required for this exact peer payload.");
    }

    // Consume consent before the attempt so retries and later calls need a new preview/consent.
    this.#consentedPreviewText = null;

    try {
      const response = validatePeerResponse(await send(this.#preview.payload));
      return deepFreeze({ ok: true, response, draft });
    } catch (error) {
      return deepFreeze({
        ok: false,
        error: `Peer viewpoint unavailable: ${error instanceof Error ? error.message : String(error)}`,
        nextStep: "Your draft is preserved. Try again later with a new consent preview, or continue without the peer viewpoint.",
        draft,
      });
    }
  }
}
