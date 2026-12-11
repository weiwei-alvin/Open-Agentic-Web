// Native disclosure navigation. Click/touch/keyboard all use the same controls.
const menuBtn = document.querySelector("#menuBtn");
const siteNav = document.querySelector("#siteNav");
if (menuBtn && siteNav) {
  const groups = [...siteNav.querySelectorAll("details")];
  const closeGroups = (except) => {
    groups.forEach(group => { if (group !== except) group.open = false; });
  };
  const closeMenu = () => {
    closeGroups();
    siteNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };
  groups.forEach(group => group.addEventListener("toggle", () => {
    if (group.open) closeGroups(group);
  }));
  menuBtn.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    if (!open) closeGroups();
  });
  siteNav.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("click", event => {
    if (!siteNav.contains(event.target) && !menuBtn.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const open = groups.find(group => group.open);
    if (open) { open.open = false; open.querySelector("summary").focus(); }
    else if (siteNav.classList.contains("open")) { closeMenu(); menuBtn.focus(); }
  });
  window.addEventListener("hashchange", closeMenu);
}
const navLinks = [...document.querySelectorAll('#siteNav a[href^="#"]')];
const byId = new Map(navLinks.map(a => [a.getAttribute("href").slice(1), a]));
const aliases = { featured: "academy", find: "academy", diagnostic: "assessment", "quiz-heading": "assessment", "course-reader": "academy",
  "growth-cycle": "pathways", "example-case": "pathways", "workspace-tools": "pathways", "portfolio-tools": "portfolio" };
function markCurrent(id) {
  for (const a of navLinks) a.removeAttribute("aria-current");
  byId.get(aliases[id] || (id.startsWith("course=") ? "academy" : id))?.setAttribute("aria-current", "true");
}
function markHash() {
  let id;
  try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { id = ""; }
  markCurrent(id);
}
markHash();
window.addEventListener("hashchange", markHash);
