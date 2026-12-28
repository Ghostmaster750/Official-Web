// The maths behind the tools pages, kept apart from the screens so it can be checked on its own (npm test).
const tidy = (n, d = 4) => String(+n.toPrecision(d));
const near = (a, b) => Math.abs(a - b) <= Math.abs(b) * 1e-6;

/* ---- capacitor markings ---- */
export const tolCode = { B: "±0.1 pF", C: "±0.25 pF", D: "±0.5 pF", F: 1, G: 2, H: 3, J: 5, K: 10, M: 20, Z: [-20, 80] };
export const voltCode = { "0J": 6.3, "1A": 10, "1C": 16, "1E": 25, "1V": 35, "1H": 50, "1J": 63, "2A": 100, "2B": 125, "2D": 200, "2E": 250, "2G": 400, "2W": 450, "2J": 630, "2K": 800, "3A": 1000 };
const farad = { p: 1, pf: 1, n: 1e3, nf: 1e3, kpf: 1e3, u: 1e6, uf: 1e6, mf: 1e6, mfd: 1e6 };

// Reads "104K", "2A104J", "0.1 µF", "4n7", "10 KPF" or "2.5 mfd". Returns picofarads, with tolerance and DC voltage if marked.
export function readCap(raw) {
  const s = String(raw).replace(/[µμ]/g, "u").replace(/[\s,]/g, "").toLowerCase();
  let m, out;
  if ((m = s.match(/^(\d+)(p|n|u|r)(\d+)f?([a-z])?$/))) out = { pf: +`${m[1]}.${m[3]}` * (m[2] === "r" ? 1 : farad[m[2]]), t: m[4] };
  else if ((m = s.match(/^(\d*\.?\d+)(kpf|mfd|pf|nf|uf|mf|p|n|u)([a-z])?$/))) out = { pf: +m[1] * farad[m[2]], t: m[3] };
  else if ((m = s.match(/^([0-3][a-z])?(\d\d)(\d)([a-z])?$/))) {
    if (m[1] && !voltCode[m[1].toUpperCase()]) return null;
    out = { pf: +m[2] * 10 ** (m[3] === "9" ? -1 : m[3] === "8" ? -2 : +m[3]), t: m[4], v: m[1] && voltCode[m[1].toUpperCase()], code: true };
    if (m[3] === "7") return null;
  } else if ((m = s.match(/^(\d{1,2})$/))) out = { pf: +m[1], code: true };
  else if ((m = s.match(/^(0?\.\d+)([a-z])?$/))) out = { pf: +m[1] * 1e6, t: m[2] };
  if (!out || !(out.pf > 0) || out.pf > 1e13) return null;
  const letter = out.t?.toUpperCase(); if (letter && !(letter in tolCode)) return null;
  return { pf: +out.pf.toPrecision(12), letter, tol: tolCode[letter], volts: out.v || undefined, code: !!out.code };
}
export function capIn(pf) { return { pF: group(pf), nF: group(pf / 1e3), "µF": group(pf / 1e6) }; }
// `like` keeps a range in the unit of its nominal value
export function capText(pf, like = pf) { return like < 1e3 ? `${tidy(pf)} pF` : like < 1e5 * 0.999 ? `${tidy(pf / 1e3)} nF` : `${tidy(pf / 1e6)} µF`; }
const group = (n) => { const s = String(+n.toPrecision(6)); if (/e/.test(s)) return n.toFixed(12).replace(/0+$/, ""); const [a, b] = s.split("."); return a.replace(/\B(?=(\d{3})+$)/g, ",") + (b ? `.${b}` : ""); };
export function capCode(pf) {
  if (pf < 10) return near(+pf.toFixed(1), pf) ? pf.toFixed(1).replace(".", "R") : null;
  const e = Math.floor(Math.log10(pf) + 1e-9) - 1, n = Math.round(pf / 10 ** e);
  return near(n * 10 ** e, pf) && e <= 6 ? `${n}${e}` : null;
}
export function capRange(pf, tol) {
  if (!tol) return null;
  if (typeof tol === "string") { const d = +tol.match(/[\d.]+/)[0]; return [Math.max(0, pf - d), pf + d]; }
  const [a, b] = Array.isArray(tol) ? tol : [-tol, tol]; return [pf * (1 + a / 100), pf * (1 + b / 100)];
}

