import { CURRICULUM_MAP, PILOT_MODULE } from "./curriculum.js";

export const GUIDED_DEMO = {
  mode: "guided-demo",
  requiresApiKey: false,
  title: "Correct on the grammar test, inaccurate in free writing",
  context: "Taiwan junior-high English group class, ages 13–15, CEFR A2, 28 students.",
  dataStatus: "Reconstructed, illustrative demo data — not measured results and not current student data.",
  challenge:
    "Learners answer grammar multiple-choice items correctly, but cannot use the same target grammar accurately in free writing. The teacher needs to work out whether the gap reflects knowledge that is only recognisable, task conditions, or practice and feedback design — without treating the selected-response score as proof of usable grammar.",
  baselineEvidence: {
    observations: [
      "24 of 28 learners (86%) answered the target-grammar multiple-choice items correctly.",
      "In a 15-minute free-writing task, accurate use of the target grammar was 32% of attempted target structures.",
      "Only 9 of 28 learners attempted the target structure more than once; most others avoided it or used a simpler known pattern.",
      "Common aggregate error patterns were verb-form errors after time markers and missing agreement in longer sentences.",
      "Task conditions differed: multiple-choice items gave four options and no time pressure; free writing required learners to plan content and language at the same time.",
    ],
    interpretations: [
      "Selected-response success may show recognition knowledge that has not yet become procedural, usable knowledge.",
      "Free writing may overload planning and language control, so learners avoid the target structure.",
      "Practice and feedback may reward choosing the right option more than producing and revising accurate sentences.",
    ],
  },
  hypotheses: [
    {
      id: "hypothesis-declarative-procedural",
      statement:
        "Learners have declarative recognition knowledge of the target grammar, but practice has not yet converted it into procedural knowledge they can retrieve while writing.",
      supportingEvidence: [
        "Multiple-choice accuracy was 86%, while accurate free-writing use was 32%.",
        "Most learners avoided the target structure or fell back on simpler patterns.",
      ],
      opposingEvidence: [
        "Free writing also adds planning demands, so the gap may partly reflect task load rather than knowledge type alone.",
      ],
      missingInformation: ["Accuracy in untimed guided sentence production", "Whether learners can explain the rule in their own words"],
      competencyIds: [
        "d02-second-language-acquisition.declarative-procedural-knowledge",
        "d10-assessment-and-feedback.assessment-alignment",
        "d08-language-skills-pedagogy.writing-pedagogy",
      ],
      competencyNames: {
        "d02-second-language-acquisition.declarative-procedural-knowledge": "Declarative and procedural knowledge",
        "d10-assessment-and-feedback.assessment-alignment": "Assessment alignment",
        "d08-language-skills-pedagogy.writing-pedagogy": "Writing pedagogy",
      },
      testMethod:
        "Compare the same learners on multiple-choice, guided sentence-combining, and short free writing; if guided production is much stronger than free writing, procedural retrieval under writing load is implicated.",
    },
    {
      id: "hypothesis-task-support",
      statement:
        "The free-writing task removes the cues present in multiple-choice items and provides no planning or language scaffold, so cognitive load and avoidance suppress accurate target-grammar use.",
      supportingEvidence: [
        "Multiple-choice items supplied four options; free writing required simultaneous content planning and language control.",
        "Only 9 of 28 learners attempted the target structure more than once.",
      ],
      opposingEvidence: [
        "Some attempted structures were inaccurate even in short sentences, which support alone may not explain.",
      ],
      missingInformation: ["Writing prompt and instructions", "Planning time and supports available", "Sentence length distribution"],
      competencyIds: [
        "d06-instructional-design.scaffolding",
        "d06-instructional-design.task-design",
        "d03-learning-sciences.cognitive-load",
      ],
      competencyNames: {
        "d06-instructional-design.scaffolding": "Scaffolding",
        "d06-instructional-design.task-design": "Task design",
        "d03-learning-sciences.cognitive-load": "Cognitive load",
      },
      testMethod:
        "Keep the writing goal, add brief planning time and a removable sentence-frame scaffold, then compare attempt rate and accurate use with the baseline.",
    },
    {
      id: "hypothesis-practice-feedback",
      statement:
        "Practice and feedback design mainly train and reward selected-response recognition, with too little productive retrieval, revision, and feedback on accurate grammar use in writing.",
      supportingEvidence: [
        "Recognition accuracy is high while productive accurate use and attempt rate are low.",
        "Errors persist in longer sentences, where feedback on final answers may not have required revision.",
      ],
      opposingEvidence: [
        "The baseline does not show what feedback learners actually received or whether they revised earlier writing.",
      ],
      missingInformation: ["Recent practice task types", "Feedback focus and revision opportunities", "Spacing of productive practice"],
      competencyIds: [
        "d07-language-teaching-methodology.practice-design",
        "d10-assessment-and-feedback.feedback",
        "d03-learning-sciences.memory-retrieval",
      ],
      competencyNames: {
        "d07-language-teaching-methodology.practice-design": "Practice design",
        "d10-assessment-and-feedback.feedback": "Feedback",
        "d03-learning-sciences.memory-retrieval": "Memory and retrieval practice",
      },
      testMethod:
        "Replace one recognition exercise with guided sentence-combining, focused feedback, and immediate revision; compare accurate use and attempt rate in a parallel free-writing task.",
    },
  ],
  teacherProgress: {
    notice:
      "Illustrative dimension-level progress for this reconstructed case. This is not a ranking, certification, performance evaluation, or a single teacher score; it shows where evidence is strong, where shortfalls remain, and how much each dimension changed.",
    dimensions: [
      {
        id: "evidence-interpretation",
        name: "Learning evidence interpretation",
        competencyIds: ["d10-assessment-and-feedback.assessment-alignment"],
        currentEvidence: "Teacher now separates selected-response accuracy from free-writing accurate use instead of treating the test score as mastery.",
        shortfall: "",
        baselineLevel: 1,
        revisedLevel: 2,
        transferLevel: 2,
        revisedChange: 1,
        transferChange: 1,
      },
      {
        id: "diagnostic-hypotheses",
        name: "Diagnostic hypothesis quality",
        competencyIds: ["d02-second-language-acquisition.declarative-procedural-knowledge"],
        currentEvidence: "Teacher compares declarative/procedural, task-support, and practice/feedback explanations against opposing evidence.",
        shortfall: "Transfer case still needs stronger use of opposing evidence before choosing an intervention.",
        baselineLevel: 1,
        revisedLevel: 2,
        transferLevel: 1,
        revisedChange: 1,
        transferChange: 0,
      },
      {
        id: "theory-evidence-link",
        name: "Theory and research link",
        competencyIds: ["d02-second-language-acquisition.declarative-procedural-knowledge", "d03-learning-sciences.cognitive-load"],
        currentEvidence: "Teacher links the recognition–production gap to procedural knowledge and writing load.",
        shortfall: "Research evidence and applicability conditions have not yet been checked against an approved source.",
        baselineLevel: 0,
        revisedLevel: 1,
        transferLevel: 1,
        revisedChange: 1,
        transferChange: 1,
      },
      {
        id: "intervention-design",
        name: "Intervention design",
        competencyIds: ["d07-language-teaching-methodology.practice-design", "d06-instructional-design.scaffolding"],
        currentEvidence: "Teacher designs guided sentence-combining with a removable scaffold and revision.",
        shortfall: "",
        baselineLevel: 1,
        revisedLevel: 2,
        transferLevel: 2,
        revisedChange: 1,
        transferChange: 1,
      },
      {
        id: "validation-design",
        name: "Validation design",
        competencyIds: ["d10-assessment-and-feedback.formative-assessment"],
        currentEvidence: "Teacher defines attempt rate and accurate-use rate before the experiment.",
        shortfall: "No parallel-task difficulty check yet, so change cannot be read as causal proof.",
        baselineLevel: 0,
        revisedLevel: 1,
        transferLevel: 1,
        revisedChange: 1,
        transferChange: 1,
      },
    ],
    nextLearningFocus:
      "Strengthen diagnostic transfer: require opposing evidence and a parallel-task check before selecting the next intervention.",
  },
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
    practiceReflection: "",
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
    frameworkVersion: "0.2.0",
    teacherProgress: structuredClone(GUIDED_DEMO.teacherProgress),
    curriculum: structuredClone(CURRICULUM_MAP),
    pilotModule: structuredClone(PILOT_MODULE),
    practiceReflection: state.practiceReflection || "",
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
    practiceReflection: typeof saved.practiceReflection === "string" ? saved.practiceReflection : "",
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
      ["Backward-design module", false],
      ["Practice and reflection", false],
      ["Progress", false],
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

    const journey = element("section", "workspace-card curriculum-journey");
    journey.append(
      element("h3", "", "From shortfall to practice: Backward Design micro-module"),
      element("p", "", CURRICULUM_MAP.p0Narrative),
      element("p", "", `${PILOT_MODULE.id} ${PILOT_MODULE.title} (${PILOT_MODULE.estimatedMinutes} minutes, ${PILOT_MODULE.approvalStatus}). Target competencies: ${PILOT_MODULE.targetCompetencies.join(", ")}.`),
      element("h4", "", "Module outcomes"),
      list(PILOT_MODULE.learningOutcomes),
      element("h4", "", "Authentic practice task"),
      element("p", "", PILOT_MODULE.practiceTask.instructions),
      element("h4", "", "Feedback rubric dimensions"),
      list(PILOT_MODULE.rubricDimensions),
      element("h4", "", "Reflection"),
      list(PILOT_MODULE.reflectionQuestions),
    );
    const reflectionLabel = element("label", "", "Your reflection (de-identified)");
    const reflection = element("textarea");
    reflection.rows = 4;
    reflection.value = state.practiceReflection || "";
    reflection.disabled = !canGenerateLearningPath(state);
    reflection.setAttribute("aria-label", "Practice reflection");
    reflectionLabel.append(reflection);
    journey.append(reflectionLabel);
    const saveReflection = element("button", "", "Save reflection");
    saveReflection.type = "button";
    saveReflection.disabled = !canGenerateLearningPath(state);
    saveReflection.addEventListener("click", () => {
      state = { ...state, practiceReflection: reflection.value };
      render("Reflection saved in this demo state. Review your shortfalls and progress below.");
    });
    journey.append(saveReflection);
    if (!canGenerateLearningPath(state)) {
      journey.append(element("p", "blocked-note", "Confirm the diagnosis first; then complete the module practice task and reflection."));
    }
    root.append(journey);

    const progress = element("section", "workspace-card teacher-progress");
    progress.append(
      element("h3", "", "Your shortfalls and progress"),
      element("p", "blocked-note", GUIDED_DEMO.teacherProgress.notice),
    );
    for (const dimension of GUIDED_DEMO.teacherProgress.dimensions) {
      const item = element("article", "progress-dimension");
      item.append(
        element("h4", "", dimension.name),
        element("p", "", `Current evidence: ${dimension.currentEvidence}`),
        element("p", "", dimension.shortfall ? `Shortfall: ${dimension.shortfall}` : "Shortfall: none identified in this demo evidence."),
        element("p", "", `Baseline level ${dimension.baselineLevel} → revised level ${dimension.revisedLevel} (change ${dimension.revisedChange >= 0 ? "+" : ""}${dimension.revisedChange}); independent transfer level ${dimension.transferLevel} (change ${dimension.transferChange >= 0 ? "+" : ""}${dimension.transferChange}).`),
      );
      progress.append(item);
    }
    progress.append(element("p", "", `Next learning focus: ${GUIDED_DEMO.teacherProgress.nextLearningFocus}`));
    root.append(progress);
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
