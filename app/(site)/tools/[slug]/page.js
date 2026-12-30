import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import { Table } from "@/components/Guide";
import CapacitorCode from "@/components/tools/CapacitorCode";
import ResistorCode from "@/components/tools/ResistorCode";
import CapacitorCurrent from "@/components/tools/CapacitorCurrent";
import DischargeResistor from "@/components/tools/DischargeResistor";
import SmdCode from "@/components/tools/SmdCode";
import DcLinkCapacitor from "@/components/tools/DcLinkCapacitor";
import Faq from "@/components/Faq";
import { tools, toolBy, guides } from "@/lib/guides";
import { codeBy } from "@/lib/codes";
import { colours, ohmText, readCap, capIn, capCurrent, si, E96, linkRipple } from "@/lib/calc";
import { meta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ slug: t.slug }));
export async function generateMetadata({ params }) { const t = toolBy[(await params).slug]; return meta({ title: t.seo, description: t.desc, path: `/tools/${t.slug}`, share: t.slug }); }

// The chart of common codes. A code with a page of its own links to it.
const common = ["101", "151", "221", "331", "471", "681", "102", "152", "222", "332", "472", "682", "103", "153", "223", "333", "473", "683", "104", "154", "224", "334", "474", "684", "105", "155", "225", "335", "475", "685", "106"]
  .map((k) => { const v = capIn(readCap(k).pf); return [codeBy[k] ? <Link key={k} href={`/tools/capacitor-code/${k}`} prefetch={false}>{k}</Link> : k, v.pF, v.nF, v["µF"]]; });
