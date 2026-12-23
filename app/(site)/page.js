import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import Teardown from "@/components/Teardown";
import Circuit from "@/components/Circuit";
import Words from "@/components/Words";
import { dealers, imports } from "@/lib/brands";
import { products } from "@/lib/products";
import { waLink } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };
const cards = [["capacitors", "Capacitors", "Film, electrolytic, ceramic, motor and supercapacitors", "cat-capacitors", 1], ["resistors", "Resistors", "Carbon, metal film, wire-wound, fusible and chip", "cat-resistors", 1], ["connectors", "IC sockets and headers", "Round-pin sockets and burg strips", "cat-connectors", 1], ["controls", "Potentiometers and presets", "Rotary and trimming", "potentiometer"], ["semiconductors", "Diodes and rectifiers", "SMD diodes, bridges and TVS", "bridge"], ["materials", "Capacitor films", "Metallised plastic film", "metallised-film"]];
const path = [["Design", "Tell us the voltage, ripple, temperature and board space. We’ll suggest ratings and send the datasheet, so your layout can move ahead."], ["Sample", "Try the part in your own circuit. We supply prototype quantities, so you can prove the design before you commit."], ["Quote", "Send one bill of materials. We’ll price it across every brand we handle, and name any alternative clearly for you to approve."], ["Production", "Move to repeat orders with the same contact and the same agreed parts. As your volumes grow, we plan the supply with you."]];

export default function Home() {
  return (
    <>
      <section className="hero under" data-scrub="top">
        <picture className="bg"><source media="(max-width:820px)" srcSet="/images/photo-parts-m.webp" /><img src="/images/photo-parts.webp" alt="Electrolytic and film capacitors, resistors and IC sockets" fetchPriority="high" /></picture>
        <div className="wrap"><h1><span>The right components</span> <span>for what you</span> <span>build next</span></h1>
          <p className="lead">Seven authorised dealerships and our own Aprica range, backed by people who know the parts. We support your design from first sample to full production.</p>
          <div className="acts"><Link className="btn big" href="/products">Explore products</Link><Link className="btn big line" href="/contact">Send your BOM</Link></div></div>
      </section>

      <section className="dealers" aria-label="Authorised dealerships">
        <div className="wrap"><h2>Authorised distributor for seven Indian manufacturers</h2></div>
        <div className="belt"><div className="run">{[0, 1].map((k) => <ul key={k} aria-hidden={k ? "true" : undefined}>{dealers.map((b) => <li key={b.slug}><Link href={`/dealerships/${b.slug}`} tabIndex={k ? -1 : undefined}><img src={`/brands/${b.logo}.webp`} alt={k ? "" : b.full} /></Link></li>)}</ul>)}</div></div>
        <p className="wrap imports">We supply each maker’s full catalogue. We also import {imports.map((b, i) => <span key={b.slug}>{i === 2 ? " and " : i ? ", " : ""}<Link href={`/dealerships/${b.slug}`}>{b.name}</Link></span>)}. <Link href="/dealerships">See what each brand makes</Link></p>
      </section>

      <section className="wrap creed"><Words text="We start with your circuit, not our price list. What voltage does it see? How much ripple? How hot does it run? Then we find the part that fits, and we stay with you as you grow." /></section>

      <Teardown />

      <section className="wrap cats">
        <div className="top"><h2 data-r="">Capacitors, resistors and more, from one source</h2><div className="seek"><SearchBox examples={["0.1 µF 275 VAC", "10 W wire-wound"]} /></div></div>
        <div className="bento">{cards.map(([s, t, d, img, photo], i) => <Link key={s} href={`/products?category=${s}`} className={photo ? "card photo" : "card"} data-r="wipe" style={{ "--d": `${(i % 3) * 90}ms` }}><img src={`/images/${img}.webp`} alt="" loading="lazy" /><span><b>{t}</b><small>{d}</small><em>{products.filter((p) => p.cat === s).length} {s === "materials" ? "family" : "families"}</em></span></Link>)}</div>
      </section>

      <section className="labs"><div className="wrap">
        <div className="top"><h2 data-r="">We know where each part goes, and why</h2><p>Choose the equipment you make. Follow the current, then select a part to see the job it does.</p></div>
        <Circuit />
      </div></section>

      <section className="grow" data-scrub=""><div className="wrap">
        <div className="top"><h2>With you from first sample to full production</h2><p>Your product has to last, and so does your supply. This is how we support a design as it grows.</p></div>
        <ol>{path.map(([t, d], i) => <li key={t} style={{ "--i": i }}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </div></section>

      <section className="people"><div className="wrap">
        <div className="frame" data-r="wipe"><img src="/images/partners.webp" alt="Sachin Mehta and Dev Mehta, partners at SJ IMPEX LLP" width="761" height="760" loading="lazy" /></div>
        <div><p className="big"><span data-count="36">36</span>+ years</p><h2>of component experience behind every answer</h2>
          <p>Sachin Mehta has spent more than 36 years in the electronic components industry. He leads SJ IMPEX with Dev Mehta, who is building Aprica into a components brand that engineers can rely on. When you call us, you speak to the people who run the company.</p>
          <Link className="btn navy" href="/about">Read our story</Link></div>
      </div></section>

      <section className="glow under-img" data-scrub=""><img src="/images/photo-highbay.webp" alt="LED high bay light in a factory" loading="lazy" /><i aria-hidden="true" />
        <div className="wrap"><h2 className="lockup"><img src="/aprica-white.svg" alt="Aprica" width="220" height="58" /><span>Lighting</span></h2>
          <p>Our separate lighting business makes LED street, flood, high bay and panel lights in India, built around the UniMatrix array.</p>
          <Link className="btn ice" href="/lighting">Visit Aprica Lighting</Link></div></section>

      <section className="bom"><div className="wrap"><h2>Send one list. We’ll quote across every brand.</h2>
        <div><p>Attach your bill of materials in Excel or PDF, with part numbers, quantities and your target date.</p>
          <div className="acts"><Link className="btn big" href="/contact">Send your BOM</Link><a className="btn big line" href={waLink("Hello, I would like a quotation for:")}>WhatsApp us</a></div></div></div></section>
    </>
  );
}
