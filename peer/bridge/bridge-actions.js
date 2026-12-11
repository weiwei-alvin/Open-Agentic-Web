import { PEER_CONTRACT, loadPublicCatalog, searchPublicCatalog } from "../catalog.js";

// Only public reads are shared with other agent websites. The peer site has
// no teacher records, drafts, saved cycles, or credentials to expose.
class BridgeActions {
  static registerActions(actions) {
    actions.register({
      name: "get_peer_contract",
      description:
        "Read the peer-viewpoint contract: accepted de-identified summary fields, excluded data, per-call consent requirement, and response limits. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => PEER_CONTRACT,
    });
    actions.register({
      name: "get_public_catalog",
      description:
        "Read the public Open Educator Web catalog of framework, module, and resource metadata with source and licence fields. Pending resources are for review only. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => loadPublicCatalog(),
    });
    actions.register({
      name: "search_public_catalog",
      description:
        "Search public framework, module, and resource metadata by query, kind, or domain. Returns source and licence fields. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: ["*"],
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", maxLength: 200 },
          kind: {
            type: "string",
            enum: ["competency-framework", "learning-module", "learning-resource", "demo-growth-cycle"],
          },
          domain: { type: "string", maxLength: 100 },
        },
        additionalProperties: false,
      },
      execute: async (args = {}) => searchPublicCatalog(await loadPublicCatalog(), args),
    });
  }
}

export const registerActions = BridgeActions.registerActions;
