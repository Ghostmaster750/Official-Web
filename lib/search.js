import { products } from "./products.js";
import { brandBy, catBy, sectorBy } from "./brands.js";
import { isKind, listed } from "./mlcc.js";

// Understands ratings as well as words: 0.1uF, 100nF, 10 KPF, 104K, 275VAC, 10W, 1/4W, 4k7, 24 pin.
// It also forgives spelling, and knows trade words such as "condenser".
const near = (a, b) => Math.abs(a - b) <= b * 0.011;
const stop = new Set(["and", "for", "the", "a", "of", "with", "to", "in", "pcs", "nos", "class", "type", "capacitor", "capacitors", "cap", "caps", "resistor", "resistors", "res", "make", "or", "equivalent", "eqv"]);
const alias = { condenser: "capacitor", condensers: "capacitors", condensor: "capacitor", condensors: "capacitors" };

const hay = products.map((p) => ({
  p, name: `${p.name} ${p.short || ""}`.toLowerCase(),
  text: ` ${[p.name, p.short, p.words, p.slug, catBy[p.cat].name, ...p.brands.flatMap((b) => [brandBy[b].name, brandBy[b].full]), ...(p.rows || []).map((r) => r.code || "")].join(" ").toLowerCase()}`,
  use: ` ${p.apps.map((a) => sectorBy[a].name).join(" ").toLowerCase()} `, // equipment the part goes into
}));
const all = hay.map((h) => h.text + h.use).join(" ");
const vocab = [...new Set([...all.split(/[^a-z]+/).filter((w) => w.length > 3), "capacitor", "capacitors", "resistor", "resistors", ...Object.keys(alias)])];
const has = (text, w) => text.includes(w.length < 3 ? ` ${w}` : w);

