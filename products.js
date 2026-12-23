// Shows EVERY column of SITE.dataFile (.csv or .xlsx) as a table, using the file's own headers.
const table = document.getElementById("table");
const statusEl = document.getElementById("status");
const search = document.getElementById("search");
const category = document.getElementById("category");
const sortBox = document.getElementById("sort"); // shown on phones, where headings are hidden
let headers = [], rows = [], catCol = -1;
let sortCol = 0, ascending = true; // products start in A to Z order

function cell(tag, text) {
  const n = document.createElement(tag);
  n.textContent = text;
  return n;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const shown = rows.filter((r) =>
    (!category.value || r[catCol] === category.value) &&
    r.join(" ").toLowerCase().includes(q));
  shown.sort((a, b) =>
    (ascending ? 1 : -1) * a[sortCol].localeCompare(b[sortCol], undefined, { numeric: true, sensitivity: "base" }));
  const head = table.createTHead();
  head.replaceChildren();
  head.insertRow().append(...headers.map((h, i) => {
    const th = cell("th", "");
    const button = cell("button", h + (i === sortCol ? (ascending ? " ▲" : " ▼") : ""));
    button.onclick = () => {
      ascending = i === sortCol ? !ascending : true;
      sortCol = i;
      render();
    };
    if (i === sortCol) th.setAttribute("aria-sort", ascending ? "ascending" : "descending");
    th.append(button);
    return th;
  }));
  sortBox.value = sortCol + (ascending ? ":1" : ":0");
  const body = table.tBodies[0] || table.createTBody();
  body.replaceChildren(...shown.map((r) => {
    const tr = document.createElement("tr");
    r.forEach((value, i) => {
      const h = headers[i].toLowerCase();
      const td = cell("td", value);
      if (h === "image" && value) {
        const img = document.createElement("img");
        img.src = "images/" + value;
        img.alt = "";
        img.loading = "lazy";
        td.replaceChildren(img);
      } else if (/price|mrp/.test(h) && /^[\d.,]+$/.test(value)) {
        td.textContent = SITE.currency + value;
      } else if (/stock|availab/.test(h)) {
        if (/out/i.test(value)) td.className = "out";
      }
      td.dataset.label = headers[i];
      tr.append(td);
    });
    return tr;
  }));
  statusEl.textContent = shown.length ? shown.length + " products" : "No products found.";
}

async function load() {
  try {
    const res = await fetch(SITE.dataFile, { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const book = /\.csv$/i.test(SITE.dataFile)
      ? XLSX.read(await res.text(), { type: "string", raw: true })
      : XLSX.read(await res.arrayBuffer(), { type: "array" });
    const grid = XLSX.utils
      .sheet_to_json(book.Sheets[book.SheetNames[0]], { header: 1, defval: "", raw: false, blankrows: false })
      .map((r) => r.map((v) => String(v).trim()));

    // Header row = first row with 2 or more filled cells (skips a title line above the table).
    const filled = (r) => r.filter(Boolean).length;
    const start = Math.max(0, grid.findIndex((r) => filled(r) > 1));
    const data = grid.slice(start + 1).filter(filled);
    const width = Math.max(0, ...[grid[start] || [], ...data].map((r) => r.length));
    // Keep any column that has a header or at least one value.
    const cols = [...Array(width).keys()].filter((i) => grid[start]?.[i] || data.some((r) => r[i]));
    headers = cols.map((i) => grid[start]?.[i] || "Column " + (i + 1));
    rows = data.map((r) => cols.map((i) => r[i] || ""));

    // Default sort: the product name column, found by its header.
    const find = (re) => headers.findIndex((h) => re.test(h));
    sortCol = Math.max(0, [/name/i, /medicine|product|item|drug/i].map(find).find((i) => i >= 0) ?? 0);

    catCol = headers.findIndex((h) => h.toLowerCase() === "category");
    category.hidden = catCol < 0;
    if (catCol >= 0)
      [...new Set(rows.map((r) => r[catCol]).filter(Boolean))].sort()
        .forEach((c) => category.add(new Option(c, c)));
    headers.forEach((h, i) => sortBox.add(new Option(h + ": A to Z", i + ":1"), null));
    headers.forEach((h, i) => sortBox.add(new Option(h + ": Z to A", i + ":0"), null));
    render();
  } catch (err) {
    console.error(err);
    statusEl.textContent = "Could not load the product list. Please call us for availability.";
  }
}
search.addEventListener("input", render);
category.addEventListener("change", render);
sortBox.addEventListener("change", () => {
  const [col, dir] = sortBox.value.split(":");
  sortCol = Number(col);
  ascending = dir === "1";
  render();
});
load();
