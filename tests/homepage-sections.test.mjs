import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), "utf8");

test("lean homepage separates courses, growth model and philosophy", async () => {
  const page = await read("index.html");
  const home = page.slice(page.indexOf('id="home-view"'), page.indexOf('id="about-view"'));
  const order = ['class="hero"', 'id="continue"', 'id="start"', 'id="case-of-week"'];
  let last = -1;
  for (const needle of order) {
    const at = home.indexOf(needle);
    assert.ok(at > last, `${needle} in homepage order`);
    last = at;
  }
  for (const banned of ['id="featured"', 'id="growth-cycle"', 'id="about"', 'id="course-finder"', 'id="diagnostic-quiz"', 'id="example-case-app"',
    'id="knowledge-graph-explorer"', 'id="studio-app"', 'id="agent-app"', "教育學基礎"])
    assert.ok(!home.includes(banned), `${banned} not stacked on homepage`);
  const workspace = page.slice(page.indexOf('id="workspace-view"'));
  for (const id of ["pathways", "growth-cycle", "featured", "example-case", "academy", "find", "diagnostic",
    "course-reader", "knowledge", "studio", "portfolio", "assistant"])
    assert.ok(workspace.includes(`id="${id}"`), `${id} reachable in workspace`);
  assert.match(workspace, /href="#top">← Home/);
  const { routeForHash } = await import("../views.js");
  for (const hash of ["", "#top", "#start", "#case-of-week", "#continue"])
    assert.equal(routeForHash(hash), "home", hash);
  for (const [hash, page] of Object.entries({
    "#featured":"academy", "#growth-cycle":"pathways", "#academy":"academy", "#find":"academy",
    "#diagnostic":"diagnostic", "#example-case":"pathways", "#library":"library", "#assessment":"assessment",
    "#community":"community", "#studio":"studio", "#assistant":"assistant",
    "#course=backward-design-for-language-teachers":"course", "#portfolio-tools":"portfolio",
  })) assert.equal(routeForHash(hash), page, hash);
  assert.equal(routeForHash("#about"), "about");
  assert.equal(routeForHash("#philosophy"), "about");
});

test("06 continue your journey: real local records only, hidden for new visitors", async () => {
  const page = await read("index.html");
  const section = page.slice(page.indexOf('id="continue"'), page.indexOf('id="start"'));
  assert.match(section, /hidden>/);
  assert.match(section, /Welcome back, educator\./);
  assert.match(section, /繼續我的專業成長/);
  const { buildContinueJourney } = await import("../continue-journey.js");
  assert.deepEqual(buildContinueJourney({}), [], "new visitor sees no workbench");
  const cards = buildContinueJourney({
    courseProgress: {
      "backward-design-for-language-teachers": { done: ["outcomes"], updatedAt: "2026-12-11T00:00:00Z" },
    },
    studioDrafts: [{ id: "s1", title: "Past tense in a personal narrative", updatedAt: "2026-12-11T01:00:00Z" }],
    wizardDraft: { wizardStep: 2 },
    cycles: [],
  });
  assert.deepEqual(cards.map((c) => c.kind), ["course", "studio", "cycle"]);
  assert.equal(cards[0].title, "Backward Design for Language Teachers");
  assert.equal(cards[0].detail, "1 of 5 steps completed");
  assert.equal(cards[1].title, "Past tense in a personal narrative");
  assert.match(cards[2].detail, /step 3 of 5/);
  const saved = buildContinueJourney({
    cycles: [{ challenge: "Grammar in free writing", savedAt: "2026-12-10T00:00:00Z" }],
  });
  assert.equal(saved[0].href, "#portfolio");
  const finished = buildContinueJourney({
    courseProgress: {
      "backward-design-for-language-teachers": {
        done: ["outcomes", "concepts", "case", "practice", "reflection"],
      },
    },
  });
  assert.deepEqual(finished, [], "finished course is not 'continue learning'");
});

test("07 philosophy manifesto replaces why-this-exists", async () => {
  const page = await read("index.html");
  assert.ok(!page.includes("Why this exists"));
  const section = page.slice(page.indexOf('id="about"'), page.indexOf('id="workspace-view"'));
  for (const needle of ["Our belief", "Great teaching is never finished.",
    "Every educator deserves the opportunity to understand, experiment, reflect, and become better — regardless of their background or resources.",
    "Discover our philosophy", "Empowering every educator to become a better educator.",
    "nothing here ranks you"])
    assert.ok(section.includes(needle), needle);
  assert.match(section, /<details class="philosophy-more">/);
});

test("reconfiguration: quiz standalone, JSON advanced, AI settings collapsible", async () => {
  const page = await read("index.html");
  const academy = page.slice(page.indexOf('id="academy"'), page.indexOf('id="diagnostic"'));
  assert.ok(!academy.includes('id="diagnostic-quiz"'), "quiz not inside Academy");
  const diagnostic = page.slice(page.indexOf('id="diagnostic"'), page.indexOf('id="course-reader"'));
  assert.ok(diagnostic.includes('id="diagnostic-quiz"'));
  assert.match(page, /<details class="assistant-settings">\s*<summary>Assistant settings/);
  const integration = await read("workspace-integration.js");
  assert.match(integration, /element\("details", "advanced-check"\)/);
  assert.match(integration, /Advanced — check a structured diagnosis \(technical\)/);
  const { routeForNeed } = await import("../needs-entry.js");
  assert.equal(routeForNeed("not-sure").target, "diagnostic");
});

test("palette harmonised to creator proposal, AA pairs recorded", async () => {
  const tokens = await read("design/system/tokens.css");
  for (const hex of ["#244d40", "#f6f5ef", "#e5ebe2", "#b49a68", "#252c28"])
    assert.ok(tokens.includes(hex), hex);
  const css = await read("site.css");
  assert.doesNotMatch(css, /#[0-9a-f]{6}/i, "semantic tokens only");
  assert.match(css, /\.philosophy-headline\{font-size:var\(--oew-text-display\)/);
  assert.match(css, /\.journey-grid\{display:grid/);
});
