// type: "dealer" = authorised dealership, "import" = imported brand, "own" = Aprica Components
// h1 is the heading of the brand's page. title and desc are what Google shows for it.
export const brands = [
  { slug: "keltron", h1: "Authorised Keltron capacitor distributor in Mumbai", title: "Keltron capacitor distributor in Mumbai", desc: "Authorised Keltron distributor in Mumbai for aluminium electrolytic capacitors and supercapacitors. Send the µF, voltage and quantity for a quote.", name: "Keltron", full: "Keltron Component Complex Ltd.", type: "dealer", logo: "keltron", range: "Aluminium electrolytic capacitors and supercapacitors", about: "Keltron Component Complex is a Government of Kerala company in Kannur, founded in 1974. It has made aluminium electrolytic capacitors since 1978. In 2024 it opened a supercapacitor plant, reported as India’s first, with technical support from ISRO." },
  { slug: "desai", h1: "Authorised Desai Electronics (DEC) distributor in Mumbai", title: "Desai Electronics (DEC) distributor in Mumbai", desc: "SJ Impex is an authorised distributor for Desai Electronics (DEC) in Mumbai. Send a DEC part number and quantity, and we will quote it.", name: "Desai (DEC)", full: "Desai Electronics Pvt. Ltd.", type: "dealer", logo: "dec", range: "Full catalogue on enquiry", about: "Desai Electronics was founded in Pune in 1981, and sells under the name DEC. Buyers usually specify its parts by number. Send us the DEC number from your drawing or your old part, and we will quote that part." },
  { slug: "elcon", h1: "Authorised Elcon potentiometer distributor in Mumbai", title: "Elcon potentiometer distributor in Mumbai", desc: "Authorised Elcon India distributor in Mumbai for 16 and 24 mm rotary potentiometers and carbon presets, with the full catalogue on enquiry.", name: "Elcon India", full: "Elcon India", type: "dealer", logo: "elcon", range: "Rotary potentiometers and carbon presets", about: "Elcon India is based in New Delhi and has made potentiometers and switches since 1981. Its wider catalogue includes slide potentiometers, trimmers, tact switches and power switches." },
  { slug: "gpel", h1: "Authorised GPEL ceramic capacitor distributor in Mumbai", title: "GPEL ceramic capacitor distributor in Mumbai", desc: "Authorised distributor in Mumbai for GPEL, Gujarat Poly Electronics: ceramic disc capacitors, high-voltage discs and leaded multilayer capacitors.", name: "GPEL", full: "Gujarat Poly Electronics Ltd.", type: "dealer", logo: "gpel", range: "Ceramic disc and leaded multilayer capacitors", about: "Gujarat Poly Electronics began in 1989 in Gandhinagar, Gujarat, in collaboration with AVX of the USA. It specialises in ceramic capacitors. We supply its high-voltage discs and leaded multilayer types. Its catalogue also includes metal oxide varistors." },
  { slug: "kusum", h1: "Authorised KOhm resistor distributor in Mumbai", title: "KOhm resistor distributor in Mumbai (Kusum)", desc: "Authorised distributor in Mumbai for KOhm resistors from Kusum Enterprises, Delhi: metal film resistors and fusible resistors. Send your value list.", name: "Kusum (KOhm)", full: "Kusum Enterprises", type: "dealer", logo: "kusum", range: "Metal film and fusible resistors", about: "Kusum Enterprises is a resistor maker from Delhi, known by its KOhm brand. We supply its metal film resistors for sensing and control, and its fusible resistors for power inputs." },
  { slug: "thakor", h1: "Authorised Thakor resistor distributor in Mumbai", title: "Thakor resistor distributor in Mumbai", desc: "Authorised Thakor Electronics distributor in Mumbai for metal film, fusible and surge resistors. Send the resistance, power and quantity for a quote.", name: "Thakor", full: "Thakor Electronics Ltd.", type: "dealer", logo: "thakor", range: "Metal film, fusible and surge resistors", about: "Thakor Electronics is a resistor maker based in Thane, near Mumbai. Along with metal film and fusible types, it makes surge resistors for circuits that take repeated high-energy pulses." },
  { slug: "jimcap", h1: "Authorised Jimcap motor capacitor distributor in Mumbai", title: "Jimcap motor capacitor distributor in Mumbai", desc: "Authorised Jimcap distributor in Mumbai for motor start and motor run capacitors, for pumps, compressors, coolers and fans. Send the µF and V AC.", name: "Jimcap", full: "Jimcap Electronics Pvt. Ltd.", type: "dealer", logo: "jimcap", range: "Motor start and motor run capacitors", about: "Jimcap Electronics makes capacitors in Goa. We supply its motor start and motor run types for pumps, compressors, coolers and other single-phase machines." },
  { slug: "hkr", h1: "HKR chip resistors, supplied from Mumbai", title: "HKR SMD chip resistors in Mumbai", desc: "HKR chip resistors from Hong Kong Resistors Manufactory, imported and supplied by SJ Impex, Mumbai. Send the size, value, tolerance and reels.", name: "HKR", full: "Hong Kong Resistors Manufactory", type: "import", logo: "hkr", range: "SMD chip resistors", about: "HKR is the brand of Hong Kong Resistors Manufactory, a maker of chip resistors for surface-mount boards. If your parts list names HKR, send us the size, the value, the tolerance and the number of reels." },
  { slug: "hottech", h1: "Hottech diodes and rectifiers, supplied from Mumbai", title: "Hottech SMD diodes and bridge rectifiers, Mumbai", desc: "Hottech SMD diodes, bridge rectifiers and TVS diodes, imported and supplied by SJ Impex, Mumbai. Send the part number, package and number of reels.", name: "Hottech", full: "Shenzhen Hottech Electronics Co. Ltd.", type: "import", logo: "hottech", range: "SMD diodes, bridge rectifiers and TVS diodes", about: "Hottech has made electronic components since 1992. We supply its surface-mount rectifiers, Schottky and switching diodes, bridges and TVS diodes, on reels for automatic placement." },
  { slug: "jackcon", h1: "Jackcon electrolytic capacitors, supplied from Mumbai", title: "Jackcon capacitors: supplier in Mumbai", desc: "Jackcon aluminium electrolytic capacitors, imported and supplied by SJ Impex, Mumbai. Send the µF, working voltage, can size and quantity for a quote.", name: "Jackcon", full: "Honju Taiwan Co. Ltd.", type: "import", logo: "jackcon", range: "Aluminium electrolytic capacitors", about: "Jackcon is a capacitor maker. Its aluminium electrolytic range includes radial, axial, snap-in, screw-terminal and surface-mount types. Tell us the ripple current and the temperature, and we will help you pick the series." },
  { slug: "aprica", name: "Aprica Components", full: "Aprica Components", type: "own" },
];
export const dealers = brands.filter((b) => b.type === "dealer");
export const imports = brands.filter((b) => b.type === "import");
export const brandBy = Object.fromEntries(brands.map((b) => [b.slug, b]));

