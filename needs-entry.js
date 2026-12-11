// Needs-oriented homepage entry: teachers start from the problem they
// recognise, in plain language, and land on a preset course search, the
// two-minute check, or a growth cycle. No new data is collected.
import { el } from "./local-store.js";

export const NEEDS = [
  {
    id: "students-not-speaking",
    label: "My students won't speak",
    detail: "Silence in pair work, or the same few voices every time.",
    route: { type: "finder", skill: "d11-classroom-management", query: "" },
  },
  {
    id: "grammar-not-transferring",
    label: "They pass the grammar test but can't use it",
    detail: "Correct in exercises, inaccurate in free writing or speaking.",
    route: { type: "cycle", target: "example-case" },
  },
  {
    id: "lesson-structure",
    label: "My lessons feel unstructured",
    detail: "Activities happen, but goals, evidence, and activities don't line up.",
    route: { type: "finder", skill: "d05-curriculum-design", query: "" },
  },
  {
    id: "assessment-evidence",
    label: "I don't know if they're really learning",
    detail: "Scores arrive too late to change anything in the lesson.",
    route: { type: "finder", skill: "d10-assessment-and-feedback", query: "assessment" },
  },
  {
    id: "feedback-ignored",
    label: "My feedback changes nothing",
    detail: "Learners check the grade and move on without revising.",
    route: { type: "finder", skill: "d10-assessment-and-feedback", query: "feedback" },
  },
  {
    id: "mixed-ability",
    label: "My class spans too many levels",
    detail: "One task has to work for everyone at once.",
    route: { type: "finder", skill: "d12-differentiation-and-inclusion", query: "" },
  },
  {
    id: "ai-materials",
    label: "I'm unsure about AI-made materials",
    detail: "Worksheets look polished; you want a routine to judge them.",
    route: { type: "finder", skill: "d14-digital-and-ai-pedagogy", query: "" },
  },
  {
    id: "not-sure",
    label: "I'm not sure where my gap is",
    detail: "Answer eight short questions and get a starting point.",
    route: { type: "quiz", target: "quiz-heading" },
  },
  {
    id: "own-challenge",
    label: "I have a specific challenge of my own",
    detail: "Bring de-identified evidence from your classroom and work it through.",
    route: { type: "cycle", target: "assistant" },
  },
];

export function needById(id) {
  return NEEDS.find((need) => need.id === id) || null;
}

// Pure routing decision, testable without a browser.
export function routeForNeed(id) {
  const need = needById(id);
  if (!need) return null;
  return { needId: need.id, ...need.route };
}

function scrollToId(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView?.({ behavior: "smooth", block: "start" });
  if (target.tabIndex === undefined || target.tabIndex < 0) target.tabIndex = -1;
  target.focus?.({ preventScroll: true });
}

export function applyNeed(id, { doc = document } = {}) {
  const route = routeForNeed(id);
  if (!route) return null;
  if (route.type === "finder") {
    const skill = doc.querySelector("#finder-skill");
    const search = doc.querySelector("#finder-search");
    if (skill) {
      skill.value = route.skill || "";
      skill.dispatchEvent?.(new Event("change", { bubbles: true }));
    }
    if (search) {
      search.value = route.query || "";
      search.dispatchEvent?.(new Event("input", { bubbles: true }));
    }
    scrollToId("find");
  } else {
    scrollToId(route.target);
  }
  return route;
}

export function mountNeedsEntry(root) {
  if (!root) return null;
  root.replaceChildren();
  const list = el("ul", "needs-grid");
  for (const need of NEEDS) {
    const item = el("li");
    const button = el("button", "need-card");
    button.type = "button";
    button.append(el("strong", "", need.label), el("span", "", need.detail));
    button.addEventListener("click", () => applyNeed(need.id));
    item.append(button);
    list.append(item);
  }
  root.append(list);
  return { needs: NEEDS };
}

if (typeof window !== "undefined") {
  mountNeedsEntry(document.querySelector("#needs-entry"));
}
