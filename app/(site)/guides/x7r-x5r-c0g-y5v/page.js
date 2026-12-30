import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
import { most } from "@/lib/mlcc";
import { productBy } from "@/lib/products";
export const metadata = guideMeta("x7r-x5r-c0g-y5v");
const sizes = productBy.chip.rows.map((r) => r.size);
export default function Page() {
  return (
    <Guide slug="x7r-x5r-c0g-y5v">
      <h2>The short answer</h2>
      <Table head={["Dielectric", "Works from", "Change with heat", "Under DC voltage", "Use it for"]} rows={[
        ["C0G, also NP0", "−55 to +125 °C", "±30 ppm/°C, close to nothing", "No change", "Timing, filters, oscillators, snubbers"],
        ["X7R", "−55 to +125 °C", "±15%", "Falls, often by a third or more", "Decoupling and filtering that runs hot"],
        ["X5R", "−55 to +85 °C", "±15%", "Falls, often by half or more", "Large values in small sizes, indoors"],
        ["Y5V", "−30 to +85 °C", "+22%, −82%", "Falls the most", "Rough bypass, where the value hardly matters"]]} note="The DC figures are typical near the rated voltage. They change with size, value and maker, so check the curve in the datasheet." />
      <h2>Reading the code</h2>
      <p>X7R, X5R and Y5V follow one pattern. The first letter is the lowest temperature. The number is the highest. The last letter is how far the value may move between the two.</p>
      <Table head={["First letter", "Number", "Last letter"]} rows={[["X: −55 °C", "5: +85 °C", "R: ±15%"], ["Y: −30 °C", "6: +105 °C", "S: ±22%"], ["Z: +10 °C", "7: +125 °C", "U: +22%, −56%"], ["", "8: +150 °C", "V: +22%, −82%"]]} note="Some datasheets, ours included, rate Y5V from −25 °C and +30%, −80%, after the older Japanese standard." />
      <p>C0G follows a different pattern, for parts that hardly change at all. NP0 is the older name for the same thing. Note that it is C, zero, G. You will often see it typed as COG.</p>
      <h2>The loss nobody prints on the label</h2>
      <p>Put DC voltage across an X7R or X5R part, and its capacitance falls. A 10 µF 0805 part rated 10 V DC can have less than 5 µF left with 5 V across it. The part is not faulty. The ceramic works that way.</p>
      <ul className="bul"><li>Choose a higher voltage rating than the rail needs. Twice is a common starting point.</li><li>Choose a larger size. At the same value and voltage, a 1206 loses less than a 0603.</li><li>If the value sets a time or a frequency, use C0G.</li></ul>
      <h2>Which one to choose</h2>
      <ul className="bul"><li><b>Next to each IC:</b> 0.1 µF X7R, 50 V DC, in 0402 to 0805.</li><li><b>On a 3.3 V or 5 V rail:</b> 10 to 22 µF X5R or X7R, rated 10 to 25 V DC.</li><li><b>Crystal, radio and filter circuits:</b> C0G, from a few pF to a few nF.</li><li><b>Near hot parts, or in a sealed box:</b> X7R, since X5R stops at 85 °C.</li></ul>
      <h2>How large each one goes</h2>
      <p>C0G stays small because its ceramic stores less. This is the largest value we list in each size, at any voltage.</p>
      <Table head={["Size", "C0G (NP0)", "X7R", "X5R"]} rows={sizes.map((s) => [<Link key={s} href={`/products/chip/${s}`} prefetch={false}>{s}</Link>, ...["NP0", "X7R", "X5R"].map((d) => most(d, s) || "–")])} note="The largest values come at the lowest voltages. Open a size to see the largest value at each voltage." />
      <Faq items={[
        ["Can X7R replace X5R?", "Yes, at the same value, voltage and size. X7R covers a wider temperature range. The other way round is safe only where the part stays below 85 °C."],
        ["Is C0G the same as NP0?", "Yes. C0G is the EIA code and NP0 the older name. Both mean a value that hardly moves with temperature."],
        ["Is an X7R capacitor polarised?", "No. Ceramic capacitors have no plus or minus. They go in either way round."],
        ["Why does my ceramic capacitor buzz?", "X7R, X5R and Y5V ceramics change shape slightly with voltage, and the board acts as a loudspeaker. Use C0G or film there, or a smaller part."],
      ]} />
      <Link className="btn" href="/contact?part=SMD+ceramic+capacitors">Ask about a ceramic capacitor</Link>
    </Guide>
  );
}