// `jobs` drives each category page: the job a part has to do, then the families that do it.
export const categories = [
  {
    slug: "capacitors", title: "Capacitor distributor in Mumbai: film to ceramic", h1: "Capacitors, sorted by the job they do", name: "Capacitors", img: "electrolytic",
    lead: "Film, electrolytic, ceramic, motor and supercapacitors, from picofarads to farads. Start with the job the capacitor has to do.",
    desc: "DC-link, X2, fan regulator, motor, electrolytic and ceramic capacitors from Keltron, GPEL, Jimcap and Aprica. Ratings, drawings and quotes, Mumbai.",
    jobs: [
      ["Hold a DC bus steady", "dc-link"], ["Smooth an inverter’s AC output", "ac-film"], ["Suppress interference across the mains", "x2"], ["Set the speed steps of a ceiling fan", "fan"],
      ["Couple, bypass or filter a signal", "polyester"], ["Fit film capacitors on a crowded board", "film"], ["Store energy after a rectifier", "electrolytic"], ["Start a single-phase motor", "motor-start"],
      ["Keep a single-phase motor running", "motor-run"], ["Back up memory, meters or clocks", "supercapacitor"], ["Bypass at high voltage or frequency", "ceramic"], ["Decouple ICs on a through-hole board", "mlcc"], ["Decouple ICs on a surface-mount board", "chip"],
    ],
    see: ["/tools/capacitor-code", "/tools/dc-link-capacitor", "/guides/dc-link-capacitors", "/guides/x2-capacitors", "/guides/x7r-x5r-c0g-y5v", "/guides/motor-capacitors", "/guides/ceiling-fan-capacitor"],
  },
  {
    slug: "resistors", title: "Resistor distributor in Mumbai: SMD to 20 W", h1: "Resistors, sorted by the job they do", name: "Resistors", img: "metal",
    lead: "Carbon film, metal film, wire-wound, fusible, surge and chip resistors. The job decides the type, and the heat decides the size.",
    desc: "Carbon film, metal film, wire-wound, fusible, surge and SMD chip resistors from KOhm, Thakor and Aprica. Size charts, ratings and quotes, Mumbai.",
    jobs: [["Set bias or divide a voltage", "carbon"], ["Sense or measure without drift", "metal"], ["Turn power into heat", "wire"], ["Limit inrush, and open under a fault", "fusible"], ["Absorb repeated pulses", "surge"], ["Build on surface-mount lines", "smd-resistor"]],
    see: ["/tools/resistor-colour-code", "/tools/smd-resistor-code", "/guides/carbon-film-or-metal-film", "/guides/resistor-wattage-size-chart", "/guides/smd-size-chart", "/tools/discharge-resistor"],
  },
  {
    slug: "connectors", title: "IC sockets (IC base) and burg strips in Mumbai", h1: "IC sockets and burg strips for PCBs", name: "IC sockets and headers", img: "socket",
    lead: "Round-pin IC sockets, right-angle sockets and burg strips from Aprica Components, for boards that have to be serviced, upgraded or joined together.",
    desc: "Round-pin IC sockets (IC base) from 4 to 40 pins, right-angle sockets and burg strips (pin headers). Pin plans, row spacing and quotes from Mumbai.",
    jobs: [["Change an IC without desoldering", "socket"], ["Plug in a part at 90° to the board", "right-angle-ic-sockets"], ["Join boards, or add jumpers", "burg-strips"]],
    see: [],
  },
  {
    slug: "controls", title: "Potentiometer and preset distributor in Mumbai", h1: "Potentiometers and presets from Elcon India", name: "Potentiometers and presets", img: "potentiometer",
    lead: "Potentiometers for the panel and presets for the board, from Elcon India. One is turned every day, the other is set once.",
    desc: "Elcon rotary potentiometers in 16 and 24 mm bodies, and carbon presets. SJ Impex is an authorised Elcon India distributor in Mumbai. Send your value.",
    jobs: [["A control the user turns", "potentiometer"], ["A setting made once, at calibration", "preset"]],
    see: [],
  },
  {
    slug: "semiconductors", title: "SMD diode and bridge rectifier supplier, Mumbai", h1: "SMD diodes, bridge rectifiers and TVS diodes", name: "Diodes and rectifiers", img: "bridge",
    lead: "Surface-mount diodes, bridge rectifiers and TVS diodes, for power inputs and the circuits behind them.",
    desc: "SMD rectifier and Schottky diodes, bridge rectifiers and TVS diodes on reels, supplied from Mumbai. Send the part number, package and quantity.",
    jobs: [["Rectify or switch a signal", "diode"], ["Turn AC into DC in one package", "bridge"], ["Clamp voltage spikes", "tvs"]],
    see: [],
  },
];
// The job each family does, used on the dealership pages
export const jobOf = Object.fromEntries(categories.flatMap((c) => c.jobs.map(([job, slug]) => [slug, job])));
export const catBy = Object.fromEntries(categories.map((c) => [c.slug, c]));

