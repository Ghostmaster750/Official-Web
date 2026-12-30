// Questions buyers type into Google, answered on the page they belong to. Each row is [question, answer, link], where link is [address, text].
// Keep answers to facts we can stand behind. A question shown here is also given to search engines, word for word.
export const faq = {
  "dc-link": [
    ["What does a DC-link capacitor do?", "It sits across the DC bus, between the rectifier and the switching stage. The bridge draws current in short pulses. The capacitor supplies them, so the bus voltage stays steady."],
    ["How do I calculate the DC-link capacitance?", "For a three-phase bridge near unity power factor, C = I ÷ (8 × f × ΔV). I is the peak output current, f the switching frequency and ΔV the ripple you allow, peak to peak. Then check the ripple current.", ["/tools/dc-link-capacitor", "DC-link capacitor calculator"]],
    ["Can film replace electrolytic on a DC bus?", "Often, and at a smaller value, because film carries far more ripple current per microfarad. Keep electrolytics where the bus has to ride through a dip in the mains. They store more energy in the same space."],
    ["Which DC-link ratings do you list?", "12 µF and 20 µF at 800 V DC, and 75 µF at 700 V DC, all ±10%. Each has its own datasheet. If your design needs another value, send it to us."],
  ],
  "ac-film": [
    ["What is an AC filter capacitor for?", "It works with an inductor at the output of an inverter or a UPS. Together they take out the switching frequency, and leave a smooth 50 Hz wave."],
    ["What do MPP and MKP mean?", "Both mean metallised polypropylene film. MKP comes from the German name. MPP is what you will see printed on our parts."],
    ["Can I use a DC film capacitor on AC?", "Not at its DC figure. On AC the film heats up, and small discharges can start inside the part. Choose one marked with an AC voltage above your highest line voltage."],
  ],
  x2: [
    ["What does X2 mean on a capacitor?", "X2 is a safety class in IEC 60384-14. The part connects live to neutral, and is tested with a 2.5 kV impulse. If it fails short, the fuse should blow, and nobody gets a shock.", ["/guides/x2-capacitors", "X and Y classes explained"]],
    ["Can a 310 V AC part replace a 275 V AC one?", "Yes, if the class, the value, the pitch and the size match. 310 V AC leaves more room for high mains. If your product carries an approval, check that the approval allows the change."],
    ["What is printed on a 0.1 µF X2 capacitor?", "Usually 0.1 µF or the code 104, then K for ±10%, X2 and the AC voltage. 0.1 µF is the same as 100 nF.", ["/tools/capacitor-code/104", "What 104 means"]],
    ["How does an X2 film capacitor wear out?", "Each surge it clears burns away a tiny patch of the metal film, so the value drops a little. Across the mains that rarely matters. In a capacitive dropper, the output slowly falls."],
  ],
  fan: [
    ["Which capacitors does a fan regulator use?", "Regulator makers choose their own set. Common values run from 1 to 4 µF at 250 V AC, which is the range we list. Match the values printed on the parts in your design."],
    ["What does 225K 250VAC mean?", "225 is 22 followed by five zeros, in picofarads. That is 2.2 µF. K is ±10%, and the part is marked for 250 V AC.", ["/tools/capacitor-code/225", "What 225 means"]],
    ["Is it the same as the capacitor inside the fan?", "No. The regulator capacitor sits in the wall switch and sets the speed. The one in the fan makes the motor turn. It is a motor run type, usually 2.25 to 4 µF at 440 V AC.", ["/guides/ceiling-fan-capacitor", "Ceiling fan capacitors"]],
    ["Why is one speed slower than it used to be?", "The capacitor for that step has probably lost value. Replace it with the same µF and V AC. If every speed is slow, check the capacitor in the fan itself."],
  ],
  polyester: [
    ["What is a 104K 630 V capacitor?", "A 0.1 µF film capacitor with ±10% tolerance, rated 630 V DC. Ours measures 24 × 5 × 9.5 mm, with a 22.5 mm pitch.", ["/products/polyester/0-1uf-630v-dc", "0.1 µF, 630 V DC"]],
    ["Are mylar and polyester capacitors the same?", "Yes. Mylar is a trade name for polyester film. PET, MKT and CL21 also point to polyester film capacitors."],
    ["Can a 630 V DC part go across 230 V mains?", "No. 630 V is a DC rating. Across the mains use an X2 capacitor, which is tested for surges and for failing safely.", ["/products/x2", "X2 capacitors"]],
  ],
  film: [
    ["What does 104J 100 V mean?", "0.1 µF, ±5%, rated 100 V DC. J is the tolerance letter for ±5%.", ["/tools/capacitor-code", "Capacitor code calculator"]],
    ["What is the pitch of a mini box capacitor?", "5 mm for every value we list, from 0.001 to 0.68 µF. The height changes: 0.1 µF is 6.5 mm tall, and 0.47 µF is 9.5 mm."],
    ["Can it replace a ceramic capacitor?", "In most signal circuits, yes. Polyester film holds its value under DC voltage, which X7R ceramic does not. It is larger than a chip, so check the space."],
  ],
  chip: [
    ["What do X7R, X5R, NP0 and Y5V mean?", "They say how far the value moves with temperature. NP0 hardly moves. X7R and X5R stay within ±15%. Y5V can lose 80%.", ["/guides/x7r-x5r-c0g-y5v", "The dielectrics compared"]],
    ["How do I read the value of an SMD capacitor?", "Usually you can’t. Most ceramic chips carry no marking. Read the label on the reel, or measure the part out of circuit."],
    ["How big is an 0805 capacitor?", "2.0 × 1.25 mm, and 0.5 to 1.25 mm thick. The code is the size in hundredths of an inch: 0.08 × 0.05.", ["/guides/smd-size-chart", "SMD size chart"]],
    ["What does MLCC stand for?", "Multilayer ceramic capacitor. Many thin layers of ceramic and metal are stacked in one chip. That is how a part 1 mm long can hold 1 µF."],
  ],
  "motor-start": [
    ["How do I know a start capacitor has failed?", "The motor hums and won’t start, or starts only with a push. A bulged, leaking or burnt case is another sign. Switch off, discharge it through a resistor, then measure it."],
    ["Can I fit a larger value?", "Keep to the value on the old part. Much more capacitance raises the current in the start winding, and heats it. A higher voltage rating is fine."],
    ["Can a start capacitor stay in circuit?", "No. It is built for a few seconds at a time. If the switch or relay sticks, it overheats and can burst."],
  ],
  "motor-run": [
    ["Which capacitor does a ceiling fan need?", "Usually 2.25, 2.5, 3.15 or 4 µF at 440 V AC. Match the value printed on the old part.", ["/guides/ceiling-fan-capacitor", "2.5 or 3.15 µF?"]],
    ["What do CBB60, CBB61 and CBB65 mean?", "They are type codes for polypropylene AC capacitors. CBB60 is a round plastic can, common on pumps. CBB61 is a flat box, common in fans. CBB65 is an aluminium can with tabs, common in air conditioners."],
    ["Can I use a higher voltage rating?", "Yes. A 440 V AC part can replace a 400 V AC part of the same value, if it fits. Never go lower."],
  ],
  supercapacitor: [
    ["Who makes supercapacitors in India?", "Keltron does. It opened a supercapacitor plant in Kannur, Kerala, in 2024. SJ Impex is an authorised Keltron distributor.", ["/dealerships/keltron", "About Keltron"]],
    ["How long will a supercapacitor run my load?", "At a steady current, time = C × (V₁ − V₂) ÷ I. A 10 F part falling from 5 V to 3 V at 0.1 A lasts 200 seconds."],
    ["Supercapacitor or battery?", "A supercapacitor charges in seconds and takes far more charge cycles, but it stores much less energy. Use it for short backup, and for peaks that a battery finds hard."],
  ],
  electrolytic: [
    ["Do you have a Keltron capacitor price list?", "We price each list, because the rate depends on the value, the voltage and the quantity. Send yours on WhatsApp, such as 4,700 µF 50 V or 10,000 µF 63 V.", ["/dealerships/keltron", "Keltron distributor in Mumbai"]],
    ["Can I use a higher voltage than the original?", "Yes, if the can fits. Keep the capacitance, and match the ripple current and the temperature rating. Never go lower in voltage."],
    ["What does 2,000 hours at 105 °C mean?", "It is the rated life at full temperature. Every 10 °C cooler roughly doubles it. At 65 °C, the same part lasts about 32,000 hours."],
    ["Which lead is negative?", "The stripe on the sleeve marks the negative lead. On a new radial part, the longer lead is positive. Fitted the wrong way round, the part heats up and can burst."],
  ],
  ceramic: [
    ["What does 104 mean on a ceramic disc?", "10 followed by four zeros, in picofarads. That is 0.1 µF. 103 is 0.01 µF, and 102 is 0.001 µF.", ["/tools/capacitor-code", "Capacitor code calculator"]],
    ["Are ceramic disc capacitors polarised?", "No. They go in either way round."],
    ["Can I use a high-voltage disc across the mains?", "Only if it carries a safety class: Y from the mains to earth, X or Y from live to neutral. An ordinary 1 kV or 2 kV disc is not a safety part."],
  ],
  mlcc: [
    ["How is it different from a ceramic disc?", "A disc has one layer of ceramic. A multilayer part stacks many thin layers, so it packs the same value into a smaller body. Discs are the usual choice at high voltage."],
    ["Where does a 0.1 µF decoupling capacitor go?", "Between the supply and ground pins of each IC, as close to the pins as you can. Short leads matter more than a larger value."],
    ["Is 104 the same on a multilayer capacitor?", "Yes. 104 is 0.1 µF on any ceramic or film capacitor. A letter after it gives the tolerance, such as K for ±10%.", ["/tools/capacitor-code/104", "What 104 means"]],
  ],
  carbon: [
    ["What does CFR mean?", "Carbon film resistor. On a parts list it usually reads like this: 10K 1/4W 5% CFR."],
    ["How big is a 1/4 W resistor?", "Our 1/4 W body is 6 mm long and 2.3 mm thick. 1/2 W is 9 × 3 mm, and 1 W is 11.5 × 4.5 mm.", ["/guides/resistor-wattage-size-chart", "Resistor size chart"]],
    ["Carbon film or metal film?", "Carbon film for general work at ±5%. Metal film where the value has to hold at ±1% and drift little.", ["/guides/carbon-film-or-metal-film", "The two compared"]],
  ],
  wire: [
    ["Where are wire-wound resistors used?", "Where a circuit has to turn power into heat: discharge paths, load banks, inrush limiting and motor control. They also take short overloads well."],
    ["Which values can I get in 10 W?", "0.1 Ω to 33 kΩ at ±5%, and 1 Ω to 33 kΩ at ±1%.", ["/products/wire/10w", "10 W wire-wound resistors"]],
    ["How much power can it take on a hot day?", "The full rating up to 70 °C around the part. Above that, the limit falls in a straight line to zero at 155 °C. At 100 °C, use no more than 65% of the rating."],
  ],
  "smd-resistor": [
    ["What does 103 mean on an SMD resistor?", "10 followed by three zeros: 10,000 Ω, or 10 kΩ. On a four-digit part, 1002 is also 10 kΩ.", ["/tools/smd-resistor-code", "SMD resistor code calculator"]],
    ["What is the power rating of each size?", "0402 is 1/16 W, 0603 is 1/10 W and 0805 is 1/8 W. 1206 is 1/4 W and 2512 is 1 W. These are our ratings, up to 70 °C.", ["/guides/smd-size-chart", "SMD size chart"]],
    ["What is a 0 Ω resistor for?", "It is a jumper that a machine can place. Use it to cross a track, or to choose between two versions of a board."],
    ["How many pieces are on a reel?", "5,000 for 0603 to 1210 on the smallest reel, 10,000 for 0402, and 4,000 for 1812 and larger."],
  ],
  metal: [
    ["What does MFR mean?", "Metal film resistor. On a parts list it usually reads like this: 4K7 1/4W 1% MFR."],
    ["Which makes do you supply?", "KOhm, from Kusum Enterprises, and Thakor. SJ Impex is an authorised distributor for both.", ["/dealerships", "All our makers"]],
    ["How do I read five colour bands?", "The first three bands are digits, the fourth is the multiplier and the fifth is the tolerance. Brown, black, black, brown, brown is 1 kΩ, ±1%.", ["/tools/resistor-colour-code", "Resistor colour code"]],
  ],
  fusible: [
    ["How is it different from a normal resistor?", "In a fault, a normal resistor gets hotter and hotter, and can burn the board. A fusible one opens like a slow fuse, and most have a flameproof coating."],
    ["Can I replace a fusible resistor with a fuse?", "Not directly. The resistor also limits the inrush current. Keep the same resistance, power and fusing time."],
    ["How do I test one?", "Switch off and measure it. A good part reads its marked value. An open reading means it has done its job, so find the fault before you fit a new one."],
  ],
  surge: [
    ["How do I work out the energy of a surge?", "For a capacitor charging through the resistor, energy = ½ × C × V². 470 µF charged to 325 V is about 25 J."],
    ["Surge resistor or NTC thermistor?", "An NTC has to cool before it can limit the next surge. A surge resistor works the same on every start, so it suits equipment that switches on and off often."],
    ["Who makes surge resistors near Mumbai?", "Thakor Electronics, in Thane. SJ Impex is an authorised Thakor distributor.", ["/dealerships/thakor", "Thakor resistors"]],
  ],
  socket: [
    ["What is an IC base?", "IC base is another name for an IC socket. You solder the base to the board and press the IC into it. After that, you can change the IC without a soldering iron."],
    ["Which IC base fits my chip?", "Count the legs, then measure between the two rows. 8 to 20 pins are almost always 0.3 inch. 40 pins are 0.6 inch. 24 and 28 pins come in both."],
    ["What is the pin pitch of an IC socket?", "2.54 mm, or 0.1 inch, from one pin to the next. That matches a standard DIP IC."],
    ["How do I press an IC into a socket?", "New ICs come with their legs spread a little. Press each row against a table until both stand straight. Line up pin 1, then push evenly until the IC sits flat."],
    ["Round pin or flat pin?", "A round, turned pin grips the leg on all sides, so it holds better when the board shakes. Flat spring contacts suit light use."],
  ],
  "right-angle-ic-sockets": [
    ["When do I need a right-angle socket?", "When a part has to stand at 90° to the board. A display or an indicator at the edge of a panel is the usual case."],
    ["What do you need for a quotation?", "The number of contacts, the pitch and the height of the socket. You can also lay the part on the 2.54 mm dots in our datasheet, and send a photo."],
  ],
  "burg-strips": [
    ["Is a burg strip the same as a pin header?", "Yes. Some buyers write berg strip or male header. All of them mean a row of pins on a fixed pitch, which you snap to length."],
    ["What is the pitch of a burg strip?", "Usually 2.54 mm, or 0.1 inch. That matches jumper wires, breadboards and most development boards. Tell us if you need a finer pitch."],
    ["Is it male or female?", "A burg strip is the male part, with pins. The female part is a socket strip that the pins push into. Tell us which side of the joint you need."],
    ["Can it carry mains voltage?", "Not as a rule. Pins 2.54 mm apart are too close for the safety distances that 230 V mains needs. Use a terminal block or a wider connector."],
  ],
  potentiometer: [
    ["What does B10K or A10K mean?", "10K is the resistance, 10 kΩ. On most parts today, B is a linear taper, and A is logarithmic, for volume. Some older European parts use the letters the other way round."],
    ["How do I wire a potentiometer?", "The outer two terminals are the ends of the track. The middle one is the wiper. For a volume control, the signal goes to one end, ground to the other, and the output comes from the middle."],
    ["Which Elcon potentiometers can I order?", "Any in the Elcon catalogue, including the 16 mm and 24 mm rotary types. Send the value, such as 10 kΩ or 100 kΩ, with the taper and the shaft length.", ["/dealerships/elcon", "Elcon distributor in Mumbai"]],
  ],
  preset: [
    ["Preset or potentiometer?", "They work the same way. A preset sits on the board, and is set once with a screwdriver. A potentiometer has a shaft, and the user turns it."],
    ["What does 103 mean on a preset?", "10 followed by three zeros, in ohms. That is 10 kΩ. 102 is 1 kΩ, and 104 is 100 kΩ."],
    ["Can I replace a preset with a fixed resistor?", "Yes, once the design is proven and the setting never changes. Two fixed resistors hold their value better, and nobody can turn them by mistake."],
  ],
  diode: [
    ["Is M7 the same as 1N4007?", "Very nearly. M7 is the usual marking on a 1 A, 1,000 V rectifier in an SMA package. It is the surface-mount version of the 1N4007."],
    ["Which end of an SMD diode is the cathode?", "The end with the bar or band. Check the datasheet if the marking looks different."],
    ["Schottky or standard rectifier?", "A Schottky drops less voltage and switches fast, but it leaks more, and most stop at 200 V or below. On the mains, use a standard rectifier."],
  ],
  bridge: [
    ["What is an MB10F bridge rectifier?", "A small surface-mount bridge. The 10 stands for 1,000 V. The output current is 0.5 to 1 A, depending on the maker, so check the datasheet."],
    ["What voltage comes out of the bridge?", "With a capacitor after it, close to the peak. 230 V AC gives about 325 V DC, so choose the capacitor and the next stage for that."],
    ["Can I use four diodes instead?", "Yes. A bridge saves board space and placement time. Four separate diodes spread the heat better."],
  ],
  tvs: [
    ["TVS diode or Zener diode?", "A Zener holds a steady voltage at a small current. A TVS takes hundreds of watts for a moment, to catch a spike. Use a TVS for protection and a Zener for a reference."],
    ["What does SMAJ15A mean?", "SMAJ is a 400 W family in an SMA package. 15 is the stand-off voltage. The ending A means one-way, and CA means two-way."],
    ["TVS or MOV?", "An MOV takes more energy, and suits the mains input. A TVS clamps faster and closer, so it goes next to the electronics."],
  ],
  // Category pages
  capacitors: [
    ["Which capacitor makes do you supply?", "Keltron, GPEL and Jimcap, as an authorised distributor. We also import Jackcon, and have our own Aprica range. One list can cover all of them."],
    ["How do I read the value on a capacitor?", "Three digits are a code in picofarads: 104 is 0.1 µF. Larger parts print the value in µF, which the trade often writes as MFD.", ["/tools/capacitor-code", "Capacitor code calculator"]],
    ["Do you supply small quantities?", "Yes. We supply prototype quantities, then repeat orders once the design is approved."],
    ["What do I send for a quotation?", "The value, the voltage, AC or DC, the pitch or size, and the quantity. If you have only the old part, a photo on WhatsApp is enough to start."],
  ],
  resistors: [
    ["Which resistor makes do you supply?", "KOhm and Thakor as an authorised distributor, and our own Aprica carbon film, wire-wound and chip resistors."],
    ["Which wattage do I need?", "Work out the heat with P = V² ÷ R, then choose a part rated at twice that or more. It runs cooler and lasts longer.", ["/guides/resistor-wattage-size-chart", "Resistor wattage and size"]],
    ["How do I read the value on a resistor?", "Leaded resistors carry colour bands. Chip resistors carry three or four digits, and the last digit is the number of zeros.", ["/tools/smd-resistor-code", "SMD resistor code calculator"]],
    ["Do you supply full reels?", "Yes. Chip resistors come on reels of 4,000 to 50,000 pieces, depending on the size."],
  ],
  connectors: [
    ["Do I need an IC socket on my board?", "Use one where the IC is programmed, upgraded or replaced in service. On a board that nobody opens, a soldered IC is the stronger joint."],
    ["What do I send for a quotation?", "For a socket, the number of pins and the distance between the rows. For a burg strip, the pins, the rows, the pitch and the pin length. Add the quantity to both."],
  ],
  controls: [
    ["Do you supply Elcon switches too?", "Yes. We supply the full Elcon India catalogue. It also includes slide potentiometers, tact switches and power switches. Send us the part number.", ["/dealerships/elcon", "Elcon distributor in Mumbai"]],
    ["Which resistance do I need?", "For a control input on a microcontroller, 10 kΩ is a common choice. It draws little current and picks up little noise. Elsewhere, follow the datasheet of the part it feeds."],
  ],
  semiconductors: [
    ["How do I order an SMD diode?", "Give the part number, the package and the number of reels. If you have only the marking on the part, send us a photo."],
    ["Which diode goes on a 230 V input?", "A standard rectifier rated 600 V or more, or a bridge rated 600 to 1,000 V. The mains peaks at 325 V, and surges go higher."],
  ],
  // The page of general questions, at /faqs
  buying: [
    ["What does SJ Impex sell?", "Capacitors, resistors, IC sockets, burg strips, potentiometers, presets, diodes and bridge rectifiers. They come from seven authorised dealerships, three imported brands and our own Aprica range.", ["/products", "Search the catalogue"]],
    ["Which makers are you an authorised distributor for?", "Keltron, Desai Electronics (DEC), Elcon India, Gujarat Poly Electronics (GPEL), Kusum Enterprises (KOhm), Thakor and Jimcap. We supply every product in their catalogues.", ["/dealerships", "What each maker does"]],
    ["Do you supply outside Mumbai?", "Yes. We supply manufacturers across India. A part that is in stock can leave Mumbai the same day."],
    ["Can I buy a small quantity for a prototype?", "Yes. We supply prototype quantities first, then repeat production orders once the design is approved."],
    ["How do I get a price?", "Send the part, the rating and the quantity, by WhatsApp, email or the form. Paste the rows from Excel if you have a full list. We price it across every brand we handle.", ["/contact#bom", "Send your list"]],
    ["Do you publish a price list?", "No. The rate depends on the maker, the rating and the quantity, so we quote each list."],
    ["Can you suggest an equivalent part?", "Yes. We name the maker and the series, and list what differs. Nothing is swapped without your approval."],
    ["I only have the old part. Can you identify it?", "Often, yes. Send a clear photo of the marking on WhatsApp, with the size in mm and the equipment it came from."],
    ["Where do I find the datasheets?", "Every Aprica part has its datasheet on its product page. For another maker, send us the part number and we will ask the maker for it.", ["/aprica-components", "Aprica Components"]],
    ["What is Aprica?", "Aprica is a brand of SJ Impex LLP. Aprica Components covers capacitors, resistors, IC sockets and burg strips. Aprica Lighting is a separate business that makes LED lights.", ["/lighting", "Aprica Lighting"]],
    ["Which HSN code and GST rate apply?", "Capacitors are 8532, resistors 8533, sockets and connectors 8536, and diodes 8541. GST on all four is 18%.", ["/guides/hsn-codes-electronic-components", "HSN codes in detail"]],
    ["Can I visit you?", "Yes. We are at Peddar House on Proctor Road, a few minutes’ walk from Grant Road station. We are open Monday to Saturday, 10 am to 6 pm.", ["/electronic-components-mumbai", "How to find us"]],
  ],
};

