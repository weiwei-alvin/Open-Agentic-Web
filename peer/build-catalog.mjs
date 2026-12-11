#!/usr/bin/env node
// Rebuild peer/public-catalog.json from the main site's public JSON files.
// Run from the repository root: node peer/build-catalog.mjs
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { buildPublicCatalog } from "./catalog.js";

const root = new URL("../", import.meta.url);
async function readJson(name) {
  return JSON.parse(await readFile(new URL(name, root), "utf8"));
}

const framework = await readJson("competency-framework.json");
const resources = await readJson("resources.json");
const demo = existsSync(new URL("demo-growth-cycle.json", root))
  ? await readJson("demo-growth-cycle.json")
  : null;
// Curriculum/module hook: included automatically once curriculum-map.json exists.
const curriculum = existsSync(new URL("curriculum-map.json", root))
  ? await readJson("curriculum-map.json")
  : null;

const moduleFiles = existsSync(new URL("backward-design-module.json", root))
  ? [await readJson("backward-design-module.json")]
  : [];

const catalog = buildPublicCatalog({
  framework,
  resources,
  curriculum,
  moduleFiles,
  demo,
  generatedAt: new Date().toISOString(),
});
await writeFile(
  new URL("./public-catalog.json", import.meta.url),
  `${JSON.stringify(catalog, null, 2)}\n`,
);
console.log(
  `Wrote peer/public-catalog.json: ${catalog.counts.modules} modules, ${catalog.counts.resources} resources (${catalog.counts.approvedResources} approved, ${catalog.counts.pendingResources} pending).`,
);