// title and desc are what Google shows for the page of each application
export const sectors = [
  {
    slug: "solar", title: "Capacitors and resistors for solar inverters", desc: "Where DC-link, AC filter and X2 capacitors go in a solar inverter, what heat and cold do to them, and what to check before you choose. From Mumbai.", name: "Solar inverters", photo: "photo-solar",
    text: "DC-link capacitors sit between the input stage and the inverter bridge. Film capacitors and resistors handle filtering, discharge and sensing.",
    needs: [
      ["High bus voltage", "The bus of a string inverter runs at several hundred volts. Panels give their highest voltage on a cold, clear morning, so rate the capacitor for that."],
      ["Heat for hours", "An inverter on a roof or an outside wall runs hot all afternoon. Judge the life of a part at that temperature, not at 25 °C."],
      ["Years of service", "Panels stay up for decades. On the bus and at the output, film capacitors age more slowly than electrolytics."],
    ],
  },
  {
    slug: "ev", title: "Capacitors and resistors for EV chargers", desc: "Where X2, DC-link and electrolytic capacitors and inrush resistors go in an EV charger, and what to check in each one. Parts and quotes from Mumbai.", name: "EV charging", photo: "photo-board",
    text: "The rectifier and DC bus need DC-link and electrolytic capacitors. Suppression capacitors go across the AC input.",
    needs: [
      ["Large ripple currents", "Fast switching stages push heavy ripple through the DC-link capacitor. The RMS value and frequency decide the part."],
      ["Inrush at every start", "The bus capacitors have to charge each time the charger wakes up. A resistor limits that surge, then a relay bypasses it."],
      ["A clean supply", "Chargers share the line with other equipment. X2 capacitors at the input keep switching noise from spreading."],
    ],
  },
  {
    slug: "industrial", title: "Components for instrumentation and controls", desc: "Presets, TVS diodes, IC sockets, metal film resistors and motor capacitors for instruments and control panels: where each one goes, and what to check.", name: "Instrumentation and controls", photo: "photo-board",
    text: "Relay outputs, motor circuits and signal boards draw on resistors, presets, sockets, diodes and motor capacitors.",
    needs: [
      ["Readings that hold still", "A reading should not move when the panel warms up. Metal film resistors drift far less than carbon film."],
      ["Spikes from relays and cables", "Contactors and long cable runs create voltage spikes. TVS diodes clamp them before they reach the electronics."],
      ["Service on site", "Sockets and presets let a technician change an IC or recalibrate a unit without a soldering iron."],
    ],
  },
  {
    slug: "consumer", title: "Capacitors for appliances, fans and electronics", desc: "Fan regulator, X2, motor and ceramic capacitors for appliances and consumer electronics: where each one goes, and what to check before you order.", name: "Appliances and consumer electronics", photo: "photo-parts",
    text: "Fan regulators, motors and power supplies use film, electrolytic and ceramic capacitors, with resistors throughout.",
    needs: [
      ["Mains safety", "Parts across the mains need the right safety class. Tell us which standard your product is tested to."],
      ["Motors that start every time", "Fans, coolers and pumps need capacitors matched to the winding. The value on the old part is the one to keep."],
      ["Consistency at volume", "In a long production run, the thousandth part has to match the first. We quote against an agreed part, and change nothing without your approval."],
    ],
  },
  {
    slug: "drivers", title: "Capacitors and resistors for LED drivers", desc: "X2 and electrolytic capacitors, fusible and surge resistors for LED drivers: where each part goes, what heat does to it, and what to check. From Mumbai.", name: "LED drivers", photo: "photo-reel",
    text: "X2 capacitors at the input, electrolytics on the bus, and fusible or surge resistors for inrush and protection.",
    needs: [
      ["Heat inside the lamp", "A driver sits close to hot LEDs. The electrolytic capacitor usually wears out first, so choose it by temperature and ripple."],
      ["Inrush and faults", "A fusible resistor limits the surge at switch-on, and opens if the driver fails."],
      ["Slim housings", "Height is tight in a slim driver. Check it first: our X2 range starts at 11 mm tall."],
    ],
  },
];
export const sectorBy = Object.fromEntries(sectors.map((s) => [s.slug, s]));

// Lower-cases the first word for use inside a sentence, but leaves names such as EV and LED alone.
export const inline = (s) => s.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());
// "a, b and c"
export const listed = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} and ${l.at(-1)}` : l[0] || "");
