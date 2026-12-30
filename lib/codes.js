// A page for each common capacitor code, such as /tools/capacitor-code/104: what it means, and every Aprica part of that value.
import { products, nameOf, pageOf } from "./products.js";
import { readCap, capIn, capText, capRange } from "./calc.js";
import { highest } from "./mlcc.js";

// Where each value is used
const uses = {
  101: "Radio-frequency bypass, crystal circuits and fast filters.", 102: "High-frequency bypass, snubbers and noise filters.", 222: "Snubbers, and class Y filters from the mains to earth.", 332: "Audio filters, timing and small snubbers.",
  472: "Class Y filters, snubbers and tone circuits.", 103: "Bypass, timing and coupling in signal circuits.", 223: "Tone and timing circuits, and noise suppression on small motors.", 333: "Audio coupling, filters and timing.",
  473: "Coupling, timing, and small X2 filters across the mains.", 104: "Decoupling next to an IC. In class X2, interference suppression across the mains.", 224: "X2 mains filters, and decoupling on 5 to 24 V rails.",
  334: "X2 mains filters and capacitive droppers.", 474: "X2 mains filters, audio coupling and supply filtering.", 684: "Larger X2 mains filters, and small motor and lighting circuits.", 105: "Fan regulators, audio coupling and supply filtering.",
  225: "Ceiling fan regulators, and decoupling on low-voltage rails.", 335: "Ceiling fan regulators and audio crossovers.", 475: "Supply filtering at regulators and connectors.", 106: "Bulk decoupling on low-voltage rails, and AC filters in inverters.",
};
const n = (x) => x.toLocaleString("en-US"), one = (s) => s.replace(/s$/, "");
const chips = products.find((p) => p.slug === "chip");

export const codes = Object.keys(uses).sort((a, b) => readCap(a).pf - readCap(b).pf).map((code) => {
  const pf = readCap(code).pf, uf = +(pf / 1e6).toPrecision(6), u = capIn(pf), near = (x) => Math.abs(x - uf) <= uf * 0.011;
  // Every film part of this value: [name, rating, size, address]
  const film = products.filter((p) => p.brands.includes("aprica") && p.rows?.some((r) => r.s.uf)).flatMap((p) => p.rows.map((r, k) => ({ p, r, k })).filter(({ r }) => near(r.s.uf)).map(({ p, r, k }) => [one(nameOf(p)), `${r.s.v} V ${r.s.t}${r.tol ? `, ${r.tol}` : ""}`, r.d ? `${r.d.L} × ${r.d.T} × ${r.d.H} mm, pitch ${r.d.P} mm` : "Size on request", pageOf(p, k)]));
  // The highest voltage this value reaches in each chip size
  const kinds = ["NP0", "X7R", "X5R"], smd = chips.rows.map((r) => [r.size, ...kinds.map((d) => highest(d, r.size, uf))]).filter((r) => r.slice(1).some(Boolean)).map(([size, ...v]) => [size, ...v.map((x) => (x ? `${n(x)} V DC` : "–"))]);
  const value = capText(pf), other = pf >= 1e6 ? `${u.nF} nF` : pf >= 1e5 ? `${u.nF} nF` : pf >= 1e3 ? `${u["µF"]} µF` : `${u.nF} nF`;
  return {
    code, pf, uf, u, value, other, use: uses[code], film, kinds, smd,
    letters: [["J", 5], ["K", 10], ["M", 20]].map(([l, t]) => [`${code}${l}`, `±${t}%`, capRange(pf, t).map((x) => capText(x, pf)).join(" to ")]),
    title: `${code} capacitor value: ${value} or ${other}`,
    desc: `A capacitor marked ${code} is ${value}, or ${other}. What the letters J, K and M add, where the value is used, and the sizes and voltages we list for it.`,
  };
});
export const codeBy = Object.fromEntries(codes.map((c) => [c.code, c]));
