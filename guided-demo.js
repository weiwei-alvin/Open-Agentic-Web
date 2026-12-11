export const GUIDED_DEMO = {
  mode: "guided-demo",
  requiresApiKey: false,
  title: "From “lacks structure” to students who will not speak",
  context: "Taiwan junior-high English group class, ages 13–15, CEFR A2, 28 students.",
  dataStatus: "Reconstructed, illustrative demo data — not measured results and not current student data.",
  challenge:
    "A supervisor said the teacher's group-class teaching lacked structure. Students can complete grammar exercises, but few speak during whole-class discussion. The teacher does not yet know whether the main issue is language ability, fear of mistakes, or insufficient preparation time in the activity design.",
  baselineEvidence: {
    observations: [
      "5 of 28 students spoke during a 10-minute whole-class discussion.",
      "Most spoken answers were 2–5 words.",
      "Teacher wait time after questions was about 1 second.",
      "Students spoke more readily in pair practice than in whole-class sharing.",
    ],
    interpretations: [
      "Whole-class speaking may currently carry more social risk than pair rehearsal.",
      "The activity sequence may not give students enough supported preparation before public speaking.",
    ],
  },
  hypotheses: [
    {
      id: "hypothesis-design",
      statement:
        "The lesson objective stops at completing grammar exercises, and the activity jumps from explanation to whole-class speaking without low-risk rehearsal or sentence scaffolding.",
      supportingEvidence: [
        "Students complete grammar exercises but rarely speak in whole-class discussion.",
        "Students speak more readily in pair practice.",
      ],
      opposingEvidence: [
        "Pair practice may be easier because the audience is smaller, not only because rehearsal is missing.",
      ],
      missingInformation: ["The exact speaking objective", "The task instructions students received"],
      competencyIds: [
        "instructional-design.backward-design",
        "instructional-design.scaffolding",
        "instructional-design.task-design",
      ],
      competencyNames: {
        "instructional-design.backward-design": "Backward design",
        "instructional-design.scaffolding": "Scaffolding",
        "instructional-design.task-design": "Task design",
      },
      testMethod:
        "Keep the grammar target, add brief pair rehearsal and sentence frames before whole-class sharing, then compare speaker count and answer length with the baseline.",
    },
    {
      id: "hypothesis-interaction",
      statement:
        "The social risk of whole-class speaking and short wait time limit students' opportunity to organize language and participate.",
      supportingEvidence: [
        "Only 5 of 28 students spoke in 10 minutes.",
        "Teacher wait time was about 1 second.",
        "Most answers were only 2–5 words.",
      ],
      opposingEvidence: [
        "Some students may not yet have the language needed for a longer answer, even with more time.",
      ],
      missingInformation: ["Anonymous student safety feedback", "How speaking turns were distributed"],
      competencyIds: [
        "classroom-interaction.participation-structures",
        "classroom-interaction.wait-time",
        "classroom-interaction.questioning",
      ],
      competencyNames: {
        "classroom-interaction.participation-structures": "Participation structures",
        "classroom-interaction.wait-time": "Wait time",
        "classroom-interaction.questioning": "Questioning",
      },
      testMethod:
        "Use a predictable sharing routine and wait five seconds after questions, then compare speaker count, answer length, and anonymous safety feedback with the baseline.",
    },
  ],
};

export function createGuidedDemoState() {
  return {
    mode: GUIDED_DEMO.mode,
    status: "diagnosis-review",
    hypotheses: GUIDED_DEMO.hypotheses.map((hypothesis) => ({
      ...structuredClone(hypothesis),
      decision: "pending",
    })),
    primaryHypothesisId: "",
    priorityCompetencyId: "",
    confirmedAt: null,
  };
}

