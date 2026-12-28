// type: "dealer" = authorised dealership, "import" = imported brand, "own" = Aprica Components
export const brands = [
  { slug: "keltron", name: "Keltron", full: "Keltron Component Complex Ltd.", type: "dealer", logo: "keltron", range: "Aluminium electrolytic capacitors and supercapacitors", about: "Keltron Component Complex is a Government of Kerala company in Kannur, founded in 1974. It has made aluminium electrolytic capacitors since 1978. In 2024 it opened a supercapacitor plant, reported as India’s first, with technical support from ISRO." },
  { slug: "desai", name: "Desai (DEC)", full: "Desai Electronics Pvt. Ltd.", type: "dealer", logo: "dec", range: "Full catalogue on enquiry" },
  { slug: "elcon", name: "Elcon India", full: "Elcon India", type: "dealer", logo: "elcon", range: "Rotary potentiometers and carbon presets", about: "Elcon India is based in New Delhi and has made potentiometers and switches since 1981. Its wider catalogue includes slide potentiometers, trimmers, tact switches and power switches." },
  { slug: "gpel", name: "GPEL", full: "Gujarat Poly Electronics Ltd.", type: "dealer", logo: "gpel", range: "Ceramic disc, leaded multilayer and SMD multilayer capacitors", about: "Gujarat Poly Electronics began in 1989 in Gandhinagar, Gujarat, in collaboration with AVX of the USA. It specialises in ceramic capacitors, from high-voltage discs to surface-mount chips. Its catalogue also includes metal oxide varistors." },
  { slug: "kusum", name: "Kusum (KOhm)", full: "Kusum Enterprises", type: "dealer", logo: "kusum", range: "Metal film and fusible resistors", about: "Kusum Enterprises is a resistor maker from Delhi, known by its KOhm brand. We supply its metal film resistors for sensing and control, and its fusible resistors for power inputs." },
  { slug: "thakor", name: "Thakor", full: "Thakor Electronics Ltd.", type: "dealer", logo: "thakor", range: "Metal film, fusible and surge resistors", about: "Thakor Electronics is a resistor maker based in Thane, near Mumbai. Along with metal film and fusible types, it makes surge resistors for circuits that take repeated high-energy pulses." },
  { slug: "jimcap", name: "Jimcap", full: "Jimcap Electronics Pvt. Ltd.", type: "dealer", logo: "jimcap", range: "Motor start and motor run capacitors", about: "Jimcap Electronics makes capacitors in Goa. We supply its motor start and motor run types for pumps, compressors, coolers and other single-phase machines." },
  { slug: "hkr", name: "HKR", full: "Hong Kong Resistors Manufactory", type: "import", logo: "hkr", range: "SMD chip resistors" },
  { slug: "hottech", name: "Hottech", full: "Shenzhen Hottech Electronics Co. Ltd.", type: "import", logo: "hottech", range: "SMD diodes, bridge rectifiers and TVS diodes" },
  { slug: "jackcon", name: "Jackcon", full: "Honju Taiwan Co. Ltd.", type: "import", logo: "jackcon", range: "Aluminium electrolytic capacitors" },
  { slug: "aprica", name: "Aprica Components", full: "Aprica Components", type: "own" },
];
export const dealers = brands.filter((b) => b.type === "dealer");
export const imports = brands.filter((b) => b.type === "import");
export const brandBy = Object.fromEntries(brands.map((b) => [b.slug, b]));

