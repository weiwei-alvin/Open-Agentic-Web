import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { mountViews, routeForHash } from "../views.js";

const routes = ["pathways","academy","knowledge","library","studio","assessment","community","portfolio","assistant","diagnostic","course"];
test("all workspace pages mount once and router exposes only the selected page", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const declared = [...html.matchAll(/data-workspace-page="([^"]+)" hidden/g)].map(m => m[1]);
  assert.deepEqual([...declared].sort(), [...routes].sort());
  const pages = declared.map(workspacePage => ({ hidden: true, dataset: { workspacePage } }));
  const home = {}, about = {}, workspace = { querySelectorAll: () => pages }, pageName = {};
  const nodes = { "#home-view": home, "#about-view": about, "#workspace-view": workspace, "#workspace-page-name": pageName };
  const doc = { querySelector: id => nodes[id], body: { dataset: {} }, title: "Home", getElementById: () => null };
  const handlers = {};
  const win = { location: { hash: "" }, addEventListener: (event, fn) => handlers[event]=fn, scrollTo() {} };
  mountViews(doc, win);
  assert.equal(home.hidden, false);
  assert.equal(workspace.hidden, true);
  function select(hash, expected) {
    win.location.hash = hash;
    handlers.hashchange();
    assert.equal(doc.body.dataset.page, expected);
    assert.deepEqual(pages.filter(p => !p.hidden).map(p=>p.dataset.workspacePage), routes.includes(expected) ? [expected] : []);
    assert.equal(home.hidden, expected !== "home");
    assert.equal(workspace.hidden, !routes.includes(expected));
    assert.equal(about.hidden, expected !== "about");
  }
  for (const route of routes.filter(r=>r!=="course")) select("#"+route, route);
  for (const [hash, page] of Object.entries({ "#course=backward-design-for-language-teachers":"course","#example-case":"pathways","#growth-cycle":"pathways","#featured":"academy","#find":"academy","#portfolio-tools":"portfolio","#about":"about","#top":"home" })) select(hash,page);
  assert.equal(routeForHash("#constructor"), "home");
  assert.equal(routeForHash("#%"), "home");
});
