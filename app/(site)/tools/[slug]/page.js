import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import { Table } from "@/components/Guide";
import CapacitorCode from "@/components/tools/CapacitorCode";
import ResistorCode from "@/components/tools/ResistorCode";
import CapacitorCurrent from "@/components/tools/CapacitorCurrent";
import DischargeResistor from "@/components/tools/DischargeResistor";
import { tools, toolBy } from "@/lib/guides";
import { colours, ohmText, readCap, capIn, capCurrent, si } from "@/lib/calc";
import { meta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ slug: t.slug }));
export async function generateMetadata({ params }) { const t = toolBy[(await params).slug]; return meta({ title: t.title, description: t.desc, path: `/tools/${t.slug}`, share: t.slug }); }

const common = ["101", "102", "222", "332", "472", "103", "223", "333", "473", "683", "104", "224", "334", "474", "684", "105", "225", "475"].map((k) => { const v = capIn(readCap(k).pf); return [k, v.pF, v.nF, v["µF"]]; });
const more = {
  "capacitor-code": <>
    <h2>How the code works</h2>
    <p>The first two digits are the value. The third is the number of zeros to add. The result is in picofarads. So 104 is 10 followed by four zeros: 100,000 pF, or 0.1 µF.</p>
    <p>A letter after the digits is the tolerance. A digit and a letter in front, such as 2A, give the DC voltage. In Indian trade lists, KPF means kilo-picofarad, which is the same as nF.</p>
    <div className="duo"><div><h3>Tolerance</h3><Table head={["Letter", "Tolerance"]} rows={[["J", "±5%"], ["K", "±10%"], ["M", "±20%"], ["F", "±1%"], ["G", "±2%"], ["Z", "+80%, −20%"], ["C", "±0.25 pF"], ["D", "±0.5 pF"]]} /></div>
      <div><h3>Voltage</h3><Table head={["Code", "Rated voltage"]} rows={[["1H", "50 V DC"], ["1J", "63 V DC"], ["2A", "100 V DC"], ["2E", "250 V DC"], ["2G", "400 V DC"], ["2W", "450 V DC"], ["2J", "630 V DC"], ["3A", "1,000 V DC"]]} /></div></div>
    <h2>Common values</h2><Table head={["Code", "pF", "nF or KPF", "µF or MFD"]} rows={common} /></>,
  "resistor-colour-code": <>
    <h2>How to read the bands</h2>
    <p>Start from the end where the bands sit close together. The tolerance band stands a little apart, at the other end. On a four-band resistor, the first two bands are digits and the third is the multiplier. On a five-band resistor, the first three are digits and the fourth is the multiplier.</p>
    <p>Yellow, violet, red and gold is 4, 7 and two zeros: 4,700 Ω, or 4.7 kΩ, at ±5%.</p>
    <h2>The colours</h2><Table head={["Colour", "Digit", "Multiplier", "Tolerance"]} rows={colours.map(([n, fill, d, e, t]) => [<><i className="dotc" style={{ background: fill }} />{n}</>, d ?? "", `×\u00a0${ohmText(10 ** e).replace(" ", "\u00a0")}`, t ? `±${t}%` : ""])} />
    <p className="fine">Colours fade, and heat turns red into brown. If a value looks odd, measure it out of circuit.</p></>,
  "capacitor-current": <>
    <h2>The formulas</h2><p className="formula">I = 2π × f × C × V</p><p className="formula">C = I ÷ (2π × f × V)</p>
    <p>I is the current in amps, f the frequency in hertz, C the capacitance in farads and V the RMS voltage across the capacitor.</p>
    <h2>Current at 50 Hz</h2><Table head={["Capacitance", "At 230 V", "At 440 V"]} rows={[1, 2.2, 3.3, 4, 10, 25, 50].map((c) => [`${c} µF`, si(capCurrent(c, 230, 50), "A"), si(capCurrent(c, 440, 50), "A")])} />
    <p className="warn"><b>Mains voltage can kill.</b> Leave live measurements to someone trained for them. For a safer check, switch off, discharge the capacitor through a resistor, and use a capacitance meter.</p>
    <p>For more on motor capacitors, read <Link href="/guides/motor-capacitors">Motor start or motor run capacitor?</Link></p></>,
  "discharge-resistor": <>
    <h2>The formulas</h2><p className="formula">R = t ÷ (C × ln(V₀ ÷ V₁))</p><p className="formula">P = V² ÷ R</p>
    <p>t is the time allowed, C the capacitance, V₀ the voltage at the start and V₁ the safe voltage. For the power, V is the RMS voltage on the mains, or the bus voltage on DC.</p>
    <h2>Use the worst case</h2>
    <ul className="bul"><li>Enter the highest capacitance, including tolerance. A 0.68 µF ±10% part can be 0.75 µF.</li><li>Enter the highest supply voltage. 230 V mains can reach 253 V.</li><li>Take the safe voltage and time from the standard for your product. For household appliances, IEC 60335-1 asks for 34 V within one second when the capacitance is above 0.1 µF.</li></ul>
    <p className="warn"><b>Measure before you touch.</b> A discharge resistor can fail without a sign. Check a DC bus with a meter every time.</p>
    <p>For more, read <Link href="/guides/x2-capacitors">X and Y capacitor classes explained</Link> and <Link href="/guides/dc-link-capacitors">How to choose a DC-link capacitor</Link>.</p></>,
};
const screens = { "capacitor-code": CapacitorCode, "resistor-colour-code": ResistorCode, "capacitor-current": CapacitorCurrent, "discharge-resistor": DischargeResistor };
export default async function Page({ params }) {
  const t = toolBy[(await params).slug], Screen = screens[t.slug];
  return (
    <div className="wrap page tool">
      <Crumbs trail={[["Tools and guides", "/tools"]]} here={[t.title, `/tools/${t.slug}`]} />
      <h1>{t.title}</h1><p className="lead">{t.text}</p>
      <Screen />
      <div className="prose">{more[t.slug]}</div>
      <section className="spec"><h2>More tools</h2><p className="tags">{tools.filter((x) => x !== t).map((x) => <Link key={x.slug} href={`/tools/${x.slug}`}>{x.title}</Link>)}</p></section>
    </div>
  );
}