// `jobs` drives each category page: the job a part has to do, then the families that do it.
export const categories = [
  {
    slug: "capacitors", title: "Capacitor distributor in Mumbai", name: "Capacitors", img: "electrolytic",
    lead: "Film, electrolytic, ceramic, motor and supercapacitors, from picofarads to farads. Start with the job the capacitor has to do.",
    desc: "DC-link, X2, fan regulator, motor, electrolytic, ceramic and supercapacitors, sorted by the job they do. Ratings, drawings and quotes from SJ IMPEX, Mumbai.",
    jobs: [
      ["Hold a DC bus steady", "dc-link"], ["Smooth an inverter’s AC output", "ac-film"], ["Suppress interference across the mains", "x2"], ["Set the speed steps of a ceiling fan", "fan"],
      ["Couple, bypass or filter a signal", "polyester"], ["Fit film capacitors on a crowded board", "film"], ["Store energy after a rectifier", "electrolytic"], ["Start a single-phase motor", "motor-start"],
      ["Keep a single-phase motor running", "motor-run"], ["Back up memory, meters or clocks", "supercapacitor"], ["Bypass at high voltage or frequency", "ceramic"], ["Decouple ICs on a through-hole board", "mlcc"], ["Decouple ICs on a surface-mount board", "chip"],
    ],
    see: ["/tools/capacitor-code", "/guides/dc-link-capacitors", "/guides/x2-capacitors", "/guides/motor-capacitors"],
  },
  {
    slug: "resistors", title: "Resistor distributor in Mumbai", name: "Resistors", img: "metal",
    lead: "Carbon film, metal film, wire-wound, fusible, surge and chip resistors. The job decides the type, and the heat decides the size.",
    desc: "Carbon film, metal film, wire-wound, fusible, surge and SMD chip resistors, sorted by the job they do. Ratings, drawings and quotes from SJ IMPEX, Mumbai.",
    jobs: [["Set bias or divide a voltage", "carbon"], ["Sense or measure without drift", "metal"], ["Turn power into heat", "wire"], ["Limit inrush, and open under a fault", "fusible"], ["Absorb repeated pulses", "surge"], ["Build on surface-mount lines", "smd-resistor"]],
    see: ["/tools/resistor-colour-code", "/tools/discharge-resistor"],
  },
  {
    slug: "connectors", title: "IC sockets and burg strips in Mumbai", name: "IC sockets and headers", img: "socket",
    lead: "Round-pin IC sockets, right-angle sockets and burg strips from Aprica Components, for boards that have to be serviced, upgraded or joined together.",
    desc: "Round-pin IC sockets from 4 to 40 pins, right-angle IC sockets and burg strips from Aprica Components, Mumbai. Send your pin count for a quote.",
    jobs: [["Change an IC without desoldering", "socket"], ["Plug in a part at 90° to the board", "right-angle-ic-sockets"], ["Join boards, or add jumpers", "burg-strips"]],
    see: [],
  },
  {
    slug: "controls", title: "Potentiometer and preset distributor in Mumbai", name: "Potentiometers and presets", img: "potentiometer",
    lead: "Potentiometers for the panel and presets for the board, from Elcon India. One is turned every day, the other is set once.",
    desc: "Rotary potentiometers in 16 and 24 mm bodies and carbon presets from Elcon India. SJ IMPEX is an authorised distributor in Mumbai.",
    jobs: [["A control the user turns", "potentiometer"], ["A setting made once, at calibration", "preset"]],
    see: [],
  },
  {
    slug: "semiconductors", title: "SMD diode and bridge rectifier supplier in Mumbai", name: "Diodes and rectifiers", img: "bridge",
    lead: "Surface-mount diodes, bridge rectifiers and TVS diodes, for power inputs and the circuits behind them.",
    desc: "SMD diodes, bridge rectifiers and TVS diodes on reels, supplied by SJ IMPEX, Mumbai. Send the part number, package and quantity for a quote.",
    jobs: [["Rectify or switch a signal", "diode"], ["Turn AC into DC in one package", "bridge"], ["Clamp voltage spikes", "tvs"]],
    see: [],
  },
];
// The job each family does, used on the dealership pages
export const jobOf = Object.fromEntries(categories.flatMap((c) => c.jobs.map(([job, slug]) => [slug, job])));
export const catBy = Object.fromEntries(categories.map((c) => [c.slug, c]));

export const sectors = [
  {
    slug: "solar", name: "Solar inverters", photo: "photo-solar",
    text: "DC-link capacitors sit between the input stage and the inverter bridge. Film capacitors and resistors handle filtering, discharge and sensing.",
    needs: [
      ["High bus voltage", "The bus of a string inverter runs at several hundred volts. Panels give their highest voltage on a cold, clear morning, so rate the capacitor for that."],
      ["Heat for hours", "An inverter on a roof or an outside wall runs hot all afternoon. Judge the life of a part at that temperature, not at 25 °C."],
      ["Years of service", "Panels stay up for decades. On the bus and at the output, film capacitors age more slowly than electrolytics."],
    ],
  },
  {
    slug: "ev", name: "EV charging", photo: "photo-board",
    text: "The rectifier and DC bus need DC-link and electrolytic capacitors. Suppression capacitors go across the AC input.",
    needs: [
      ["Large ripple currents", "Fast switching stages push heavy ripple through the DC-link capacitor. The RMS value and frequency decide the part."],
      ["Inrush at every start", "The bus capacitors have to charge each time the charger wakes up. A resistor limits that surge, then a relay bypasses it."],
      ["A clean supply", "Chargers share the line with other equipment. X2 capacitors at the input keep switching noise from spreading."],
    ],
  },
  {
    slug: "industrial", name: "Instrumentation and controls", photo: "photo-board",
    text: "Relay outputs, motor circuits and signal boards draw on resistors, presets, sockets, diodes and motor capacitors.",
    needs: [
      ["Readings that hold still", "A reading should not move when the panel warms up. Metal film resistors drift far less than carbon film."],
      ["Spikes from relays and cables", "Contactors and long cable runs create voltage spikes. TVS diodes clamp them before they reach the electronics."],
      ["Service on site", "Sockets and presets let a technician change an IC or recalibrate a unit without a soldering iron."],
    ],
  },
  {
    slug: "consumer", name: "Appliances and consumer electronics", photo: "photo-parts",
    text: "Fan regulators, motors and power supplies use film, electrolytic and ceramic capacitors, with resistors throughout.",
    needs: [
      ["Mains safety", "Parts across the mains need the right safety class. Tell us which standard your product is tested to."],
      ["Motors that start every time", "Fans, coolers and pumps need capacitors matched to the winding. The value on the old part is the one to keep."],
      ["Consistency at volume", "In a long production run, the thousandth part has to match the first. We quote against an agreed part, and change nothing without your approval."],
    ],
  },
  {
    slug: "drivers", name: "LED drivers", photo: "photo-reel",
    text: "X2 capacitors at the input, electrolytics on the bus, and fusible or surge resistors for inrush and protection.",
    needs: [
      ["Heat inside the lamp", "A driver sits close to hot LEDs. The electrolytic capacitor usually wears out first, so choose it by temperature and ripple."],
      ["Inrush and faults", "A fusible resistor limits the surge at switch-on, and opens if the driver fails."],
      ["Slim housings", "Height is tight in a slim driver. Check it first: our X2 range starts at 11 mm tall."],
    ],
  },
];
export const sectorBy = Object.fromEntries(sectors.map((s) => [s.slug, s]));

// Lower-cases the first word for use inside a sentence, but leaves names such as EV and LED alone.
export const inline = (s) => s.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());
// "a, b and c"
export const listed = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} and ${l.at(-1)}` : l[0] || "");
