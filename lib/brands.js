// type: "dealer" = authorised dealership, "import" = imported brand, "own" = Aprica Components
export const brands = [
  { slug: "keltron", name: "Keltron", full: "Keltron Component Complex Ltd.", type: "dealer", logo: "keltron", range: "Aluminium electrolytic capacitors and supercapacitors" },
  { slug: "desai", name: "Desai (DEC)", full: "Desai Electronics Pvt. Ltd.", type: "dealer", logo: "dec", range: "Metallised polyester capacitors and X2 suppression capacitors" },
  { slug: "elcon", name: "Elcon India", full: "Elcon India", type: "dealer", logo: "elcon", range: "Rotary potentiometers and carbon presets" },
  { slug: "gpel", name: "GPEL", full: "Gujarat Poly Electronics Ltd.", type: "dealer", logo: "gpel", range: "Ceramic disc, leaded multilayer and SMD multilayer capacitors" },
  { slug: "kusum", name: "Kusum (KOhm)", full: "Kusum Enterprises", type: "dealer", logo: "kusum", range: "Carbon film, metal film, wire-wound and fusible resistors" },
  { slug: "thakor", name: "Thakor", full: "Thakor Electronics Ltd.", type: "dealer", logo: "thakor", range: "Carbon film, metal film, wire-wound, fusible and surge resistors" },
  { slug: "jimcap", name: "Jimcap", full: "Jimcap Electronics Pvt. Ltd.", type: "dealer", logo: "jimcap", range: "Fan regulator, motor start and motor run capacitors, and metallised films" },
  { slug: "hkr", name: "HKR", full: "Hong Kong Resistors Manufactory", type: "import", logo: "hkr", range: "SMD chip resistors" },
  { slug: "hottech", name: "Hottech", full: "Shenzhen Hottech Electronics Co. Ltd.", type: "import", logo: "hottech", range: "SMD diodes, bridge rectifiers and TVS diodes" },
  { slug: "jackcon", name: "Jackcon", full: "Honju Taiwan Co. Ltd.", type: "import", logo: "jackcon", range: "Aluminium electrolytic capacitors" },
  { slug: "aprica", name: "Aprica Components", full: "Aprica Components", type: "own" },
];
export const dealers = brands.filter((b) => b.type === "dealer");
export const imports = brands.filter((b) => b.type === "import");
export const brandBy = Object.fromEntries(brands.map((b) => [b.slug, b]));

export const categories = [
  { slug: "capacitors", name: "Capacitors", img: "electrolytic" },
  { slug: "resistors", name: "Resistors", img: "metal" },
  { slug: "connectors", name: "IC sockets and headers", img: "socket" },
  { slug: "controls", name: "Potentiometers and presets", img: "potentiometer" },
  { slug: "semiconductors", name: "Diodes and rectifiers", img: "bridge" },
  { slug: "materials", name: "Capacitor films", img: "metallised-film" },
];
export const catBy = Object.fromEntries(categories.map((c) => [c.slug, c]));

export const sectors = [
  { slug: "solar", name: "Solar inverters", text: "DC-link capacitors sit between the input stage and the inverter bridge. Film capacitors and resistors handle filtering, discharge and sensing." },
  { slug: "ev", name: "EV charging", text: "The rectifier and DC bus need DC-link and electrolytic capacitors. Suppression capacitors go across the AC input." },
  { slug: "industrial", name: "Instrumentation and controls", text: "Relay outputs, motor circuits and signal boards draw on resistors, presets, sockets, diodes and motor capacitors." },
  { slug: "consumer", name: "Appliances and consumer electronics", text: "Fan regulators, motors and power supplies use film, electrolytic and ceramic capacitors, with resistors throughout." },
  { slug: "drivers", name: "LED drivers", text: "X2 capacitors at the input, electrolytics on the bus, and fusible or surge resistors for inrush and protection." },
];
export const sectorBy = Object.fromEntries(sectors.map((s) => [s.slug, s]));
