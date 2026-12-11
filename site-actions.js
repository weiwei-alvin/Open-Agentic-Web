import { App } from "./script.js";

const cycleProperties = {
  challenge: { type: "string", minLength: 1, maxLength: 2000, description: "The teacher's de-identified classroom challenge, in their own words." },
  context: { type: "string", maxLength: 1000, description: "Optional de-identified teaching context. Never include student, school, or class identifiers." },
  evidenceSummary: { type: "string", maxLength: 3000, description: "De-identified baseline classroom evidence summary." },
  priorityCompetencyIds: {
    type: "array", maxItems: 4,
    items: { type: "string", maxLength: 100 },
    description: "Up to four competency IDs copied exactly from website_get_competency_framework."
  },
  diagnosis: {
    type: "object",
    description: "Optional structured diagnosis {hypotheses:[{statement,supportingEvidence,opposingEvidence,missingInformation,testMethod,competencyIds}]}. It is validated before entering the cycle; unknown competency/resource/citation IDs and numeric confidence are rejected and nothing is written.",
    properties: {
      hypotheses: {
        type: "array", minItems: 1, maxItems: 3,
        items: {
          type: "object",
          properties: {
            id: { type: "string", maxLength: 100 },
            statement: { type: "string", maxLength: 2000 },
            supportingEvidence: { type: "array", items: { type: "string", maxLength: 1000 } },
            opposingEvidence: { type: "array", items: { type: "string", maxLength: 1000 } },
            missingInformation: { type: "array", items: { type: "string", maxLength: 1000 } },
            testMethod: { type: "string", maxLength: 2000 },
            competencyIds: { type: "array", items: { type: "string", maxLength: 100 } },
            resourceIds: { type: "array", items: { type: "string", maxLength: 100 } },
            citationIds: { type: "array", items: { type: "string", maxLength: 100 } },
            confidence: { type: "string", enum: ["low", "medium", "high"] }
          },
          required: ["statement", "supportingEvidence", "opposingEvidence", "missingInformation", "testMethod", "competencyIds"],
          additionalProperties: false
        }
      }
    },
    required: ["hypotheses"],
    additionalProperties: false
  }
};

class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "get_growth_cycle_state",
      description: "Read the current in-page growth-cycle draft, saved cycle, and version. Call before updating or saving a cycle. Changes nothing.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    });
    actions.register({
      name: "get_competency_framework",
      description: "Read the public Open Educator Web definition of a good teacher and its fifteen-domain (D01–D15), 45-competency language-teacher framework. Call before diagnosing a challenge or naming competency IDs. Changes nothing.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getFramework(),
    });
    actions.register({
      name: "get_curriculum_map",
      description: "Read curriculum map.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getCurriculum(),
    });
    actions.register({
      name: "get_pilot_module",
      description: "Read MOD-C01 pilot module.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getPilotModule(),
    });
    actions.register({
      name: "get_demo_growth_cycle",
      description: "Read the public de-identified demo growth cycle about learners who answer grammar multiple-choice items correctly but cannot use the target grammar accurately in free writing. Call when the teacher asks for an example. Changes nothing.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getDemo(),
    });
    actions.register({
      name: "set_growth_cycle_draft",
      description: "Set or replace the in-page growth-cycle draft only when the visitor asks to prepare one. This does not save it permanently. Priority competency IDs must come from website_get_competency_framework.",
      effect: "write",
      inputSchema: { type: "object", additionalProperties: false, required: ["challenge"], properties: cycleProperties },
      execute: (args) => App.page.setDraft(args),
    });
    actions.register({
      name: "save_growth_cycle",
      description: "Save the confirmed growth cycle in this browser's local storage. Call only when the teacher explicitly asks to save. Baseline evidence and one to four priority competency IDs from website_get_competency_framework are required. The browser asks the teacher to confirm before saving.",
      effect: "irreversible",
      inputSchema: { type: "object", additionalProperties: false, required: ["challenge", "evidenceSummary", "priorityCompetencyIds"], properties: cycleProperties },
      execute: (args) => App.page.saveGrowthCycle(args),
    });
  }
}

export const registerActions = SiteActions.registerActions;
