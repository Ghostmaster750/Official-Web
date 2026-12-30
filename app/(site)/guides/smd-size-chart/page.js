import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
import SizeChart from "@/components/SizeChart";
import { productBy } from "@/lib/products";
import { metric } from "@/lib/parts";
import { ladder } from "@/lib/mlcc";
export const metadata = guideMeta("smd-size-chart");
const res = productBy["smd-resistor"].rows, cap = productBy.chip.rows, n = (x) => x.toFixed(2).replace(/0$/, "");
const L = ({ to, children }) => <Link href={to} prefetch={false}>{children}</Link>;
export default function Page() {
  return (
    <Guide slug="smd-size-chart">
      <h2>Resistor sizes, to scale</h2>
      <SizeChart items={res.map((r) => [r.size, r.d.L, r.d.W, `${n(r.d.L)} × ${n(r.d.W)} mm`, `/products/smd-resistor/${r.size}`])} caption="Seen from above. All nine are drawn to the same scale. The grey ends are the solder terminations." />
      <Table head={["Inch code", "Metric code", "Length × width, mm", "Thickness, mm", "Power", "Voltage"]} rows={res.map((r) => [<L key={r.size} to={`/products/smd-resistor/${r.size}`}>{r.size}</L>, metric[r.size], `${n(r.d.L)} × ${n(r.d.W)}`, n(r.d.t), `${r.power} W`, `${r.volts} V`])} note="Power up to 70 °C and working voltage are for our thick film chip resistors. Other makers may rate a size differently." />
      <h2>Capacitor sizes, to scale</h2>
      <SizeChart kind="capacitor" items={cap.map((r) => [r.size, r.d.L, r.d.W, `${n(r.d.L)} × ${n(r.d.W)} mm`, `/products/chip/${r.size}`])} caption="Ceramic chip capacitors, seen from above, on the same scale as the resistors." />
      <Table head={["Inch code", "Metric code", "Length × width, mm", "Thickness, mm", "Voltages listed"]} rows={cap.map((r) => { const v = ladder(r.size).rows.map((x) => x[0]); return [<L key={r.size} to={`/products/chip/${r.size}`}>{r.size}</L>, metric[r.size], `${n(r.d.L)} × ${n(r.d.W)}`, r.d.t0 === r.d.t ? n(r.d.t) : `${n(r.d.t0)} to ${n(r.d.t)}`, `${v[0].toLocaleString("en-US")} to ${v.at(-1).toLocaleString("en-US")} V DC`]; })} note="Capacitors get thicker as the value rises, so check the height in the datasheet when space is tight." />
      <h2>Reading the code</h2>
      <p>The first two digits are the length and the last two the width, in hundredths of an inch. So 1206 is 0.12 × 0.06 inch. One hundredth of an inch is 0.254 mm.</p>
      <p>Some lists use the metric code instead. It gives the size in tenths of a millimetre: 3216 is 3.2 × 1.6 mm, the same part as 1206.</p>
      <p className="warn"><b>Two codes mean two different parts.</b> An 0603 in inches is 1.6 × 0.8 mm. An 0603 in metric is 0.6 × 0.3 mm, which is the inch 0201. The same trap exists for 0402. Write the size in mm on your order if there is any doubt.</p>
      <h2>Which size to choose</h2>
      <ul className="bul"><li><b>Building by hand:</b> 0805 or 1206. Both are easy to hold and to inspect.</li><li><b>General machine assembly:</b> 0603. It is small, and most lines place it without trouble.</li><li><b>Dense boards:</b> 0402 and 0201. Check that your assembler can place them first.</li><li><b>Heat or voltage:</b> 1206 to 2512. Power and working voltage both rise with size.</li><li><b>Boards that bend:</b> keep ceramic capacitors of 1206 and larger away from edges and screw holes.</li></ul>
      <Faq items={[
        ["What is the size of an 0805 in mm?", "2.0 mm long and 1.25 mm wide. Its metric code is 2012."],
        ["What is the size of an 0603 in mm?", "1.6 mm long and 0.8 mm wide, in the inch code. Its metric code is 1608."],
        ["What is the wattage of a 1206 resistor?", "1/4 W up to 70 °C in our range. An 0805 is 1/8 W and an 0603 is 1/10 W.", ["/products/smd-resistor/1206", "1206 resistor limits"]],
        ["Do resistors and capacitors share the same sizes?", "Yes. An 0805 resistor and an 0805 capacitor have the same length and width. The capacitor is usually thicker."],
      ]} />
      <Link className="btn" href="/contact?part=SMD+parts">Ask about SMD parts</Link>
    </Guide>
  );
}
