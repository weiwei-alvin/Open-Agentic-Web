// Isolated Issue #5 contract module. Parent integration owns UI/state wiring.

const APPROVED = "approved";
const COST_STATUSES = new Set(["free", "low-cost"]);

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function resourcesOf(library) {
  return Array.isArray(library?.resources) ? library.resources : [];
}

export function validateResourceLibrary(library, framework) {
  const errors = [];
  const resources = resourcesOf(library);
  const domains = Array.isArray(framework?.domains) ? framework.domains : [];
  const domainIds = new Set(domains.map((domain) => domain.id));
  const competencyDomain = new Map();

  for (const domain of domains) {
    for (const competency of domain.competencies ?? []) {
      competencyDomain.set(competency.id, domain.id);
    }
  }

  if (!isNonEmptyString(library?.id)) errors.push("Library id is required.");
  if (!isNonEmptyString(library?.version)) errors.push("Library version is required.");
  if (resources.length === 0) errors.push("Resource library must contain at least one resource.");

  const seenIds = new Set();
  const domainCounts = new Map();

  for (const resource of resources) {
    const label = resource?.id || "resource";
    if (!isNonEmptyString(resource?.id)) {
      errors.push("Every resource requires a stable id.");
    } else if (seenIds.has(resource.id)) {
      errors.push(`Duplicate resource id: ${resource.id}.`);
    } else {
      seenIds.add(resource.id);
    }

    if (!isNonEmptyString(resource?.title)) errors.push(`${label}: title is required.`);
    if (!isNonEmptyString(resource?.publisher)) errors.push(`${label}: publisher is required.`);

    try {
      const url = new URL(resource?.sourceUrl);
      if (url.protocol !== "https:") errors.push(`${label}: sourceUrl must use HTTPS.`);
    } catch {
      errors.push(`${label}: sourceUrl must be a valid URL.`);
    }

    if (!COST_STATUSES.has(resource?.costStatus)) {
      errors.push(`${label}: costStatus must be free or low-cost.`);
    }
    if (
      !Number.isFinite(resource?.estimatedMinutes) ||
      resource.estimatedMinutes < 20 ||
      resource.estimatedMinutes > 40
    ) {
      errors.push(`${label}: estimatedMinutes must be between 20 and 40.`);
    }
    if (!domainIds.has(resource?.domainId)) {
      errors.push(`${label}: unknown domainId ${resource?.domainId}.`);
    } else {
      domainCounts.set(resource.domainId, (domainCounts.get(resource.domainId) ?? 0) + 1);
    }

    if (!Array.isArray(resource?.competencyIds) || resource.competencyIds.length === 0) {
      errors.push(`${label}: competencyIds must not be empty.`);
    } else {
      for (const competencyId of resource.competencyIds) {
        if (!competencyDomain.has(competencyId)) {
          errors.push(`${label}: unknown competencyId ${competencyId}.`);
        } else if (competencyDomain.get(competencyId) !== resource.domainId) {
          errors.push(`${label}: competencyId ${competencyId} does not belong to ${resource.domainId}.`);
        }
      }
    }

    if (!isNonEmptyString(resource?.practiceTask)) {
      errors.push(`${label}: practiceTask is required.`);
    }
    if (!isNonEmptyString(resource?.approvalStatus)) {
      errors.push(`${label}: approvalStatus is required.`);
    }
    if (!isNonEmptyString(resource?.verifiedAt)) {
      errors.push(`${label}: verifiedAt is required.`);
    }
    if (!isNonEmptyString(resource?.verificationBasis)) {
      errors.push(`${label}: verificationBasis is required.`);
    }
  }

  return errors;
}

export function recommendResources(library, resourceIds) {
  if (!Array.isArray(resourceIds) || resourceIds.length === 0) {
    throw new Error("At least one resource ID is required.");
  }

  const byId = new Map(resourcesOf(library).map((resource) => [resource.id, resource]));
  return resourceIds.map((resourceId) => {
    const resource = byId.get(resourceId);
    if (!resource) throw new Error(`Unknown resource ID: ${resourceId}.`);
    if (resource.approvalStatus !== APPROVED) {
      throw new Error(`Resource is not approved: ${resourceId}.`);
    }
    return resource;
  });
}

export function validateExperiment(experiment) {
  const errors = [];
  if (!isNonEmptyString(experiment?.title)) errors.push("Experiment title is required.");

  const variables = Array.isArray(experiment?.primaryVariable)
    ? experiment.primaryVariable.filter(isNonEmptyString)
    : isNonEmptyString(experiment?.primaryVariable)
      ? [experiment.primaryVariable]
      : [];
  if (variables.length !== 1) {
    errors.push("Experiment must change exactly one primary variable.");
  }
  if (
    !Number.isFinite(experiment?.preparationMinutes) ||
    experiment.preparationMinutes < 0 ||
    experiment.preparationMinutes > 15
  ) {
    errors.push("Experiment preparation must be no more than 15 minutes.");
  }
  if (experiment?.purchasesRequired !== false) {
    errors.push("Experiment must require no purchases.");
  }
  if (!Array.isArray(experiment?.measures) || experiment.measures.filter(isNonEmptyString).length === 0) {
    errors.push("Experiment requires at least one predefined measure.");
  }
  if (
    !Array.isArray(experiment?.stopConditions) ||
    experiment.stopConditions.filter(isNonEmptyString).length === 0
  ) {
    errors.push("Experiment requires at least one stop condition.");
  }
  if (
    !Array.isArray(experiment?.adjustmentConditions) ||
    experiment.adjustmentConditions.filter(isNonEmptyString).length === 0
  ) {
    errors.push("Experiment requires at least one adjustment condition.");
  }

  return errors;
}

export function createLearningPath(library, { resourceId, competencyId, experiment } = {}) {
  const [resource] = recommendResources(library, [resourceId]);

  if (!resource.competencyIds.includes(competencyId)) {
    throw new Error(`Resource ${resourceId} is not tagged for competency ${competencyId}.`);
  }

  const experimentErrors = validateExperiment(experiment);
  if (experimentErrors.length > 0) {
    throw new Error(`Invalid experiment: ${experimentErrors.join(" ")}`);
  }

  return {
    microLearning: {
      resourceId: resource.id,
      title: resource.title,
      sourceUrl: resource.sourceUrl,
      estimatedMinutes: resource.estimatedMinutes,
      competencyId,
      practiceTask: resource.practiceTask,
    },
    experiment: {
      ...experiment,
      primaryVariable: Array.isArray(experiment.primaryVariable)
        ? experiment.primaryVariable[0]
        : experiment.primaryVariable,
    },
  };
}

export function resourceCoverage(library, framework) {
  const domains = Array.isArray(framework?.domains) ? framework.domains : [];
  const resources = resourcesOf(library);
  const countsByDomain = Object.fromEntries(domains.map((domain) => [domain.id, 0]));
  for (const resource of resources) {
    if (Object.hasOwn(countsByDomain, resource.domainId)) countsByDomain[resource.domainId] += 1;
  }
  return {
    totalResources: resources.length,
    domainCount: domains.length,
    countsByDomain,
    uncoveredDomainIds: domains.filter((domain) => countsByDomain[domain.id] === 0).map((domain) => domain.id),
    singleResourceDomainIds: domains.filter((domain) => countsByDomain[domain.id] === 1).map((domain) => domain.id),
  };
}
