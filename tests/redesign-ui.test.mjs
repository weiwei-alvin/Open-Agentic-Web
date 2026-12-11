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
    "Explore the Academy", "Try a Growth Cycle",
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
  assert.match(css, /--ns-primary: #214b40/);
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
