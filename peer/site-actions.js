import { PEER_CONTRACT, loadPublicCatalog, searchPublicCatalog } from "./catalog.js";

// Read-only public actions. The peer site holds no teacher records, drafts,
// saved cycles, or credentials, so there is nothing private to share or write.
class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "get_peer_contract",
      description:
        "Read the peer-viewpoint contract: accepted de-identified summary fields, excluded data, per-call consent requirement, and response limits. Call before sending a peer viewpoint request. Changes nothing.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => PEER_CONTRACT,
    });
    actions.register({
      name: "get_public_catalog",
      description:
        "Read the public Open Educator Web catalog: competency framework, learning modules, and learning-resource metadata with source and licence fields. Pending resources are for review only, not recommendation. Changes nothing.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => loadPublicCatalog(),
    });
    actions.register({
      name: "search_public_catalog",
      description:
        "Search public framework, module, and resource metadata by text query, kind, or domain code/id. Returns source and licence fields for every match. Changes nothing.",
      effect: "read",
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

export const registerActions = SiteActions.registerActions;
