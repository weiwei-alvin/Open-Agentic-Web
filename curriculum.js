// Public curriculum summary for site actions and the guided-demo workspace.
// Canonical data: curriculum-map.json and backward-design-module.json.
export const CURRICULUM_MAP = {
  id: "oew-curriculum-map",
  version: "0.1.0",
  status: "approved",
  approvalStatus: "approved",
  approvedAt: "2026-12-11",
  approvedBy: "creator",
  layers: [
    { id: "foundation", name: "Foundation", domainCodes: ["D01", "D02", "D03", "D04"] },
    { id: "core", name: "Core Professional Competencies", domainCodes: ["D05", "D06", "D07", "D08", "D10"] },
    { id: "applied", name: "Applied Teaching Practice", domainCodes: ["D09", "D11", "D12", "D13", "D14"] },
    { id: "specialization", name: "Specialization", domainCodes: ["D08", "D12", "D13", "D04"] },
    { id: "advanced", name: "Advanced Professional Development", domainCodes: ["D15", "D14", "D10"] },
  ],
  domainCodes: ["D01","D02","D03","D04","D05","D06","D07","D08","D09","D10","D11","D12","D13","D14","D15"],
  p0Path: ["MOD-F01", "MOD-C01", "MOD-C02", "MOD-C03"],
  p0Narrative:
    "Diagnosis shortfall (grammar selected-response vs free-writing gap) -> Backward Design micro-module (MOD-C01) -> authentic practice task -> feedback/reflection -> dimension-level progress view. No teacher ranking.",
  dataUrl: "curriculum-map.json",
  coreDisciplines: {
    id: "oew-core-disciplines",
    dataUrl: "core-disciplines.json",
    role: "Foundation layer: 5 L1 knowledge areas and 21 L2 core disciplines (stable ids DISC-01..DISC-21, display numbers 01-21); D01-D15 are the cross-cutting competency layer.",
    hierarchy: "L1 Domain > L2 Discipline > L3 Module > L4 Course > L5 Unit > L6 Knowledge Node",
    knowledgeAreaIds: ["AREA-01", "AREA-02", "AREA-03", "AREA-04", "AREA-05"],
    disciplineIds: ["DISC-01","DISC-02","DISC-03","DISC-04","DISC-05","DISC-06","DISC-07","DISC-08","DISC-17","DISC-18","DISC-09","DISC-10","DISC-11","DISC-12","DISC-19","DISC-13","DISC-14","DISC-16","DISC-15","DISC-20","DISC-21"],
  },
};

export const PILOT_MODULE = {
  id: "MOD-C01",
  title: "Backward Design for Language Teachers",
  version: "0.1.0",
  status: "approved",
  approvalStatus: "approved",
  approvedAt: "2026-12-11",
  approvedBy: "creator",
  layer: "core",
  estimatedMinutes: 40,
  access: "public-static-json",
  dataUrl: "backward-design-module.json",
  domainCodes: ["D05", "D06", "D10"],
  targetCompetencies: [
    "d05-curriculum-design.backward-design",
    "d05-curriculum-design.curriculum-alignment",
    "d06-instructional-design.task-design",
    "d06-instructional-design.scaffolding",
    "d10-assessment-and-feedback.assessment-alignment",
    "d10-assessment-and-feedback.formative-assessment",
  ],
  prerequisites: ["MOD-F01"],
  learningOutcomes: [
    "Rewrite a grammar goal as observable free-writing performance, not only selected-response accuracy",
    "Define acceptable evidence before choosing activities: attempt rate, accurate-use rate, and revision quality",
    "Design one lesson sequence that moves from guided production to independent free writing with a removable scaffold",
    "Predefine a parallel-task check and keep/adjust/stop conditions without claiming causal proof from one comparison",
  ],
  practiceTask: {
    title: "One-lesson backward-design experiment",
    preparationMinutes: 15,
    instructions:
      "Teach one lesson: state the free-writing outcome, collect a two-minute baseline attempt, run guided sentence-combining with a removable scaffold, give focused feedback, require immediate revision, then collect a parallel free-writing sample. Record only de-identified aggregates: attempt rate, accurate-use rate, and common error patterns.",
    successEvidence: [
      "Attempt rate compared with baseline",
      "Accurate-use rate compared with baseline",
      "Revision improves at least one target-structure error",
    ],
  },
  rubricDimensions: ["Outcome clarity", "Evidence alignment", "Activity design", "Reflection quality"],
  reflectionQuestions: [
    "Which evidence changed your mind about what learners can actually do?",
    "Where did the scaffold help attempts, and where did it hide dependence?",
    "What will you keep, adjust, or stop in the next lesson, and what evidence will you collect?",
  ],
  sources: [
    { id: "wiggins-mctighe-2005", citation: "Wiggins, G., & McTighe, J. (2005). Understanding by Design (2nd ed.). ASCD.", license: "Citation only; no text copied." },
    { id: "instructional-design-ucsd-course-design", url: "https://digitallearning.ucsd.edu/instructors/resources/course-design.html", approvalStatus: "pending-human-approval" },
    { id: "assessment-evidence-cambridge-formative-assessment-kit", url: "https://www.cambridgeenglish.org/latinamerica/images/637019-end-of-year-celebration-and-formative-assessment-kit-2021.pdf", approvalStatus: "pending-human-approval" },
  ],
  licensing:
    "Module text is OEW-authored and creator-approved 2026-12-11. Third-party references are cited reference-only, not reproduced.",
};
