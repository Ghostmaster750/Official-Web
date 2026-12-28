// What each part does to a signal, drawn on the oscilloscope. Illustrations, not measurements.
// a(u) is the signal without the part, b(u) with it. u runs across the screen, and the result from -1 to 1.
// `once` marks a single event, such as switching on. Everything else repeats and scrolls. `ref` is a second trace for comparison.
const TAU = Math.PI * 2, wave = (u) => Math.sin(TAU * u), part = (u) => u - Math.floor(u), tri = (u) => 1 - 4 * Math.abs(part(u) - 0.5);
const noise = (u) => Math.sin(u * 211) * 0.45 + Math.sin(u * 367 + 1.3) * 0.33 + Math.sin(u * 593 + 2.1) * 0.22; // looks random, but is the same every time
const after = (u, at, f) => (u < at ? 0 : f(u - at)), rise = (u, at, k) => 1 / (1 + Math.exp(-k * (u - at)));
const dip = (u, depth) => 0.42 - depth * Math.exp(-part(u * 5) * 9), spike = (u) => -0.28 + 1.22 * Math.exp(-part(u * 2.1 + 0.3) * 16);
const it = { off: "Without it", on: "With it" }, step = { off: "Before", on: "After" };

export const scopes = {
  "dc-link": { ...it, y: "DC bus voltage", a: (u) => 0.22 + 0.52 * tri(u * 5), b: (u) => 0.22 + 0.06 * tri(u * 5), say: "The bridge takes current in pulses and drags the bus voltage up and down. The capacitor fills the gaps, so the bus stays close to level." },
  "ac-film": { ...it, y: "Inverter output", a: (u) => (wave(u * 1.6) > tri(u * 22) ? 0.78 : -0.78), b: (u) => 0.74 * wave(u * 1.6) + 0.03 * tri(u * 22), say: "An inverter builds its output from fast pulses. The capacitor and the output inductor turn them back into a smooth wave." },
  x2: { ...it, y: "Mains voltage", a: (u) => 0.64 * wave(u * 2.2) + 0.32 * noise(u) * (0.6 + 0.4 * wave(u * 2.9)), b: (u) => 0.64 * wave(u * 2.2) + 0.012 * noise(u), say: "Switching circuits push noise back onto the mains. The capacitor gives that noise a short path, and the wave comes out clean." },
  fan: { off: "Fan connected directly", on: "Through the capacitor", y: "Voltage at the fan", a: (u) => 0.86 * wave(u * 2.4), b: (u) => 0.46 * wave(u * 2.4), say: "The capacitor takes up part of the mains voltage. The fan gets less, so it turns slower, with almost no heat." },
  polyester: { ...step, y: "Signal", a: (u) => 0.5 + 0.3 * wave(u * 4), b: (u) => 0.3 * wave(u * 4), say: "It blocks the steady DC level and lets the signal through." },
  film: { ...it, y: "Signal", a: (u) => 0.52 * wave(u * 1.8) + 0.28 * noise(u), b: (u) => 0.52 * wave(u * 1.8) + 0.012 * noise(u), say: "Used as a bypass, it sends fast noise to ground and leaves the signal alone." },
  "motor-start": { ...it, once: true, y: "Motor speed", a: (u) => -0.72 + 0.03 * wave(u * 34), b: (u) => -0.72 + 1.42 * (rise(u, 0.36, 13) - rise(0, 0.36, 13)), say: "On its own, the motor only hums. The capacitor gives the auxiliary winding a strong push, and the motor runs up to speed." },
  "motor-run": { ...it, y: "Current in the two windings", ref: (u) => 0.72 * wave(u * 2), a: (u) => 0.5 * wave(u * 2), b: (u) => 0.62 * wave(u * 2 + 0.25), say: "It shifts the current in the auxiliary winding by about a quarter of a cycle, so the two windings push in turn." },
  supercapacitor: { ...it, once: true, y: "Voltage after a power cut", a: (u) => 0.55 - 1.3 * rise(u, 0.3, 90), b: (u) => 0.55 - after(u, 0.3, (v) => 0.55 * v), say: "When the power fails, the voltage would drop at once. The supercapacitor holds it up long enough to save data or keep a clock running." },
  electrolytic: { ...it, y: "Rectified supply", a: (u) => -0.76 + 1.5 * Math.abs(wave(u * 1.6)), b: (u) => -0.76 + 1.5 * Math.max(Math.abs(wave(u * 1.6)), 1 - 0.17 * part(u * 3.2 - 0.5)), say: "After a rectifier, the voltage rises and falls a hundred times a second. The capacitor fills the dips." },
  ceramic: { ...it, y: "Supply rail", a: (u) => 0.12 + 0.5 * noise(u * 1.3), b: (u) => 0.12 + 0.03 * noise(u * 1.3), say: "It gives fast noise a short path to ground, and leaves the supply clean." },
  mlcc: { ...it, y: "Supply at the IC", a: (u) => dip(u, 1), b: (u) => dip(u, 0.1), say: "Each time an IC switches, it pulls a gulp of current and its supply dips. A capacitor next to the pins supplies that gulp." },
  chip: { ...it, y: "Supply at the IC", a: (u) => dip(u, 1), b: (u) => dip(u, 0.08), say: "Fast ICs take current in short bursts, and the supply dips each time. A chip capacitor beside the pins fills those dips." },
  carbon: { off: "Input", on: "Output", y: "Voltage divider", a: (u) => 0.82 * wave(u * 2.2), b: (u) => 0.34 * wave(u * 2.2), say: "Two resistors in series divide a voltage by a fixed ratio." },
  "smd-resistor": { off: "Input", on: "Output", y: "Voltage divider", a: (u) => 0.82 * wave(u * 2.2), b: (u) => 0.34 * wave(u * 2.2), say: "The same job as a leaded part, in far less space. Here, two of them divide a signal by a fixed ratio." },
  metal: { off: "Carbon film", on: "Metal film", once: true, y: "A reading as the panel warms up", a: (u) => 0.4 - 0.9 * u ** 1.25, b: (u) => 0.4 - 0.07 * u, say: "Every resistor drifts as it warms up. Metal film drifts far less, so a reading stays where it should." },
  wire: { ...it, once: true, y: "DC bus after switch-off", a: (u) => 0.68 - 0.06 * u, b: (u) => (u < 0.15 ? 0.68 : -0.74 + 1.42 * Math.exp(-(u - 0.15) * 6)), say: "After switch-off, a DC bus can stay charged for minutes. A bleed resistor brings it down safely." },
  fusible: { ...it, once: true, y: "Current at switch-on", a: (u) => -0.82 + after(u, 0.1, (v) => 0.24 + 1.42 * Math.exp(-v * 9)), b: (u) => -0.82 + after(u, 0.1, (v) => 0.24 + 0.46 * Math.exp(-v * 4)), say: "At switch-on, an empty capacitor draws a large surge. The resistor limits it, and opens if a fault keeps the current high." },
  surge: { ...it, y: "Current pulses", a: (u) => -0.7 + 1.55 * Math.exp(-part(u * 3) * 11), b: (u) => -0.7 + 0.5 * Math.exp(-part(u * 3) * 5), say: "Each time the circuit charges, a pulse of current passes. A surge resistor limits it, and survives the repeats." },
  potentiometer: { off: "Turned down", on: "Turned up", y: "Output signal", a: (u) => 0.18 * wave(u * 3.2), b: (u) => 0.8 * wave(u * 3.2), say: "Turn the knob, and more or less of the signal gets through." },
  preset: { off: "Before calibration", on: "After", y: "Sensor signal", a: (u) => 0.42 + 0.38 * wave(u * 2.6), b: (u) => 0.38 * wave(u * 2.6), say: "Set once at calibration, it removes the offset and centres the signal." },
  diode: { ...step, y: "AC input", a: (u) => 0.78 * wave(u * 2.2), b: (u) => Math.max(0, 0.78 * wave(u * 2.2)), say: "A diode passes current one way only, so half of the wave disappears." },
  bridge: { ...step, y: "AC input", a: (u) => 0.78 * wave(u * 2.2), b: (u) => Math.abs(0.78 * wave(u * 2.2)), say: "Four diodes turn the negative half of the wave over, so all of it can be used." },
  tvs: { ...it, y: "Supply line", a: spike, b: (u) => Math.min(spike(u), -0.02), say: "Below its limit it does nothing. When a spike arrives, it clamps the voltage before the electronics see it." },
};
