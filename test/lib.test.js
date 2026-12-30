// Run with: npm test
import test from "node:test"; import assert from "node:assert/strict";
import * as c from "../lib/calc.js"; import { search } from "../lib/search.js"; import { readBom } from "../lib/bom.js"; import { products, productBy, sheetsOf, pageOf } from "../lib/products.js"; import { lights } from "../lib/lighting.js"; import { readdirSync } from "node:fs"; import { notes } from "../lib/notes.js"; import { categories, sectors, brands } from "../lib/brands.js"; import { circuits } from "../lib/circuits.js";
import { parts, partBy, hrefOf } from "../lib/parts.js"; import { codes } from "../lib/codes.js"; import { titles } from "../lib/titles.js"; import { faq, brandFaq } from "../lib/faq.js"; import { tools, guides } from "../lib/guides.js";
const close = (a, b, p = 0.005) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p, `${a} is not close to ${b}`);

test("capacitor markings", () => {
  for (const [t, pf] of [["104", 1e5], ["104K", 1e5], ["2A104J", 1e5], ["0.1uF", 1e5], ["0.1 µF", 1e5], ["100nF", 1e5], ["100 KPF", 1e5], ["4n7", 4700], ["472M", 4700], ["2u2", 2.2e6], ["2.5 mfd", 2.5e6], ["225K", 2.2e6], ["47", 47], ["4R7", 4.7], ["479", 4.7], [".047", 47000], ["105", 1e6], ["474J", 470000], ["22", 22]]) close(c.readCap(t)?.pf ?? 0, pf, 1e-9);
  const m = c.readCap("2A104J"); assert.equal(m.volts, 100); assert.equal(m.tol, 5); assert.equal(m.letter, "J");
  assert.equal(c.readCap("2J225K").volts, 630);
  for (const t of ["", "abc", "104X", "2Z104J", "0", "12345", "107", "bc547"]) assert.equal(c.readCap(t), null, t);
  for (const [pf, code] of [[1e5, "104"], [4700, "472"], [47, "470"], [4.7, "4R7"], [2.2e6, "225"], [1e6, "105"], [220, "221"], [10, "100"]]) assert.equal(c.capCode(pf), code);
  assert.equal(c.capCode(123456), null);
  assert.deepEqual(c.capIn(1e5), { pF: "100,000", nF: "100", "µF": "0.1" }); assert.deepEqual(c.capIn(4.7), { pF: "4.7", nF: "0.0047", "µF": "0.0000047" }); assert.equal(c.capIn(2.2e6).pF, "2,200,000");
  assert.equal(c.capText(1e5), "0.1 µF"); assert.equal(c.capText(4700), "4.7 nF"); assert.equal(c.capText(47), "47 pF");
  assert.deepEqual(c.capRange(100, 10).map(Math.round), [90, 110]); assert.deepEqual(c.capRange(100, [-20, 80]).map(Math.round), [80, 180]); assert.deepEqual(c.capRange(4.7, "±0.5 pF").map((x) => +x.toFixed(1)), [4.2, 5.2]);
});
test("codes printed on the Aprica range agree with the tool", () => {
  for (const p of products) for (const r of p.rows || []) if (r.code) { const m = c.readCap(r.code); close(m.pf / 1e6, r.s.uf, 1e-9); }
});
test("resistor bands", () => {
  assert.deepEqual(c.toBands(4700, 4), { digits: [4, 7], exp: 2, exact: true }); assert.deepEqual(c.toBands(4700, 5), { digits: [4, 7, 0], exp: 1, exact: true });
  assert.deepEqual(c.toBands(0.47, 4), { digits: [4, 7], exp: -2, exact: true }); assert.deepEqual(c.toBands(10, 4), { digits: [1, 0], exp: 0, exact: true }); assert.deepEqual(c.toBands(1e6, 4), { digits: [1, 0], exp: 5, exact: true });
  assert.equal(c.toBands(4990, 4).exact, false); assert.equal(c.toBands(4990, 5).exact, true); assert.deepEqual(c.toBands(0.1, 4), { digits: [1, 0], exp: -2, exact: true });
  for (const [t, o] of [["4k7", 4700], ["4.7k", 4700], ["470R", 470], ["470", 470], ["1M", 1e6], ["0R22", 0.22], ["10 kΩ", 1e4], ["2.2 ohm", 2.2], ["100 ohms", 100]]) close(c.readOhm(t), o, 1e-9);
  assert.equal(c.readOhm("x"), null); assert.equal(c.ohmText(4700), "4.7 kΩ"); assert.equal(c.fromBands([4, 7], -2), 0.47);
  for (let i = 0; i < 24; i++) for (let e = -2; e <= 7; e++) { const o = +(c.E24[i] * 10 ** e).toPrecision(6), b = c.toBands(o, 4); assert.ok(b.exact, String(o)); close(c.fromBands(b.digits, b.exp), o, 1e-9); }
});
test("standard values", () => {
  assert.equal(c.nearest(4800, c.E24), 4700); assert.equal(c.nearest(9800, c.E24), 10000); assert.equal(c.atMost(184000), 180000); assert.equal(c.atMost(1e5), 1e5); assert.equal(c.atMost(99999), 91000);
  for (const v of [10, 10.2, 10.5, 48.7, 49.9, 97.6]) assert.ok(c.E96.includes(v), String(v));
});
test("mains current and discharge, against published examples", () => {
  close(c.reactance(1, 50), 3183.1, 1e-4); // 1 µF is about 3.18 kΩ at 50 Hz
  close(c.capCurrent(10, 440, 50), 1.382, 0.001); close(c.capFromCurrent(1.382, 440, 50), 10, 0.001);
  // Future Electronics: 184 kΩ takes a mains X capacitor from the peak of 264 V AC to 34 V in 1 s, and dissipates 377 mW
  const R = c.bleedMax(2.27, 264 * Math.SQRT2, 34, 1); close(R, 184000, 0.01); close(264 ** 2 / R, 0.377, 0.01);
});
test("discharge resistor suggestions hold up", () => {
  const m = c.bleed({ uf: 0.68, v: 264, ac: true, to: 34, s: 1 }); assert.deepEqual([m.n, m.each, m.rating[0]], [2, 300000, "1/4 W"]); assert.ok(m.time <= 1);
  const d = c.bleed({ uf: 75, v: 700, ac: false, to: 60, s: 60 }); assert.deepEqual([d.n, d.each, d.rating[0]], [3, 100000, "2 W"]); assert.ok(d.time <= 60); close(d.loss, 1.633, 0.001);
  for (const uf of [0.1, 0.47, 1, 12, 470]) for (const v of [24, 230, 400, 800]) for (const s of [0.5, 1, 5, 60]) { const r = c.bleed({ uf, v, ac: v === 230, to: 15, s }); assert.ok(r.time <= s * 1.0001 && r.each <= r.max); assert.ok(r.time > s * 0.85, `${uf} ${v} ${s} ${r.time}`); }
});
test("markings on SMD resistors", () => {
  // The E-96 table on page 4 of our datasheet
  const table = "100 102 105 107 110 113 115 118 121 124 127 130 133 137 140 143 147 150 154 158 162 165 169 174 178 182 187 191 196 200 205 210 215 221 226 232 237 243 249 255 261 267 274 280 287 294 301 309 316 324 332 340 348 357 365 374 383 392 402 412 422 432 442 453 464 475 487 499 511 523 536 549 562 576 590 604 619 634 649 665 681 698 715 732 750 768 787 806 825 845 866 887 909 931 953 976";
  assert.deepEqual(c.E96.map((v) => Math.round(v * 10)), table.split(" ").map(Number));
  for (const [t, o] of [["103", 1e4], ["1002", 1e4], ["1003", 1e5], ["30E", 2e6], ["01C", 1e4], ["68X", 49.9], ["5R6", 5.6], ["R22", 0.22], ["47R", 47], ["100", 10], ["363", 36000], ["000", 0]]) assert.equal(c.readSmd(t)?.ohms, o, t);
  for (const t of ["", "00A", "97A", "12345", "ABC", "030"]) assert.equal(c.readSmd(t), null, t);
  assert.deepEqual(c.smdMarks(1e4), { three: "103", four: "1002", e96: "01C" }); assert.deepEqual(c.smdMarks(4700), { three: "472", four: "4701", e96: "" }); assert.deepEqual(c.smdMarks(0.22), { three: "R22", four: "R220", e96: "" });
  for (const v of [...c.E24, ...c.E96]) for (let e = -1; e <= 6; e++) { const o = +(v * 10 ** e).toPrecision(6); for (const m of Object.values(c.smdMarks(o))) if (m) close(c.readSmd(m).ohms, o, 1e-6); }
});
test("DC-link maths, against a simulation and published results", () => {
  // Adds up the bridge current through the output cycle, without the formula
  const sim = (M, pf) => { const phi = Math.acos(pf), N = 4000; let sq = 0, av = 0; for (let k = 0; k < N; k++) { const th = ((k + 0.5) / N) * (Math.PI / 3), d1 = (Math.sqrt(3) / 2) * M * Math.sin(Math.PI / 3 - th), d2 = (Math.sqrt(3) / 2) * M * Math.sin(th), a = Math.cos(th - phi), b = -Math.cos(th - phi - (4 * Math.PI) / 3); sq += (d1 * a * a + d2 * b * b) / N; av += (d1 * a + d2 * b) / N; } return Math.sqrt(2 * (sq - av * av)); };
  for (const [M, pf] of [[0.3, 1], [0.61, 1], [0.9, 0.9], [1.1, 0.8], [0.8, 0.5], [1, 0]]) close(c.linkRipple(1, M, pf), sim(M, pf), 1e-4);
  // Vujacic and others, Energies 2018, 11, 471: 3m/4 − 9m²/8 at unity power factor and √3m/4 at zero, where m = M ÷ 2
  for (const m of [0.1, 0.2, 1 / 3]) close(c.linkCharge(2 * m, 1), 0.75 * m - 1.125 * m * m, 1e-3); for (const m of [0.2, 0.5]) close(c.linkCharge(2 * m, 0), (Math.sqrt(3) / 4) * m, 1e-3);
  assert.ok(c.link3({ vdc: 500, vll: 415, irms: 10, pf: 1, khz: 10, dv: 10 }).over); close(c.link3({ vdc: 650, vll: 415, irms: 10, pf: 0.9, khz: 10, dv: 10 }).uf, 18.8, 0.01);
  close(c.link1({ vdc: 400, va: 3000, hz: 50, dv: 20 }).uf, 1194, 0.001);
});
test("search finds what buyers type", () => {
  const top = (q) => search(q).hits[0]?.product.slug, any = (q) => { const r = search(q); return [...r.hits.map((h) => h.product.slug), ...r.also.map((p) => p.slug)]; };
  for (const [q, s] of [["0.1uF 275VAC X2", "x2"], ["fan regulator", "fan"], ["225K 250VAC", "fan"], ["10 W wire-wound", "wire"], ["24 pin socket", "socket"], ["super capacitor", "supercapacitor"], ["electrolitic capasitor", "electrolytic"], ["polyster capacitor", "polyester"], ["starting condenser", "motor-start"], ["running condenser", "motor-run"], ["berg strip", "burg-strips"], ["ic base", "socket"], ["trimpot", "preset"], ["100 kpf 100v", "film"], ["potentiometre", "potentiometer"], ["10k 1/4w cfr", "carbon"], ["vishay x2 capacitor", "x2"], ["transorb", "tvs"], ["mfr 1%", "metal"], ["75uf 700vdc", "dc-link"], ["mov 0.1uf 310vac", "x2"], ["0.47/310", "x2"], ["0.1/630v", "polyester"], ["1/250 fan", "fan"], ["smaj15a", "tvs"], ["0805 capacitor", "chip"], ["x7r 0805 100nf 50v", "chip"], ["smd capacitor", "chip"], ["mlcc 10uf 1206", "chip"], ["1812 capacitor", "chip"], ["1210", "chip"], ["0805 resistor", "smd-resistor"], ["smd resistor 10k 1%", "smd-resistor"], ["1/10w 0603 4k7", "smd-resistor"], ["zero ohm jumper", "smd-resistor"]]) assert.equal(top(q), s, q);
  const chips = (q) => search(q).hits.find((h) => h.product.slug === "smd-resistor")?.rows.map((r) => r.size); // a size picks its own row
  assert.deepEqual(chips("0805 10k 1%"), ["0805"]); assert.deepEqual(chips("2512 resistor"), ["2512"]); assert.deepEqual(chips("3/4w resistor"), ["1812", "2010"]); assert.equal(chips("0402 resistor 15M ohm"), undefined); // above the 10 MΩ limit of 0402
  const caps = (q) => search(q).hits.find((h) => h.product.slug === "chip")?.rows.map((r) => r.size); // answers come from the datasheet tables
  assert.deepEqual(caps("0805 x7r 0.1uf 50v"), ["0805"]); assert.equal(caps("0201 x7r 10uf"), undefined); assert.deepEqual(caps("x7r 1nf 4000v"), ["1808", "1812", "1825", "2220", "2225"]); assert.deepEqual(caps("x5r 220uf"), ["1210"]); assert.equal(caps("0805 100uf x7r"), undefined); assert.deepEqual(caps("x7s capacitor"), ["0402", "0805", "1210"]);
  assert.ok(any("2.5 condenser fan 440v").includes("motor-run")); assert.ok(any("470uf 35v").includes("electrolytic")); assert.ok(any("10k 1/4w 1%").includes("metal")); assert.ok(!any("470uf 35v").includes("ceramic")); assert.ok(any("0.47uf 630v").includes("polyester")); assert.ok(!any("0.47uf 630v").includes("electrolytic")); assert.ok(any("30uf 900vdc").includes("dc-link")); assert.ok(any("10k linear pot").includes("potentiometer")); assert.ok(any("led driver").length > 5);
  for (const q of ["bc547", "lm358", "relay 12v spdt", "transistor", "varistor"]) assert.equal(search(q).hits.length, 0, q);
  assert.equal(search("").hits.length, products.length);
  assert.ok(!search("104k").hits.some((h) => h.product.cat === "resistors")); assert.ok(search("470k resistor").hits.length + search("470k resistor").also.length > 0);
});
test("pasted parts lists", () => {
  const a = readBom("Sr\tPart\tMake\tQty\n1\tBC547\tCDIL\t100\n2\t0.1uF 275VAC X2\tAny\t500\n3\t470uF 35V\tKeltron\t1,000");
  assert.deepEqual(a.map((x) => [x.name, x.qty]), [["BC547, CDIL", "100"], ["0.1uF 275VAC X2, Any", "500"], ["470uF 35V, Keltron", "1,000"]]); assert.equal(a[1].match.slug, "x2"); assert.equal(a[0].match, null);
  const b = readBom("0.1uF 275VAC X2 - 500 nos\n10k 1/4W CFR 5%, 1000 pcs\nLM358 x 25\n2.2uF 250VAC fan regulator capacitor\n\n100 x 7805\nMotor run 10 mfd 440V: 50\nBurg strip 40 pin");
  assert.deepEqual(b.map((x) => [x.name, x.qty]), [["0.1uF 275VAC X2", "500"], ["10k 1/4W CFR 5%", "1000"], ["LM358", "25"], ["2.2uF 250VAC fan regulator capacitor", ""], ["7805", "100"], ["Motor run 10 mfd 440V", "50"], ["Burg strip 40 pin", ""]]);
  assert.deepEqual(b.map((x) => x.match?.slug), ["x2", "carbon", undefined, "fan", undefined, "motor-run", "burg-strips"]);
  assert.deepEqual(readBom("Description\tQty\n7805\t10\nLM317\t20").map((x) => [x.name, x.qty]), [["7805", "10"], ["LM317", "20"]]);
  assert.deepEqual(readBom("1\tDC link 75uF 700VDC\t4 nos\n2\tWire wound 5W 10R\t200 pcs").map((x) => [x.name, x.qty]), [["DC link 75uF 700VDC", "4"], ["Wire wound 5W 10R", "200"]]);
  assert.deepEqual(readBom("\n  \n"), []);
  assert.deepEqual(readBom("Resistor 100k 1/4W 1% MFR qty 2000\nC2 0.47/310 X2 pitch 15   50\nLED driver 12V 2A, 5").map((x) => [x.name, x.qty, x.match?.slug]), [["Resistor 100k 1/4W 1% MFR", "2000", "metal"], ["C2 0.47/310 X2 pitch 15", "50", "x2"], ["LED driver 12V 2A", "5", undefined]]);
});
test("every family has notes, a category row and working links", () => {
  for (const p of products) { assert.equal(notes[p.slug]?.check.length, 3, p.slug); assert.ok(categories.some((k) => k.slug === p.cat && k.jobs.some((j) => j[1] === p.slug)), `${p.slug} has no job`); }
  assert.deepEqual(Object.keys(notes).filter((k) => !productBy[k]), []);
  for (const k of categories) for (const [, s] of k.jobs) assert.equal(productBy[s]?.cat, k.slug, s);
  for (const s of sectors) { assert.ok(circuits[s.slug]); assert.equal(s.needs.length, 3); }
});
test("every Aprica rating has a page, and the numbers on it hold", () => {
  assert.equal(new Set(parts.map(hrefOf)).size, parts.length);
  for (const p of products.filter((x) => x.rows && !["film", "carbon"].includes(x.slug))) p.rows.forEach((r, k) => { if (r.d || p.pins) assert.ok(partBy[pageOf(p, k).replace("/products/", "")]?.at.includes(k), r.label); });
  assert.equal(pageOf(productBy.film, 8), "/products/film?rating=0.1%20%C2%B5F%2C%20100%20V%20DC"); assert.equal(pageOf(productBy.polyester, 1), "/products/polyester");
  const x2 = partBy["x2/0-68uf-310v-ac"], w = Object.fromEntries(x2.work); assert.equal(w["Three-digit code"], "684"); assert.match(w["Discharge resistor"], /2 × 270 kΩ/); assert.deepEqual(partBy["x2/0-1uf-310v-ac"].at, [1, 2, 3]);
  assert.equal(Object.fromEntries(partBy["dc-link/75uf-700v-dc"].work)["Energy stored at 700 V"], "18.4 J");
  assert.deepEqual(partBy["wire/10w"].table.rows.find((r) => r[0] === "10 Ω"), ["10 Ω", "1 A", "10 V"]); assert.deepEqual(partBy["smd-resistor/0805"].table.rows.at(-1), ["1 MΩ", "150 µA", "150 V", "Voltage"]);
  assert.deepEqual(partBy["chip/0805"].table.rows.find((r) => r[0] === "50").slice(1, 4), ["0.022 µF", "10 µF", "10 µF"]);
});
test("capacitor code pages agree with the calculator and the range", () => {
  for (const k of codes) { close(c.readCap(k.code).pf, k.pf, 1e-9); assert.ok(k.film.length + k.smd.length > 0, k.code); }
  const k = codes.find((x) => x.code === "104"); assert.equal(k.value, "0.1 µF"); assert.equal(k.film.length, 7); assert.deepEqual(k.smd.find((r) => r[0] === "0805"), ["0805", "–", "250 V DC", "–"]);
});
test("titles and descriptions fit, and every product and guide has its text", () => {
  const all = [...Object.entries(titles).map(([s, [t, d]]) => [s, t, d]), ...brands.filter((b) => b.title).map((b) => [b.slug, b.title, b.desc]), ...categories.map((k) => [k.slug, k.title, k.desc]), ...sectors.map((s) => [s.slug, s.title, s.desc]), ...tools.map((t) => [t.slug, t.seo, t.desc]), ...guides.map((g) => [g.slug, g.seo, g.desc]), ...parts.map((x) => [hrefOf(x), x.title, x.desc]), ...codes.map((k) => [k.code, k.title, k.desc])];
  for (const [s, t, d] of all) { assert.ok(t.length <= 52, `${s} title is ${t.length}`); assert.ok(d.length >= 100 && d.length <= 158, `${s} description is ${d.length}`); }
  assert.equal(new Set(all.map((x) => x[1])).size, all.length, "two pages share a title"); assert.equal(new Set(all.map((x) => x[2])).size, all.length, "two pages share a description");
  for (const p of products) { assert.ok(titles[p.slug], `${p.slug} has no title`); assert.ok(faq[p.slug]?.length >= 2, `${p.slug} has no questions`); }
  for (const g of guides) { for (const s of g.parts) assert.ok(productBy[s], s); for (const s of g.tools) assert.ok(tools.some((t) => t.slug === s), s); }
  const asked = [...Object.values(faq).flat(), ...brands.filter((b) => b.title).flatMap(brandFaq)]; for (const [q, a] of asked) { assert.match(q, /\?$/); assert.ok(a.length < 330, q); }
  // Words the brand guidelines leave out
  for (const [q, a] of asked) assert.doesNotMatch(`${q} ${a}`, /\b(solutions?|premium|world-class|high-quality|cheapest)\b/i);
});
test("every datasheet and photo named in the data is there", () => {
  const files = new Set(readdirSync(new URL("../public/datasheets", import.meta.url))), pics = new Set(readdirSync(new URL("../public/images", import.meta.url)).map((f) => f.replace(/\.\w+$/, "")));
  const named = [...products.filter((p) => p.brands.includes("aprica")).flatMap((p) => { const s = sheetsOf(p); assert.ok(s.length, `${p.slug} has no datasheet`); return s.map(([, href]) => href.split("/").at(-1)); }), ...lights.map((l) => `Aprica-${l.name.toLowerCase().replaceAll(" ", "-")}.pdf`)];
  for (const f of named) assert.ok(files.has(f), f); assert.equal(new Set(named).size, files.size, "a file in public/datasheets is not linked anywhere");
  for (const p of products) for (const i of [p.img, ...(p.rows || []).map((r) => r.img).filter(Boolean)]) assert.ok(pics.has(i), i);
});
