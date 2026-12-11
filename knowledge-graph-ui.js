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

  const topicNames = {"DISC-01": "教育學基礎", "DISC-02": "教育心理學", "DISC-03": "學習科學", "DISC-04": "教育哲學與倫理", "DISC-05": "英語語言學", "DISC-06": "第二語言習得", "DISC-07": "語言教學法", "DISC-08": "英語學科教學專業", "DISC-17": "教師語言能力與課堂語言", "DISC-18": "語言測驗與評量", "DISC-09": "課程設計", "DISC-10": "教學設計", "DISC-11": "教材設計與資源發展", "DISC-12": "教育評量", "DISC-19": "數位教育與人工智慧", "DISC-13": "班級經營與課室互動", "DISC-14": "差異化與融合教育", "DISC-16": "教學實習與反思實踐", "DISC-15": "教育研究方法", "DISC-20": "教育政策、法規與學生權益", "DISC-21": "教師專業關係、職涯與福祉"};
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
      <p>${node.courseIds.length ? "Taught in short courses you can open in the Library below." : "Open a related concept below to keep exploring."}</p>
      <h4>Connected concepts</h4><ul>${rels || "<li>—</li>"}</ul>`;
  }

  function render() {
    const q = (search.value || "").trim().toLowerCase();
    const disc = filter.value;
    const nodes = graph.nodes.filter((n) =>
      (!disc || n.referencedByDisciplineIds.includes(disc)) &&
      (!q || `${n.titleZh} ${n.titleEn} ${n.definitionZh}`.toLowerCase().includes(q)));
    list.innerHTML = nodes.map((n) =>
      `<li><button type="button" data-kg-node="${esc(n.id)}">${esc(n.titleZh)} · ${esc(n.titleEn)}</button>
</li>`).join("")
      || "<li>No matching concepts. Try another word.</li>";
    list.querySelectorAll("[data-kg-node]").forEach((btn) => {
      btn.addEventListener("click", () => showDetail(graph.nodes.find((n) => n.id === btn.dataset.kgNode)));
    });
  }

  fetch("knowledge-graph.json")
    .then((r) => r.json())
    .then((data) => {
      graph = data;
      const discs = [...new Set(graph.nodes.flatMap((n) => n.referencedByDisciplineIds))].sort();
      filter.innerHTML = `<option value="">All topics</option>` + discs.map((d) => `<option value="${esc(d)}">${esc(topicNames[d] || d)}</option>`).join("");
      search.addEventListener("input", render);
      filter.addEventListener("change", render);
      render();
      const transfer = graph.nodes.find((n) => n.id === "KN-TRANSFER");
      if (transfer) showDetail(transfer);
    })
    .catch(() => { list.innerHTML = "<li>Concepts could not be loaded. You can still use the courses below.</li>"; });
}
