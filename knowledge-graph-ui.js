// Knowledge graph explorer: accessible list + detail, no graph library.
// Data: knowledge-graph.json (same origin). Nodes are stored once and
// referenced by id from multiple disciplines, competencies, and courses.
const root = document.getElementById("knowledge-graph-explorer");
if (root) {
  const search = root.querySelector("[data-kg-search]");
  const filter = root.querySelector("[data-kg-discipline]");
  const list = root.querySelector("[data-kg-list]");
  const detail = root.querySelector("[data-kg-detail]");
  let graph = null;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function relationsFor(id) {
    return graph.edges.filter((e) => e.from === id || e.to === id);
  }

  function showDetail(node) {
    const byId = new Map(graph.nodes.map((n) => [n.id, n]));
    const rels = relationsFor(node.id).map((e) => {
      const other = byId.get(e.from === node.id ? e.to : e.from);
      const arrow = e.from === node.id ? "→" : "←";
      return `<li>${esc(e.type)} ${arrow} ${esc(other.titleZh)} (${esc(other.titleEn)}) — ${esc(e.rationaleZh)}</li>`;
    }).join("");
    detail.innerHTML = `
      <h3>${esc(node.titleZh)} · ${esc(node.titleEn)}</h3>
      <p>${esc(node.definitionZh)}</p>
      <p>Primary discipline: ${esc(node.primaryDisciplineId)} · Referenced by: ${node.referencedByDisciplineIds.map(esc).join(", ")}</p>
      <p>Competency domains: ${node.competencyDomainCodes.map(esc).join(", ")}</p>
      <p>Courses: ${node.courseIds.length ? node.courseIds.map(esc).join(", ") : "—"}</p>
      <h4>Relations</h4><ul>${rels || "<li>—</li>"}</ul>`;
  }

  function render() {
    const q = (search.value || "").trim().toLowerCase();
    const disc = filter.value;
    const nodes = graph.nodes.filter((n) =>
      (!disc || n.referencedByDisciplineIds.includes(disc)) &&
      (!q || `${n.titleZh} ${n.titleEn} ${n.definitionZh}`.toLowerCase().includes(q)));
    list.innerHTML = nodes.map((n) =>
      `<li><button type="button" data-kg-node="${esc(n.id)}">${esc(n.titleZh)} · ${esc(n.titleEn)}</button>
       <span>${n.referencedByDisciplineIds.map(esc).join(" / ")} · ${n.competencyDomainCodes.map(esc).join(", ")}</span></li>`).join("")
      || "<li>No matching knowledge nodes.</li>";
    list.querySelectorAll("[data-kg-node]").forEach((btn) => {
      btn.addEventListener("click", () => showDetail(graph.nodes.find((n) => n.id === btn.dataset.kgNode)));
    });
  }

  fetch("knowledge-graph.json")
    .then((r) => r.json())
    .then((data) => {
      graph = data;
      const discs = [...new Set(graph.nodes.flatMap((n) => n.referencedByDisciplineIds))].sort();
      filter.innerHTML = `<option value="">All disciplines</option>` + discs.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join("");
      search.addEventListener("input", render);
      filter.addEventListener("change", render);
      render();
      const transfer = graph.nodes.find((n) => n.id === "KN-TRANSFER");
      if (transfer) showDetail(transfer);
    })
    .catch(() => { list.innerHTML = "<li>Knowledge graph data could not be loaded.</li>"; });
}
