function requireSummary(payload) {
  if (!payload || payload.schemaVersion !== "peer-viewpoint-request.v1") {
    throw new TypeError("Unsupported peer viewpoint request schema.");
  }
  const summary = payload.summary;
  if (!summary || typeof summary !== "object") {
    throw new TypeError("Peer viewpoint request summary is required.");
  }
  for (const field of ["challenge", "teachingSetting", "learnerContext", "aggregateEvidence"]) {
    if (typeof summary[field] !== "string" || summary[field].trim().length === 0) {
      throw new TypeError(`Peer viewpoint request summary.${field} is required.`);
    }
  }
  return summary;
}

export function createPeerViewpoint(payload) {
  const summary = requireSummary(payload);

  if (summary.teachingSetting === "one-to-one") {
    return {
      kind: "alternative-viewpoint",
      alternativeViewpoint:
        "Another possibility is that the learner has too little silent formulation time before being expected to answer, so short responses may reflect processing load rather than lack of knowledge.",
      practice: {
        title: "Think, write, then speak",
        description:
          "Give the learner 20 seconds to write key words, provide one sentence starter, wait five seconds after the prompt, and then invite a spoken answer.",
        context: "One-to-one language tutoring with a learner who answers accurately in writing but briefly in speech.",
      },
    };
  }

  return {
    kind: "alternative-viewpoint",
    alternativeViewpoint:
      "Another possibility is that public speaking carries more social risk than the language task itself, especially when learners move directly from explanation to whole-class performance without rehearsal.",
    practice: {
      title: "Rehearse in pairs before public sharing",
      description:
        "Provide a sentence frame, allow 90 seconds of pair rehearsal, wait five seconds after inviting responses, and then ask pairs to share one rehearsed idea.",
      context: "Group language classes where learners participate more in pair work than in whole-class discussion.",
    },
  };
}

if (typeof document !== "undefined") {
  const form = document.querySelector("#peer-form");
  const input = document.querySelector("#peer-payload");
  const output = document.querySelector("#peer-output");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      const response = createPeerViewpoint(JSON.parse(input.value));
      output.textContent = JSON.stringify(response, null, 2);
    } catch (error) {
      output.textContent = `Unable to create a peer viewpoint: ${error.message}`;
    }
  });
}