// Edits needed to turn one word into the other. Two swapped letters count as one.
function apart(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const c = a[i - 1] === b[j - 1] ? 0 : 1; d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
const spell = (q) => q.replace(/[a-z]{5,}/g, (w) => {
  if (alias[w]) return alias[w]; if (stop.has(w) || all.includes(w)) return w;
  let best = w, d = w.length > 7 ? 3 : 2;
  for (const v of vocab) { if (Math.abs(v.length - w.length) >= d) continue; const k = apart(w, v); if (k < d) { d = k; best = v; } }
  return alias[best] || best;
});

export function parse(raw) {
  const q = spell(raw.toLowerCase().replace(/[µμ]/g, "u"));
  let s = ` ${q.replace(/[ωΩ]/g, " ohm ").replace(/(\d),(\d{3})/g, "$1$2")} `;
  // "capacitor" and "resistor" narrow the category instead of being matched as words
  const cat = /\bcap(acitor)?s?\b/.test(q) ? "capacitors" : /\bres(istor)?s?\b/.test(q) ? "resistors" : null;
  const f = {};
  // take() lifts a rating out of the text, so what is left is words
  const take = (re, fn) => { s = s.replace(re, (...m) => { const keep = fn(m); return keep === false ? m[0] : " "; }); };
  take(/(?:^|\s)(\d*\.?\d+)\s*(?:uf|mfd|mf)?\s*\/\s*(\d{2,4})\s*v?\s*(ac|dc)?(?=\s)/g, (m) => { f.uf = +m[1]; f.v = +m[2]; if (m[3]) f.t = m[3].toUpperCase(); }); // 0.47/310, 0.1/630v
  take(/(\d*\.?\d+)\s*(?:uf|mfd|mf)\b/g, (m) => { f.uf = +m[1]; });
  take(/(\d*\.?\d+)\s*(?:nf|kpf)\b/g, (m) => { f.uf = +m[1] / 1e3; });
  take(/(\d*\.?\d+)\s*pf\b/g, (m) => { f.uf = +m[1] / 1e6; });
  take(/(\d+(?:\.\d+)?)\s*v(?:olts?)?\s*(ac|dc)?\b/g, (m) => { f.v = +m[1]; if (m[2]) f.t = m[2].toUpperCase(); });
  take(/\b(\d)\/(\d\d?)\s*w(?:atts?)?\b/g, (m) => { f.w = m[1] / m[2]; }); // 1/4W, 3/4W, 1/16W
  take(/(\d+(?:\.\d+)?)\s*w(?:atts?)?\b/g, (m) => { f.w = +m[1]; });
  take(/\b(\d+)\s*-?\s*pins?\b/g, (m) => { f.pins = +m[1]; });
  take(/±?\s*(\d+(?:\.\d+)?)\s*%/g, (m) => { f.tol = +m[1]; });
  take(/\b(\d+)(k|r|m)(\d+)\b/g, (m) => { f.ohm = +`${m[1]}.${m[3]}` * { r: 1, k: 1e3, m: 1e6 }[m[2]]; });
  take(/(\d*\.?\d+)\s*(k|m)?\s*ohms?\b/g, (m) => { f.ohm = +m[1] * ({ k: 1e3, m: 1e6 }[m[2]] || 1); });
  // 10k and 470k are resistances. 104k is a capacitor code, unless the search is about resistors.
  if (f.ohm == null && f.uf == null) take(/(?:^|\s)(\d+(?:\.\d+)?)(k|r)(?=\s)/g, (m) => { if (/^\d\d[1-6]$/.test(m[1]) && m[2] === "k" && cat !== "resistors" && f.w == null) return false; f.ohm = +m[1] * (m[2] === "k" ? 1e3 : 1); });
  if (f.uf == null) take(/\b([1-9]\d)([0-6])\s*([jkm])?\b/g, (m) => { f.uf = +m[1] * 10 ** +m[2] / 1e6; });
  if (f.uf == null) take(/(?:^|\s)(0?\.\d+)(?=\s)/g, (m) => { f.uf = +m[1]; });
  if (f.uf == null && cat === "capacitors") take(/(?:^|\s)(\d+(?:\.\d+)?)(?=\s)/g, (m) => { if (/^(0\d{3}|1206|1210|1808|1812|1825|2220|2225)$/.test(m[1])) return false; f.uf = +m[1]; }); // chip sizes stay words
  // Bare numbers are not words, apart from chip sizes such as 0805. SMAJ15A is read as SMAJ.
  let words = s.split(/[^a-z0-9.%]+/).filter((w) => w && !stop.has(w) && !(/^[\d.]+$/.test(w) && (w.length < 4 || !all.includes(w)) && Object.keys(f).length))
    .map((w) => (has(all, w) ? w : (w.match(/^([a-z]{3,})\d/) || []).slice(1).find((x) => vocab.includes(x)) || w));
  const tol = f.tol; delete f.tol;
  if (tol === 1) words.push("1%"); // ±1% means metal film
  // Words that appear nowhere on the site don't rule anything out, as long as something else in the search does
  const lost = words.filter((w) => !has(all, w)), kept = words.filter((w) => has(all, w));
  if (lost.length && (kept.length || Object.keys(f).length)) words = kept;
  return { f, words, lost, cat, used: q, any: words.length || cat || Object.keys(f).length };
}

const rowFits = (r, f, words) => {
  const s = r.s;
  if (s.mlcc) return f.w == null && f.ohm == null && f.pins == null && f.t !== "AC" && listed(s.size, f, words); // looked up in the datasheet tables
  if (f.uf != null && !(s.uf != null && near(s.uf, f.uf))) return false;
  if (f.v != null && !(s.v != null && s.v >= f.v && (!f.t || f.t === s.t))) return false;
  if (f.w != null && !(s.w != null && near(s.w, f.w))) return false;
  if (f.pins != null && s.pins !== f.pins) return false;
  if (f.ohm != null && (s.w == null || (s.ohm && !(f.ohm >= s.ohm[0] && f.ohm <= s.ohm[1])))) return false;
  return true;
};

// Rough limits for families without listed ratings, so a 470 µF search does not suggest ceramic discs.
const limits = {
  "dc-link": { uf: [0.9, 3000], t: "DC", v: [400, 1500] }, "ac-film": { uf: [0.1, 100], t: "AC", v: [200, 700] },
  "motor-start": { uf: [15, 1000], t: "AC", v: [100, 480] }, "motor-run": { uf: [0.8, 120], t: "AC", v: [200, 600] }, fan: { uf: [0.8, 6], t: "AC", v: [200, 450] }, x2: { uf: [0.0009, 10], t: "AC", v: [100, 330] },
  polyester: { uf: [0.0009, 10], t: "DC", v: [50, 1000] }, film: { uf: [0.0009, 1], t: "DC", v: [40, 400] }, supercapacitor: { uf: [1e4, 1e9], t: "DC", v: [0, 50] }, electrolytic: { uf: [0.4, 1e6], t: "DC", v: [0, 500] },
  ceramic: { uf: [1e-7, 0.1], v: [0, 20000] }, mlcc: { uf: [1e-6, 10], t: "DC", v: [0, 200] },
};
const couldBe = (p, f) => {
  const l = limits[p.slug];
  const inside = (x, r) => x == null || (x >= r[0] && x <= r[1]);
  return !l || (inside(f.uf, l.uf) && inside(f.v, l.v) && (!f.t || !l.t || f.t === l.t));
};

// Returns { hits: [{ product, rows, sure }], also: [products], used }
// hits match the search. When a rating is given, rows lists the listed ratings that fit it.
// also are families that could cover the rating but whose values are not listed here.
// used is the search after spelling is corrected. sure marks a match on a product word, not only on a number.
export function search(q) {
  const { f, words, lost, cat, used, any } = parse(q);
  if (!any) return { hits: products.map((product) => ({ product, rows: [] })), also: [], used };
  const rated = Object.keys(f).length > 0;
  // "relay 12V": nothing recognised apart from a voltage, so don't guess
  if (lost.length && !cat && words.every((w) => lost.includes(w)) && f.uf == null && f.ohm == null && f.w == null && f.pins == null) return { hits: [], also: [], used };
  const kind = f.uf != null ? ["capacitors"] : f.ohm != null || f.w != null ? ["resistors", ...(words.length ? ["controls"] : [])] : f.pins != null ? ["connectors"] : null;
  const hits = [], also = [];
  for (const h of hay) {
    const { p } = h;
    if (cat && p.cat !== cat) continue;
    if (!words.every((w) => has(h.text, w) || has(h.use, w))) continue;
    const score = words.reduce((n, w) => n + (h.name.includes(w) ? 2 : 1), 0), sure = words.some((w) => has(h.text, w));
    if (!rated) { hits.push({ product: p, rows: (p.rows || []).filter((r) => words.includes(r.s.size) || (r.s.mlcc && words.some(isKind) && !words.some((w) => /^\d{4}$/.test(w)) && listed(r.s.size, {}, words))), score, sure }); continue; }
    let rows = (p.rows || []).filter((r) => rowFits(r, f, words));
    const sized = (p.rows || []).filter((r) => words.includes(r.s.size)); // "0805 10k" means the 0805 row, not every size
    if (sized.length) rows = rows.filter((r) => sized.includes(r));
    // Among equal matches, the voltage closest to the one asked for comes first
    if (rows.length) hits.push({ product: p, rows, score: score + 5, sure, gap: f.v ? Math.min(...rows.map((r) => (r.s.v ? r.s.v / f.v : 99))) : 0 });
    else if ((kind ? kind.includes(p.cat) : words.length || p.cat === "capacitors") && (!p.rows || limits[p.slug]) && couldBe(p, f)) also.push(p);
  }
  hits.sort((a, b) => b.score - a.score || (a.gap || 0) - (b.gap || 0));
  return { hits, also, used };
}
