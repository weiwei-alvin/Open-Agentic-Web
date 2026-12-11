// Original OEW micro-learning modules: validation and approval-gated
// recommendation. External sources are reference-only links; module content
// is read in-page from micro-modules.json with no external fetch.

const APPROVED = "approved";
const STATUSES = new Set(["approved", "pending-human-approval"]);

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}
function isNonEmptyStringArray(value) {
  return Array.isArray(value) && value.length > 0 && value.every(isNonEmptyString);
}
export function microModulesOf(collection) {
  return Array.isArray(collection?.modules) ? collection.modules : [];
}

export function validateMicroModules(collection, { resourceIds = null, framework = null } = {}) {
  const errors = [];
  const modules = microModulesOf(collection);
  if (!isNonEmptyString(collection?.id)) errors.push("Micro-module collection id is required.");
  if (!isNonEmptyString(collection?.schemaVersion)) errors.push("Micro-module schemaVersion is required.");
  if (!isNonEmptyString(collection?.version)) errors.push("Micro-module version is required.");
  if (!STATUSES.has(collection?.status)) errors.push("Micro-module collection status is invalid.");
  if (modules.length === 0) errors.push("Micro-module collection must contain at least one module.");

  const domainIds = framework?.domains ? new Set(framework.domains.map((d) => d.id)) : null;
  const competencyIds = framework?.domains
    ? new Set(framework.domains.flatMap((d) => (d.competencies || []).map((c) => c.id)))
    : null;
  const seenIds = new Set();
  const seenResourceIds = new Set();

  for (const mod of modules) {
    const label = mod?.id || "micro-module";
    if (!isNonEmptyString(mod?.id)) errors.push("Every micro-module requires a stable id.");
    else if (seenIds.has(mod.id)) errors.push(`Duplicate micro-module id: ${mod.id}.`);
    else seenIds.add(mod.id);

    if (!isNonEmptyString(mod?.resourceId)) errors.push(`${label}: resourceId is required.`);
    else {
      if (seenResourceIds.has(mod.resourceId)) errors.push(`Duplicate micro-module resourceId: ${mod.resourceId}.`);
      seenResourceIds.add(mod.resourceId);
      if (resourceIds && !resourceIds.has(mod.resourceId)) {
        errors.push(`${label}: resourceId ${mod.resourceId} does not match resources.json.`);
      }
    }
    if (!isNonEmptyString(mod?.title)) errors.push(`${label}: title is required.`);
    if (!isNonEmptyString(mod?.version)) errors.push(`${label}: version is required.`);
    if (!STATUSES.has(mod?.status)) errors.push(`${label}: status must be approved or pending-human-approval.`);
    if (!isNonEmptyString(mod?.domainId)) errors.push(`${label}: domainId is required.`);
    else if (domainIds && !domainIds.has(mod.domainId)) errors.push(`${label}: unknown domainId ${mod.domainId}.`);
    if (!isNonEmptyStringArray(mod?.competencyIds)) errors.push(`${label}: competencyIds must not be empty.`);
    else if (competencyIds) {
      for (const id of mod.competencyIds) {
        if (!competencyIds.has(id)) errors.push(`${label}: unknown competencyId ${id}.`);
      }
    }
    if (!Number.isFinite(mod?.estimatedMinutes) || mod.estimatedMinutes < 20 || mod.estimatedMinutes > 40) {
      errors.push(`${label}: estimatedMinutes must be between 20 and 40.`);
    }
    if (!isNonEmptyString(mod?.essentialQuestion)) errors.push(`${label}: essentialQuestion is required.`);
    if (!isNonEmptyStringArray(mod?.learningOutcomes)) errors.push(`${label}: learningOutcomes are required.`);
    if (!Array.isArray(mod?.coreConcepts) || mod.coreConcepts.length === 0 ||
        !mod.coreConcepts.every((c) => isNonEmptyString(c?.heading) && isNonEmptyString(c?.explanation))) {
      errors.push(`${label}: coreConcepts with heading and explanation are required.`);
    }
    for (const field of ["teachingCase", "guidedPractice", "independentPractice"]) {
      if (!isNonEmptyString(mod?.[field])) errors.push(`${label}: ${field} is required.`);
    }
    const task = mod?.authenticTask;
    if (!isNonEmptyString(task?.description)) errors.push(`${label}: authenticTask.description is required.`);
    if (!isNonEmptyString(task?.singleVariable)) errors.push(`${label}: authenticTask.singleVariable is required.`);
    if (!Number.isFinite(task?.preparationMinutes) || task.preparationMinutes < 0 || task.preparationMinutes > 15) {
      errors.push(`${label}: authenticTask.preparationMinutes must be no more than 15.`);
    }
    if (task?.purchasesRequired !== false && task?.purchasesRequired !== undefined) {
      errors.push(`${label}: authenticTask must require no purchases.`);
    }
    if (!isNonEmptyString(task?.successEvidence)) errors.push(`${label}: authenticTask.successEvidence is required.`);
    if (!isNonEmptyString(task?.stopOrAdjust)) errors.push(`${label}: authenticTask.stopOrAdjust is required.`);
    if (!isNonEmptyStringArray(mod?.assessmentIndicators)) errors.push(`${label}: assessmentIndicators are required.`);
    if (!isNonEmptyStringArray(mod?.reflectionQuestions)) errors.push(`${label}: reflectionQuestions are required.`);
    if (!Array.isArray(mod?.references) || mod.references.length === 0) {
      errors.push(`${label}: at least one reference is required.`);
    } else {
      for (const ref of mod.references) {
        if (ref?.role !== "reference-only") errors.push(`${label}: every reference must be reference-only.`);
        if (!isNonEmptyString(ref?.title) || !isNonEmptyString(ref?.publisher)) {
          errors.push(`${label}: reference title and publisher are required.`);
        }
        try {
          if (new URL(ref?.url).protocol !== "https:") errors.push(`${label}: reference url must use HTTPS.`);
        } catch {
          errors.push(`${label}: reference url must be a valid URL.`);
        }
        if (!isNonEmptyString(ref?.licenseStatus)) errors.push(`${label}: reference licenseStatus is required.`);
      }
    }
  }
  return errors;
}