/* ---- resistor colours ---- name, fill, digit, power of ten, tolerance % */
export const colours = [
  ["Black", "#17191e", 0, 0], ["Brown", "#7b431d", 1, 1, 1], ["Red", "#cf2a2d", 2, 2, 2], ["Orange", "#f07c12", 3, 3], ["Yellow", "#f5cd1b", 4, 4], ["Green", "#1c8a46", 5, 5, 0.5],
  ["Blue", "#1f55c4", 6, 6, 0.25], ["Violet", "#7a3da2", 7, 7, 0.1], ["Grey", "#878d96", 8, 8], ["White", "#f8f8f6", 9, 9], ["Gold", "#c5962a", null, -1, 5], ["Silver", "#b7bcc4", null, -2, 10],
];
export function readOhm(raw) {
  const s = String(raw).replace(/[Ωω\s,]|ohms?/gi, "");
  let m;
  if ((m = s.match(/^(\d+)([rkm])(\d+)$/i))) return +`${m[1]}.${m[3]}` * { r: 1, k: 1e3, m: 1e6 }[m[2].toLowerCase()];
  if ((m = s.match(/^(\d*\.?\d+)([rkmg])?$/i))) return +m[1] * ({ r: 1, k: 1e3, m: 1e6, g: 1e9 }[(m[2] || "r").toLowerCase()]);
  return null;
}
// n = total bands (4 or 5). Returns { digits, exp, exact } with the nearest value the bands can show.
export function toBands(ohms, n) {
  const sig = n - 2; if (!(ohms > 0)) return null;
  let e = Math.floor(Math.log10(ohms) + 1e-9) - (sig - 1), v = Math.round(ohms / 10 ** e);
  if (v >= 10 ** sig) { v /= 10; e += 1; }
  if (e < -2) { v = Math.round(ohms * 100); e = -2; if (v < 1) return null; }
  if (e > 9) return null;
  return { digits: String(v).padStart(sig, "0").split("").map(Number), exp: e, exact: near(v * 10 ** e, ohms) };
}
export const fromBands = (digits, exp) => +(Number(digits.join("")) * 10 ** exp).toPrecision(6);
export const ohmText = (o) => (o >= 1e6 ? `${tidy(o / 1e6)} MΩ` : o >= 1e3 ? `${tidy(o / 1e3)} kΩ` : `${tidy(o)} Ω`);

/* ---- standard values ---- */
export const E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91];
export const E96 = Array.from({ length: 96 }, (_, i) => Math.round(100 * 10 ** (i / 96)) / 10);
const decade = (x) => Math.floor(Math.log10(x) + 1e-9) - 1;
export function nearest(ohms, series) { const d = decade(ohms), c = [d, d + 1].flatMap((k) => series.map((v) => +(v * 10 ** k).toPrecision(6))); return c.reduce((a, b) => (Math.abs(b - ohms) < Math.abs(a - ohms) ? b : a)); }
export function atMost(ohms, series = E24) { const d = decade(ohms), c = [d - 1, d].flatMap((k) => series.map((v) => +(v * 10 ** k).toPrecision(6))).filter((v) => v <= ohms * (1 + 1e-9)); return Math.max(...c); }

/* ---- capacitor on AC ---- */
export const reactance = (uf, hz) => 1 / (2 * Math.PI * hz * uf * 1e-6);
export const capCurrent = (uf, v, hz) => v / reactance(uf, hz);
export const capFromCurrent = (a, v, hz) => (a / (2 * Math.PI * hz * v)) * 1e6;

/* ---- discharge resistor ---- largest resistor that takes the capacitor from `from` volts to `to` volts in `s` seconds */
export const bleedMax = (uf, from, to, s) => s / (uf * 1e-6 * Math.log(from / to));
export const watts = [["1/8 W", 0.125], ["1/4 W", 0.25], ["1/2 W", 0.5], ["1 W", 1], ["2 W", 2], ["3 W", 3], ["5 W", 5], ["8 W", 8], ["10 W", 10], ["12 W", 12], ["20 W", 20]];

// A practical choice: standard values, split in series so that no resistor sees more than about 250 V, each at half its power rating or less
export function bleed({ uf, v, ac, to, s }) {
  const peak = ac ? v * Math.SQRT2 : v, max = bleedMax(uf, peak, to, s), n = Math.max(1, Math.ceil(v / 250)), each = atMost(max / n), total = n * each, loss = v ** 2 / total;
  return { peak, max, n, each, total, loss, time: total * uf * 1e-6 * Math.log(peak / to), rating: watts.find(([, w]) => w >= 0.25 && w >= (loss / n) * 2) };
}

/* ---- number formats ---- */
export const si = (n, unit) => { const a = Math.abs(n); return a >= 1e6 ? `${tidy(n / 1e6, 3)} M${unit}` : a >= 1e3 ? `${tidy(n / 1e3, 3)} k${unit}` : a >= 1 || a === 0 ? `${tidy(n, 3)} ${unit}` : a >= 1e-3 ? `${tidy(n * 1e3, 3)} m${unit}` : `${tidy(n * 1e6, 3)} µ${unit}`; };
export { tidy };
