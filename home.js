// Fills the home page sections from data files (Title, Details, Image). Image files live in images/.
// To use Excel, change the file name below to .xlsx.
const SECTIONS = { certificates: "data/certificates.csv", recognition: "data/recognition.csv" };

async function fill(id, file) {
  const section = document.getElementById(id);
  try {
    const res = await fetch(file, { cache: "no-cache" });
    if (!res.ok) throw new Error(file + ": HTTP " + res.status);
    const book = /\.csv$/i.test(file)
      ? XLSX.read(await res.text(), { type: "string", raw: true })
      : XLSX.read(await res.arrayBuffer(), { type: "array" });
    const rows = XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]], { defval: "", raw: false });
    const cards = rows.map((row) => {
      const r = {};
      for (const k in row) r[k.trim().toLowerCase()] = String(row[k]).trim();
      if (!r.title) return null;
      const card = document.createElement("article");
      card.className = "card";
      if (r.image) {
        const link = document.createElement("a"); // tap to view full size
        link.href = "images/" + r.image;
        link.target = "_blank";
        const img = document.createElement("img");
        img.src = link.href;
        img.alt = r.title;
        img.loading = "lazy";
        link.append(img);
        card.append(link);
      }
      const h = document.createElement("h3");
      const p = document.createElement("p");
      h.textContent = r.title;
      p.textContent = r.details || "";
      card.append(h, p);
      return card;
    }).filter(Boolean);
    section.querySelector(".tiles").replaceChildren(...cards);
    section.hidden = cards.length === 0; // an empty file hides the section
  } catch (err) {
    console.error(err);
  }
}
for (const [id, file] of Object.entries(SECTIONS)) fill(id, file);
