import assert from "node:assert/strict";
import test from "node:test";
import {
  createGrowthCyclePersistence,
  exportGrowthCycleJson,
  exportGrowthCycleMarkdown,
  sanitizeGrowthCycle,
} from "../persistence.js";

class MemoryStorage {
  constructor() {
    this.values = new Map();
  }

  getItem(key) {
    return this.values.has(key) ? this.values.get(key) : null;
  }

  setItem(key, value) {
    this.values.set(key, String(value));
  }

  removeItem(key) {
    this.values.delete(key);
  }
}

const cycle = {
  id: "cycle-1",
  challenge: "Students understand grammar but rarely speak.",
  context: "De-identified group-class context.",
  evidenceSummary: "Selected-response accuracy was 86%; accurate free-writing use was 32%.",
  confirmedHypothesis: {
    statement: "Free writing lacks guided productive practice and scaffolding.",
    competencyIds: ["d06-instructional-design.scaffolding"],
  },
  learningAction: "Study participation structures for 30 minutes.",
  experiment: {
    changes: ["guided sentence-combining", "sentence frames"],
    metrics: ["speaking students", "wait time"],
  },
  secondEvidence: "16 of 28 students spoke using sentence frames.",
  reflection: {
    keep: ["guided sentence-combining"],
    adjust: ["fade sentence frames"],
    stop: ["cold-calling without rehearsal"],
    nextQuestion: "How can quieter students join whole-class sharing?",
  },
  frameworkVersion: "0.1.0",
  apiKey: "sk-secret-value",
  studentName: "Example Student",
  nested: {
    accessToken: "token-secret",
    schoolName: "Example School",
    safeNote: "Aggregate evidence only.",
  },
};

test("saving requires explicit confirmation", () => {
  const storage = new MemoryStorage();
  const persistence = createGrowthCyclePersistence({ storage });

  assert.deepEqual(persistence.save(cycle), {
    ok: false,
    reason: "Explicit confirmation is required before saving.",
  });
  assert.equal(persistence.load(), null);
});

test("confirmed save reloads the sanitized cycle", () => {
  const storage = new MemoryStorage();
  const persistence = createGrowthCyclePersistence({
    storage,
    now: () => new Date("2026-12-11T00:00:00.000Z"),
  });

  const result = persistence.save(cycle, { confirmed: true });

  assert.equal(result.ok, true);
  assert.equal(result.savedCycle.id, "cycle-1");
  assert.equal(result.savedCycle.savedAt, "2026-12-11T00:00:00.000Z");
  assert.deepEqual(persistence.load(), result.savedCycle);
  assert.equal(JSON.stringify([...storage.values.values()]).includes("sk-secret-value"), false);
  assert.equal(JSON.stringify([...storage.values.values()]).includes("Example Student"), false);
  assert.equal(JSON.stringify([...storage.values.values()]).includes("Example School"), false);
});

test("saving the same cycle replaces it and delete-all removes saved cycles", () => {
  const storage = new MemoryStorage();
  const persistence = createGrowthCyclePersistence({ storage });

  persistence.save(cycle, { confirmed: true });
  persistence.save({ ...cycle, challenge: "Updated challenge." }, { confirmed: true });
  persistence.save({ ...cycle, id: "cycle-2" }, { confirmed: true });

  assert.equal(persistence.list().length, 2);
  assert.equal(persistence.list()[0].challenge, "Updated challenge.");

  assert.deepEqual(persistence.deleteAll(), { ok: true, deletedCount: 2 });
  assert.equal(persistence.load(), null);
  assert.deepEqual(persistence.list(), []);
});

test("Markdown export is human-readable and excludes sensitive fields", () => {
  const markdown = exportGrowthCycleMarkdown(cycle);

  assert.match(markdown, /# Open Educator Web growth cycle/);
  assert.match(markdown, /## Challenge\n\nStudents understand grammar/);
  assert.match(markdown, /## Baseline evidence/);
  assert.match(markdown, /## Confirmed hypothesis/);
  assert.match(markdown, /## Learning action/);
  assert.match(markdown, /## Experiment/);
  assert.match(markdown, /## Second evidence/);
  assert.match(markdown, /## Reflection/);
  assert.equal(markdown.includes("sk-secret-value"), false);
  assert.equal(markdown.includes("Example Student"), false);
  assert.equal(markdown.includes("Example School"), false);
});

test("JSON export includes schema and framework versions without sensitive fields", () => {
  const exported = JSON.parse(exportGrowthCycleJson(cycle));

  assert.equal(exported.schemaVersion, "1.0.0");
  assert.equal(exported.frameworkVersion, "0.1.0");
  assert.equal(exported.cycle.id, "cycle-1");
  assert.equal(JSON.stringify(exported).includes("sk-secret-value"), false);
  assert.equal(JSON.stringify(exported).includes("token-secret"), false);
  assert.equal(JSON.stringify(exported).includes("Example Student"), false);
});

test("sanitizer strips identifier and credential fields recursively", () => {
  const sanitized = sanitizeGrowthCycle(cycle);

  assert.equal("apiKey" in sanitized, false);
  assert.equal("studentName" in sanitized, false);
  assert.deepEqual(sanitized.nested, { safeNote: "Aggregate evidence only." });
});
