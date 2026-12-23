// Reads SITE.dataFile (.csv or .xlsx) every time the page is opened.
// Columns: Name, Category, Price, Description, Stock, Image (only Name is required).
const list = document.getElementById("list");
const statusEl = document.getElementById("status");
const search = document.getElementById("search");
const category = document.getElementById("category");
let products = [];

function el(tag, text, cls) {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const shown = products.filter((p) =>
    (!category.value || p.category === category.value) &&
    (p.name + " " + p.category + " " + p.description).toLowerCase().includes(q));
  list.replaceChildren(...shown.map((p) => {
    const li = document.createElement("li");
    if (p.image) {
      const img = el("img", "");
      img.src = "images/" + p.image;
      img.alt = p.name;
      img.loading = "lazy";
      li.append(img);
    }
    const info = el("div", "", "info");
    info.append(el("h3", p.name), el("p", [p.category, p.description].filter(Boolean).join(" · ")));
    const side = el("div", "", "side");
    if (p.price !== "") side.append(el("b", SITE.currency + p.price));
    if (p.stock) side.append(el("span", p.stock, /out/i.test(p.stock) ? "out" : "in"));
    li.append(info, side);
    return li;
  }));
  statusEl.textContent = shown.length ? shown.length + " products" : "No products found.";
}

async function load() {
  try {
    // no-cache: check with the server for a newer file on each visit
    const res = await fetch(SITE.dataFile, { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const book = /\.csv$/i.test(SITE.dataFile)
      ? XLSX.read(await res.text(), { type: "string", raw: true })
      : XLSX.read(await res.arrayBuffer(), { type: "array" });
    const rows = XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]], { defval: "" });
    products = rows.map((row) => {
      const r = {};
      for (const k in row) r[k.trim().toLowerCase()] = String(row[k]).trim();
      return { name: r.name || "", category: r.category || "", price: r.price || "",
               description: r.description || "", stock: r.stock || "", image: r.image || "" };
    }).filter((p) => p.name);
    [...new Set(products.map((p) => p.category).filter(Boolean))].sort()
      .forEach((c) => category.add(new Option(c, c)));
    render();
  } catch (err) {
    console.error(err);
    statusEl.textContent = "Could not load the product list. Please call us for availability.";
  }
}
search.addEventListener("input", render);
category.addEventListener("change", render);
load();
