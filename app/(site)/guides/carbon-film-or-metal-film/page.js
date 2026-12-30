import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
export const metadata = guideMeta("carbon-film-or-metal-film");
export default function Page() {
  return (
    <Guide slug="carbon-film-or-metal-film">
      <h2>Side by side</h2>
      <Table head={["", "Carbon film", "Metal film"]} rows={[
        ["Usual tolerance", "±5%", "±1%, or tighter"], ["Drift with heat", "Up to ±450 ppm/°C below 100 kΩ", "Often 50 to 100 ppm/°C"], ["Noise", "Higher", "Low"], ["Bands", "Four", "Five"],
        ["Usual body colour", "Beige or light brown", "Blue or green"], ["On a parts list", "CFR", "MFR"], ["Suits", "Bias, pull-ups, LED current, general use", "Sensing, feedback, timing, audio"]]} note="The carbon film drift is from our own datasheet. It reaches −700 ppm/°C above 100 kΩ. The metal film figures are typical, so check the maker’s series. Body colour is a habit, not a rule." />
      <h2>What the drift does to a value</h2>
      <p>Take a 10 kΩ resistor in a panel that warms up by 50 °C.</p>
      <ul className="bul"><li><b>Carbon film</b> at 450 ppm/°C can move by 2.25%, or 225 Ω. That comes on top of the ±5% it started with.</li><li><b>Metal film</b> at 100 ppm/°C moves by 0.5%, or 50 Ω, on top of ±1%.</li></ul>
      <p>For a pull-up or an LED, neither matters. For a divider that measures a battery, the first can put the reading several percent out.</p>
      <h2>When to choose neither</h2>
      <ul className="bul"><li><b>More than 3 W of heat:</b> a <Link href="/products/wire">wire-wound resistor</Link>.</li><li><b>At the mains input of a small supply:</b> a <Link href="/products/fusible">fusible resistor</Link>, which opens under a fault.</li><li><b>Inrush and repeated pulses:</b> a <Link href="/products/surge">surge resistor</Link>.</li><li><b>Machine-built boards:</b> <Link href="/products/smd-resistor">SMD chip resistors</Link>, at ±1% or ±5%.</li></ul>
      <h2>Can you swap them?</h2>
      <p>Metal film can replace carbon film of the same value and wattage almost anywhere. Going the other way, check the tolerance, the drift and the noise that the circuit can live with. Never replace a fusible resistor with either.</p>
      <h2>What to send us</h2>
      <ul className="bul"><li>The resistance, the tolerance and the wattage</li><li>The body size or the pitch on your board</li><li>Loose, cut or taped, and the quantity of each value</li></ul>
      <p>Our <Link href="/products/carbon">carbon film resistors</Link> are Aprica, from 1/8 to 3 W. Our <Link href="/products/metal">metal film resistors</Link> come from KOhm and Thakor, as an authorised distributor.</p>
      <Faq items={[
        ["How do I tell them apart by eye?", "Count the bands. Five usually means metal film at ±1%, and four means carbon film at ±5%. Blue bodies are usually metal film."],
        ["Is metal film better for audio?", "Yes, where the signal is small. Metal film adds less noise than carbon film. In a power stage you will not hear the difference."],
        ["What does ppm/°C mean?", "Parts per million for each degree. 100 ppm/°C means the value moves by 0.01% for every 1 °C."],
      ]} />
      <Link className="btn" href="/contact?part=Carbon+film+and+metal+film+resistors">Ask about resistors</Link>
    </Guide>
  );
}
