let dictionary = [];
let fuse;

const searchInput = document.getElementById("search");
const programSelect = document.getElementById("program");
const resultsDiv = document.getElementById("results");
const countDiv = document.getElementById("count");
const MAX_RESULTS = 50;

fetch("xfce.json")
  .then(response => response.json())
  .then(data => {
    dictionary = data.map(d => ({ ...d, programs: d.program.split(", ") }));
    fuse = new Fuse(dictionary, {
      keys: ["english", "thai"],
      includeMatches: true,
      ignoreLocation: true,
      threshold: 0.3
    });

    const programs = [...new Set(dictionary.flatMap(d => d.programs))].sort();
    programs.forEach(p => {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      programSelect.appendChild(opt);
    });

    loadFromHash();
  })
  .catch(err => {
    resultsDiv.innerHTML = "<p style='color:red'>❌ โหลด xfce.json ไม่สำเร็จ</p>";
    console.error("Error loading JSON:", err);
  });

function debounce(fn, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), delay);
  };
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// Highlight matched parts (text is escaped piece by piece)
function highlightText(text, matches, key) {
  const locations = [];
  (matches || []).forEach(m => {
    if (m.key === key) locations.push(...m.indices);
  });
  if (!locations.length) return escapeHtml(text);
  locations.sort((a, b) => a[0] - b[0]);
  let result = "";
  let lastIndex = 0;
  locations.forEach(([start, end]) => {
    if (start < lastIndex) return; // skip overlapping ranges
    result += escapeHtml(text.slice(lastIndex, start));
    result += "<mark>" + escapeHtml(text.slice(start, end + 1)) + "</mark>";
    lastIndex = end + 1;
  });
  return result + escapeHtml(text.slice(lastIndex));
}

function updateHash() {
  const params = new URLSearchParams();
  if (searchInput.value.trim()) params.set("q", searchInput.value.trim());
  if (programSelect.value) params.set("p", programSelect.value);
  history.replaceState(null, "", "#" + params.toString());
}

function displayResults() {
  if (!fuse) return;
  const query = searchInput.value.trim();
  const program = programSelect.value;
  resultsDiv.innerHTML = "";

  let results = query
    ? fuse.search(query)
    : dictionary.map(d => ({ item: d, matches: [] }));
  if (program) results = results.filter(r => r.item.programs.includes(program));

  if (!results.length) {
    countDiv.textContent = "";
    resultsDiv.innerHTML = "<p>ไม่พบผลลัพธ์</p>";
    return;
  }

  countDiv.textContent = results.length > MAX_RESULTS
    ? `พบ ${results.length} รายการ (แสดง ${MAX_RESULTS} รายการแรก)`
    : `พบ ${results.length} รายการ`;

  results.slice(0, MAX_RESULTS).forEach(({ item, matches }) => {
    const div = document.createElement("div");
    div.classList.add("entry");

    const eng = document.createElement("span");
    eng.classList.add("english");
    eng.innerHTML = highlightText(item.english, matches, "english");

    const thai = document.createElement("span");
    thai.classList.add("thai");
    thai.innerHTML = " : " + highlightText(item.thai, matches, "thai");

    const prog = document.createElement("span");
    prog.classList.add("program");
    prog.textContent = "📦 " + item.program + "  ⚖️ " + item.license;
    if (item.context) {
      const ctx = document.createElement("span");
      ctx.classList.add("context");
      ctx.textContent = "  [บริบท: " + item.context + "]";
      prog.appendChild(ctx);
    }

    div.append(eng, thai, prog);
    resultsDiv.appendChild(div);
  });
}

function loadFromHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  searchInput.value = params.get("q") || "";
  programSelect.value = params.get("p") || "";
  displayResults();
}

searchInput.addEventListener("input", debounce(() => {
  updateHash();
  displayResults();
}, 200));

programSelect.addEventListener("change", () => {
  updateHash();
  displayResults();
});

window.addEventListener("hashchange", loadFromHash);