export function recommendMicroModules(collection, moduleIds) {
  if (!Array.isArray(moduleIds) || moduleIds.length === 0) {
    throw new Error("At least one micro-module ID is required.");
  }
  const byId = new Map(microModulesOf(collection).map((m) => [m.id, m]));
  return moduleIds.map((id) => {
    const mod = byId.get(id);
    if (!mod) throw new Error(`Unknown micro-module ID: ${id}.`);
    if (mod.status !== APPROVED) {
      throw new Error(`Micro-module is not approved: ${id}. Pending modules are for creator review only and cannot be recommended.`);
    }
    return mod;
  });
}

export function createMicroLearningPath(collection, { moduleId, competencyId, experiment } = {}, validateExperiment) {
  const [mod] = recommendMicroModules(collection, [moduleId]);
  if (!mod.competencyIds.includes(competencyId)) {
    throw new Error(`Micro-module ${moduleId} is not tagged for competency ${competencyId}.`);
  }
  if (validateExperiment) {
    const experimentErrors = validateExperiment(experiment);
    if (experimentErrors.length > 0) throw new Error(`Invalid experiment: ${experimentErrors.join(" ")}`);
  }
  return {
    microLearning: {
      moduleId: mod.id,
      resourceId: mod.resourceId,
      title: mod.title,
      estimatedMinutes: mod.estimatedMinutes,
      competencyId,
      status: mod.status,
      dataUrl: "micro-modules.json",
      references: mod.references,
    },
    experiment: {
      ...experiment,
      primaryVariable: Array.isArray(experiment?.primaryVariable)
        ? experiment.primaryVariable[0]
        : experiment?.primaryVariable,
    },
  };
}
