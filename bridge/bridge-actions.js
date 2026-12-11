import { App } from "../script.js";

// Only public, de-identified reads are shared with other agent websites.
// Drafts and saved growth cycles remain local to the teacher's page.
class BridgeActions {
  static registerActions(actions) {
    actions.register({
      name: "get_competency_framework",
      description: "Read the public Open Educator Web definition of a good teacher and its fifteen-domain (D01–D15), 45-competency language-teacher framework. Call before diagnosing a challenge or naming competency IDs. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getFramework(),
    });
    actions.register({
      name: "get_demo_growth_cycle",
      description: "Read the public de-identified demo growth cycle about learners who answer grammar multiple-choice items correctly but cannot use the target grammar accurately in free writing. Call when the teacher asks for an example. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getDemo(),
    });
    actions.register({
      name: "get_curriculum_map",
      description: "Read curriculum map.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getCurriculum(),
    });
    actions.register({
      name: "get_pilot_module",
      description: "Read MOD-C01 pilot module.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getPilotModule(),
    });
  }
}

export const registerActions = BridgeActions.registerActions;
