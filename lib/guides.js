// Lists the calculators and guides. The calculators are in components/tools, the guide pages in app/(site)/guides.
export const tools = [
  { slug: "capacitor-code", title: "Capacitor code reader", text: "Turn a marking such as 104K or 2A104J into a value. Or type a value, and get its code.",
    desc: "Read capacitor codes such as 104K, 2A104J, 4n7 or 10 KPF in µF, nF and pF, with tolerance and voltage. Works both ways, with a table of common values." },
  { slug: "resistor-colour-code", title: "Resistor colour code", text: "Pick the bands to read a resistor. Or type a value, and see its bands.",
    desc: "Read 4 and 5 band resistor colour codes, or type a value to see its bands. Shows tolerance limits and the nearest E24 or E96 standard value." },
  { slug: "capacitor-current", title: "Capacitor current on AC", text: "Find the current a capacitor passes, or check a run capacitor from the current you measured.",
    desc: "Work out capacitor current and reactance at 50 or 60 Hz, or find the microfarads of a motor run capacitor from its measured current and voltage." },
  { slug: "discharge-resistor", title: "Discharge resistor calculator", text: "Size the resistor that drains a capacitor to a safe voltage, and the power it will use.",
    desc: "Find the largest resistor that discharges an X2 or DC-link capacitor to a safe voltage in time, with the nearest standard value and its power loss." },
];
export const guides = [
  { slug: "dc-link-capacitors", title: "How to choose a DC-link capacitor", img: "dc-link", parts: ["dc-link", "electrolytic", "wire"], tools: ["discharge-resistor"],
    text: "Ripple current, voltage, capacitance and heat, in the order that matters.",
    lead: "Work out the ripple current first, then the voltage, then the capacitance. Check heat and life last, because they depend on the other three.",
    desc: "How to size a DC-link capacitor for an inverter, charger or drive: ripple current, voltage headroom, capacitance, film or electrolytic, and heat." },
  { slug: "x2-capacitors", title: "X and Y capacitor classes explained", img: "x2", parts: ["x2", "ceramic", "carbon"], tools: ["discharge-resistor", "capacitor-code"],
    text: "What the letter and number mean, and where each class belongs.",
    lead: "X capacitors go across the mains. Y capacitors go from the mains to earth. The letter tells you what a failure could do to people. The number tells you how large a surge the part can take.",
    desc: "What X1, X2, Y1 and Y2 capacitor classes mean under IEC 60384-14, where each one goes, which voltage to choose and when to add a discharge resistor." },
  { slug: "motor-capacitors", title: "Motor start or motor run capacitor?", img: "motor-run", parts: ["motor-run", "motor-start"], tools: ["capacitor-current"],
    text: "How the two differ, how to read the label, and how to check one.",
    lead: "Both help a single-phase motor turn. One works for a moment at start-up, the other works all day. They are not interchangeable.",
    desc: "The difference between motor start and motor run capacitors, how to read the label, and how to check a run capacitor from its current." },
  { slug: "fan-regulator-capacitors", title: "How capacitors set the speed of a ceiling fan", img: "fan", parts: ["fan", "motor-run"], tools: ["capacitor-code", "capacitor-current"],
    text: "Why a step regulator runs cool, and how two capacitors make several speeds.",
    lead: "A capacitor in series with the fan takes up part of the voltage. Change the capacitor and you change the speed, with almost no heat.",
    desc: "How a capacitive fan regulator works, how two capacitors make several speed steps, and what to check when you choose the values." },
];
export const guideBy = Object.fromEntries(guides.map((g) => [g.slug, g]));
export const toolBy = Object.fromEntries(tools.map((t) => [t.slug, t]));
// Address and title of any tool or guide
export const helpLink = (path) => { const [, kind, slug] = path.split("/"); return [path, (kind === "tools" ? toolBy : guideBy)[slug].title]; };
