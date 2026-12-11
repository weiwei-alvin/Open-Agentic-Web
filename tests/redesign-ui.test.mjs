import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), "utf8");

test("Modern Academic shell: tokens, fonts, grouped nav, editorial hero", async () => {
  const page = await read("index.html");
  for (const needle of [
    "design/system/tokens.css", "site.css", "Source+Serif+4", "Noto+Serif+TC",
    "Source+Sans+3", "Noto+Sans+TC", "IBM+Plex+Mono",
    "Better educators.", "Better learning.",
    "Empowering every educator to become a better educator.",
    "Explore the Academy", "Start your growth journey",
    'id="menuBtn"', 'aria-controls="siteNav"', "Explore", "Develop",
    "Connect &amp; Reflect", 'class="skip"',
  ]) assert.ok(page.includes(needle), needle);
  for (const area of ["academy", "knowledge", "library", "pathways", "studio",
    "assessment", "portfolio", "community", "assistant"])
    assert.ok(page.includes(`href="#${area}"`), area);
});

test("assistant rethemed to brand pine, no default blue remains", async () => {
  const css = await read("assistant.css");
  assert.doesNotMatch(css, /#2563eb/i);
  assert.match(css, /--ns-primary: #244d40/);
  const site = await read("site.css");
  assert.doesNotMatch(site, /#[0-9a-f]{6}/i, "site.css uses semantic tokens only");
  assert.match(site, /prefers-reduced-motion/);
  assert.match(site, /max-width:760px/);
});

test("existing functionality anchors preserved", async () => {
  const page = await read("index.html");
  for (const id of ["example-case-app", "workspace-tools", "knowledge-graph-explorer",
    "assistant-status", "agent-app", "course-finder", "diagnostic-quiz"])
    assert.ok(page.includes(`id="${id}"`), id);
  for (const slot of ["header", "chat", "agents", "settings"])
    assert.ok(page.includes(`data-ns-slot="${slot}"`), slot);
});

test("hero: editorial photo, exactly two primary actions, mission small", async () => {
  const page = await read("index.html");
  const hero = page.slice(page.indexOf('class="hero"'), page.indexOf('id="start"'));
  assert.match(hero, /id="hero-image"/);
  assert.match(page, /src="hero-image.js"/);
  const imageScript = await read("hero-image.js");
  const jpeg = imageScript.match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/);
  assert.ok(jpeg, "hero has a local JPEG payload");
  const bytes = Buffer.from(jpeg[1], "base64");
  assert.deepEqual([...bytes.subarray(0, 3)], [255, 216, 255]);
  assert.match(hero, /alt="A teacher reflecting/);
  assert.equal((hero.match(/class="btn/g) || []).length, 2, "only two hero actions");
  assert.match(hero, /href="#start">Start your growth journey/);
  assert.match(hero, /href="#academy">Explore the Academy/);
  assert.doesNotMatch(hero, /Try a Growth Cycle|example case|API key/i);
  const css = await read("site.css");
  assert.match(css, /scroll-padding-top:112px/);
  assert.match(css, /scroll-margin-top:112px/);
});

test("choose your starting point: four purposes, pain cards one layer down", async () => {
  const page = await read("index.html");
  for (const needle of ["Choose your starting point", "Solve a teaching problem", "解決教學問題",
    "Deepen professional knowledge", "深化教育專業", "Design better courses", "設計更好的課程",
    "Reflect and keep growing", "持續反思與成長", 'id="solve-panel" hidden',
    'aria-expanded="false" aria-controls="solve-panel"'])
    assert.ok(page.includes(needle), needle);
  const start = page.slice(page.indexOf('id="start"'), page.indexOf('id="case-of-week"'));
  assert.ok(start.indexOf('id="needs-entry"') > start.indexOf('id="solve-panel"'),
    "nine pain-point cards mount inside the solve panel");
  const { PURPOSES } = await import("../needs-entry.js");
  assert.deepEqual(PURPOSES.map((p) => p.id), ["solve", "deepen", "design", "reflect"]);
  assert.deepEqual(PURPOSES[0].targets, ["pathways", "assessment", "assistant"]);
  assert.ok(PURPOSES[1].targets.includes("find") && PURPOSES[1].targets.includes("diagnostic"));
});

test("growth cycle: branded eight-stage diagram in workspace", async () => {
  const page = await read("index.html");
  assert.ok(page.indexOf('id="growth-cycle"') > page.indexOf('id="pathways"'));
  assert.ok(page.indexOf('id="growth-cycle"') < page.indexOf('id="academy"'));
  const section = page.slice(page.indexOf('id="growth-cycle"'), page.indexOf('id="academy"'));
  for (const needle of [
    "Professional growth is a cycle, not a checklist.",
    "專業成長不是完成一系列課程，而是持續以證據改善教學。",
    'role="img"', 'aria-labelledby="cycle-svg-title cycle-svg-desc"',
    'href="#example-case">Try the example case',
    'href="#assistant">Start with your own evidence',
    "illustrative aggregate data",
  ]) assert.ok(section.includes(needle), needle);
  const stages = ["Diagnose", "Explore", "Understand", "Practice", "Apply", "Assess", "Reflect", "Share"];
  let last = -1;
  for (const stage of stages) {
    const at = section.indexOf(`<h3>${stage} `);
    assert.ok(at > last, `${stage} in order in text alternative list`);
    last = at;
  }
  assert.equal((section.match(/class="cycle-node[ "]/g) || []).length, 8);
  const css = await read("site.css");
  assert.match(css, /\.cycle-section\{background:var\(--oew-action\)/);
  assert.doesNotMatch(css, /#[0-9a-f]{6}/i, "semantic tokens only");
});

test("case of the week: data-driven, honest metrics, after starting points", async () => {
  const page = await read("index.html");
  assert.ok(page.indexOf('id="case-of-week"') > page.indexOf('id="start"'));
  assert.ok(page.indexOf('id="case-of-week"') < page.indexOf('id="about-view"'));
  assert.ok(page.includes('id="case-of-week-app"'));
  assert.ok(page.includes('src="case-of-week.js"'));
  const { CASES_OF_THE_WEEK, currentCase } = await import("../case-of-week.js");
  assert.equal(CASES_OF_THE_WEEK.length, 1, "only the real example case, none invented");
  const c = currentCase();
  assert.equal(c.number, "01");
  assert.equal(c.headline, "They know the grammar. But can they use it?");
  assert.deepEqual(c.metrics.map((m) => m.value), ["86%", "32%"]);
  assert.match(c.metrics[0].labelZh, /文法選擇題答對人數比例/);
  assert.match(c.metrics[1].labelZh, /自由寫作目標文法使用正確率/);
  assert.match(c.noteZh, /示意案例，兩項指標的分母不同/);
  assert.match(c.noteEn, /different denominators/);
  assert.equal(c.question, "What would you change in your next lesson?");
  assert.deepEqual(c.cta, { label: "Work through the case", href: "#example-case" });
  const css = await read("site.css");
  assert.match(css, /\.case-metric-value\{font-family:var\(--oew-font-display\)/);
});

test("navigation is three native disclosure groups and one direct assistant link", async () => {
  const page = await read("index.html");
  const nav = page.slice(page.indexOf('id="siteNav"'), page.indexOf('</nav>'));
  assert.equal((nav.match(/<details class="nav-group">/g) || []).length, 3);
  assert.equal((nav.match(/<summary>/g) || []).length, 3);
  assert.match(nav, /<a class="nav-assistant" href="#assistant">AI Assistant<\/a>/);
  for (const id of ["academy","knowledge","library","pathways","studio","assessment","portfolio","community"])
    assert.equal((nav.match(new RegExp('href="#'+id+'"','g')) || []).length, 1);
});
