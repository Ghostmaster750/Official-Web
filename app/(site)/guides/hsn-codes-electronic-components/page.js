import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
export const metadata = guideMeta("hsn-codes-electronic-components");
const L = ({ to, children }) => <Link href={to} prefetch={false}>{children}</Link>;
export default function Page() {
  return (
    <Guide slug="hsn-codes-electronic-components">
      <h2>The four headings</h2>
      <Table head={["Heading", "What it covers", "GST"]} rows={[
        ["8532", "Capacitors: fixed, variable or adjustable", "18%"], ["8533", "Resistors, including rheostats and potentiometers, but not heating resistors", "18%"],
        ["8536", "Switches, plugs, sockets and connectors for up to 1,000 V", "18%"], ["8541", "Semiconductor devices, such as diodes and transistors, and LEDs", "18%"]]} note="18% is IGST. Within one state it splits into 9% CGST and 9% SGST. From Notification 9/2025, Integrated Tax (Rate), in force from 22 September 2025." />
      <h2>8-digit codes for capacitors</h2>
      <Table head={["Part", "Code", "What the tariff calls it"]} rows={[
        [<L key="a" to="/products/electrolytic">Aluminium electrolytic</L>, "8532 22 00", "Aluminium electrolytic"], [<L key="b" to="/products/ceramic">Ceramic disc</L>, "8532 23 00", "Ceramic dielectric, single layer"],
        [<L key="c" to="/products/chip">Multilayer ceramic, SMD or leaded</L>, "8532 24 00", "Ceramic dielectric, multilayer"], [<L key="d" to="/products/x2">Film: X2, DC-link, polyester, fan regulator</L>, "8532 25 00", "Dielectric of paper or plastics"],
        ["Power capacitors for 50 Hz, 0.5 kvar or more", "8532 10 00", "Fixed capacitors for 50/60 Hz circuits, of 0.5 kvar or more"]]} />
      <p>Larger motor run capacitors can fall under the last line. The kvar rating is <span className="nb">2π × f × C × V² ÷ 1,000.</span> At 440 V AC and 50 Hz, 0.5 kvar is about 8.2 µF. A 2.5 µF fan capacitor is well below it, and a 25 µF pump capacitor well above.</p>
      <h2>Codes for resistors</h2>
      <Table head={["Part", "Code", "What the tariff calls it"]} rows={[
        [<L key="a" to="/products/carbon">Carbon film</L>, "8533 10 00", "Fixed carbon resistors, composition or film types"], [<L key="b" to="/products/metal">Metal film, chip and wire-wound, up to 20 W</L>, "8533 21", "Other fixed resistors, for up to 20 W"],
        ["Other fixed resistors above 20 W", "8533 29", "Other fixed resistors"], [<L key="c" to="/products/potentiometer">Potentiometers and presets</L>, "8533 40 10", "Other variable resistors: potentiometers"]]} note="8533 21 splits again by the kind of wire, which does not suit film and chip parts well. Use the 8-digit code on your supplier’s invoice." />
      <h2>Codes for connectors and diodes</h2>
      <Table head={["Part", "Code", "What the tariff calls it"]} rows={[
        [<L key="a" to="/products/socket">IC sockets</L>, "8536 69", "Plugs and sockets"], [<L key="b" to="/products/burg-strips">Burg strips (pin headers)</L>, "8536 69 or 8536 90", "Plugs and sockets, or other apparatus"],
        [<L key="c" to="/products/semiconductors">Diodes, bridges and TVS diodes</L>, "8541 10 00", "Diodes, other than photosensitive or light-emitting"]]} />
      <h2>Before you file</h2>
      <p>The code on your invoice, your e-way bill and your return should match. Classification depends on the exact part, and rates change with the Budget and the GST Council. Check the current tariff, or ask your accountant, before you rely on a code. This page is a guide, not tax advice.</p>
      <h2>On our invoices</h2>
      <p>The HSN code of each part is printed on our invoice. If you need it sooner, for your purchase order, ask for it when you send your list.</p>
      <Faq items={[
        ["What is the HSN code for a capacitor?", "8532. The next digits depend on the type: 8532 22 for aluminium electrolytic, 8532 24 for multilayer ceramic and 8532 25 for film."],
        ["What is the HSN code for a resistor?", "8533. Carbon film resistors are 8533 10. Other fixed resistors up to 20 W are 8533 21."],
        ["What is the HSN code for an IC base or a burg strip?", "Both fall under 8536, for plugs, sockets and connectors up to 1,000 V."],
        ["What is the GST on electronic components?", "18% on capacitors, resistors, connectors and diodes, as of December 2026."],
        ["How many digits do I need?", "Six digits on every tax invoice if your turnover is above ₹5 crore. Four digits on B2B invoices if it is ₹5 crore or less."],
      ]} />
      <Link className="btn" href="/contact#bom">Send your list</Link>
    </Guide>
  );
}