const more = {
  "capacitor-code": <>
    <h2>How the code works</h2>
    <p>The first two digits are the value. The third is the number of zeros to add. The result is in picofarads. So 104 is 10 followed by four zeros: 100,000 pF, or 0.1 µF.</p>
    <p>A letter after the digits is the tolerance. A digit and a letter in front, such as 2A, give the DC voltage. In Indian trade lists, KPF means kilo-picofarad, which is the same as nF.</p>
    <div className="duo"><div><h3>Tolerance</h3><Table head={["Letter", "Tolerance"]} rows={[["J", "±5%"], ["K", "±10%"], ["M", "±20%"], ["F", "±1%"], ["G", "±2%"], ["Z", "+80%, −20%"], ["C", "±0.25 pF"], ["D", "±0.5 pF"]]} /></div>
      <div><h3>Voltage</h3><Table head={["Code", "Rated voltage"]} rows={[["1H", "50 V DC"], ["1J", "63 V DC"], ["2A", "100 V DC"], ["2E", "250 V DC"], ["2G", "400 V DC"], ["2W", "450 V DC"], ["2J", "630 V DC"], ["3A", "1,000 V DC"]]} /></div></div>
    <h2>Capacitor code chart</h2><Table head={["Code", "pF", "nF or KPF", "µF or MFD"]} rows={common} note="Open a linked code to see where that value is used, and the sizes and voltages we list." />
    <Faq items={[
      ["What is MFD on a capacitor?", "An older way to write microfarad, µF. 2.5 MFD is 2.5 µF."], ["How many pF make 1 µF?", "1 µF is 1,000 nF, or 1,000,000 pF. KPF on an Indian parts list is the same as nF."],
      ["What does 2A104J mean?", "2A is 100 V DC, 104 is 0.1 µF and J is ±5%."], ["What does the letter K mean?", "After the digits, K is a tolerance of ±10%. J is ±5% and M is ±20%."]]} /></>,
  "resistor-colour-code": <>
    <h2>How to read the bands</h2>
    <p>Start from the end where the bands sit close together. The tolerance band stands a little apart, at the other end. On a four-band resistor, the first two bands are digits and the third is the multiplier. On a five-band resistor, the first three are digits and the fourth is the multiplier.</p>
    <p>Yellow, violet, red and gold is 4, 7 and two zeros: 4,700 Ω, or 4.7 kΩ, at ±5%.</p>
    <h2>The colours</h2><Table head={["Colour", "Digit", "Multiplier", "Tolerance"]} rows={colours.map(([n, fill, d, e, t]) => [<><i className="dotc" style={{ background: fill }} />{n}</>, d ?? "", `×\u00a0${ohmText(10 ** e).replace(" ", "\u00a0")}`, t ? `±${t}%` : ""])} />
    <p className="fine">Colours fade, and heat turns red into brown. If a value looks odd, measure it out of circuit.</p>
    <Faq items={[
      ["What are the colours of a 10 kΩ resistor?", "Brown, black, orange and gold on four bands, at ±5%. Brown, black, black, red and brown on five bands, at ±1%."], ["What are the colours of a 1 kΩ resistor?", "Brown, black, red and gold on four bands. Brown, black, black, brown and brown on five."],
      ["What does the gold band mean?", "At the end, a tolerance of ±5%. As the multiplier, one tenth, so yellow, violet, gold is 4.7 Ω."], ["Which end do I start from?", "The end where the bands sit closer together. Gold and silver are never the first band."]]} /></>,
  "smd-resistor-code": <>
    <h2>Three digits</h2>
    <p>The first two digits are the value and the third is the number of zeros. 103 is 10 followed by three zeros: 10,000 Ω, or 10 kΩ. These are usually ±5% parts.</p>
    <h2>Four digits</h2>
    <p>The first three digits are the value and the fourth is the number of zeros. 1002 is 100 followed by two zeros, which is also 10 kΩ. These are usually ±1% parts of 0805 and larger.</p>
    <h2>The letter R</h2>
    <p>R stands for the decimal point. 5R6 is 5.6 Ω, and R22 is 0.22 Ω. A single 0, or 000, is a jumper of close to 0 Ω.</p>
    <h2>E-96 codes, also called EIA-96</h2>
    <p>An 0603 part has no room for four digits. So ±1% parts carry two digits and a letter. The digits are a position in the table below, and the letter is the multiplier. 01C is 100 × 100, or 10 kΩ.</p>
    <Table head={["Letter", "Multiply by"]} rows={[["Z", "0.001"], ["Y or R", "0.01"], ["X or S", "0.1"], ["A", "1"], ["B", "10"], ["C", "100"], ["D", "1,000"], ["E", "10,000"], ["F", "100,000"]]} />
    <h3>The 96 codes</h3>
    <ul className="codes">{E96.map((v, i) => <li key={i}><b>{String(i + 1).padStart(2, "0")}</b><span>{Math.round(v * 10)}</span></li>)}</ul>
    <Faq items={[
      ["What is 103 on an SMD resistor?", "10 kΩ. 102 is 1 kΩ, 101 is 100 Ω and 104 is 100 kΩ."], ["What is 472 on an SMD resistor?", "47 followed by two zeros: 4,700 Ω, or 4.7 kΩ."],
      ["Why is there nothing printed on my resistor?", "0201 and 0402 parts are too small to mark. Read the label on the reel, or measure the part out of circuit."], ["Does this work for SMD capacitors?", "Mostly not. Ceramic chip capacitors carry no marking. Tantalum capacitors use three digits, but count in picofarads.", ["/tools/capacitor-code", "Capacitor code calculator"]]]} /></>,
  "dc-link-capacitor": <>
    <h2>Ripple current, three-phase</h2>
    <p className="formula">I<sub>C</sub> = I × √(2M × (√3 ÷ 4π + cos²φ × (√3 ÷ π − 9M ÷ 16)))</p>
    <p>I is the RMS output current of one phase, M the modulation index and cos φ the power factor. M is the peak phase voltage divided by half the bus voltage. This is the result of Kolar and Round (2006), and it holds for the usual switching patterns.</p>
    <h3>Ripple current for each amp of output</h3>
    <Table head={["Modulation index", "Power factor 1", "0.9", "0.8", "0.6"]} rows={[0.2, 0.4, 0.6, 0.8, 1, 1.15].map((M) => [String(M), ...[1, 0.9, 0.8, 0.6].map((pf) => `${linkRipple(1, M, pf).toFixed(2)} A`)])} note="The worst case is about 0.65 A for each amp of output, near a modulation index of 0.6. If your drive runs over a range of speeds, design for that." />
    <h2>Smallest capacitance, three-phase</h2>
    <p>In each switching period the bridge draws current in blocks. The capacitor fills the gaps. The calculator adds up that charge through the output cycle, and divides the largest swing by the ripple you allow. Two shortcuts bracket the answer:</p>
    <p className="formula">C = Î ÷ (8 × f × ΔV), near unity power factor</p><p className="formula">C = Î ÷ (4 × f × ΔV), at zero power factor</p>
    <p>Î is the peak output current, f the switching frequency and ΔV the ripple, peak to peak.</p>
    <h2>Single-phase</h2>
    <p>Single-phase power pulses at twice the output frequency, so 100 Hz on a 50 Hz output. The bus capacitor has to carry that pulse.</p>
    <p className="formula">C = S ÷ (2π × f × V × ΔV)</p>
    <p>S is the output in VA, f the output frequency and V the bus voltage. The switching ripple comes on top, and is small next to it.</p>
    <h2>What this does not cover</h2>
    <ul className="bul"><li>A diode rectifier without a choke. It adds ripple at 300 Hz on a three-phase supply, or 100 Hz on a single-phase one.</li><li>Unbalanced loads, which add ripple at twice the output frequency.</li><li>Time to ride through a dip in the mains. Work that out from the energy, <span className="nb">½ × C × (V₁² − V₂²)</span>.</li><li>Heat. The ripple current, the ESR and the air around the part decide that, so send us the figures.</li></ul>
    <p className="warn"><b>A charged bus can kill.</b> Fit a <Link href="/tools/discharge-resistor">discharge resistor</Link>, and measure the bus before you touch it.</p>
    <Faq items={[
      ["How much ripple voltage should I allow?", "Many designs start at 1 to 2% of the bus voltage, peak to peak. Less ripple needs more capacitance. More ripple eats into the voltage margin of the switches."],
      ["Does more capacitance reduce the ripple current?", "Hardly. In a three-phase bridge, the output current and the switching pattern set it. More microfarads lower the ripple voltage instead."],
      ["Can I put DC-link capacitors in parallel?", "Yes, and it is common. The current shares between them, and the inductance falls. Keep the tracks to each one the same length."]]} /></>,
  "capacitor-current": <>
    <h2>The formulas</h2><p className="formula">I = 2π × f × C × V</p><p className="formula">C = I ÷ (2π × f × V)</p>
    <p>I is the current in amps, f the frequency in hertz, C the capacitance in farads and V the RMS voltage across the capacitor.</p>
    <h2>Current at 50 Hz</h2><Table head={["Capacitance", "At 230 V", "At 440 V"]} rows={[1, 2.2, 3.3, 4, 10, 25, 50].map((c) => [`${c} µF`, si(capCurrent(c, 230, 50), "A"), si(capCurrent(c, 440, 50), "A")])} />
    <p className="warn"><b>Mains voltage can kill.</b> Leave live measurements to someone trained for them. For a safer check, switch off, discharge the capacitor through a resistor, and use a capacitance meter.</p>
    <p>For more on motor capacitors, read <Link href="/guides/motor-capacitors">Motor start or motor run capacitor?</Link></p></>,
  "discharge-resistor": <>
    <h2>The formulas</h2><p className="formula">R = t ÷ (C × ln(V₀ ÷ V₁))</p><p className="formula">P = V² ÷ R</p>
    <p>t is the time allowed, C the capacitance, V₀ the voltage at the start and V₁ the safe voltage. For the power, V is the RMS voltage on the mains, or the bus voltage on DC.</p>
    <h2>Use the worst case</h2>
    <ul className="bul"><li>Enter the highest capacitance, including tolerance. A 0.68 µF ±10% part can be 0.75 µF.</li><li>Enter the highest supply voltage. 230 V mains can reach 253 V.</li><li>Take the safe voltage and time from the standard for your product. For household appliances, IEC 60335-1 asks for 34 V within one second when the capacitance is above 0.1 µF.</li></ul>
    <p className="warn"><b>Measure before you touch.</b> A discharge resistor can fail without a sign. Check a DC bus with a meter every time.</p>
    <p>For more, read <Link href="/guides/x2-capacitors">X and Y capacitor classes explained</Link> and <Link href="/guides/dc-link-capacitors">How to choose a DC-link capacitor</Link>.</p></>,
};
const screens = { "capacitor-code": CapacitorCode, "smd-resistor-code": SmdCode, "dc-link-capacitor": DcLinkCapacitor, "resistor-colour-code": ResistorCode, "capacitor-current": CapacitorCurrent, "discharge-resistor": DischargeResistor };
export default async function Page({ params }) {
  const t = toolBy[(await params).slug], Screen = screens[t.slug];
  return (
    <div className="wrap page tool">
      <Crumbs trail={[["Tools and guides", "/tools"]]} here={[t.title, `/tools/${t.slug}`]} />
      <h1>{t.title}</h1><p className="lead">{t.text}</p>
      <Screen />
      <div className="prose">{more[t.slug]}</div>
      <section className="spec"><h2>More tools and guides</h2><p className="tags">{tools.filter((x) => x !== t).map((x) => <Link key={x.slug} href={`/tools/${x.slug}`} prefetch={false}>{x.title}</Link>)}{guides.filter((g) => g.tools.includes(t.slug)).map((g) => <Link key={g.slug} href={`/guides/${g.slug}`} prefetch={false}>{g.title}</Link>)}</p></section>
    </div>
  );
}
