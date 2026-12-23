import { products } from "./products.js";
import { brandBy, catBy } from "./brands.js";

// Understands ratings as well as words: 0.1uF, 100nF, 104K, 275VAC, 10W, 1/4W, 4k7, 24 pin.
const near = (a, b) => Math.abs(a - b) <= b * 0.011;
const stop = new Set(["and", "for", "the", "a", "of", "with", "to", "in", "pcs", "nos", "class", "type", "capacitor", "capacitors", "cap", "caps", "resistor", "resistors"]);

export function parse(q) {
  let s = ` ${q.toLowerCase().replace(/[µμ]/g, "u").replace(/ω|Ω/g, " ohm ").replace(/(\d),(\d{3})/g, "$1$2")} `;
  const f = {};
  const take = (re, fn) => { s = s.replace(re, (...m) => { const keep = fn(m); return keep === false ? m[0] : " "; }); };
  take(/(\d*\.?\d+)\s*(?:uf|mfd|mf)\b/g, (m) => { f.uf = +m[1]; });
  take(/(\d*\.?\d+)\s*nf\b/g, (m) => { f.uf = +m[1] / 1e3; });
  take(/(\d*\.?\d+)\s*pf\b/g, (m) => { f.uf = +m[1] / 1e6; });
  take(/(\d+(?:\.\d+)?)\s*v(?:olts?)?\s*(ac|dc)?\b/g, (m) => { f.v = +m[1]; if (m[2]) f.t = m[2].toUpperCase(); });
  take(/\b1\/(8|4|2)\s*w(?:atts?)?\b/g, (m) => { f.w = 1 / +m[1]; });
  take(/(\d+(?:\.\d+)?)\s*w(?:atts?)?\b/g, (m) => { f.w = +m[1]; });
  take(/\b(\d+)\s*-?\s*pins?\b/g, (m) => { f.pins = +m[1]; });
  take(/\b(\d+)(k|r|m)(\d+)\b/g, (m) => { f.ohm = +`${m[1]}.${m[3]}` * { r: 1, k: 1e3, m: 1e6 }[m[2]]; });
  take(/(\d*\.?\d+)\s*(k|m)?\s*ohms?\b/g, (m) => { f.ohm = +m[1] * ({ k: 1e3, m: 1e6 }[m[2]] || 1); });
  if (f.uf == null) take(/\b([1-9]\d)([0-6])\s*([jkm])?\b/g, (m) => { f.uf = +m[1] * 10 ** +m[2] / 1e6; });
  if (f.uf == null) take(/(?:^|\s)(0?\.\d+)(?=\s)/g, (m) => { f.uf = +m[1]; });
  const words = s.split(/[^a-z0-9.%]+/).filter((w) => w && !stop.has(w));
  // "capacitor" and "resistor" narrow the category instead of being matched as words
  const cat = /\bcap(acitor)?s?\b/.test(q.toLowerCase()) ? "capacitors" : /\bresistors?\b/.test(q.toLowerCase()) ? "resistors" : null;
  return { f, words, cat, any: words.length || cat || Object.keys(f).length };
}

const hay = products.map((p) => ({
  p, name: p.name.toLowerCase(),
  text: ` ${[p.name, p.words, p.slug, catBy[p.cat].name, ...p.brands.flatMap((b) => [brandBy[b].name, brandBy[b].full]), ...(p.rows || []).map((r) => r.code || "")].join(" ").toLowerCase()}`,
}));

const rowFits = (r, f) => {
  const s = r.s;
  if (f.uf != null && !(s.uf != null && near(s.uf, f.uf))) return false;
  if (f.v != null && !(s.v != null && s.v >= f.v && (!f.t || f.t === s.t))) return false;
  if (f.w != null && !(s.w != null && near(s.w, f.w))) return false;
  if (f.pins != null && s.pins !== f.pins) return false;
  if (f.ohm != null && s.ohm && !(f.ohm >= s.ohm[0] && f.ohm <= s.ohm[1])) return false;
  return true;
};

// Rough limits for families without listed ratings, so a 470 µF search does not suggest ceramic discs.
const limits = {
  "motor-start": { uf: [15, 1000], t: "AC" }, "motor-run": { uf: [0.8, 120], t: "AC" }, fan: { uf: [0.8, 6], t: "AC" }, x2: { uf: [0.0009, 10], t: "AC" },
  polyester: { uf: [0.0009, 10], t: "DC" }, supercapacitor: { uf: [1e4, 1e9], t: "DC" }, electrolytic: { uf: [0.4, 1e6], t: "DC" },
  ceramic: { uf: [1e-7, 0.1] }, mlcc: { uf: [1e-6, 10], t: "DC" }, chip: { uf: [1e-7, 100], t: "DC" },
};
const couldBe = (p, f) => {
  const l = limits[p.slug];
  return !l || ((f.uf == null || (f.uf >= l.uf[0] && f.uf <= l.uf[1])) && (!f.t || !l.t || f.t === l.t));
};

// Returns { hits: [{ product, rows }], also: [products] }
// hits match the search. When a rating is given, rows lists the listed ratings that fit it.
// also are families that could cover the rating but whose values are not listed here.
export function search(q) {
  const { f, words, cat, any } = parse(q);
  if (!any) return { hits: products.map((product) => ({ product, rows: [] })), also: [] };
  const rated = Object.keys(f).length > 0;
  const kind = f.uf != null ? "capacitors" : f.ohm != null || f.w != null ? "resistors" : f.pins != null ? "connectors" : null;
  const hits = [], also = [];
  for (const h of hay) {
    const { p } = h;
    if (cat && p.cat !== cat) continue;
    if (!words.every((w) => h.text.includes(w.length < 3 ? ` ${w}` : w))) continue;
    const score = words.reduce((n, w) => n + (h.name.includes(w) ? 2 : 1), 0);
    if (!rated) { hits.push({ product: p, rows: [], score }); continue; }
    const rows = (p.rows || []).filter((r) => rowFits(r, f));
    if (rows.length) hits.push({ product: p, rows, score: score + 5 });
    else if (kind ? p.cat === kind : words.length || p.cat === "capacitors") {
      if ((!p.rows || p.brands.some((b) => b !== "aprica")) && couldBe(p, f)) also.push(p);
    }
  }
  hits.sort((a, b) => b.score - a.score);
  return { hits, also };
}