export function reviewHypothesis(state, hypothesisId, decision, editedStatement = "") {
  if (!["accepted", "edited", "rejected"].includes(decision)) return structuredClone(state);
  const next = structuredClone(state);
  const hypothesis = next.hypotheses.find((item) => item.id === hypothesisId);
  if (!hypothesis) return next;
  hypothesis.decision = decision;
  if (decision === "edited" && editedStatement.trim()) {
    hypothesis.statement = editedStatement.trim();
  }
  next.status = "diagnosis-review";
  next.confirmedAt = null;
  return next;
}

export function selectPrimaryHypothesis(state, hypothesisId) {
  const next = structuredClone(state);
  next.primaryHypothesisId = hypothesisId;
  const primary = next.hypotheses.find((item) => item.id === hypothesisId);
  if (primary && !primary.competencyIds.includes(next.priorityCompetencyId)) {
    next.priorityCompetencyId = "";
  }
  next.status = "diagnosis-review";
  next.confirmedAt = null;
  return next;
}

export function selectPriorityCompetency(state, competencyId) {
  const next = structuredClone(state);
  next.priorityCompetencyId = competencyId;
  next.status = "diagnosis-review";
  next.confirmedAt = null;
  return next;
}

export function diagnosisConfirmationError(state) {
  if (state.hypotheses.some((hypothesis) => hypothesis.decision === "pending")) {
    return "Review every hypothesis before confirming the diagnosis.";
  }
  const primary = state.hypotheses.find((item) => item.id === state.primaryHypothesisId);
  if (!primary || !["accepted", "edited"].includes(primary.decision)) {
    return "Choose an accepted or edited hypothesis as the primary hypothesis.";
  }
  if (!primary.competencyIds.includes(state.priorityCompetencyId)) {
    return "Choose one priority competency linked to the primary hypothesis.";
  }
  return "";
}

export function confirmDiagnosis(state) {
  const error = diagnosisConfirmationError(state);
  if (error) return { ok: false, reason: error, state: structuredClone(state) };
  const next = structuredClone(state);
  next.status = "diagnosis-confirmed";
  next.confirmedAt = new Date().toISOString();
  return { ok: true, state: next };
}

