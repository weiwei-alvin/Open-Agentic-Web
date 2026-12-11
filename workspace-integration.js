// Integration layer for Issues #4–#7 on top of the Issue #2 guided-demo
// workspace. It wires the isolated modules (diagnosis-validation,
// resource-library, persistence, peer-consent) into the page without editing
// the generated runtime/network/bridge files.
import { App } from "./script.js";
import {
  GUIDED_DEMO,
  guidedDemoCycle,
  mountGuidedDemo,
  restoreGuidedDemoState,
} from "./guided-demo.js";
import {
  PeerCallSession,
  applyPeerDecision,
  buildPeerPayloadPreview,
} from "./peer-consent.js";
import { createPeerViewpoint } from "./peer/peer.js";

export const PEER_PURPOSE =
  "Request an alternative diagnostic viewpoint and one practice from another teaching context. Local contract preview only — no data leaves this browser.";

function defaultDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function createWorkspaceController({
  storage = null,
  confirm = () => false,
  download = defaultDownload,
  peerDestination = null,
  peerTransport = null,
} = {}) {
  if (storage) App.page.configureStorage(storage);
  else App.page.hydrateSavedCycle();

  const destination =
    peerDestination ||
    (typeof location !== "undefined" ? new URL("peer/", location.href).href : "http://localhost:8080/peer/");
  const transport = peerTransport || (async (payload) => createPeerViewpoint(payload));

  let peerSession = null;
  let peerPreview = null;
  let peerResponse = null;
  let peerDecision = null;

  return {
    get savedCycle() {
      return structuredClone(App.page.savedCycle);
    },
    get resourceStatus() {
      return App.page.resourceLibraryStatus();
    },
    get peerPreview() {
      return peerPreview;
    },
    get peerResponse() {
      return peerResponse;
    },
    get peerDecision() {
      return peerDecision;
    },

    restoredGuidedDemoState() {
      return restoreGuidedDemoState(App.page.savedCycle);
    },

    saveGuidedDemoCycle(state) {
      const cycle = guidedDemoCycle(state);
      if (!cycle.priorityCompetencyIds.length) {
        return { ok: false, reason: "Select a priority competency before saving this cycle." };
      }
      if (!confirm("Save this guided-demo growth cycle in this browser's local storage?")) {
        return { ok: false, reason: "Save cancelled; nothing was stored." };
      }
      return App.page.saveGrowthCycle(cycle, { confirmed: true });
    },

    exportSavedCycle(format) {
      const result = App.page.exportSavedCycle(format);
      if (result.ok) download(result.filename, result.content, result.mimeType);
      return result;
    },

    deleteAllLocalData() {
      if (!confirm("Delete all locally saved Open Educator Web growth cycles from this browser?")) {
        return { ok: false, reason: "Delete cancelled; local data was kept." };
      }
      peerSession = null;
      peerPreview = null;
      peerResponse = null;
      peerDecision = null;
      return App.page.deleteAllLocalData({ confirmed: true });
    },

    setResourceLibrary(library) {
      return App.page.setResourceLibrary(library);
    },

    resourceLibrary() {
      return App.page.getResourceLibrary();
    },

    // Learning-path generation stays behind the approval gate: with every
    // resource pending-human-approval this returns a refusal, by design.
    tryLearningPath({ competencyId, experiment } = {}) {
      const { library } = App.page.getResourceLibrary();
      const candidate = (library?.resources || []).find((resource) =>
        resource.competencyIds.includes(competencyId),
      );
      if (!candidate) {
        return { ok: false, reason: `No resource is tagged for competency ${competencyId || "(none selected)"}.` };
      }
      return App.page.createLearningPath({ resourceId: candidate.id, competencyId, experiment });
    },

    submitLiveDiagnosis(draft, output) {
      return App.page.submitLiveDiagnosis({ draft, output });
    },

    buildPeerPreview(state) {
      const cycle = guidedDemoCycle(state);
      peerPreview = buildPeerPayloadPreview({
        destination,
        purpose: PEER_PURPOSE,
        summary: {
          challenge: cycle.challenge,
          teachingSetting: "group",
          learnerContext: GUIDED_DEMO.context,
          aggregateEvidence: cycle.evidenceSummary,
          ...(cycle.confirmedHypothesis ? { confirmedHypothesis: cycle.confirmedHypothesis } : {}),
          ...(cycle.priorityCompetencyIds.length
            ? { priorityCompetencyIds: cycle.priorityCompetencyIds }
            : {}),
        },
      });
      peerSession = new PeerCallSession(peerPreview);
      peerResponse = null;
      peerDecision = null;
      return peerPreview;
    },

    async executePeerCall(state) {
      if (!peerSession || !peerPreview) {
        return { ok: false, error: "Preview the exact peer payload before consenting.", draft: guidedDemoCycle(state) };
      }
      if (!confirm(`Send the exact previewed payload to ${peerPreview.destination} for this purpose: ${peerPreview.purpose}`)) {
        return { ok: false, error: "Peer call cancelled; consent was not granted and the draft is preserved.", draft: guidedDemoCycle(state) };
      }
      peerSession.grantConsent();
      const result = await peerSession.execute(transport, { draft: guidedDemoCycle(state) });
      // Consent is consumed by the attempt; a retry needs a fresh preview.
      peerSession = null;
      peerPreview = null;
      if (result.ok) peerResponse = result.response;
      return result;
    },

    decidePeer(decision, editedViewpoint) {
      if (!peerResponse) return { ok: false, reason: "No peer viewpoint to decide on yet." };
      peerDecision = applyPeerDecision(peerResponse, decision, editedViewpoint);
      return { ok: true, decision: peerDecision };
    },
  };
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function button(label, onClick) {
  const node = element("button", "", label);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}

export function mountWorkspaceTools(root, controller, { getGuidedState, onLocalDataDeleted } = {}) {
  if (!root) return null;
  root.replaceChildren();
  const status = element("p", "workspace-status", "");
  status.setAttribute("role", "status");
  const say = (message) => {
    status.textContent = message;
  };

  // #6 persistence controls.
  const persistenceCard = element("section", "workspace-card");
  persistenceCard.append(
    element("h3", "", "Saved cycle, export, and deletion"),
    element(
      "p",
      "",
      controller.savedCycle
        ? `A saved cycle was reloaded from this browser (saved ${controller.savedCycle.savedAt || "earlier"}). Guided-demo decisions are restored where compatible.`
        : "No saved cycle in this browser yet. Saving asks for confirmation first; API keys and identifiers are excluded.",
    ),
  );
  const persistenceActions = element("div", "workspace-actions");
  persistenceActions.append(
    button("Save guided-demo cycle", () => {
      const result = controller.saveGuidedDemoCycle(getGuidedState());
      say(result.ok ? "Growth cycle saved in this browser." : result.reason);
    }),
    button("Export Markdown", () => {
      const result = controller.exportSavedCycle("markdown");
      say(result.ok ? `Downloaded ${result.filename}.` : result.reason);
    }),
    button("Export JSON", () => {
      const result = controller.exportSavedCycle("json");
      say(result.ok ? `Downloaded ${result.filename}.` : result.reason);
    }),
    button("Delete all local data", () => {
      const result = controller.deleteAllLocalData();
      say(result.ok ? `Deleted ${result.deletedCount} saved cycle(s) from this browser.` : result.reason);
      if (result.ok) onLocalDataDeleted?.();
    }),
  );
  persistenceCard.append(persistenceActions);
  root.append(persistenceCard);

  // #5 resource library, approval gate visible.
  const resourceCard = element("section", "workspace-card");
  resourceCard.append(element("h3", "", "Learning resources"));
  const resourceBody = element("div");
  resourceCard.append(resourceBody);
  root.append(resourceCard);

  function renderResources() {
    resourceBody.replaceChildren();
    const { status: libraryStatus, library } = controller.resourceLibrary();
    if (!libraryStatus.loaded) {
      resourceBody.append(
        element("p", "blocked-note", "Resource library is not loaded yet, or failed validation. No resource can be recommended."),
      );
      return;
    }
    resourceBody.append(
      element(
        "p",
        "blocked-note",
        `${libraryStatus.total} candidate resources loaded; ${libraryStatus.approved} approved, ${libraryStatus.pendingHumanApproval} pending creator approval. Pending resources are shown for review only and cannot be recommended or used in a learning path until the creator approves source, link, competency fit, and practice task. Fifteen-domain coverage is incomplete; uncovered domains: ${(libraryStatus.coverage?.uncoveredDomainIds || []).join(", ") || "none"}.`,
      ),
    );
    const list = element("ul");
    for (const resource of library.resources) {
      list.append(
        element(
          "li",
          "",
          `${resource.title} — ${resource.publisher}, ${resource.estimatedMinutes} min, ${resource.costStatus}, status: ${resource.approvalStatus}`,
        ),
      );
    }
    resourceBody.append(list);
    const actions = element("div", "workspace-actions");
    actions.append(
      button("Generate learning path from resources", () => {
        const state = getGuidedState();
        const result = controller.tryLearningPath({
          competencyId: state.priorityCompetencyId,
          experiment: {
            title: "One-lesson productive grammar experiment",
            primaryVariable: "guided sentence-combining before free writing",
            preparationMinutes: 10,
            purchasesRequired: false,
            measures: ["accurate target-grammar use", "attempt rate"],
            stopConditions: ["learners cannot understand the writing task after modelling"],
            adjustmentConditions: ["attempt rate rises but accurate use does not after two lessons"],
          },
        });
        say(
          result.ok
            ? `Learning path ready: ${result.learningPath.microLearning.title}.`
            : `Learning path blocked: ${result.reason}`,
        );
      }),
    );
    resourceBody.append(actions);
  }
  renderResources();

  // #4 live diagnosis validation seam.
  const liveCard = element("section", "workspace-card");
  liveCard.append(
    element("h3", "", "Live BYOK diagnosis validation"),
    element(
      "p",
      "",
      "Live mode starts blank and stays separate from the guided demo. Paste structured diagnosis JSON from a live model here to validate it before it can enter a cycle; invalid output is rejected and your draft is preserved. Note: free-text chat replies in the assistant below are not intercepted by this validator — only structured output submitted here or through the draft/save site actions is checked.",
    ),
  );
  const liveChallenge = element("textarea");
  liveChallenge.setAttribute("aria-label", "Live challenge (blank, separate from demo)");
  liveChallenge.placeholder = "Your real de-identified challenge";
  const liveEvidence = element("textarea");
  liveEvidence.setAttribute("aria-label", "Live baseline evidence");
  liveEvidence.placeholder = "De-identified aggregate baseline evidence";
  const liveOutput = element("textarea");
  liveOutput.setAttribute("aria-label", "Structured diagnosis JSON from the live model");
  liveOutput.placeholder = '{"hypotheses":[{"statement":"…","supportingEvidence":["…"],"opposingEvidence":[],"missingInformation":["…"],"testMethod":"…","competencyIds":["d08-language-skills-pedagogy.writing-pedagogy"]}]}';
  liveOutput.rows = 6;
  const liveActions = element("div", "workspace-actions");
  liveActions.append(
    button("Validate live diagnosis", () => {
      const result = controller.submitLiveDiagnosis(
        { challenge: liveChallenge.value, evidenceSummary: liveEvidence.value },
        liveOutput.value,
      );
      say(
        result.ok
          ? `Live diagnosis accepted: ${result.liveDiagnosis.diagnosis.hypotheses.length} hypothesis(es) passed structured validation.`
          : `Live diagnosis rejected and not added to any cycle: ${result.errors.map((e) => e.message).join(" ")} Your draft above is preserved.`,
      );
    }),
  );
  liveCard.append(liveChallenge, liveEvidence, liveOutput, liveActions);
  root.append(liveCard);

  // #7 peer viewpoint with per-call consent (local contract preview).
  const peerCard = element("section", "workspace-card");
  peerCard.append(
    element("h3", "", "Peer viewpoint (local contract preview)"),
    element(
      "p",
      "blocked-note",
      "This preview runs the peer skeleton locally in your browser. It is not a deployed cross-origin peer site, and no payload leaves this browser. Preview shows the exact destination, purpose, and payload; consent is asked per attempt and consumed by that attempt.",
    ),
  );
  const peerPreviewBox = element("pre", "peer-preview", "No payload previewed yet.");
  const peerResponseBox = element("div");
  const peerEdit = element("textarea");
  peerEdit.setAttribute("aria-label", "Edited peer viewpoint");
  peerEdit.placeholder = "Edit the peer viewpoint here before choosing “Save edited viewpoint”.";
  const peerActions = element("div", "workspace-actions");
  peerActions.append(
    button("Preview peer payload", () => {
      try {
        const preview = controller.buildPeerPreview(getGuidedState());
        peerPreviewBox.textContent = `Destination: ${preview.destination}\nPurpose: ${preview.purpose}\nExact payload:\n${preview.previewText}`;
        say("Peer payload previewed. Nothing has been sent; consent is still required.");
      } catch (error) {
        say(`Peer preview blocked: ${error.message}`);
      }
    }),
    button("Consent and run local peer preview", async () => {
      const result = await controller.executePeerCall(getGuidedState());
      if (!result.ok) {
        say(`${result.error} Your draft is preserved; preview again for a new attempt.`);
        return;
      }
      peerResponseBox.replaceChildren(
        element("h4", "", "Alternative viewpoint (another perspective, not a replacement diagnosis)"),
        element("p", "", result.response.alternativeViewpoint),
        element("h4", "", `Practice from another context: ${result.response.practice.title}`),
        element("p", "", result.response.practice.description),
        element("p", "", `Context: ${result.response.practice.context}`),
      );
      peerEdit.value = result.response.alternativeViewpoint;
      say("Peer viewpoint received. Accept, edit, or ignore it; it does not modify your record or confirmed diagnosis.");
    }),
    button("Accept peer viewpoint", () => {
      const result = controller.decidePeer("accept");
      say(result.ok ? "Peer viewpoint accepted as an additional perspective." : result.reason);
    }),
    button("Save edited viewpoint", () => {
      try {
        const result = controller.decidePeer("edit", peerEdit.value);
        say(result.ok ? "Edited peer viewpoint saved as an additional perspective." : result.reason);
      } catch (error) {
        say(`Edited viewpoint rejected: ${error.message}`);
      }
    }),
    button("Ignore peer viewpoint", () => {
      const result = controller.decidePeer("ignore");
      say(result.ok ? "Peer viewpoint ignored; your diagnosis is unchanged." : result.reason);
    }),
  );
  peerCard.append(peerPreviewBox, peerActions, peerResponseBox, peerEdit);
  root.append(peerCard);

  root.append(status);
  return { renderResources, say };
}

export async function bootWorkspace({
  guidedRoot = document.querySelector("#guided-demo-app"),
  toolsRoot = document.querySelector("#workspace-tools"),
  storage = null,
  confirm = (message) => window.confirm(message),
  download = defaultDownload,
  loadResources = async () => {
    const response = await fetch(new URL("resources.json", import.meta.url));
    if (!response.ok) throw new Error(`resources.json returned ${response.status}`);
    return response.json();
  },
  peerDestination = null,
  peerTransport = null,
} = {}) {
  const controller = createWorkspaceController({
    storage,
    confirm,
    download,
    peerDestination,
    peerTransport,
  });
  let guidedState = controller.restoredGuidedDemoState();
  const guided = mountGuidedDemo(guidedRoot, {
    initialState: guidedState,
    onStateChange: (state) => {
      guidedState = state;
    },
  });
  const tools = mountWorkspaceTools(toolsRoot, controller, {
    getGuidedState: () => guided?.getState() || guidedState,
    onLocalDataDeleted: () => {
      guidedState = null;
      mountGuidedDemo(guidedRoot, {
        onStateChange: (state) => {
          guidedState = state;
        },
      });
    },
  });
  try {
    const library = await loadResources();
    const result = controller.setResourceLibrary(library);
    tools?.renderResources();
    if (!result.ok) tools?.say(`Resource library failed validation: ${result.errors.join(" ")}`);
  } catch (error) {
    tools?.say(`Resource library could not be loaded: ${error.message}. No resource can be recommended.`);
  }
  return { controller, guided, tools };
}

if (typeof window !== "undefined") {
  bootWorkspace().catch((error) => console.error("Workspace integration failed", error));
}
