import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
import { Mains } from "@/components/Diagrams";
export const metadata = guideMeta("x2-capacitors");
export default function Page() {
  return (
    <Guide slug="x2-capacitors">
      <h2>Where they sit</h2>
      <p>An X capacitor connects live to neutral. If it fails short, the fuse should blow, and nobody gets a shock. A Y capacitor connects live or neutral to earth, or to metal that people can touch. If it fails short, that metal could become live. So Y capacitors face stricter tests, and their values are kept small to limit leakage current.</p>
      <Mains />
      <h2>The classes</h2>
      <Table head={["Class", "Connects", "Impulse test", "Typical use"]} rows={[["X1", "Live to neutral", "4 kV", "Fixed equipment that sees larger surges"], ["X2", "Live to neutral", "2.5 kV", "Plug-in equipment, power supplies and LED drivers"], ["Y1", "Mains to earth", "8 kV", "Across double or reinforced insulation"], ["Y2", "Mains to earth", "5 kV", "Across basic insulation, in earthed equipment"]]} note="From IEC 60384-14. Impulse levels are for values up to 1 µF." />
      <p>A higher class can replace a lower one of the same letter. An X capacitor must never take the place of a Y capacitor.</p>
      <h2>Which rated voltage?</h2>
      <p>On a 230 V supply, 275 V AC has long been the usual rating. Newer series are often rated 305 V or 310 V AC, which leaves more room for high mains. Our own <Link href="/products/x2">X2 range</Link> is rated 310 V AC.</p>
      <h2>Give it a way to discharge</h2>
      <p>An X capacitor holds its charge when the plug comes out, and the pins of the plug can then give a shock. A resistor across the capacitor drains it. For household appliances, IEC 60335-1 asks for the voltage to fall below 34 V within one second when the capacitance is above 0.1 µF. Other products follow other limits, so check the standard for yours.</p>
      <p>Our <Link href="/tools/discharge-resistor">discharge resistor calculator</Link> gives the value and the power it will use.</p>
      <h2>Not for every job</h2>
      <p>When an X2 film capacitor clears a small internal fault, it loses a little capacitance. Across the mains that hardly matters. In a capacitive dropper supply, where the capacitor sets the current, the output slowly weakens. Ask for a series made for that use.</p>
      <h2>What to send us</h2>
      <ul className="bul"><li>Capacitance and AC voltage</li><li>Lead pitch and maximum height</li><li>The standard your product is tested to</li><li>The approval marks you need, such as ENEC, VDE, UL or BIS</li></ul>
      <p>If your product needs a certified part, say so before you order, and ask for the certificate.</p>
      <Faq items={[
        ["What is the difference between X1 and X2?", "The surge they are tested with: 4 kV for X1 and 2.5 kV for X2, for values up to 1 µF. X1 is for equipment that sees larger surges."],
        ["Can I fit an ordinary film capacitor in place of an X2?", "No. An ordinary film part has a DC rating and no safety class. Across the mains it can fail short and catch fire."],
        ["Can an X2 capacitor go between live and earth?", "No. That place needs a Y capacitor, which is tested harder because a failure there can give a shock."],
      ]} />
      <Link className="btn" href="/contact?part=X2+capacitor">Ask about an X2 capacitor</Link>
    </Guide>
  );
}