// Questions for a dealership or an imported brand
const own = {
  keltron: ["Which Keltron capacitors can I order?", "Any part in the catalogue. Give the value, the voltage and the can size, such as 4,700 µF, 50 V or 10,000 µF, 63 V."],
  desai: ["How do I order a DEC part?", "Send the DEC part number and the quantity. If you have only the old part, send a photo of its marking."],
  elcon: ["Which Elcon parts can I order?", "Rotary potentiometers in 16 mm and 24 mm bodies, carbon presets, and the rest of the catalogue. Give the value, the taper and the shaft length."],
  gpel: ["Which GPEL capacitors do you supply?", "Ceramic discs, including high-voltage types, and leaded multilayer capacitors. Give the value, the voltage and the temperature code."],
  kusum: ["Is KOhm the same as Kusum Enterprises?", "Yes. KOhm is the brand name of Kusum Enterprises, a resistor maker from Delhi."],
  thakor: ["Which Thakor resistors can I order?", "Metal film, fusible and surge types, and any other part in the catalogue. For a surge resistor, give the energy of the pulse too."],
  jimcap: ["Which Jimcap capacitors do you supply?", "Motor start and motor run capacitors for single-phase motors. Give the µF, the V AC and the terminals, or send a photo of the old part."],
  hkr: ["What do I need to order an HKR resistor?", "The size, the resistance, the tolerance and the number of reels, such as 0805, 10 kΩ, ±1%. A photo of the reel label also works."],
  hottech: ["Which Hottech parts do you supply?", "SMD rectifier, Schottky and switching diodes, bridge rectifiers and TVS diodes. Give the part number, the package and the number of reels."],
  jackcon: ["Which Jackcon capacitors do you supply?", "Aluminium electrolytic types. Give the capacitance, the working voltage, the can size and the temperature rating."],
};
export const brandFaq = (b) => [
  b.type === "dealer"
    ? [`Is SJ Impex an authorised ${b.name.replace(/ \(.*/, "")} distributor?`, `Yes. SJ Impex LLP is an authorised distributor for ${b.full.replace(/\.$/, "")}, in Mumbai. We supply its full catalogue to manufacturers across India.`]
    : [`Does SJ Impex supply ${b.name} in India?`, `Yes. We import ${b.name} parts and supply them from Mumbai. Our seven authorised dealerships are separate, and all with Indian makers.`, ["/dealerships", "See the seven makers"]],
  own[b.slug],
  [`Do you have a ${b.name.replace(/ \(.*/, "")} price list?`, "We don’t publish prices. The rate depends on the part and the quantity, so send your list and we will quote it."],
  ["Can I get the datasheet?", "Yes. Send us the part number, and we will get the maker’s datasheet for you."],
];
