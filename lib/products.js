// Every component on the site. To change a rating, edit its row here.
// A row's `s` part is what search reads: uf = microfarads, v = volts, t = AC or DC, w = watts, pins, ohm = [min, max], size = chip size.
// `sheet` is the PDF in public/datasheets, on the family, or on each rating where every rating has its own.
// `d` is what the drawing uses, in mm: L length, T thickness, H height, P pitch, P2 second pitch, D lead diameter.
// A chip resistor has L length, W width, t thickness, and a and b, the length of its terminations on the top and the underside.
// A chip capacitor has L, W, t0 and t, the thinnest and thickest, and m, the length of its terminations.

import { most, volts } from "./mlcc.js";

const cap = (uf, v, t, L, T, H, P, D, extra = {}) => ({
  label: `${uf} µF, ${v} V ${t}`,
  s: { uf, v, t, ...(extra.s || {}) },
  d: L ? { L, T, H, P, D, P2: extra.P2 } : null,
  code: extra.code,
  tol: extra.tol,
  lead: extra.lead,
  img: extra.img,
  sheet: extra.sheet,
});

const film = "Metallised polypropylene film";

export const products = [
  {
    slug: "dc-link", name: "DC-link capacitors", cat: "capacitors", brands: ["aprica"], img: "dc-link",
    apps: ["solar", "ev", "industrial"],
    text: "Film capacitors that hold the DC bus steady between the rectifier and the switching stage in inverters, chargers and drives.",
    words: "dc link dclink bus mkp mpp polypropylene inverter ups snubber smoothing film",
    ask: ["Capacitance and DC bus voltage", "Ripple current, switching frequency and ambient temperature", "Board space, pitch and number of leads"],
    shape: "box",
    rows: [
      cap(12, 800, "DC", 31.5, 18, 33, 27.5, 0.8, { tol: "±10%", img: "dc-link-12", sheet: "Aprica-DC-link-capacitor-12uF-800V-DC" }),
      cap(20, 800, "DC", 42, 24, 44, 37.5, 1.0, { tol: "±10%", img: "dc-link-20", sheet: "Aprica-DC-link-capacitor-20uF-800V-DC" }),
      cap(75, 700, "DC", 57.5, 35, 50, 52.5, 1.2, { tol: "±10%", P2: 20.3, img: "dc-link", sheet: "Aprica-DC-link-capacitor-75uF-700V-DC" }),
    ],
    specs: [
      ["Dielectric", film], ["Construction", "Non-inductive, self-healing"], ["Case and fill", "Flame-retardant PBT case, epoxy fill, UL94 V‑0 grade materials"],
      ["Leads", "Tinned copper"], ["Dissipation factor", "0.0020 or less at 1 kHz, 25 °C"], ["Insulation (RC)", "5,000 s or more at 100 V DC, 60 s"],
      ["Operating temperature", "−40 to +85 °C"], ["Maximum altitude", "2,000 m"], ["Reference standards", "GB/T 17702, IEC 61071"],
    ],
    extra: { title: "Permitted overvoltage", rows: [["1.1 × rated", "30% of on-load time"], ["1.15 × rated", "30 minutes a day"], ["1.2 × rated", "5 minutes a day"], ["1.3 × rated", "1 minute a day"], ["1.5 × rated", "100 ms, up to 1,000 times in service life"]] },
    note: "Dimensions are nominal, ±1 mm on the body and ±0.5 mm on pitch. Lead length is confirmed with your quotation.",
  },
  {
    slug: "ac-film", name: "AC filter capacitors", cat: "capacitors", brands: ["aprica"], img: "ac-film",
    apps: ["solar", "ev", "industrial"],
    text: "Polypropylene capacitors for AC filtering and compensation in UPS systems, inverters and power supplies.",
    words: "ac filter film mpp mkp polypropylene ups inverter output",
    ask: ["Capacitance and AC voltage", "Line frequency and ripple current", "Any safety approvals the circuit needs"],
    shape: "box",
    rows: [
      cap(0.33, 440, "AC", 26.5, 10, 19, 22.5, 0.8, { tol: "±10%", img: "ac-film", sheet: "Aprica-AC-filter-capacitor-0.33uF-440V-AC" }),
      cap(10, 300, "AC", 41.5, 24, 40, 37.5, 1.0, { tol: "±10%", img: "ac-film-10", sheet: "Aprica-AC-filter-capacitor-10uF-300V-AC" }),
    ],
    specs: [
      ["Dielectric", film], ["Construction", "Non-inductive, self-healing"], ["Case and fill", "Flame-retardant PBT case, epoxy fill, UL94 V‑0 grade materials"],
      ["Leads", "Tinned copper"], ["Dissipation factor", "0.0020 or less at 1 kHz, 25 °C"], ["Insulation (RC)", "5,000 s or more at 100 V DC, 60 s"],
      ["Operating temperature", "−40 to +85 °C"], ["Maximum altitude", "2,000 m"], ["Reference standard", "GB/T 3667.1"],
    ],
    note: "Dimensions are nominal, ±1 mm on the body and ±0.5 mm on pitch. Lead length is confirmed with your quotation.",
  },
  {
    slug: "x2", name: "X2 suppression capacitors", cat: "capacitors", brands: ["aprica"], img: "x2",
    apps: ["drivers", "solar", "ev", "consumer", "industrial"],
    text: "Class X2 box capacitors that suppress interference across the AC input of power supplies, drivers and appliances.",
    words: "x2 class x 2 safety suppression interference emi rfi across the line mains box mpx mkp polypropylene",
    ask: ["Capacitance and AC voltage", "Lead pitch and maximum height", "Safety approvals your product needs"],
    shape: "box",
    rows: [
      cap(0.047, 310, "AC", 10, 5, 11, 7.5, 0.6), cap(0.1, 310, "AC", 10, 6, 12, 7.5, 0.6), cap(0.1, 310, "AC", 13, 6, 12, 10, 0.6),
      cap(0.1, 310, "AC", 18, 5, 11, 15, 0.8), cap(0.22, 310, "AC", 18, 6, 12, 15, 0.8), cap(0.33, 310, "AC", 18, 8.4, 14.5, 15, 0.8),
      cap(0.47, 310, "AC", 18, 9.5, 15.5, 15, 0.8), cap(0.68, 310, "AC", 18, 10.8, 19, 15, 0.8),
    ].map((r) => ({ ...r, tol: "±10%" })),
    specs: [
      ["Dielectric", film], ["Construction", "Non-inductive, self-healing"], ["Case", "Plastic case sealed with epoxy resin"], ["Leads", "Copper-clad steel, 20 mm minimum"],
      ["Rated voltage", "310 V AC"], ["Impulse voltage", "2.5 kV"], ["Dissipation factor", "0.0015 or less at 1 kHz"],
    ],
    note: "Body dimensions ±0.5 mm, pitch ±1 mm. Other values and voltages are available to order.",
    sheet: "Aprica-X2-suppression-capacitor-310V-AC",
  },
  {
    slug: "fan", name: "Metallised polypropylene safety film capacitors (for fan regulators)", short: "Fan regulator capacitors", cat: "capacitors", brands: ["aprica"], img: "fan",
    apps: ["consumer"],
    text: "Dipped metallised polypropylene capacitors that set the speed steps in ceiling fan regulators.",
    words: "fan regulator capacitor metalised metallized speed safety dip mpp polypropylene cbb22 cbb61 ceiling 105k 155k 225k 255k 335k 355k 405k",
    ask: ["Capacitance for each speed step", "AC voltage", "Lead pitch and forming"],
    shape: "dip",
    rows: [
      cap(1, 250, "AC", 29, 5.8, 12, 27.5, 0.8, { code: "105K", img: "fan-1" }), cap(1.5, 250, "AC", 29, 6.9, 13.4, 27.5, 0.8, { code: "155K", img: "fan-1" }),
      cap(2.2, 250, "AC", 29, 7.5, 16, 27.5, 0.8, { code: "225K", img: "fan" }), cap(2.5, 250, "AC", 29, 8.4, 16.5, 27.5, 0.8, { code: "255K", img: "fan" }),
      cap(3.3, 250, "AC", 29, 9.3, 18, 27.5, 0.8, { code: "335K", img: "fan-3" }), cap(3.5, 250, "AC", 29, 9.6, 18, 27.5, 0.8, { code: "355K", img: "fan-3" }),
      cap(4, 250, "AC", 29, 9.8, 18.7, 27.5, 0.8, { code: "405K", img: "fan-3" }),
    ].map((r) => ({ ...r, tol: "±10%" })),
    specs: [["Dielectric", film], ["Marked voltage", "250 V AC"], ["Tolerance", "±10% (K)"], ["Lead length", "25 mm minimum"], ["Climatic category", "40/85/21"]],
    note: "Body dimensions are maximums. Pitch ±1 mm.",
    sheet: "Aprica-fan-regulator-capacitor-250V-AC",
  },
  {
    slug: "polyester", name: "Metallised polyester capacitors", cat: "capacitors", brands: ["aprica"], img: "polyester",
    apps: ["drivers", "consumer", "industrial"],
    text: "General-purpose dipped film capacitors for coupling, bypass and filtering in DC and signal circuits.",
    words: "polyester polyster mylar pet mpet mkt cl21 cl20 dip dipped 104k metalised metallized coupling bypass",
    ask: ["Capacitance and DC voltage", "Lead pitch and body style", "Tolerance"],
    shape: "dip",
    rows: [
      cap(0.1, 630, "DC", 24, 5, 9.5, 22.5, 0.8, { code: "104K", tol: "±10%" }),
      cap(0.1, 400, "DC", 0, 0, 0, 0, 0, { code: "104" }), cap(0.1, 250, "DC", 0, 0, 0, 0, 0, { code: "104" }),
    ],
    specs: [["Dielectric", "Metallised polyester film"], ["Lead length", "22 mm minimum"], ["Climatic category", "40/85/21"]],
    note: "Body dimensions are maximums. Pitch ±1 mm.",
    sheet: "Aprica-polyester-film-capacitor",
  },
  {
    slug: "film", name: "Mini box film capacitors", cat: "capacitors", brands: ["aprica"], img: "film",
    apps: ["consumer", "industrial", "drivers"],
    text: "Miniature polyester box capacitors on a 5 mm pitch, for blocking, bypass, coupling and low-pulse circuits.",
    words: "mini box 5mm subminiature polyester mkt blocking bypass 104j",
    ask: ["Capacitance and DC voltage", "Loose, cut or taped leads", "Quantity per value"],
    shape: "box",
    rows: [
      ...[0.001, 0.0022, 0.0033, 0.0047, 0.01, 0.022, 0.033, 0.047, 0.1, 0.22].map((uf) =>
        [0.0022, 0.0033, 0.033, 0.047].includes(uf) ? cap(uf, 100, "DC", 0) : cap(uf, 100, "DC", 7.2, 2.5, 6.5, 5, 0.5)),
      cap(0.33, 100, "DC", 7.2, 3.5, 7.5, 5, 0.5), cap(0.47, 100, "DC", 7.2, 4.5, 9.5, 5, 0.5), cap(0.68, 100, "DC", 0),
    ].map((r) => ({ ...r, tol: "±5%" })),
    specs: [["Dielectric", "Metallised polyester film"], ["Construction", "Non-inductive, self-healing"], ["Case", "Plastic case sealed with epoxy resin"], ["Rated voltage", "100 V DC"], ["Tolerance", "±5% (J)"], ["Lead length", "18 mm minimum"], ["Climatic category", "40/85/21"]],
    note: "Dimensions ±0.5 mm.",
    sheet: "Aprica-mini-box-capacitor-100V-DC",
  },
  {
    slug: "chip", name: "SMD multilayer ceramic capacitors", h1: "SMD multilayer ceramic capacitors (MLCC)", short: "SMD ceramic capacitors", cat: "capacitors", brands: ["aprica"], img: "chip", apps: ["consumer", "industrial", "solar", "ev", "drivers"],
    text: "Surface-mount ceramic capacitors (MLCC) for decoupling, bypass and filtering, in low, medium and high voltage.",
    words: "smd smt mlcc chip ceramic 0201 0402 0603 0805 1206 1210 1808 1812 1825 2220 2225 np0 npo c0g cog x7r x5r x6s x7s y5v decoupling bypass high voltage", ask: ["Size and dielectric", "Capacitance and tolerance", "DC voltage and quantity"],
    shape: "mlcc",
    // Size, then L, W, thinnest and thickest T, and the length of the termination. What is listed in each size is in lib/mlcc.js
    rows: [
      ["0201", 0.6, 0.3, 0.3, 0.3, 0.15], ["0402", 1, 0.5, 0.5, 0.5, 0.25], ["0603", 1.6, 0.8, 0.5, 0.8, 0.4], ["0805", 2, 1.25, 0.5, 1.25, 0.5], ["1206", 3.2, 1.6, 0.8, 1.6, 0.6], ["1210", 3.2, 2.5, 0.85, 2.5, 0.75],
      ["1808", 4.5, 2.03, 1.25, 2, 0.75], ["1812", 4.5, 3.2, 1.25, 2.8, 0.75], ["1825", 4.6, 6.3, 1.6, 2.8, 0.26], ["2220", 5.7, 5, 1.6, 2.8, 0.3], ["2225", 5.7, 6.3, 1.6, 2.8, 0.3],
    ].map(([size, L, W, t0, t, m]) => ({ label: size, size, s: { size, mlcc: true }, d: { L, W, t0, t, m } })),
    specs: [["NP0", "−55 to +125 °C, ±30 ppm/°C"], ["X7R", "−55 to +125 °C, ±15%"], ["X5R", "−55 to +85 °C, ±15%"], ["X6S", "−55 to +105 °C, ±22%"], ["X7S", "−55 to +125 °C, ±22%"], ["Y5V", "−25 to +85 °C, +30/−80%"],
      ["Termination", "Nickel and tin, lead-free"], ["RoHS and REACH", "Complies"]],
    extra: { title: "Tolerances", rows: [["NP0 up to 5 pF", "±0.05, ±0.1 or ±0.25 pF"], ["NP0 above 5, below 10 pF", "±0.25 or ±0.5 pF"], ["NP0 of 10 pF and above", "±1, ±2, ±5 or ±10%"], ["X7R", "±5, ±10 or ±20%"], ["X5R, X6S and X7S", "±10 or ±20%"], ["Y5V", "±20% or −20/+80%"]] },
    note: "Sizes are inch codes. Dimensions are nominal. The highest values come at the lowest voltages, so check the pair you need in the datasheet. It lists every value by size, voltage and dielectric, including X6S, X7S and Y5V.",
    sheet: "Aprica-SMD-multilayer-ceramic-capacitors",
  },
  {
    slug: "motor-start", name: "Motor start capacitors", cat: "capacitors", brands: ["jimcap"], img: "motor-start", apps: ["industrial", "consumer"],
    text: "Capacitors for the starting circuit of single-phase motors. They work intermittently, while the motor accelerates.",
    words: "motor start starting single phase pump compressor cd60 water borewell", ask: ["Capacitance and AC voltage", "Duty cycle and frequency", "Case size and terminals"],
  },
  {
    slug: "motor-run", name: "Motor run capacitors", cat: "capacitors", brands: ["jimcap"], img: "motor-run", apps: ["industrial", "consumer"],
    text: "AC capacitors rated for continuous duty in the auxiliary winding of single-phase motors.",
    words: "motor run running single phase pump fan cooler compressor cbb60 cbb61 cbb65", ask: ["Capacitance and AC voltage", "Duty cycle and frequency", "Case size and terminals"],
  },
  {
    slug: "supercapacitor", name: "Supercapacitors", cat: "capacitors", brands: ["keltron"], img: "supercapacitor", apps: ["industrial", "consumer"],
    text: "High-capacitance storage for short backup and peak loads. Usable energy depends on the voltage range and discharge current.",
    words: "super capacitor ultracapacitor edlc farad backup", ask: ["Capacitance and voltage", "Load current and backup time", "Maximum size and temperature"],
  },
  {
    slug: "electrolytic", name: "Aluminium electrolytic capacitors", cat: "capacitors", brands: ["keltron", "jackcon"], img: "electrolytic", apps: ["drivers", "solar", "ev", "consumer", "industrial"],
    text: "Polarised capacitors for bulk storage and power supply smoothing. Ripple current, rated life and can size set one series apart from another.",
    words: "electrolytic aluminum elco elko radial snap in polarised polarized smoothing filter", ask: ["Capacitance and working voltage", "Ripple current and temperature", "Can diameter, height and pitch"],
  },
  {
    slug: "ceramic", name: "Ceramic disc capacitors", cat: "capacitors", brands: ["gpel"], img: "ceramic", apps: ["consumer", "drivers", "industrial"],
    text: "Leaded single-layer ceramic capacitors for bypass, filtering and high-frequency circuits.",
    words: "ceramic disc disk leaded high voltage bypass", ask: ["Capacitance and voltage", "Temperature characteristic", "Lead pitch"],
  },
  {
    slug: "mlcc", name: "Leaded multilayer ceramic capacitors", cat: "capacitors", brands: ["gpel"], img: "mlcc", apps: ["consumer", "industrial"],
    text: "Compact radial-leaded ceramic capacitors for decoupling and timing on through-hole boards.",
    words: "mlcc multilayer ceramic leaded radial decoupling monolithic", ask: ["Capacitance and voltage", "Dielectric class", "Lead pitch"],
  },
  {
    slug: "carbon", name: "Carbon film resistors", cat: "resistors", brands: ["aprica"], img: "carbon", apps: ["drivers", "industrial", "consumer"],
    text: "Axial resistors for bias networks, voltage dividers and general-purpose circuits.",
    words: "carbon film cfr axial resistor", ask: ["Resistance and tolerance", "Power rating", "Body size and lead forming"],
    shape: "axial",
    rows: [["1/8", 0.125, 3.5, 1.7, 0.42], ["1/4", 0.25, 6, 2.3, 0.45], ["1/2", 0.5, 9, 3, 0.6], ["1", 1, 11.5, 4.5, 0.7], ["2", 2, 15.5, 5, 0.7], ["3", 3, 17, 6, 0.7]]
      .map(([n, w, L, B, D]) => ({ label: `${n} W`, s: { w }, d: { L, B, D, A: 26 } })),
    specs: [["Full rated power up to", "70 °C ambient"], ["Lead forming", "Several forms available, including for automatic insertion"], ["Coating", "Flameproof coating available"]],
    note: "Body dimensions ±0.5 mm, leads 26 ±1 mm. Tell us the resistance and tolerance you need.",
    sheet: "Aprica-carbon-film-resistors",
  },
  {
    slug: "wire", name: "Wire-wound resistors", cat: "resistors", brands: ["aprica"], img: "wire", apps: ["industrial", "solar", "ev", "drivers"],
    text: "Power resistors for discharge paths, load banks and current limiting, from 1 W to 20 W.",
    words: "wire wound wirewound wwr knp power resistor discharge bleeder", ask: ["Resistance and tolerance", "Continuous power and overload", "Body size and lead forming"],
    shape: "axial",
    rows: [
      [1, 10.5, 3.9, "0.6 to 0.75", 0.7, [1, 68], [0.1, 68]], [2, 15, 5.5, "0.7 to 0.75", 0.75, [1, 300], [0.1, 220]], [3, 17, 6.5, "0.75", 0.75, [1, 3900], [0.1, 3900]], [5, 24, 9, "0.75", 0.75, [1, 9100], [0.1, 9100]],
      [8, 32, 9, "0.75", 0.75, [1, 27000], [0.1, 27000]], [10, 40, 9, "0.75", 0.75, [1, 33000], [0.1, 33000]], [12, 48, 9, "0.75", 0.75, [1, 39000], [0.1, 39000]], [20, 53, 9, "0.75", 0.75, [1, 50000], [0.1, 50000]],
    ].map(([w, L, B, dia, D, f, j]) => ({ label: `${w} W`, s: { w, ohm: [0.1, Math.max(f[1], j[1])] }, d: { L, B, D, A: 25 }, dia, f, j })),
    specs: [["Temperature coefficient", "±250 ppm/°C"], ["Rated ambient temperature", "70 °C"], ["Operating temperature", "−55 to +155 °C"], ["Tolerance", "±1% (F) or ±5% (J)"], ["Test method", "GB/T 5729, IEC 60115-1"]],
    note: "Body dimensions are maximums. Leads 25 ±3 mm.",
    sheet: "Aprica-wire-wound-resistors",
  },
  {
    slug: "smd-resistor", name: "SMD chip resistors", cat: "resistors", brands: ["aprica"], img: "smd-resistor", apps: ["consumer", "industrial", "solar", "ev", "drivers"],
    text: "Thick film chip resistors in nine sizes, on reels for surface-mount assembly.",
    words: "smd smt chip resistor 0201 0402 0603 0805 1206 1210 1812 2010 2512 thick film reel e24 e96 1% jumper zero ohm link", ask: ["Size and power", "Resistance and tolerance", "Number of reels, 7 or 13 inch"],
    shape: "chip",
    // Size, power, working voltage, resistance range, then L, W, t, a and b as on the drawing
    rows: [
      ["0201", "1/20", 25, 1, 10e6, 0.6, 0.3, 0.23, 0.1, 0.15], ["0402", "1/16", 50, 1, 10e6, 1, 0.5, 0.3, 0.2, 0.2], ["0603", "1/10", 75, 0.1, 22e6, 1.6, 0.8, 0.45, 0.25, 0.3],
      ["0805", "1/8", 150, 0.1, 22e6, 2, 1.25, 0.55, 0.3, 0.4], ["1206", "1/4", 200, 0.1, 22e6, 3.2, 1.6, 0.55, 0.5, 0.6], ["1210", "1/2", 200, 0.1, 22e6, 3.2, 2.5, 0.55, 0.5, 0.5],
      ["1812", "3/4", 200, 0.1, 22e6, 4.5, 3.2, 0.55, 0.5, 0.5], ["2010", "3/4", 200, 0.1, 22e6, 5, 2.5, 0.55, 0.4, 0.5], ["2512", "1", 200, 0.1, 22e6, 6.4, 3.2, 0.55, 0.6, 0.5],
    ].map(([size, w, v, lo, hi, L, W, t, a, b]) => ({ label: `${size}, ${w} W`, size, power: w, volts: v, s: { size, w: w.split("/").reduce((x, y) => x / y), ohm: [lo, hi] }, d: { L, W, t, a, b } })),
    specs: [["Resistive element", "Thick film"], ["Full rated power", "−55 to +70 °C ambient, falling to zero at 155 °C"], ["Operating temperature", "−55 to +155 °C"], ["Tolerance", "±0.1% (B), ±0.5% (D), ±1% (F) or ±5% (J)"],
      ["Standard values", "E-24 and E-96"], ["0 Ω jumper", "Less than 30 mΩ (F) or 50 mΩ (J)"], ["Soldering", "Reflow, up to 3 times, or wave"], ["Test method", "IEC 60115-1"], ["RoHS", "Complies with the RoHS Directive"]],
    extra: { title: "Pieces on a full reel", rows: [["0201", "15,000 or 50,000"], ["0402", "10,000 or 50,000"], ["0603", "5,000, 20,000 or 50,000"], ["0805, 1206 and 1210", "5,000 or 20,000"], ["1812, 2010 and 2512", "4,000"]] },
    note: "Sizes are inch codes. Dimensions are nominal. Their tolerances, the overload limits and the temperature coefficients are in the datasheet.",
    sheet: "Aprica-SMD-chip-resistors",
  },
  {
    slug: "metal", name: "Metal film resistors", cat: "resistors", brands: ["kusum", "thakor"], img: "metal", apps: ["industrial", "solar", "ev", "drivers", "consumer"],
    text: "Low-drift axial resistors for feedback, sensing and measurement circuits.",
    words: "metal film mfr precision 1% axial resistor", ask: ["Resistance and tolerance", "Temperature coefficient", "Power rating and body size"],
  },
  {
    slug: "fusible", name: "Fusible resistors", cat: "resistors", brands: ["kusum", "thakor"], img: "fusible", apps: ["drivers", "consumer"],
    text: "Resistors that open under a sustained overload, used at the input of drivers and small power supplies.",
    words: "fusible fuseable fuse resistor input protection", ask: ["Resistance and power rating", "Fusing current and time", "Body size and lead forming"],
  },
  {
    slug: "surge", name: "Surge resistors", cat: "resistors", brands: ["thakor"], img: "surge", apps: ["drivers", "solar", "ev", "industrial"],
    text: "Resistors for circuits that see high-energy pulses, such as inrush limiting and snubbers.",
    words: "surge pulse inrush energy resistor", ask: ["Resistance and power rating", "Pulse energy or waveform", "Body size and lead forming"],
  },
  {
    slug: "socket", name: "Round-pin IC sockets", h1: "Round-pin IC sockets (IC base)", cat: "connectors", brands: ["aprica"], img: "socket", apps: ["industrial", "consumer"],
    text: "Turned-pin sockets with gold flash contacts, from 4 to 40 pins, dual and single in‑line.",
    words: "ic socket dip dil sil round pin turned machined gold flash base holder", ask: ["Number of pins", "Row spacing (0.3 or 0.6 inch on 24 and 28 pin)", "Quantity"],
    pins: true,
    rows: [["4 pin", 4], ["6 pin", 6], ["8 pin", 8], ["14 pin", 14], ["16 pin", 16], ["18 pin", 18], ["20 pin", 20], ["24 pin, 0.3 inch rows", 24], ["24 pin, 0.6 inch rows", 24], ["28 pin, 0.3 inch rows", 28], ["28 pin, 0.6 inch rows", 28], ["32 pin", 32], ["40 pin", 40], ["20 pin single in‑line (SIL)", 20], ["32 pin single in‑line (SIL)", 32]]
      .map(([label, pins]) => ({ label, s: { pins } })),
    specs: [["Contacts", "Round, turned pins with gold flash"]],
    sheet: "Aprica-IC-sockets",
  },
  {
    slug: "right-angle-ic-sockets", name: "Right-angle IC sockets", cat: "connectors", brands: ["aprica"], img: "right-angle-ic-sockets", apps: ["industrial", "consumer"],
    text: "Sockets with contacts bent through 90°, so parts plug in parallel to the board.",
    words: "right angle 90 degree ic socket sil", ask: ["Number of contacts and pitch", "Socket height", "Board footprint and clearance"],
    sheet: "Aprica-right-angle-IC-sockets",
  },
  {
    slug: "burg-strips", name: "Burg strips (pin headers)", short: "Burg strips", cat: "connectors", brands: ["aprica"], img: "burg-strips", apps: ["industrial", "consumer"],
    text: "Strips of pins that snap to length, for board-to-board links, jumpers and test points.",
    words: "burg berg bergstrip burgstrip strip strips pin header headers male breakaway jumper connector", ask: ["Number of pins and rows", "Pitch and pin length", "Straight or right-angle"],
    sheet: "Aprica-burg-strips",
  },
  {
    slug: "potentiometer", name: "Rotary potentiometers", cat: "controls", brands: ["elcon"], img: "potentiometer", apps: ["industrial", "consumer"],
    text: "Panel-mounted potentiometers in 16 mm and 24 mm bodies. Shaft, thread and taper decide what fits.",
    words: "potentiometer pot pots rotary 16mm 24mm volume control variable resistor knob linear log", ask: ["Resistance and taper", "Body and shaft dimensions", "Mounting and terminal style"],
  },
  {
    slug: "preset", name: "Carbon presets", cat: "controls", brands: ["elcon"], img: "preset", apps: ["industrial", "consumer", "drivers"],
    text: "Board-mounted trimmers for setting bias, gain and other values during calibration.",
    words: "preset trimmer trimpot trim pot carbon variable resistor calibration", ask: ["Resistance and taper", "Footprint and orientation", "Adjustment access"],
  },
  {
    slug: "diode", name: "SMD diodes", cat: "semiconductors", brands: ["hottech"], img: "diode", apps: ["industrial", "drivers", "consumer"],
    text: "Surface-mount diodes for rectification, switching and signal circuits.",
    words: "smd smt diode rectifier schottky switching sma smb smc m7", ask: ["Part number or series", "Reverse voltage and forward current", "Package and reel quantity"],
  },
  {
    slug: "bridge", name: "SMD bridge rectifiers", cat: "semiconductors", brands: ["hottech"], img: "bridge", apps: ["drivers", "consumer", "industrial"],
    text: "Four-diode bridges in one surface-mount package, for the input stage of small power supplies.",
    words: "smd smt bridge rectifier mb", ask: ["Part number or series", "Reverse voltage and output current", "Package and reel quantity"],
  },
  {
    slug: "tvs", name: "SMD TVS diodes", cat: "semiconductors", brands: ["hottech"], img: "tvs", apps: ["industrial", "ev", "drivers"],
    text: "Transient suppressors that clamp voltage spikes on supply rails and data lines.",
    words: "smd smt tvs transorb transient suppressor clamp surge protection smaj smbj smcj", ask: ["Stand-off and clamping voltage", "Peak pulse power", "Package, and one-way or two-way"],
  },
];

