import Link from "next/link";
import Band from "@/components/Band";
import Words from "@/components/Words";
import { products } from "@/lib/products";
import Img from "@/components/Img";
import { site, meta } from "@/lib/site";
export const metadata = meta({ title: "About SJ Impex, Mumbai, established in 2014", description: "SJ Impex is a Mumbai electronic components company, established in 2014. Partners Sachin Mehta, with more than 36 years in the trade, and Dev Mehta run it.", path: "/about", share: "about" });
const stats = [[36, "+", "years of experience leading the company"], [2014, "", "the year SJ Impex was established"], [7, "", "authorised Indian dealerships"], [products.length, "", "product families in the catalogue"]];
const how = [
  ["We start with the circuit", "A capacitor can match on value and voltage and still be wrong for the job. Ripple current, ambient temperature, pulse stress and lead pitch all decide how long it lasts. So we ask about the working conditions first, and suggest a part second."],
  ["We put the data up front", "For our Aprica film capacitors we publish body size, pitch, lead diameter and tolerance. Your designer can start the board layout before the sample arrives, and your buyer can check that the part matches the drawing."],
  ["We quote what you asked for", "If you specify a maker and part number, that is what we quote. If we think an alternative would serve you better, we name the series and list the differences. Nothing is swapped without your approval."],
  ["We bring the list together", "A single board can need parts from six or seven makers. Our dealerships, imported brands and Aprica range let you send one list and deal with one team, instead of chasing a separate supplier for every line."],
  ["We grow with you", "Many products begin with a handful of boards. We supply prototype quantities, then repeat production orders once the design is approved. The people who helped you choose the part are the same people who help you plan its supply."],
];
export default function Page() {
  return (
    <>
      <Band title="A components company that works like part of your team" lead="SJ Impex supplies capacitors, resistors, sockets and semiconductors to electronics manufacturers, from the heart of Mumbai’s components market." photo="photo-reel" pos="50% 60%" />
      <section className="wrap story">
        <h2 data-r="">From Lamington Road to your production line</h2>
        <div className="cols2"><p>Lamington Road is where Mumbai goes for electronics. SJ Impex grew up there. The company was established in 2014 and came out of Valiant Electrosales, a name from the same market. By then Sachin Mehta had already spent more than two decades in the trade, learning which parts last, which questions to ask, and how much a late delivery or a wrong substitute can cost a manufacturer.</p>
          <p>That experience shapes the company today. From <Link href="/electronic-components-mumbai">our office at Grant Road East</Link> we supply makers of solar inverters, instruments and control systems, lighting and consumer electronics. Some need ten pieces to prove a design. Others need the same part, month after month, for a product already in the field. Both get the same care.</p>
          <p>We hold authorised dealerships for seven Indian manufacturers: Keltron, Desai Electronics, Elcon India, Gujarat Poly Electronics, Kusum Enterprises, Thakor and Jimcap. We can supply every product in their catalogues. We also import chip resistors, SMD diodes and electrolytic capacitors from HKR, Hottech and Jackcon.</p>
          <p>Alongside these brands we are building our own. Aprica Components covers film and SMD ceramic capacitors, resistors, IC sockets and burg strips, chosen for the ratings our customers design with. Every part has its own datasheet, and the range is growing.</p></div>
      </section>
      <section className="stats"><dl className="wrap">{stats.map(([n, s, t]) => <div key={t}><dt>{t}</dt><dd><span data-count={n}>{n}</span>{s}</dd></div>)}</dl></section>
      <section className="wrap how"><div className="stick"><h2>How we work</h2><p>Our customers build equipment that has to run for years. These are the habits that help us support them.</p><Img name="cat-resistors" size={560} sizes="(max-width:820px) 90vw, 500px" alt="Power resistors on a circuit board" /></div>
        <ul>{how.map(([t, d]) => <li key={t} data-r=""><h3>{t}</h3><p>{d}</p></li>)}</ul></section>
      <section className="creed navy"><div className="wrap"><Words text="Our mission is to give every customer reliable products, responsive service and real technical support, and to build partnerships that last." /></div></section>
      <section className="wrap values">
        <h2 data-r="">What we stand for</h2>
        <ul><li data-r=""><h3>Customer first</h3><p>Your deadline and your design come before our convenience. We’d rather lose an order than supply a part that doesn’t suit the job.</p></li>
          <li data-r=""><h3>Value driven</h3><p>The cheapest part is rarely the cheapest choice once it is inside a product. We look at the whole cost: fit, life, consistency and supply.</p></li>
          <li data-r=""><h3>Built on trust</h3><p>Clear datasheets, named brands and straight answers. If we don’t know something, we say so and find out from the maker.</p></li></ul>
      </section>
      <section className="people crew"><div className="wrap">
        <div className="frame" data-r="wipe"><Img name="partners" size={640} sizes="(max-width:820px) 90vw, 580px" alt="Sachin Mehta and Dev Mehta" width="761" height="760" /></div>
        <div><h2>The people you’ll deal with</h2>
          <h3>Sachin Mehta, Partner</h3><p>Sachin leads SJ Impex and has more than 36 years in the electronic components industry. He looks after our manufacturer relationships and helps customers identify and source the right parts, including the ones that are hard to find.</p>
          <h3>Dev Mehta, Partner</h3><p>Dev is building the Aprica brand, across components and lighting. He is your contact for quotations, samples and technical questions on <a href={`tel:${site.tel}`}>{site.phone}</a>.</p></div>
      </div></section>
      <section className="wrap where"><h2 data-r="">One company, three parts</h2><dl>
        <div data-r=""><dt><Link href="/dealerships">Authorised dealerships</Link></dt><dd>Full catalogues from seven Indian manufacturers, plus three imported brands. The first place to look when you have a part number.</dd></div>
        <div data-r=""><dt><Link href="/aprica-components">Aprica Components</Link></dt><dd>Our own range of capacitors, resistors, sockets and headers. Our vision is for Aprica to be a name that engineers recognise and trust.</dd></div>
        <div data-r=""><dt><Link href="/lighting">Aprica Lighting</Link></dt><dd>A separate business making LED street, flood, high bay and panel lights for industrial, commercial and outdoor use.</dd></div></dl></section>
      <section className="bom"><div className="wrap"><h2>Come and talk through your next design</h2><div><p>{site.address.join(", ")}. {site.hours}.</p><div className="acts"><Link className="btn big" href="/contact">Contact us</Link><a className="btn big line" href={site.map}>Get directions</a></div></div></div></section>
    </>
  );
}
