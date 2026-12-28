import { search } from "./search.js";
// Turns pasted rows into enquiry lines. Handles cells copied from Excel (tabs), and plain lines such as "0.1uF 275VAC X2 - 500 nos".
const num = (s) => { const m = String(s).trim().match(/^(\d[\d,]*)(?:\.0+)?$/); return m ? +m[1].replace(/,/g, "") : null; };
const unit = "(?:pcs?|nos?|numbers?|pieces?|units?|qty|quantity|reels?|sets?)";
const isHead = (cells) => cells.some((c) => /^(sr|s\.?\s*no|sl\.?\s*no|qty|quantity|part|part\s*(no|number)|description|item|value|component|make|package|ref(erence)?|designator)\b\.?/i.test(c.trim())) && !cells.some((c) => /\d/.test(c));

export function readBom(text) {
  const rows = String(text).split(/\r?\n/).map((l) => l.replace(/\u00a0/g, " ").trimEnd()).filter((l) => l.trim());
  const grid = rows.map((l) => (l.includes("\t") ? l.split("\t") : / {3,}|;/.test(l.trim()) ? l.trim().split(/ {3,}|;/) : [l]).map((c) => c.trim()));
  let qcol = -1; const out = [];
  // A first column that counts 1, 2, 3 is a serial number, not a quantity
  const body = grid.filter((g) => !isHead(g)), serial = body.length > 1 && body.every((g, i) => g.length > 1 && num(g[0]) === num(body[0][0]) + i);
  for (const cells of grid) {
    if (isHead(cells)) { qcol = cells.findIndex((c) => /qty|quantity|nos\b/i.test(c)); continue; }
    let use = cells.map((c, i) => ({ c, i })).filter((x) => x.c && !(serial && x.i === 0)), qty = "";
    if (use.length > 1) {
      const q = use.find((x) => x.i === qcol && num(x.c) != null) || [...use].reverse().find((x) => num(x.c) != null || new RegExp(`^\\d[\\d,]*\\s*${unit}\\.?$`, "i").test(x.c));
      if (q) { qty = q.c; use = use.filter((x) => x !== q); }
    }
    let name = use.map((x) => x.c).join(", ");
    if (!qty) {
      const m = name.match(/[\s,:=(-]*\b(?:qty|quantity)\.?\s*[:=-]?\s*(\d[\d,]*)\)?/i) || name.match(new RegExp(`[\\s,:=x×*(-]*\\b(\\d[\\d,]*\\s*k?)\\s*${unit}\\b\\.?\\)?`, "i")) || name.match(/^(\d[\d,]*)\s*[x×*]\s+(?=\S)/i) || name.match(/\s*(?:[,:=]|\s[-–x×*])\s*(\d[\d,]*)\s*$/i);
      if (m && (m.index > 0 || m[0].length < name.length)) { qty = m[1].trim(); name = (name.slice(0, m.index) + " " + name.slice(m.index + m[0].length)).trim().replace(/[\s,:=–-]+$/, ""); }
    } else qty = qty.replace(new RegExp(`\\s*${unit}\\.?$`, "i"), "");
    name = name.replace(/\s+/g, " ").trim(); if (!name) continue;
    out.push({ name, qty, match: matchOf(name) });
  }
  return out;
}
// The product family a line most likely belongs to. Only confident matches are returned.
export function matchOf(name) {
  const { hits, also } = search(name), top = hits[0]?.sure ? hits[0].product : !hits.length && also.length === 1 ? also[0] : null;
  return top ? { slug: top.slug, name: top.short || top.name } : null;
}