export const productBy = Object.fromEntries(products.map((p) => [p.slug, p]));
export const apricaRange = products.filter((p) => p.brands.includes("aprica"));

// The datasheets of a family: [what it covers, address]. One for the family, or one for each rating.
const pdf = (f) => `/datasheets/${f}.pdf`;
export const sheetsOf = (p) => (p.sheet ? [["", pdf(p.sheet)]] : (p.rows || []).filter((r) => r.sheet).map((r) => [r.label, pdf(r.sheet)]));

export const ohm = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)} MΩ` : n >= 1000 ? `${+(n / 1000).toFixed(1)} kΩ` : `${n} Ω`);

// Table columns for each kind of product, shared by the product page and the datasheet.
export function table(p) {
  if (!p.rows) return null;
  const dash = "On request";
  if (p.pins) return { head: ["Version"], rows: p.rows.map((r) => [r.label]) };
  if (p.shape === "mlcc") return {
    head: ["Size", "Body L × W, mm", "Thickness, mm", "NP0 up to", "X7R up to", "X5R up to", "V DC"],
    rows: p.rows.map((r) => [r.size, `${r.d.L} × ${r.d.W}`, r.d.t0 === r.d.t ? String(r.d.t) : `${r.d.t0} to ${r.d.t}`, ...["NP0", "X7R", "X5R"].map((d) => most(d, r.size) || "–"), volts(r.size).map((v) => v.toLocaleString("en-US")).join(" to ")]),
  };
  if (p.shape === "chip") return {
    head: ["Size", "Power", "Working voltage", "Body L × W × t, mm", "Resistance"],
    rows: p.rows.map((r) => [r.size, `${r.power} W`, `${r.volts} V`, `${r.d.L} × ${r.d.W} × ${r.d.t}`, r.s.ohm.map(ohm).join(" to ")]),
  };
  if (p.shape === "axial") {
    const w = p.slug === "wire";
    return {
      head: ["Power", "Body L × Ø, mm", "Lead Ø, mm", ...(w ? ["±1% range", "±5% range"] : [])],
      rows: p.rows.map((r) => [r.label, `${r.d.L} × ${r.d.B}`, r.dia || String(r.d.D), ...(w ? [r.f, r.j].map((x) => `${ohm(x[0])} to ${ohm(x[1])}`) : [])]),
    };
  }
  const code = p.rows.some((r) => r.code);
  return {
    head: ["Rating", ...(code ? ["Code"] : []), "Body L × T × H, mm", "Pitch, mm", "Lead Ø, mm", "Tolerance"],
    rows: p.rows.map((r) => [r.label, ...(code ? [r.code || ""] : []),
      r.d ? `${r.d.L} × ${r.d.T} × ${r.d.H}` : dash, r.d ? (r.d.P2 ? `${r.d.P} / ${r.d.P2}` : String(r.d.P)) : dash, r.d ? String(r.d.D) : dash, r.tol || dash]),
  };
}

// A short range summary, such as "0.047 to 0.68 µF, 310 V AC". Empty for families quoted from the maker's catalogue.
export function span(p) {
  if (!p.rows) return "";
  if (p.pins) return "4 to 40 pins, dual and single in‑line";
  const r = p.rows;
  if (p.shape === "mlcc") return `${r[0].size} to ${r.at(-1).size}, 4 to 4,000 V DC`;
  if (p.shape === "chip") return `${r[0].size} to ${r.at(-1).size}, ${r[0].power} to ${r.at(-1).power} W`;
  if (p.shape === "axial") return `${r[0].label.replace(" W", "")} to ${r.at(-1).label}`;
  // Every family is all AC or all DC, so the volts can share one unit. Smallest first.
  const up = (k) => [...new Set(r.map((x) => x.s[k]))].sort((a, b) => a - b), u = up("uf"), v = up("v");
  return `${u.length > 1 ? `${u[0]} to ${u.at(-1)}` : u[0]} µF, ${v.length > 1 ? `${v.slice(0, -1).join(", ")} and ${v.at(-1)}` : v[0]} V ${r[0].s.t}`;
}
export const nameOf = (p) => p.short || p.name;
// Row k of a family has its own page in these families. partSlug is the last part of its address, such as 0-68uf-310v-ac, 10w, 0805 or 8-pin.
const paged = new Set(["dc-link", "ac-film", "x2", "fan", "polyester", "wire", "smd-resistor", "chip", "socket"]);
export const partSlug = (p, k) => { const r = p.rows?.[k]; if (!r || !paged.has(p.slug)) return ""; if (p.pins) return `${r.s.pins}-pin`; if (r.size) return r.size; if (!r.d) return ""; return r.s.uf ? `${r.s.uf}uf-${r.s.v}v-${r.s.t}`.toLowerCase().replaceAll(".", "-") : `${r.s.w}w`; };
// Where to send someone who wants that rating: its own page, or the family with the row picked out
export const pageOf = (p, k) => { const s = partSlug(p, k), r = p.rows?.[k]; return s ? `/products/${p.slug}/${s}` : `/products/${p.slug}${r?.d ? `?rating=${encodeURIComponent(r.label)}` : ""}`; };
// What goes on the visitor's list: a family, or one rating of it when k is given
export const itemOf = (p, k = -1) => {
  const r = p.rows?.[k]; if (!r) return { id: p.slug, name: p.name };
  return { id: `${p.slug}:${k}`, name: `Aprica ${p.name}`, detail: r.d?.P && p.shape !== "axial" ? `${r.label}, pitch ${r.d.P} mm` : r.label };
};
