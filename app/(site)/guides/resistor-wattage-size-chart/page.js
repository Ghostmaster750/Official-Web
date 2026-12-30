import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
import SizeChart from "@/components/SizeChart";
import { productBy, ohm } from "@/lib/products";
import { si } from "@/lib/calc";
export const metadata = guideMeta("resistor-wattage-size-chart");
const carbon = productBy.carbon.rows, wire = productBy.wire.rows;
const limits = [10, 100, 1e3, 1e4, 1e5].map((o) => [ohm(o), ...[0.25, 0.5, 1].map((w) => si(Math.sqrt(w * o), "V"))]);
export default function Page() {
  return (
    <Guide slug="resistor-wattage-size-chart">
      <h2>Carbon film, 1/8 to 3 W</h2>
      <SizeChart kind="axial" items={carbon.map((r) => [r.label, r.d.L, r.d.B, `${r.d.L} × ${r.d.B} mm`])} caption="Body length × diameter, to scale. The leads are cut short in the drawing." />
      <Table head={["Power", "Body length, mm", "Body diameter, mm", "Lead diameter, mm"]} rows={carbon.map((r) => [r.label, r.d.L, r.d.B, r.d.D])} note="Our own range, ±0.5 mm on the body. Other makers’ bodies differ a little. Some metal film parts pack 1/2 W into a 1/4 W body." />
      <h2>Wire-wound, 1 to 20 W</h2>
      <SizeChart kind="axial" items={wire.map((r) => [r.label, r.d.L, r.d.B, `${r.d.L} × ${r.d.B} mm`, `/products/wire/${r.s.w}w`])} caption="Largest body length × diameter, on the same scale as the carbon film parts." />
      <Table head={["Power", "Body length, mm", "Body diameter, mm", "Resistance at ±5%"]} rows={wire.map((r) => [<Link key={r.label} href={`/products/wire/${r.s.w}w`} prefetch={false}>{r.label}</Link>, r.d.L, r.d.B, `${ohm(r.j[0])} to ${ohm(r.j[1])}`])} />
      <h2>Which wattage do you need?</h2>
      <p>Work out the heat, then double it.</p>
      <p className="formula">P = V² ÷ R</p><p className="formula">P = I² × R</p>
      <p>A 1 kΩ resistor across 12 V turns 0.144 W into heat. A 1/4 W part would do it, but it would run hot. A 1/2 W part runs cooler and lasts longer.</p>
      <h2>The highest voltage each one takes</h2>
      <Table head={["Resistance", "1/4 W", "1/2 W", "1 W"]} rows={limits} note="From V = √(P × R), at full power and up to 70 °C. High values reach the voltage limit of the body first, which is in the datasheet." />
      <h2>Heat around the part</h2>
      <p>The rating holds up to 70 °C. Above that, our carbon film and wire-wound parts lose power in a straight line, down to zero at 155 °C. At 100 °C, a 10 W part is a 6.5 W part.</p>
      <Faq items={[
        ["How do I find the wattage of a resistor?", "Measure the body without the leads. About 3.5 mm is 1/8 W, 6 mm is 1/4 W and 9 mm is 1/2 W, for ordinary carbon film. Then compare it with the chart."],
        ["Can I use a higher wattage than the original?", "Yes, if it fits. It runs cooler and works the same. The one exception is a fusible resistor, which has to open at the right power."],
        ["What happens if the wattage is too low?", "The resistor overheats. Its value drifts, the body turns brown, and it can burn the board before it fails."],
        ["Do the colour bands show the wattage?", "No. They show the value and the tolerance. Only the size, or the printing on larger parts, tells you the power.", ["/tools/resistor-colour-code", "Resistor colour code"]],
      ]} />
      <Link className="btn" href="/contact?part=Resistors">Ask about resistors</Link>
    </Guide>
  );
}
