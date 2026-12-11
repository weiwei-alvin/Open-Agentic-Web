// Site navigation: mobile menu toggle + current-section marking.
// Presentation only; no product state lives here.
const menuBtn = document.querySelector("#menuBtn");
const siteNav = document.querySelector("#siteNav");
if (menuBtn && siteNav) {
  menuBtn.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      siteNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });
}
const navLinks = [...document.querySelectorAll('#siteNav a[href^="#"]')];
const byId = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
if ("IntersectionObserver" in window && byId.size) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const a of navLinks) a.removeAttribute("aria-current");
        byId.get(entry.target.id)?.setAttribute("aria-current", "true");
      }
    },
    { rootMargin: "-30% 0px -60% 0px" },
  );
  for (const id of byId.keys()) {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  }
}
