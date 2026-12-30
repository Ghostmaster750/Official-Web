// A page for each rating of the Aprica range, such as /products/x2/0-68uf-310v-ac. Everything here comes from lib/products.js,
// lib/mlcc.js and the datasheets, so a rating added there gets its page by itself.
import { products, nameOf, ohm, partSlug } from "./products.js";
import { capIn, capCode, capRange, capText, capCurrent, reactance, bleed, si, tidy } from "./calc.js";
import { ladder } from "./mlcc.js";

// The name of one part of each family
export const single = {
  "dc-link": "DC-link capacitor", "ac-film": "AC filter capacitor", x2: "X2 capacitor", fan: "Fan regulator capacitor", polyester: "Polyester capacitor",
  wire: "Wire-wound resistor", "smd-resistor": "SMD resistor", chip: "SMD ceramic capacitor", socket: "IC socket",
};
// The same sizes in metric code
export const metric = { "0201": "0603", "0402": "1005", "0603": "1608", "0805": "2012", "1206": "3216", "1210": "3225", "1808": "4520", "1812": "4532", "1825": "4563", "2010": "5025", "2220": "5750", "2225": "5763", "2512": "6432" };

const n = (x) => x.toLocaleString("en-US", { maximumFractionDigits: 6 });
const size = (d) => `${d.L} × ${d.T} × ${d.H} mm`;
const uniq = (l) => [...new Set(l)];
// Rows of a family that share a page, in order
const groups = (p) => Object.values(p.rows.map((r, k) => ({ ...r, k })).reduce((o, r) => { const s = partSlug(p, r.k); if (s) (o[`_${s}`] ||= []).push(r); return o; }, {}));
const a = (s) => (/^(0|8|18)/.test(s) ? "an" : "a"); // an 0805, an 1812, an 8 pin, a 1206
const and = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} and ${l.at(-1)}` : l[0]);

/* ---- film capacitors ---- one page for each value and voltage, with every size it is made in */
function film(p) {
  return groups(p).map((rows) => {
    const r = rows[0], { uf, v, t } = r.s, u = capIn(uf * 1e6), code = capCode(uf * 1e6), [lo, hi] = capRange(uf * 1e6, parseInt(r.tol.slice(1), 10)), ac = t === "AC", pitch = uniq(rows.map((x) => x.d.P));
    const name = `${single[p.slug]} ${uf} µF, ${v} V ${t}`, many = rows.length > 1;
    const work = [["In other units", `${u.nF} nF, or ${u.pF} pF`], ["Three-digit code", code], [`Real value, at ${r.tol}`, `${capText(lo, uf * 1e6).replace(/ .F$/, "")} to ${capText(hi, uf * 1e6)}`]];
    if (ac) work.push(["Opposition at 50 Hz", si(reactance(uf, 50), "Ω")]);
    if (p.slug === "x2") {
      const b = bleed({ uf: uf * 1.1, v: 253, ac: true, to: 34, s: 1 });
      work.push(["Current at 230 V, 50 Hz", si(capCurrent(uf, 230, 50), "A")], ["Discharge resistor", uf > 0.1 ? `${b.n} × ${ohm(b.each)} in series, ${b.rating[0]} each` : "Not asked for by IEC 60335-1 up to 0.1 µF"]);
    }
    if (p.slug === "ac-film") work.push([`Current at ${v} V, 50 Hz`, si(capCurrent(uf, v, 50), "A")], [`Reactive power at ${v} V`, si(capCurrent(uf, v, 50) * v, "var")]);
    if (p.slug === "dc-link") {
      const b = bleed({ uf: uf * 1.1, v, ac: false, to: 60, s: 60 });
      work.push([`Energy stored at ${v} V`, `${tidy(0.5 * uf * 1e-6 * v * v, 3)} J`], ["Discharge to 60 V in a minute", `${b.n} × ${ohm(b.each)} in series, ${b.rating[0]} each`]);
    }
    const notes = {
      x2: uf > 0.1 ? "The discharge resistor brings the pins of the plug below 34 V within a second. It allows for +10% on the value and 253 V mains." : "At this value, the charge left on the plug is small. Check the standard for your own product.",
      "dc-link": "The resistors allow for +10% on the value. A charged bus can kill, so measure it before you touch anything.",
      "ac-film": "For a clean 50 Hz wave. Switching harmonics add to the current, so include them when you check the heating.",
      fan: "The capacitor sits in series with the fan. The lower its opposition, the faster the fan turns.",
      polyester: "This is a DC rating. Across 230 V mains, use an X2 capacitor instead.",
    };
    return {
      kind: "film", p, slug: partSlug(p, r.k), at: rows.map((x) => x.k), short: `${uf} µF, ${v} V ${t}`, name,
      title: `${name}${p.slug === "x2" ? (many ? ", 3 sizes" : `, ${pitch[0]} mm pitch`) : r.code ? ` (${r.code})` : ", film"}`,
      desc: `${single[p.slug]}, ${uf} µF ${r.tol}, ${v} V ${t}. ${many ? `${rows.length} body sizes, ${and(pitch)} mm pitch` : `Body ${size(r.d)}, pitch ${pitch[0]} mm`}. Drawing, worked values and datasheet from Aprica Components, Mumbai.`,
      lead: `${p.text} This one is ${uf} µF ${r.tol} at ${v} V ${t}${many ? `, in ${rows.length} body sizes` : ""}.`,
      facts: [["Capacitance", `${uf} µF ${r.tol}`], ["Rated voltage", `${v} V ${t}`], ["Code", code], many ? ["Pitch", `${and(pitch)} mm`] : ["Body L × T × H", size(r.d)], ...(many ? [] : [["Pitch", r.d.P2 ? `${r.d.P} and ${r.d.P2} mm, 4 leads` : `${r.d.P} mm`], ["Lead diameter", `${r.d.D} mm`]])],
      also: [`${uf}uF ${v}V${t} capacitor`, `${uf} MFD ${v}V`, r.code && `${r.code} ${v}V${t}`].filter(Boolean),
      work, workNote: notes[p.slug], uf,
    };
  });
}

/* ---- wire-wound resistors ---- one page for each wattage */
const steps = [0.1, 0.22, 0.47, 1, 2.2, 4.7, 10, 22, 47, 100, 220, 470, 1e3, 2.2e3, 4.7e3, 1e4, 2.2e4, 4.7e4];
function wire(p) {
  return p.rows.map((r, k) => {
    const w = r.s.w, top = r.s.ohm[1];
    return {
      kind: "wire", p, slug: partSlug(p, k), at: [k], short: r.label, name: `Wire-wound resistor ${w} W`, title: `Wire-wound resistor ${w} W, ${ohm(0.1).replace(" Ω", "")} Ω to ${ohm(top)}`,
      desc: `${w} W wire-wound resistor, ${ohm(0.1)} to ${ohm(top)}, ±1% or ±5%. Body ${r.d.L} × ${r.d.B} mm. Current and voltage for each value, drawing and datasheet from Aprica, Mumbai.`,
      lead: `An axial power resistor for ${w} W of continuous heat, up to 70 °C around the part. The body is ${r.d.L} mm long and ${r.d.B} mm thick at most.`,
      facts: [["Rated power", `${w} W at 70 °C`], ["At ±5% (J)", `${ohm(r.j[0])} to ${ohm(r.j[1])}`], ["At ±1% (F)", `${ohm(r.f[0])} to ${ohm(r.f[1])}`], ["Body L × Ø", `${r.d.L} × ${r.d.B} mm, maximum`], ["Lead diameter", `${r.dia} mm`], ["Temperature coefficient", "±250 ppm/°C"]],
      also: [`${w}W wire wound resistor`, `${w} watt wirewound resistor`, `WWR ${w}W`],
      table: { title: `What ${w} W allows`, head: ["Resistance", "Highest current", "Voltage at that current"], rows: steps.filter((o) => o <= top).map((o) => [ohm(o), si(Math.sqrt(w / o), "A"), si(Math.sqrt(w * o), "V")]), note: `From I = √(P ÷ R) and V = √(P × R), at the full ${w} W. In use, plan for half the power or less, so the part runs cooler.` },
      hot: [[70, w], [100, +(w * (55 / 85)).toPrecision(2)], [125, +(w * (30 / 85)).toPrecision(2)], [155, 0]],
    };
  });
}

/* ---- chip resistors ---- one page for each size */
const over = { "0201": 50, "0402": 100, "0603": 150, "0805": 300, "1206": 400 }, link = { "0201": 0.5, "0402": 1, "0603": 1 };
const reel = { "0201": "15,000 or 50,000", "0402": "10,000 or 50,000", "0603": "5,000, 20,000 or 50,000", "0805": "5,000 or 20,000", "1206": "5,000 or 20,000", "1210": "5,000 or 20,000" };
function chipR(p) {
  return p.rows.map((r, k) => {
    const s = r.size, w = r.s.w, v = r.volts, knee = (v * v) / w, small = +s < 600;
    return {
      kind: "chipR", p, slug: s, at: [k], short: s, name: `${s} SMD resistor, ${r.power} W`, title: `${s} SMD resistor: ${r.power} W, ${v} V, size in mm`,
      desc: `${s} chip resistor: ${r.power} W, ${v} V, ${r.d.L} × ${r.d.W} mm (metric ${metric[s]}). ${ohm(r.s.ohm[0])} to ${ohm(r.s.ohm[1])}, ±0.1% to ±5%, on reels. Drawing and limits from Aprica, Mumbai.`,
      lead: `A thick film chip resistor, ${r.d.L} mm long and ${r.d.W} mm wide. It takes ${r.power} W up to 70 °C, and ${v} V at most.`,
      facts: [["Inch code", s], ["Metric code", metric[s]], ["Body L × W × t", `${r.d.L} × ${r.d.W} × ${r.d.t} mm`], ["Rated power", `${r.power} W up to 70 °C`], ["Working voltage", `${v} V`], ["Overload voltage", `${over[s] || 500} V`], ["Resistance", `${ohm(r.s.ohm[0])} to ${ohm(r.s.ohm[1])}`], ["0 Ω jumper", `${link[s] || 2} A`], ["Pieces on a reel", reel[s] || "4,000"]],
      also: [`${s} chip resistor`, `SMD resistor ${s}`, `${metric[s]} metric resistor`],
      table: { title: `What ${a(s)} ${s} can take`, head: ["Resistance", "Highest current", "Highest voltage", "Set by"], rows: [1, 10, 100, 1e3, 1e4, 1e5, 1e6].map((o) => { const V = Math.min(Math.sqrt(w * o), v); return [ohm(o), si(V / o, "A"), si(V, "V"), o > knee ? "Voltage" : "Power"]; }), note: `Above ${ohm(+knee.toPrecision(2))}, the ${v} V limit comes before the ${r.power} W limit.` },
      mark: small ? "Nothing is printed on this size. Read the label on the reel." : s === "0603" ? "±5% parts carry three digits: 103 is 10 kΩ. ±1% parts carry a code such as 30E, or three digits with a bar under them." : "±5% parts carry three digits: 103 is 10 kΩ. ±1% parts carry four: 1002 is also 10 kΩ.",
    };
  });
}

/* ---- ceramic chip capacitors ---- one page for each size */
function chipC(p) {
  return p.rows.map((r, k) => {
    const s = r.size, { L, W, t0, t } = r.d, l = ladder(s), thick = t0 === t ? `${t}` : `${t0} to ${t}`, v = l.rows.map((x) => x[0]);
    return {
      kind: "chipC", p, slug: s, at: [k], short: s, name: `${s} SMD ceramic capacitor`, title: `${s} SMD capacitor: size in mm, values, voltage`,
      desc: `${s} ceramic chip capacitor (MLCC): ${L} × ${W} mm, metric ${metric[s]}. Largest value at each voltage from ${n(v[0])} to ${n(v.at(-1))} V DC in ${and(l.kinds.slice(0, 3))}. From Aprica, Mumbai.`,
      lead: `A multilayer ceramic chip, ${L} mm long and ${W} mm wide. We list this size from ${n(v[0])} to ${n(v.at(-1))} V DC.`,
      facts: [["Inch code", s], ["Metric code", metric[s]], ["Body L × W", `${L} × ${W} mm`], ["Thickness", `${thick} mm, by value`], ["Rated voltage", `${n(v[0])} to ${n(v.at(-1))} V DC`], ["Dielectrics", l.kinds.join(", ")], ["Soldering", s === "0603" ? "Reflow or wave" : s === "0805" || s === "1206" ? "Reflow. Wave up to 0.85 mm thick" : "Reflow"]],
      also: [`${s} MLCC`, `${s} chip capacitor`, `${metric[s]} metric capacitor`],
      table: { title: "Largest value at each voltage", head: ["V DC", ...l.kinds], rows: l.rows.map(([x, ...c]) => [n(x), ...c.map((y) => y || "–")]), note: "Smaller values are listed too. The datasheet shows every value by size, voltage and dielectric." },
    };
  });
}

/* ---- IC sockets ---- one page for each number of pins. rows = distance between the rows, in inches */
export const ics = {
  4: [0.3, "PC817 and other optocouplers"], 6: [0.3, "MOC3021 and 4N35 optocouplers"], 8: [0.3, "NE555, LM358 and 24C02"], 14: [0.3, "LM324, CD4011 and most 7400 logic"], 16: [0.3, "ULN2003, 74HC595 and CD4017"],
  18: [0.3, "ULN2803 and PIC16F84A"], 20: [0.3, "74HC245 and ATtiny2313"], 24: [[0.3, "GAL22V10"], [0.6, "6116 memory and 2716 EPROM"]], 28: [[0.3, "ATmega328P and PIC16F876A"], [0.6, "27C256 EPROM and 62256 memory"]],
  32: [0.6, "27C010 EPROM and 29F040 flash"], 40: [0.6, "AT89S52, PIC16F877A and ATmega32"],
};
export const mmOf = { 0.3: "7.62", 0.6: "15.24" };
function socket(p) {
  return groups(p).map((rows) => {
    const pins = String(rows[0].s.pins), list = Array.isArray(ics[pins][0]) ? ics[pins] : [ics[pins]], sil = rows.some((r) => r.label.includes("SIL")), wide = list.map((x) => x[0]), across = wide.map((x) => `${x} inch (${mmOf[x]} mm)`).join(" or ");
    return {
      kind: "socket", p, slug: partSlug(p, rows[0].k), at: rows.map((r) => r.k), short: `${pins} pin`, name: `IC socket ${pins} pin, round pin`, title: `${pins} pin IC socket (IC base), round pin, gold flash`,
      desc: `${pins} pin IC socket, or IC base, with round, turned pins and gold flash. For ICs with rows ${wide.map((x) => mmOf[x]).join(" or ")} mm apart, such as ${list.map((x) => (list.length > 1 ? x[1].split(" and ")[0] : x[1])).join(" or ")}.`,
      lead: `${a(pins) === "an" ? "An" : "A"} ${pins} pin IC base with round, turned contacts and gold flash. Solder it to the board, then plug the IC in and change it without a soldering iron.`,
      facts: [["Pins", `${pins}, in two rows${sil ? ". Also in one row (SIL)" : ""}`], ["Pin pitch", "2.54 mm (0.1 inch)"], ["Rows on the IC", across], ["Contacts", "Round, turned, gold flash"], ...list.map(([i, t]) => [list.length > 1 ? `ICs with ${i} inch rows` : "ICs that fit", t])],
      also: [`${pins} pin IC base`, `${pins} pin DIP socket`, `${pins} pin IC holder`], pins: +pins, list, sil,
      work: [["Pins in each row", String(pins / 2)], ["First pin to last pin", `${+((pins / 2 - 1) * 2.54).toFixed(2)} mm`], ...wide.map((i) => [list.length > 1 ? `Pin field, ${i} inch rows` : "Pin field", `${+((pins / 2 - 1) * 2.54).toFixed(2)} × ${mmOf[i]} mm`]), ["On a 0.1 inch grid", `${pins / 2} holes long, rows ${wide.map((i) => i * 10).join(" or ")} steps apart`], ...(sil ? [["Single in-line", `${pins} pins in ${+((pins - 1) * 2.54).toFixed(2)} mm`]] : [])],
      workNote: "Measured between pin centres. Line up pin 1 with the notch or the dot on the IC.",
    };
  });
}

const make = { "dc-link": film, "ac-film": film, x2: film, fan: film, polyester: film, wire, "smd-resistor": chipR, chip: chipC, socket };
export const parts = products.flatMap((p) => (make[p.slug] ? make[p.slug](p) : []));
export const partsOf = (slug) => parts.filter((x) => x.p.slug === slug);
export const partBy = Object.fromEntries(parts.map((x) => [`${x.p.slug}/${x.slug}`, x]));
export const hrefOf = (x) => `/products/${x.p.slug}/${x.slug}`;