export function canGenerateLearningPath(state) {
  return state.status === "diagnosis-confirmed" && !diagnosisConfirmationError(state);
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function list(items) {
  const ul = element("ul");
  for (const item of items) ul.append(element("li", "", item));
  return ul;
}

export function guidedDemoCycle(state) {
  const primary = state.hypotheses.find((item) => item.id === state.primaryHypothesisId);
  return {
    id: "guided-demo-cycle",
    mode: GUIDED_DEMO.mode,
    dataStatus: GUIDED_DEMO.dataStatus,
    challenge: GUIDED_DEMO.challenge,
    context: GUIDED_DEMO.context,
    evidenceSummary: GUIDED_DEMO.baselineEvidence.observations.join(" "),
    baselineEvidence: structuredClone(GUIDED_DEMO.baselineEvidence),
    diagnosis: {
      hypotheses: state.hypotheses.map((hypothesis) => ({
        id: hypothesis.id,
        statement: hypothesis.statement,
        supportingEvidence: [...hypothesis.supportingEvidence],
        opposingEvidence: [...hypothesis.opposingEvidence],
        missingInformation: [...hypothesis.missingInformation],
        testMethod: hypothesis.testMethod,
        competencyIds: [...hypothesis.competencyIds],
      })),
    },
    confirmedHypothesis: primary && ["accepted", "edited"].includes(primary.decision)
      ? primary.statement
      : "",
    priorityCompetencyIds: state.priorityCompetencyId ? [state.priorityCompetencyId] : [],
    frameworkVersion: "0.1.0",
    guidedDemoState: structuredClone(state),
  };
}

export function restoreGuidedDemoState(cycle) {
  const saved = cycle?.guidedDemoState;
  if (!saved || saved.mode !== GUIDED_DEMO.mode || !Array.isArray(saved.hypotheses)) return null;
  const fresh = createGuidedDemoState();
  const hypotheses = fresh.hypotheses.map((hypothesis) => {
    const match = saved.hypotheses.find((item) => item.id === hypothesis.id);
    if (!match) return hypothesis;
    return {
      ...hypothesis,
      statement: typeof match.statement === "string" && match.statement.trim()
        ? match.statement
        : hypothesis.statement,
      decision: ["pending", "accepted", "edited", "rejected"].includes(match.decision)
        ? match.decision
        : "pending",
    };
  });
  const restored = {
    ...fresh,
    hypotheses,
    primaryHypothesisId: hypotheses.some((item) => item.id === saved.primaryHypothesisId)
      ? saved.primaryHypothesisId
      : "",
    priorityCompetencyId: typeof saved.priorityCompetencyId === "string"
      ? saved.priorityCompetencyId
      : "",
    status: saved.status === "diagnosis-confirmed" ? "diagnosis-confirmed" : "diagnosis-review",
    confirmedAt: saved.confirmedAt || null,
  };
  if (restored.status === "diagnosis-confirmed" && diagnosisConfirmationError(restored)) {
    restored.status = "diagnosis-review";
    restored.confirmedAt = null;
  }
  return restored;
}

export function mountGuidedDemo(root, { initialState = null, onStateChange = null } = {}) {
  if (!root) return null;
  let state = initialState ? structuredClone(initialState) : createGuidedDemoState();

  function render(message = "") {
    root.replaceChildren();

    const steps = element("ol", "workspace-steps");
    for (const [label, current] of [
      ["Challenge", false],
      ["Baseline evidence", false],
      ["Diagnosis hypotheses", state.status !== "diagnosis-confirmed"],
      ["Teacher confirmation", state.status === "diagnosis-confirmed"],
      ["Learning path", false],
    ]) {
      const item = element("li", current ? "is-current" : "", label);
      if (current) item.setAttribute("aria-current", "step");
      steps.append(item);
    }
    root.append(steps);

    const caseCard = element("article", "workspace-card");
    caseCard.append(
      element("p", "workspace-eyebrow", "Guided demo case"),
      element("h3", "", GUIDED_DEMO.title),
      element("p", "", GUIDED_DEMO.context),
      element("p", "demo-data-status", GUIDED_DEMO.dataStatus),
      element("h4", "", "Challenge"),
      element("p", "", GUIDED_DEMO.challenge),
    );
    root.append(caseCard);

    const evidenceCard = element("article", "workspace-card");
    evidenceCard.append(element("h3", "", "Baseline evidence"));
    evidenceCard.append(element("h4", "", "Observations — de-identified aggregates"));
    evidenceCard.append(list(GUIDED_DEMO.baselineEvidence.observations));
    evidenceCard.append(element("h4", "", "Interpretations — not facts"));
    evidenceCard.append(list(GUIDED_DEMO.baselineEvidence.interpretations));
    root.append(evidenceCard);

    const diagnosis = element("section", "workspace-card");
    diagnosis.append(
      element("h3", "", "Diagnosis hypotheses"),
      element("p", "", "These are falsifiable hypotheses, not a verdict on the teacher. Accept, edit, or reject each one."),
    );

    for (const hypothesis of state.hypotheses) {
      const card = element("article", "hypothesis-card");
      const statementLabel = element("label", "", "Hypothesis statement");
      const statement = element("textarea");
      statement.value = hypothesis.statement;
      statement.rows = 4;
      statement.setAttribute("aria-label", `Hypothesis statement for ${hypothesis.id}`);
      statementLabel.append(statement);
      card.append(statementLabel);

      for (const [heading, items] of [
        ["Supporting evidence", hypothesis.supportingEvidence],
        ["Opposing evidence", hypothesis.opposingEvidence],
        ["Missing information", hypothesis.missingInformation],
        ["Relevant competencies", hypothesis.competencyIds.map((id) => `${hypothesis.competencyNames[id]} (${id})`)],
      ]) {
        card.append(element("h4", "", heading), list(items));
      }
      card.append(element("h4", "", "How to test it"), element("p", "", hypothesis.testMethod));
      card.append(element("p", "decision-status", `Teacher decision: ${hypothesis.decision}`));

      const actions = element("div", "workspace-actions");
      for (const [decision, label] of [["accepted", "Accept"], ["edited", "Save edit"], ["rejected", "Reject"]]) {
        const button = element("button", "", label);
        button.type = "button";
        button.addEventListener("click", () => {
          state = reviewHypothesis(state, hypothesis.id, decision, statement.value);
          render(`Hypothesis marked ${decision}.`);
        });
        actions.append(button);
      }
      card.append(actions);

      const primaryLabel = element("label", "primary-choice");
      const primary = element("input");
      primary.type = "radio";
      primary.name = "primary-hypothesis";
      primary.value = hypothesis.id;
      primary.checked = state.primaryHypothesisId === hypothesis.id;
      primary.addEventListener("change", () => {
        state = selectPrimaryHypothesis(state, hypothesis.id);
        render("Primary hypothesis selected.");
      });
      primaryLabel.append(primary, document.createTextNode(" Use as primary hypothesis"));
      card.append(primaryLabel);
      diagnosis.append(card);
    }
    root.append(diagnosis);

    const confirmation = element("section", "workspace-card");
    confirmation.append(element("h3", "", "Teacher confirmation"));
    const primary = state.hypotheses.find((item) => item.id === state.primaryHypothesisId);
    const priorityLabel = element("label", "", "Priority competency");
    const priority = element("select");
    const placeholder = element("option", "", primary ? "Choose one competency" : "Choose a primary hypothesis first");
    placeholder.value = "";
    priority.append(placeholder);
    for (const id of primary?.competencyIds || []) {
      const option = element("option", "", `${primary.competencyNames[id]} (${id})`);
      option.value = id;
      option.selected = state.priorityCompetencyId === id;
      priority.append(option);
    }
    priority.disabled = !primary;
    priority.addEventListener("change", () => {
      state = selectPriorityCompetency(state, priority.value);
      render("Priority competency selected.");
    });
    priorityLabel.append(priority);
    confirmation.append(priorityLabel);

    const error = diagnosisConfirmationError(state);
    const status = element("p", "workspace-status", message || (state.status === "diagnosis-confirmed"
      ? "Diagnosis confirmed by the teacher. Learning-path generation is now unlocked."
      : error));
    status.setAttribute("role", "status");
    confirmation.append(status);

    const actions = element("div", "workspace-actions");
    const confirm = element("button", "", "Confirm diagnosis");
    confirm.type = "button";
    confirm.disabled = Boolean(error) || state.status === "diagnosis-confirmed";
    confirm.addEventListener("click", () => {
      const result = confirmDiagnosis(state);
      state = result.state;
      render(result.ok ? "Diagnosis confirmed by the teacher." : result.reason);
    });
    const learningPath = element("button", "", "Generate learning path");
    learningPath.type = "button";
    learningPath.disabled = !canGenerateLearningPath(state);
    learningPath.addEventListener("click", () => {
      render("Diagnosis confirmed. Learning-path generation is the next step in the growth cycle.");
    });
    actions.append(confirm, learningPath);
    confirmation.append(actions);
    if (!canGenerateLearningPath(state)) {
      confirmation.append(element("p", "blocked-note", "Learning-path generation stays blocked until the teacher confirms the diagnosis."));
    }
    root.append(confirmation);
    onStateChange?.(structuredClone(state));
  }

  render();
  return {
    getState: () => structuredClone(state),
    getCycle: () => guidedDemoCycle(state),
  };
}

if (typeof window !== "undefined" && !document.querySelector("#workspace-tools")) {
  mountGuidedDemo(document.querySelector("#guided-demo-app"));
}
