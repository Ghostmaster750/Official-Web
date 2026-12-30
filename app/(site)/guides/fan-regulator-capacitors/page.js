import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
import { Regulator } from "@/components/Diagrams";
export const metadata = guideMeta("fan-regulator-capacitors");
const xc = (uf) => `${Math.round(1 / (2 * Math.PI * 50 * uf * 1e-6)).toLocaleString("en-IN")} Ω`;
export default function Page() {
  return (
    <Guide slug="fan-regulator-capacitors">
      <h2>How it works</h2>
      <p>On AC, a capacitor holds back current without turning power into heat. Put one in series with a fan, and the fan gets less voltage and turns slower. A larger capacitor holds back less, so the fan turns faster. Older regulators did the same job with a resistor, and wasted the difference as heat.</p>
      <Regulator />
      <h2>Several speeds from two capacitors</h2>
      <p>Capacitors in parallel add up. So a switch and two capacitors can give three steps, plus full speed. Here is an example with 2.2 µF and 3.3 µF:</p>
      <Table head={["Step", "In circuit", "Capacitance", "Opposition at 50 Hz"]} rows={[["1, slowest", "The 2.2 µF capacitor", "2.2 µF", xc(2.2)], ["2", "The 3.3 µF capacitor", "3.3 µF", xc(3.3)], ["3", "Both, in parallel", "5.5 µF", xc(5.5)], ["4, fastest", "Neither", "", "None"]]} note="An example to show the principle. Regulator makers choose their own values and switch patterns, and the speed also depends on the fan." />
      <p>In series, two capacitors come to less than either one: 1.32 µF in this example. Some regulators use that for one more slow step.</p>
      <h2>What to check</h2>
      <ul className="bul"><li><b>AC voltage.</b> The capacitor sits on the mains, so it needs an AC rating. Our <Link href="/products/fan">fan regulator range</Link> is marked 250 V AC.</li><li><b>Tolerance.</b> At ±10%, the speed at each step can differ slightly from one regulator to the next.</li><li><b>Size.</b> Modular regulators are tight inside. Check height and thickness as well as pitch.</li><li><b>Lead forming.</b> Tell us if you need the leads cut or bent to fit your board.</li></ul>
      <h2>What to send us</h2>
      <ul className="bul"><li>Every value the regulator uses, with the AC voltage</li><li>Tolerance, pitch and maximum body size</li><li>Lead length and forming</li><li>Yearly quantity, and your first order</li></ul>
      <Faq items={[
        ["Why does my fan run only at full speed?", "At full speed the capacitors are out of circuit, so the fan still runs when they have failed. Replace them with the same µF and V AC, or change the regulator."],
        ["Which capacitor gives the higher speed?", "The larger one. 3.3 µF passes more current than 2.2 µF, so the fan turns faster. Both together are faster again."],
        ["Does a capacitor regulator save power?", "Yes, at low speed. It holds back current without making much heat. A resistor regulator burns the difference."],
        ["Is this the capacitor inside the fan?", "No. That one sits in the fan’s canopy and makes the motor turn.", ["/guides/ceiling-fan-capacitor", "Ceiling fan capacitor: which value"]],
      ]} />
      <Link className="btn" href="/contact?part=Fan+regulator+capacitors">Ask about fan regulator capacitors</Link>
    </Guide>
  );
}
