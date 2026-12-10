import { App } from "../script.js";

// Only public, de-identified reads are shared with other agent websites.
// Drafts and saved growth cycles remain local to the teacher's page.
class BridgeActions {
  static registerActions(actions) {
    actions.register({
      name: "get_competency_framework",
      description: "Read the public Open Educator Web definition of a good teacher and its seven-domain, 52-competency language-teacher framework. Call before diagnosing a challenge or naming competency IDs. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getFramework(),
    });
    actions.register({
      name: "get_demo_growth_cycle",
      description: "Read the public de-identified demo growth cycle about group-class structure and students who understand grammar but will not speak. Call when the teacher asks for an example. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getDemo(),
    });
  }
}

export const registerActions = BridgeActions.registerActions;
