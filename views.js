// Each route exposes only its own page; keep hash deep links and local state.
export const HOME_IDS = new Set(["", "top", "start", "case-of-week", "continue", "main"]);
export const PAGE_ROUTES = {
  pathways: "pathways", "growth-cycle": "pathways", "example-case": "pathways", "workspace-tools": "pathways",
  academy: "academy", featured: "academy", find: "academy",
  diagnostic: "diagnostic", "quiz-heading": "diagnostic",
  "course-reader": "course", knowledge: "knowledge", library: "library",
  studio: "studio", portfolio: "portfolio", "portfolio-tools": "portfolio",
  assessment: "assessment", community: "community", assistant: "assistant",
};
export const WORKSPACE_IDS = new Set(Object.keys(PAGE_ROUTES));
const LABELS = { pathways:"Pathways", academy:"Academy", diagnostic:"Self-reflection check", course:"Course",
  knowledge:"Knowledge", library:"Library", studio:"Studio", portfolio:"Portfolio", assessment:"Assessment",
  community:"Community", assistant:"AI Assistant", about:"Our philosophy" };
const PAGE_ROOTS = new Set(["pathways","academy","knowledge","library","studio","portfolio","assessment","community","assistant","diagnostic","course-reader","workspace-tools","about","philosophy"]);

export function safeHashId(hash = "") {
  const raw = String(hash).replace(/^#/, "");
  try { return decodeURIComponent(raw); } catch { return ""; }
}
export function routeForHash(hash = "") {
  const id = safeHashId(hash);
  if (id === "about" || id === "philosophy") return "about";
  if (id.startsWith("course=")) return "course";
  return Object.hasOwn(PAGE_ROUTES, id) ? PAGE_ROUTES[id] : "home";
}

export function mountViews(doc = document, win = window) {
  const home = doc.querySelector("#home-view");
  const workspace = doc.querySelector("#workspace-view");
  const about = doc.querySelector("#about-view");
  if (!home || !workspace || !about) return null;
  const pages = [...workspace.querySelectorAll("[data-workspace-page]")];
  const pageName = doc.querySelector("#workspace-page-name");
  const homeTitle = doc.title;
  function apply(scroll = true) {
    const route = routeForHash(win.location.hash);
    const isWorkspace = route !== "home" && route !== "about";
    home.hidden = route !== "home";
    workspace.hidden = !isWorkspace;
    about.hidden = route !== "about";
    for (const page of pages) page.hidden = page.dataset.workspacePage !== route;
    doc.body.dataset.view = isWorkspace ? "workspace" : route;
    doc.body.dataset.page = route;
    if (pageName) pageName.textContent = LABELS[route] || "Your workspace";
    doc.title = LABELS[route] ? `${LABELS[route]} — Open Educator Web` : homeTitle;
    if (scroll) {
      const id = safeHashId(win.location.hash);
      const target = id && !PAGE_ROOTS.has(id) && !id.startsWith("course=") ? doc.getElementById(id) : null;
      if (target) target.scrollIntoView?.({ block: "start" });
      else win.scrollTo?.(0, 0);
    }
    return route;
  }
  win.addEventListener("hashchange", () => apply(true));
  apply(false);
  win.addEventListener("load", () => { if (win.location.hash && !safeHashId(win.location.hash).startsWith("course=")) apply(true); }, { once: true });
  return { apply };
}
if (typeof window !== "undefined") mountViews();
