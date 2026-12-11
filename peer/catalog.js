// Public, structured educational-resource discovery for the peer site.
// Only public metadata lives here: no teacher drafts, saved cycles, raw
// evidence, identities, or credentials are ever part of the catalog.

export const PEER_CONTRACT = Object.freeze({
  schemaVersion: "peer-viewpoint-request.v1",
  responseKind: "alternative-viewpoint",
  purpose:
    "Request an alternative diagnostic viewpoint and one practice from another teaching context.",
  consent:
    "The calling site must show the exact destination, purpose, and de-identified payload and obtain fresh teacher consent for each call.",
  acceptedSummaryFields: [
    "challenge",
    "teachingSetting",
    "learnerContext",
    "aggregateEvidence",
    "confirmedHypothesis",
    "priorityCompetencyIds",
  ],
  excludedData: [
    "API keys or credentials",
    "raw classroom evidence",
    "teacher or student identity",
    "school or class identifiers",
    "drafts or saved growth cycles",
  ],
  responseLimits: [
    "Exactly one alternative viewpoint",
    "Exactly one contextual practice",
    "Cannot modify a teacher record",
    "Cannot replace a confirmed diagnosis",
    "Teacher may accept, edit, or ignore the viewpoint",
  ],
});

export function buildPublicCatalog({ framework, resources, curriculum = null, moduleFiles = [], microModules = null, demo = null, systems = [], generatedAt }) {
  const frameworkEntry = {
    kind: "competency-framework",
    id: framework.id,
    title: framework.title,
    version: framework.version,
    domainCount: framework.domains.length,
    competencyCount: framework.domains.reduce((sum, d) => sum + d.competencies.length, 0),
    domains: framework.domains.map((d) => ({
      code: d.code,
      id: d.id,
      name: d.name,
      nameEn: d.nameEn,
      competencyIds: d.competencies.map((c) => c.id),
    })),
    source: {
      publisher: "Open Educator Web",
      url: "https://open-educator-web.pages.dev/competency-framework.json",
      provenance: framework.researchStatus,
    },
    license: {
      status: "oew-original",
      name: "CC BY 4.0",
      note: "Public descriptors are original OEW wording; unlicensed external framework descriptors are excluded.",
    },
  };

  const resourceEntries = (resources.resources || []).map((r) => ({
    kind: "learning-resource",
    id: r.id,
    title: r.title,
    domainId: r.domainId,
    competencyIds: r.competencyIds,
    estimatedMinutes: r.estimatedMinutes,
    costStatus: r.costStatus,
    approvalStatus: r.approvalStatus,
    practiceTask: r.practiceTask,
    source: {
      publisher: r.publisher,
      url: r.sourceUrl,
      verifiedAt: r.verifiedAt,
      verificationBasis: r.verificationBasis,
    },
    license: {
      status: r.licenseStatus || "unverified",
      name: r.license || null,
      note:
        "Free to access does not imply reuse rights. Pending resources are discoverable for review only and must not be recommended until human approval and licence review.",
    },
  }));

  const moduleEntries = (curriculum?.modules || []).map((m) => ({
    kind: "learning-module",
    id: m.id,
    title: m.title,
    layer: m.layer,
    domainCodes: m.domainCodes,
    prerequisites: m.prerequisites,
    status: m.status,
    p0: Boolean(m.p0),
    source: {
      publisher: "Open Educator Web",
      url: "https://open-educator-web.pages.dev/curriculum-map.json",
      provenance: curriculum.licensing,
    },
    license: {
      status: "oew-original-structure",
      name: "CC BY 4.0",
      note: "Module structure is OEW-authored; linked third-party resources retain their own licences and approval status.",
    },
  }));

  // Module-content hook: full module files enrich/replace map entries by id.
  for (const m of moduleFiles) {
    const enriched = {
      kind: "learning-module",
      id: m.id,
      title: m.title,
      layer: m.layer,
      domainCodes: m.domainCodes,
      prerequisites: m.prerequisites,
      status: m.status,
      approvalStatus: m.approvalStatus,
      estimatedMinutes: m.estimatedMinutes,
      targetCompetencies: m.targetCompetencies,
      learningOutcomes: m.learningOutcomes,
      p0: true,
      source: {
        publisher: "Open Educator Web",
        url: "https://open-educator-web.pages.dev/backward-design-module.json",
        provenance: m.licensing,
      },
      license: {
        status: m.approvalStatus === "approved" ? "oew-original-approved" : "oew-original-pending-approval",
        name: m.approvalStatus === "approved" ? "CC BY 4.0 (proposed)" : "CC BY 4.0 (proposed, pending human approval)",
        note: m.licensing,
      },
    };
    const i = moduleEntries.findIndex((e) => e.id === m.id);
    if (i >= 0) moduleEntries[i] = { ...moduleEntries[i], ...enriched };
    else moduleEntries.push(enriched);
  }

  const microModuleEntries = (microModules?.modules || []).map((m) => ({
    kind: "micro-module",
    id: m.id,
    resourceId: m.resourceId,
    title: m.title,
    domainId: m.domainId,
    competencyIds: m.competencyIds,
    estimatedMinutes: m.estimatedMinutes,
    status: m.status,
    approvalStatus: m.status,
    learningOutcomes: m.learningOutcomes,
    knowledgeNodeIds: m.knowledgeNodeIds || [],
    presentationLevels: m.presentationLevels || null,
    source: {
      publisher: "Open Educator Web",
      url: "https://open-educator-web.pages.dev/micro-modules.json",
      provenance: microModules.licensing,
    },
    license: {
      status: m.status === "approved" ? "oew-original-approved" : "oew-original-pending-approval",
      name: m.status === "approved" ? "CC BY 4.0 (proposed)" : "CC BY 4.0 (proposed, pending human approval)",
      note: m.status === "approved"
        ? "Original OEW module content, creator-approved 2026-12-11 and eligible for recommendation. External references are reference-only; external reuse is not approved."
        : "Original OEW module content; pending modules are discoverable for review only and must not be recommended. External references are reference-only.",
    },
    references: m.references,
  }));

  const systemEntries = (systems || []).map((sys) => ({
    kind: "oew-system",
    id: sys.id,
    system: sys.system,
    titleZh: sys.titleZh,
    titleEn: sys.titleEn,
    question: sys.question,
    status: sys.status,
    version: sys.version,
    source: {
      publisher: "Open Educator Web",
      url: `https://open-educator-web.pages.dev/${sys.dataUrl}`,
      provenance: sys.licensing,
    },
    license: {
      status: "oew-original-pending-approval",
      name: "CC BY 4.0 (proposed, pending human approval)",
      note: "System doctrine is original OEW writing; creator-approved courses may be recommended, future pending courses remain review-only.",
    },
  }));

  const entries = [frameworkEntry, ...systemEntries, ...moduleEntries, ...microModuleEntries, ...resourceEntries];
  if (demo) {
    entries.push({
      kind: "demo-growth-cycle",
      id: "oew-guided-demo",
      title: "Example case: grammar selected-response success vs free-writing use",
      dataStatus: demo.dataStatus || "reconstructed-illustrative",
      source: {
        publisher: "Open Educator Web",
        url: "https://open-educator-web.pages.dev/demo-growth-cycle.json",
        provenance: "Example case with illustrative aggregate data; not real student data.",
      },
      license: { status: "oew-original", name: "CC BY 4.0", note: "Example case only." },
    });
  }

  return {
    schemaVersion: "oew-public-catalog.v1",
    generatedAt,
    discovery: {
      manifest: "./agent-manifest.json",
      network: "./open_educator_peer.network.json",
      bridgeReads: ["get_peer_contract", "get_public_catalog", "search_public_catalog"],
      moduleHook:
        "When module content files land, rebuild with peer/build-catalog.mjs; module entries keep id/title/domains/prerequisites/status plus source and licence fields.",
    },
    counts: {
      frameworks: 1,
      modules: moduleEntries.length,
      resources: resourceEntries.length,
      approvedResources: resourceEntries.filter((r) => r.approvalStatus === "approved").length,
      pendingResources: resourceEntries.filter((r) => r.approvalStatus !== "approved").length,
      microModules: microModuleEntries.length,
      approvedMicroModules: microModuleEntries.filter((m) => m.status === "approved").length,
      pendingMicroModules: microModuleEntries.filter((m) => m.status !== "approved").length,
      systems: systemEntries.length,
    },
    entries,
  };
}

export function searchPublicCatalog(catalog, { query = "", kind = "", domain = "" } = {}) {
  const q = String(query).trim().toLowerCase();
  const matches = (catalog.entries || []).filter((entry) => {
    if (kind && entry.kind !== kind) return false;
    if (domain) {
      const domains = [
        entry.domainId,
        ...(entry.domainCodes || []),
        ...(entry.domains || []).map((d) => d.code),
        ...(entry.domains || []).map((d) => d.id),
      ].filter(Boolean);
      if (!domains.some((d) => d.toLowerCase() === String(domain).toLowerCase())) return false;
    }
    if (!q) return true;
    return JSON.stringify(entry).toLowerCase().includes(q);
  });
  return {
    schemaVersion: catalog.schemaVersion,
    generatedAt: catalog.generatedAt,
    query: { query, kind, domain },
    count: matches.length,
    entries: matches,
  };
}

let catalogPromise;
export function loadPublicCatalog() {
  if (!catalogPromise) {
    catalogPromise = fetch(new URL("./public-catalog.json", import.meta.url)).then((r) => {
      if (!r.ok) throw new Error(`public-catalog.json returned ${r.status}`);
      return r.json();
    });
  }
  return catalogPromise;
}
