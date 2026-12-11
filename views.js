// Homepage / workspace separation. The homepage is focused on four editorial
// sections; every tool lives in a workspace view reached by its anchor.
// Hash routing only — no framework, deep links keep working.
export const HOME_IDS = new Set([
  "", "top", "start", "case-of-week", "continue", "main",
]);

export const WORKSPACE_IDS = new Set([
  "pathways", "growth-cycle", "featured", "example-case", "workspace-tools", "academy", "find",
  "diagnostic", "quiz-heading", "course-reader", "knowledge", "library",
  "studio", "portfolio", "portfolio-tools", "assessment", "community",
  "assistant",
]);

export function safeHashId(hash = "") {
  const raw = String(hash).replace(/^#/, "");
  try { return decodeURIComponent(raw); } catch { return ""; }
}

export function routeForHash(hash = "") {
  const id = safeHashId(hash);
  if (id === "about" || id === "philosophy") return "about";
  if (id.startsWith("course=")) return "workspace";
  if (WORKSPACE_IDS.has(id)) return "workspace";
  return "home";
}

export function mountViews(doc = document, win = window) {
  const home = doc.querySelector("#home-view");
  const workspace = doc.querySelector("#workspace-view");
  const about = doc.querySelector("#about-view");
  if (!home || !workspace || !about) return null;
  function apply(scroll = true) {
    const route = routeForHash(win.location.hash);
    home.hidden = route !== "home";
    workspace.hidden = route !== "workspace";
    about.hidden = route !== "about";
    doc.body.dataset.view = route;
    if (scroll) {
      const id = safeHashId(win.location.hash);
      const target = id && !id.startsWith("course=") ? doc.getElementById(id) : null;
      if (target) target.scrollIntoView?.({ block: "start" });
      else win.scrollTo?.(0, 0);
    }
    return route;
  }
  win.addEventListener("hashchange", () => apply(true));
  apply(false);
  // An initial deep link can point at workspace content mounted after this module.
  win.addEventListener("load", () => {
    if (win.location.hash && !safeHashId(win.location.hash).startsWith("course=")) apply(true);
  }, { once: true });
  return { apply };
}

if (typeof window !== "undefined") {
  mountViews();
}
