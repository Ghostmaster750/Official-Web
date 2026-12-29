// Selection notes for each product family, shown on its page. `check` is what to look at before choosing.
// `ref` is a small reference table. `see` links to a tool or guide: [address, link text].
const cases = {
  title: "Case sizes",
  head: ["Case", "Body, mm", "Metric name"],
  rows: [["0402", "1.0 × 0.5", "1005"], ["0603", "1.6 × 0.8", "1608"], ["0805", "2.0 × 1.25", "2012"], ["1206", "3.2 × 1.6", "3216"], ["1210", "3.2 × 2.5", "3225"]],
};
const code = ["/tools/capacitor-code", "Read a capacitor code"], bands = ["/tools/resistor-colour-code", "Read resistor colour bands"];

export const notes = {
  "dc-link": {
    check: [
      ["Ripple current first", "In most converters, ripple current decides the part before capacitance does. Give us the RMS value and the switching frequency, and we can check the heating."],
      ["Voltage headroom", "Size for the highest steady bus voltage, with high mains and light load. The table below shows how much short overvoltage these parts allow."],
      ["Keep the loop short", "Place the capacitor close to the switching devices. Every extra centimetre of track adds inductance, and that shows up as voltage spikes at turn-off."],
    ],
    see: [["/guides/dc-link-capacitors", "How to choose a DC-link capacitor"], ["/tools/discharge-resistor", "Size a discharge resistor"]],
  },
  "ac-film": {
    check: [
      ["Go by the AC rating", "A capacitor rated for DC can fail on AC at a much lower voltage. Compare the AC figure with your line voltage at its highest."],
      ["Count the harmonics", "Switching harmonics push the current well above the 50 Hz value. Include them when you work out the heating."],
      ["Where it connects", "If the part sits directly across the mains, your product standard may ask for a safety class such as X2. Tell us its place in the circuit."],
    ],
    see: [["/tools/capacitor-current", "Work out capacitor current"]],
  },
  x2: {
    check: [
      ["Across the line only", "Class X parts go between live and neutral, where a failure would not expose anyone to a shock. Between live and earth you need a class Y part."],
      ["Give it a discharge path", "Above 0.1 µF, product standards commonly ask for a resistor that drains the capacitor after the plug is pulled out."],
      ["Watch capacitive droppers", "X2 film capacitors lose a little capacitance each time they heal from a surge. If the value sets your supply current, ask for a series made for that job."],
    ],
    see: [["/guides/x2-capacitors", "X and Y capacitor classes explained"], ["/tools/discharge-resistor", "Size a discharge resistor"]],
  },
  fan: {
    check: [
      ["The value sets the speed", "The capacitor sits in series with the fan. A larger value lets more current through, so the fan turns faster."],
      ["Order the whole set", "A regulator switches two or more capacitors in and out. Quote every value it uses, so the speed steps stay as designed."],
      ["Allow for tolerance", "At ±10%, two regulators of the same design can run at slightly different speeds. Tell us if your steps have to match closely."],
    ],
    see: [["/guides/fan-regulator-capacitors", "How capacitors set fan speed"], code],
  },
  polyester: {
    check: [
      ["Polyester or polypropylene", "Polyester packs more capacitance into less space. Polypropylene runs cooler on AC and at high frequency. For DC and signal work, polyester is usually the economical choice."],
      ["DC voltage only", "These ratings are for DC. Across the mains, use an X2 capacitor instead."],
      ["Reading the code", "104K means 10 followed by four zeros, in picofarads. That is 0.1 µF, with a tolerance of ±10%."],
    ],
    see: [code],
  },
  film: {
    check: [
      ["One footprint", "Every value shares a 5 mm pitch, so one pad layout serves the whole range. Height does change: 0.47 µF stands 9.5 mm tall."],
      ["Low-pulse circuits", "Small polyester parts suit blocking, bypass and coupling. For snubbers and fast pulses, choose polypropylene."],
      ["±5% as standard", "The tolerance code is J. That is close enough for simple timing and filter circuits."],
    ],
    see: [code],
  },
  "motor-start": {
    check: [
      ["Short duty only", "A start capacitor works for a moment, until a switch or relay disconnects it. If it stays in circuit, it overheats."],
      ["Match the label", "Use the same microfarads as the old part, and a voltage rating that is equal or higher."],
      ["Starts per hour", "Frequent starting heats the capacitor. Tell us how often the motor starts, and we can suggest a suitable duty."],
    ],
    see: [["/guides/motor-capacitors", "Motor start or motor run?"]],
  },
  "motor-run": {
    check: [
      ["Always in circuit", "A run capacitor works whenever the motor turns, so its life and temperature rating matter as much as its value."],
      ["Keep to the value", "Too much or too little capacitance upsets the winding current, and the motor runs hot. Match the microfarads on the old part."],
      ["Ask for a life class", "IEC 60252-1 sorts run capacitors into four classes by design life. A pump that runs all day needs a higher class than one used now and then."],
    ],
    ref: { title: "Classes of operation, IEC 60252-1", head: ["Class", "Design life"], rows: [["A", "30,000 hours"], ["B", "10,000 hours"], ["C", "3,000 hours"], ["D", "1,000 hours"]] },
    see: [["/guides/motor-capacitors", "Motor start or motor run?"], ["/tools/capacitor-current", "Check a run capacitor from its current"]],
  },
  supercapacitor: {
    check: [
      ["Usable energy", "Stored energy follows the square of the voltage. By the time a supercapacitor has dropped to half its voltage, it has given up three quarters of its energy."],
      ["Low cell voltage", "A single cell is usually rated below 3 V. Higher voltages need cells in series, with balancing."],
      ["Voltage dip under load", "Internal resistance makes the voltage drop the moment a load switches on. Allow for that dip in your minimum voltage."],
    ],
  },
  electrolytic: {
    check: [
      ["Ripple current", "Ripple heats the capacitor from inside. Compare the datasheet limit at your own frequency and temperature."],
      ["Life in hours", "Rated life is quoted at maximum temperature. As a working rule, it doubles for every 10 °C the part runs cooler."],
      ["Voltage margin", "Leave room above the highest voltage the part will see, including ripple peaks and high mains."],
    ],
    see: [["/guides/dc-link-capacitors", "Film or electrolytic on a DC bus?"]],
  },
  ceramic: {
    check: [
      ["Temperature code", "C0G holds its value. X7R, Y5V and Z5U pack more capacitance into the same disc, but drift with temperature and voltage."],
      ["Lead spacing", "At kilovolt ratings, the distance between the leads matters as much as the disc itself."],
      ["Not a safety part by default", "An ordinary high-voltage disc is not a class Y capacitor. Positions between line and earth need a part approved to IEC 60384-14."],
    ],
    ref: { title: "Common temperature codes", head: ["Code", "Temperature range", "Change in value"], rows: [["C0G (NP0)", "−55 to +125 °C", "±30 ppm/°C"], ["X7R", "−55 to +125 °C", "±15%"], ["X5R", "−55 to +85 °C", "±15%"], ["Y5V", "−30 to +85 °C", "+22%, −82%"], ["Z5U", "+10 to +85 °C", "+22%, −56%"]] },
    see: [code],
  },
  mlcc: {
    check: [
      ["Choose the dielectric", "C0G for timing and filters, where the value must not move. X7R for decoupling and general use."],
      ["Allow for DC bias", "X7R and similar types lose capacitance as the voltage across them rises. Near the rated voltage, the loss can be large."],
      ["Lead pitch", "2.5 mm and 5 mm are the usual pitches. Tell us which one your board uses, and if you need the parts taped for insertion."],
    ],
    see: [code],
  },
  chip: {
    check: [
      ["Voltage and size together", "Capacitance falls under DC bias, and small cases usually lose more. If the board has room, a larger case holds its value better."],
      ["Board flex", "Large ceramic chips can crack when a board bends. Keep 1206 and bigger parts away from edges, connectors and screw holes."],
      ["Reel quantity", "Give your yearly quantity as well as the first order, so we can quote full reels."],
    ],
    ref: cases,
  },
  carbon: {
    check: [
      ["Tolerance", "Carbon film is a ±5% part in most designs. If you need ±1% or low drift, choose metal film."],
      ["Derate above 70 °C", "Full power applies up to 70 °C. Above that the allowed power falls, so leave air around a hot resistor."],
      ["Voltage limit", "Small resistors have a maximum working voltage as well as a power rating. Across the mains, two in series is common practice."],
    ],
    see: [bands],
  },
  wire: {
    check: [
      ["It runs hot", "At full load the body gets very hot. Stand it off the board, and keep electrolytic capacitors away from it."],
      ["Inductance", "The winding adds a little inductance. For snubbers and fast pulses, ask us about a non-inductive type."],
      ["Short overloads", "Wire-wound parts take brief overloads well. Tell us the pulse energy and how often it repeats."],
    ],
    see: [["/tools/discharge-resistor", "Size a discharge resistor"]],
  },
  metal: {
    check: [
      ["Drift with temperature", "A ±1% tolerance covers the value at room temperature. At 100 ppm/°C, a 50 °C rise moves it by another 0.5%."],
      ["Low noise", "Metal film is quieter than carbon film, which helps in sensing, measurement and audio."],
      ["Five bands", "±1% parts usually carry five colour bands. The first three are digits, the fourth is the multiplier."],
    ],
    see: [bands],
  },
  fusible: {
    check: [
      ["Two jobs in one", "It limits current in normal use, then opens when a fault pushes it past its limit."],
      ["Fusing time", "Check how quickly it opens at your fault power. It should ride through inrush, and open before the board is damaged."],
      ["No ordinary substitutes", "An ordinary resistor of the same value does not give the same protection. Replace a fusible part with a fusible part."],
    ],
    see: [bands],
  },
  surge: {
    check: [
      ["Energy per pulse", "Give the pulse in joules, or its peak voltage and duration. Average watts say little about a surge."],
      ["How often it repeats", "A part that survives one pulse may not survive ten thousand. Tell us the repeat rate."],
      ["Charging a capacitor", "A resistor that charges a capacitor from a steady supply absorbs as much energy as the capacitor stores: ½CV²."],
    ],
  },
  "smd-resistor": {
    check: [
      ["Power by size", "Full power applies up to 70 °C, and falls to zero at 155 °C. The copper area on the board also changes how much a chip can handle."],
      ["Voltage by size", "High-value chips often reach their voltage limit before their power limit. Check both."],
      ["Reading the marking", "103 means 10 followed by three zeros, or 10 kΩ. ±1% parts of 0805 and larger carry four digits: 1002 is also 10 kΩ."],
    ],
    ref: { title: "What is printed on the part", head: ["Part", "Marking", "Example"], rows: [["±5% and wider", "Two digits of the value, then the number of zeros", "103 is 10 kΩ"], ["0805 to 2512, ±1% and tighter", "Three digits of the value, then the number of zeros", "1003 is 100 kΩ"], ["0603, ±1% and tighter, E-96 value", "A two-digit code and a multiplier letter", "30E is 2 MΩ"], ["0603, ±1% and tighter, E-24 value that is not in E-96", "Three digits with a short bar underneath", "363 is 36 kΩ"], ["Value with a decimal point", "R in place of the point", "5R6 is 5.6 Ω"], ["0 Ω jumper", "0", "–"], ["0201 and 0402", "No marking", "–"]], note: "The codes and letters for 0603 parts are on page 4 of the datasheet." },
  },

  socket: {
    check: [
      ["Why turned pins", "A turned contact grips the IC leg on all sides. It copes better with vibration and repeated insertion than a flat spring contact."],
      ["Row spacing", "24 and 28 pin ICs come in two widths, 0.3 inch and 0.6 inch. Measure yours before you order."],
      ["When a socket helps", "Use one where the IC is programmed, upgraded or replaced in service."],
    ],
  },
  "right-angle-ic-sockets": {
    check: [
      ["Total height", "Check the height of the part once it is plugged in, not only the socket."],
      ["Which way it faces", "Mark pin 1 and the insertion side on your drawing, so the contacts are bent the right way."],
      ["Support", "A tall display or module needs a second fixing point if the product moves or vibrates."],
    ],
  },
  "burg-strips": {
    check: [
      ["Pitch", "2.54 mm is the usual pitch. Smaller boards also use 2.0 mm and 1.27 mm."],
      ["Pin length", "Give the length above and below the plastic. Together they set the gap between two boards."],
      ["Full strips or cut", "Strips break at any pin. Buy full strips to snap by hand, or tell us the pin count you need."],
    ],
  },
  potentiometer: {
    check: [
      ["Taper", "Linear suits settings and sensing. Logarithmic suits volume, because that is how we hear loudness."],
      ["Shaft and thread", "Shaft diameter, length and shape decide which knob fits. The thread decides the panel hole."],
      ["Used as a rheostat", "The power rating is for the whole track. If only part of it carries the current, leave extra margin."],
    ],
  },
  preset: {
    check: [
      ["Finer adjustment", "A carbon preset covers its range in less than one turn. For finer control, put a fixed resistor in series and use a lower value."],
      ["Reach", "Top or side adjustment? Check which one a screwdriver can reach once the board is in its case."],
      ["Hold the setting", "Vibration can shift a preset. A dab of lacquer after calibration keeps it in place."],
    ],
  },
  diode: {
    check: [
      ["Reverse voltage", "230 V mains peaks at 325 V, and surges go higher. Rectifiers on the mains are usually rated 600 V or more."],
      ["Speed", "Standard rectifiers suit 50 Hz. Switching stages need fast-recovery or Schottky types."],
      ["Heat", "The board copper is the heatsink. Compare the current rating with the pad area in the datasheet."],
    ],
    ref: { title: "Common packages", head: ["Package", "Also called", "Body, mm"], rows: [["SMA", "DO-214AC", "4.3 × 2.6"], ["SMB", "DO-214AA", "4.3 × 3.6"], ["SMC", "DO-214AB", "6.9 × 5.9"], ["SOD-123", "", "2.7 × 1.6"]], note: "Nominal body sizes, without the leads." },
  },
  bridge: {
    check: [
      ["Reverse voltage", "230 V mains peaks at 325 V, and surges go higher. 600 V to 1,000 V bridges are the usual choice."],
      ["Inrush", "At switch-on the bridge carries the charging surge of the bulk capacitor. Compare it with the surge rating, and add a resistor if you need to."],
      ["Heat", "Two diodes conduct at a time, so allow roughly 2 W of heat for every amp of output."],
    ],
  },
  tvs: {
    check: [
      ["Stand-off voltage", "Choose a stand-off voltage at or just above the highest normal voltage on the line."],
      ["Clamping voltage", "It has to be lower than the protected part can survive. Check it at the peak current you expect."],
      ["One-way or two-way", "One-way parts suit DC rails. Two-way parts suit AC, and signals that swing both ways."],
    ],
    ref: { title: "Common families", head: ["Family", "Package", "Peak pulse power"], rows: [["SMAJ", "SMA", "400 W"], ["SMBJ", "SMB", "600 W"], ["SMCJ", "SMC", "1,500 W"]], note: "For a 10/1000 µs pulse." },
  },
};
