// Knowledge presentation level filter (System 03): L1 quick understanding
// orients but cannot replace full learning; L4 academic inquiry is an
// extension, never an entry threshold.
const buttons = document.querySelectorAll("[data-level-filter]");
const panels = document.querySelectorAll("[data-level-panel]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    const level = button.getAttribute("data-level-filter");
    for (const b of buttons) b.setAttribute("aria-pressed", String(b === button));
    for (const panel of panels) {
      panel.hidden = level !== "all" && panel.getAttribute("data-level-panel") !== level;
    }
  });
}
