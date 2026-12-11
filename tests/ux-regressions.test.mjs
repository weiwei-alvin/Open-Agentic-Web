import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { formatReference, normaliseCourse } from "../course-reader.js";

test("reader formats featured course citations without object or undefined placeholders", async () => {
  const raw = JSON.parse(await readFile(new URL("../backward-design-module.json", import.meta.url), "utf8"));
  const refs = normaliseCourse(raw).references.map(formatReference);
  assert.equal(refs.length, 3);
  assert.match(refs[0], /Wiggins/);
  assert.match(refs[1], /UC San Diego/);
  assert.match(refs[2], /Cambridge/);
  assert.ok(refs.every(ref => ref && !/undefined|\[object Object\]/.test(ref)));
  assert.equal(formatReference({ title: "A title", publisher: "A publisher" }), "A title — A publisher");
  assert.equal(formatReference({ title: "A title" }), "A title");
});

test("returning homepage ignores untouched wizard and tolerates malformed deep links", async () => {
  const { buildContinueJourney } = await import("../continue-journey.js");
  const { routeForHash } = await import("../views.js");
  assert.deepEqual(buildContinueJourney({ wizardDraft: { wizardStep: 0 } }), []);
  assert.equal(buildContinueJourney({wizardDraft:{wizardStep: 1}})[0].href, "#example-case");
  assert.equal(routeForHash("#%"), "home");
});
