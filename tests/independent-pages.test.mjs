import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { mountViews, routeForHash, HOME_IDS, WORKSPACE_IDS } from "../views.js";

// Current model: one editorial home view and one workspace view. Tools live
// as anchors inside the workspace, so a deep link must reveal the workspace
// and only the workspace — never both views at once.
const legacyAliases = new Set(["library", "assessment", "community", "portfolio-tools"]);

test("home and workspace views mount once and router exposes only the selected view", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  assert.equal(html.match(/id="home-view"/g)?.length, 1);
  assert.equal(html.match(/id="workspace-view"/g)?.length, 1);
  assert.match(html, /id="workspace-view" hidden/);

  for (const id of WORKSPACE_IDS) {
    if (legacyAliases.has(id)) continue;
    assert.equal(html.match(new RegExp(`id="${id}"`, "g"))?.length, 1, `#${id} must exist once`);
  }

  const home = { hidden: false };
  const workspace = { hidden: true };
  const doc = {
    querySelector: (sel) => ({ "#home-view": home, "#workspace-view": workspace }[sel] || null),
    body: { dataset: {} },
    getElementById: () => null,
  };
  const handlers = {};
  const win = {
    location: { hash: "" },
    addEventListener: (event, fn) => (handlers[event] = fn),
    scrollTo() {},
  };
  mountViews(doc, win);
  assert.equal(home.hidden, false);
  assert.equal(workspace.hidden, true);
  assert.equal(doc.body.dataset.view, "home");

  function select(hash, expected) {
    win.location.hash = hash;
    handlers.hashchange();
    assert.equal(doc.body.dataset.view, expected, hash);
    assert.equal(home.hidden, expected !== "home", hash);
    assert.equal(workspace.hidden, expected !== "workspace", hash);
  }

  for (const id of WORKSPACE_IDS) select(`#${id}`, "workspace");
  for (const id of HOME_IDS) if (id) select(`#${id}`, "home");
  select("#course=backward-design-for-language-teachers", "workspace");
  select("#example-case", "workspace");
  select("#top", "home");
  select("#not-a-section", "home");
  select("#%", "home");

  assert.equal(routeForHash("#constructor"), "home");
  assert.equal(routeForHash("#%"), "home");
  assert.equal(routeForHash(""), "home");
});
