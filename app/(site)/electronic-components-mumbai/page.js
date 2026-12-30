import Link from "next/link";
import Band from "@/components/Band";
import Faq from "@/components/Faq";
import Img from "@/components/Img";
import { categories, dealers, imports, listed } from "@/lib/brands";
import { site, waLink, meta } from "@/lib/site";
export const metadata = meta({ title: "Electronic components supplier near Lamington Road", description: "Electronic components supplier at Grant Road East, Mumbai, near Lamington Road. Capacitors, resistors, IC sockets and diodes. Monday to Saturday, 10 to 6.", path: "/electronic-components-mumbai", share: "mumbai" });
const short = { capacitors: "Film, X2, DC-link, electrolytic, ceramic, motor and supercapacitors", resistors: "Carbon film, metal film, wire-wound, fusible, surge and SMD", connectors: "Round-pin IC sockets (IC base) and burg strips", controls: "Rotary potentiometers and carbon presets", semiconductors: "SMD diodes, bridge rectifiers and TVS diodes" };
const questions = [
  ["Where can I buy electronic components in Mumbai?", "Lamington Road, at Grant Road East, is the city’s market for electronic parts. SJ Impex is close by, on Proctor Road. We supply manufacturers, and anyone else who needs a named make with a datasheet."],
  ["Which station is nearest to Lamington Road?", "Grant Road, on the Western line. Leave on the east side. Our office on Proctor Road is a few minutes’ walk from there."],
  ["What are your timings?", "Monday to Saturday, 10 am to 6 pm. We are closed on Sunday and on some public holidays, so call before you travel far."],
  ["Do I have to come to the shop?", "No. Send your list on WhatsApp or by email. We supply across India, and a part that is in stock can leave Mumbai the same day.", ["/contact#bom", "Send your list"]],
];
export default function Page() {
  return (
    <>
      <Band title="Electronic components in Mumbai, near Lamington Road" lead="SJ Impex is on Proctor Road, Grant Road East. Bring a parts list, a drawing or the old part, and we’ll find what fits." photo="photo-reel" pos="50% 60%" />
      <div className="wrap page">
        <section className="pair"><div><h2 className="as3">Find us</h2>
          <dl className="kv"><div><dt>Address</dt><dd>{site.name}, {site.address.join(", ")}</dd></div><div><dt>Nearest station</dt><dd>Grant Road, Western line. Leave on the east side. It is a few minutes’ walk.</dd></div><div><dt>Open</dt><dd>{site.hours}</dd></div><div><dt>Call {site.person}</dt><dd><a href={`tel:${site.tel}`}>{site.phone}</a></dd></div></dl>
          <div className="acts"><a className="btn big" href={site.map}>Get directions</a><a className="btn big ghost" href={waLink("Hello, I would like to visit for: ")}>Tell us you’re coming</a></div></div>
          <div><h2 className="as3">What to bring</h2>
            <ul className="bul"><li>The part number and the make, if you know them.</li><li>For a capacitor: the µF, the voltage, and AC or DC.</li><li>For a resistor: the value, the wattage and the tolerance.</li><li>For an IC socket: the number of pins and the distance between the rows.</li><li>The old part, or a clear photo of its marking.</li><li>The quantity, now and for a year.</li></ul>
            <p className="soft" style={{ marginTop: 14 }}>A call before you come saves time. We can tell you what is in stock.</p></div></section>

        <section className="spec"><h2>What you can get here</h2>
          <ul className="reads">{categories.map((c) => <li key={c.slug}><Link href={`/products/${c.slug}`}><span className="tile"><Img name={c.img} size={130} width="130" height="130" /></span><span><b>{c.name}</b><small>{short[c.slug]}</small></span></Link></li>)}</ul></section>

        <section className="spec"><h2>Makers we are authorised for</h2>
          <p>We are an authorised distributor in Mumbai for {dealers.map((b, i) => <span key={b.slug}>{i === dealers.length - 1 ? " and " : i ? ", " : ""}<Link href={`/dealerships/${b.slug}`}>{b.name}</Link></span>)}. We also import {listed(imports.map((b) => b.name))}, and have our own range, <Link href="/aprica-components">Aprica Components</Link>.</p></section>

        <section className="spec"><h2>About Lamington Road</h2>
          <p>Lamington Road is where Mumbai goes for electronics. On the map it is Dr Bhadkamkar Marg, on the east side of Grant Road station. SJ Impex grew up in this market. The company was established in 2014, and is led by Sachin Mehta, who has more than 36 years in the trade. <Link href="/about">Read our story</Link>.</p></section>
        <Faq items={questions} />
      </div>
    </>
  );
}
