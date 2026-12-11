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

const microModules = existsSync(new URL("micro-modules.json", root))
  ? await readJson("micro-modules.json")
  : null;

const moduleFiles = existsSync(new URL("backward-design-module.json", root))
  ? [await readJson("backward-design-module.json")]
  : [];

const systems = [];
for (const [file, dataUrl] of [["learning-system.json", "learning-system.json"], ["instructional-system.json", "instructional-system.json"]]) {
  if (existsSync(new URL(file, root))) systems.push({ ...(await readJson(file)), dataUrl });
}

const catalog = buildPublicCatalog({
  framework,
  resources,
  curriculum,
  moduleFiles,
  microModules,
  demo,
  systems,
  generatedAt: new Date().toISOString(),
});
await writeFile(
  new URL("./public-catalog.json", import.meta.url),
  `${JSON.stringify(catalog, null, 2)}\n`,
);
console.log(
  `Wrote peer/public-catalog.json: ${catalog.counts.modules} modules, ${catalog.counts.microModules} micro-modules (${catalog.counts.approvedMicroModules} approved, ${catalog.counts.pendingMicroModules} pending), ${catalog.counts.resources} resources (${catalog.counts.approvedResources} approved, ${catalog.counts.pendingResources} pending).`,
);
