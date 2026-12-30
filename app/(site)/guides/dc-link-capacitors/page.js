import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
import { DcLink } from "@/components/Diagrams";
export const metadata = guideMeta("dc-link-capacitors");
export default function Page() {
  return (
    <Guide slug="dc-link-capacitors">
      <h2>What it does</h2>
      <p>A DC-link capacitor sits between the stage that feeds the DC bus and the bridge that switches it. The source delivers fairly smooth current. The bridge takes it in short, steep pulses. The capacitor supplies the difference, thousands of times a second. That alternating current is called ripple current, and the capacitor has to survive it for years.</p>
      <DcLink />
      <h2>Start with ripple current</h2>
      <p>Ripple current heats the capacitor through its internal resistance, or ESR. The loss is I² × ESR, so twice the ripple makes four times the heat. Take the RMS value from your simulation or a current probe, at full load, and note its frequency.</p>
      <p>A film capacitor has a very low ESR. Microfarad for microfarad, it carries far more ripple current than an electrolytic. That is why a film DC link can have a much smaller capacitance and still do the job.</p>
      <h2>Then the voltage</h2>
      <p>Rate the capacitor for the highest steady voltage, not the nominal one. For a rectified three-phase supply, multiply the line voltage by 1.41. A 415 V supply gives 587 V DC. With the mains 10% high, that becomes 646 V, so a 700 V or 800 V part makes sense.</p>
      <p>For solar inputs, use the highest open-circuit voltage of the string, on the coldest morning. Switching spikes come on top of the steady voltage. Keep them small with short, wide tracks between the capacitor and the bridge.</p>
      <p>Datasheets also list short overvoltages. Our <Link href="/products/dc-link">DC-link range</Link> allows 1.1 times the rated voltage for 30% of its on-load time, and 1.3 times for one minute a day. Treat that as a margin, not a working rating.</p>
      <h2>Then the capacitance</h2>
      <p>How much you need depends on what causes the ripple. A three-phase bridge draws fairly constant power, so the capacitor mostly deals with switching-frequency ripple. A few tens of microfarads can be enough. Our <Link href="/tools/dc-link-capacitor">DC-link calculator</Link> works out both the capacitance and the ripple current.</p>
      <p>A single-phase inverter delivers its power in pulses, at twice the mains frequency. The capacitor has to store energy between them, and that takes far more capacitance:</p>
      <p className="formula">C = P ÷ (2π × f × V × ΔV)</p>
      <p>P is the output power, f the mains frequency, V the average bus voltage and ΔV the peak-to-peak ripple you can accept. A 1 kW inverter on a 400 V bus, with 20 V of ripple at 50 Hz, needs about 400 µF.</p>
      <p>Designers often split the work. Electrolytic capacitors store the 100 Hz energy, and a film capacitor close to the bridge takes the switching ripple.</p>
      <h2>Film or electrolytic?</h2>
      <Table head={["", "Film", "Aluminium electrolytic"]} rows={[["Ripple current for each µF", "High", "Low"], ["Voltage of one part", "Over 1,000 V is common", "Up to about 500 V, then in series"], ["Capacitance in the same space", "Low", "High"], ["Ageing", "Slow loss of capacitance", "Dries out, and faster when hot"], ["Polarity", "None", "Polarised"], ["Cost for each µF", "Higher", "Lower"]]} />
      <h2>Last, heat and layout</h2>
      <p>Film capacitors dislike heat. Ours work from −40 to +85 °C, and the temperature that counts is the hottest point of the body, with the ripple heating included. Keep them away from heatsinks and inductors.</p>
      <p>Look at the leads too. Larger parts have four, which share the current and hold a heavy body steady on the board.</p>
      <h2>What to send us</h2>
      <ul className="bul"><li>Output power, and whether it is single-phase or three-phase</li><li>The highest bus voltage</li><li>RMS ripple current and switching frequency</li><li>Air temperature near the capacitor, and the life you need</li><li>Board space, height limit and lead pitch</li></ul>
      <Faq items={[
        ["How many microfarads do I need for each kilowatt?", "There is no fixed figure, because the frequency and the ripple set it. A 7 kVA three-phase inverter on a 650 V bus, switching at 10 kHz, needs about 19 µF for 10 V of ripple. A 1 kW single-phase inverter can need 400 µF.", ["/tools/dc-link-capacitor", "DC-link capacitor calculator"]],
        ["Which voltage suits a 415 V three-phase supply?", "700 V or 800 V DC. The rectified bus is 587 V, and 646 V when the mains is 10% high."],
        ["Does a DC link need a discharge resistor?", "Yes, unless something else drains it. A charged bus can kill long after the power is off. Size the resistor for the time your standard allows.", ["/tools/discharge-resistor", "Discharge resistor calculator"]],
      ]} />
      <Link className="btn" href="/contact?part=DC-link+capacitor">Ask about a DC-link capacitor</Link>
    </Guide>
  );
}
