import Link from "next/link";
import Calculator from "@/components/Calculator";
import Img from "@/components/Img";
import LightColour from "@/components/LightColour";
import Photo from "@/components/Photo";
import { lights, otherLights } from "@/lib/lighting";
import { meta } from "@/lib/site";
export const metadata = meta({ absolute: "Aprica Lighting | LED street, flood, high bay and panel lights", description: "LED street, flood, high bay and panel lights from 10 W to 200 W, at 130 to 140 lumens per watt. Made in India. Send a site plan for a quotation.", path: "/lighting", share: "lighting" });
export default function Page() {
  return (
    <>
      <section className="nhero under" data-scrub="top"><Photo name="photo-highbay" alt="LED high bay light in a factory" eager /><span className="tint" aria-hidden="true" /><i aria-hidden="true" />
        <div className="wrap"><h1>LED lights for roads, yards and factory floors</h1>
          <p className="lead">Aprica fixtures give 130 to 140 lumens per watt, from 10 W panels to 200 W high bays. Made in India.</p>
          <div className="acts"><Link className="btn ice big" href="/lighting/enquiry">Plan a lighting project</Link><Link className="btn big line" href="#range">See the range</Link></div><LightColour /></div></section>
      <section id="range" className="wrap nrange"><h2>The range</h2>
        <ul>{lights.map((l) => <li key={l.slug} data-r=""><Link href={`/lighting/${l.slug}`}><span className={`lamp ${l.slug}`}><Img name={l.img} size={300} /></span><b>{l.name}</b><span>{l.watts[0]} to {l.watts.at(-1)} W, {l.ip}</span><p>{l.text}</p></Link></li>)}</ul>
        <p className="others"><b>Other fixtures, on enquiry.</b> {otherLights.slice(0, -1).join(", ").replace(/, ([A-Z])/g, (_, c) => `, ${c.toLowerCase()}`)} and {otherLights.at(-1).toLowerCase()}. For flameproof lights, tell us the area classification, gas or dust group and temperature class. <Link href="/lighting/enquiry?fixture=Another+type">Ask about these</Link></p></section>
      <section id="unimatrix" className="matrix"><Img name="unimatrix" size={900} sizes="(max-width:980px) 100vw, 900px" alt="UniMatrix LED array" width="1258" height="1154" data-r="" /><div className="wrap uni"><div><h2>UniMatrix</h2><p className="lead">UniMatrix is the LED array at the centre of our lights. The chips are mounted on the fixture body in selected models, which gives heat a direct path away from the LEDs.</p></div>
        <dl><div><dt>130 to 140 lm/W</dt><dd>Light output per watt</dd></div><div><dt>6 kV</dt><dd>Surge protection</dd></div><div><dt>230 V ±15%</dt><dd>Input range</dd></div></dl></div></section>
      <section id="savings" className="wrap"><h2>What would you save?</h2><Calculator /></section>
      <section className="wrap twoask"><div><h2>Send a site plan</h2><p>With the mounting height, area and light level you need, we can suggest fixtures and a layout.</p></div><Link className="btn ice big" href="/lighting/enquiry">Send a lighting enquiry</Link></section>
    </>
  );
}
