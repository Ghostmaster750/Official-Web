import Link from "next/link";
import Teardown from "@/components/Teardown";
import Lineup from "@/components/Lineup";
import Img from "@/components/Img";
import ApricaLogo from "@/components/ApricaLogo";
import Photo from "@/components/Photo";
import { apricaRange, span, sheetsOf } from "@/lib/products";
import { listLd } from "@/lib/ld";
import Ld from "@/components/Ld";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Aprica capacitors, resistors and IC sockets", description: "Aprica Components: DC-link, X2, fan regulator, polyester and SMD ceramic capacitors, resistors, IC sockets and burg strips, with drawings and datasheets.", path: "/aprica-components", share: "aprica-components" });
const groups = [["Film capacitors", ["dc-link", "ac-film", "x2", "fan", "polyester", "film"]], ["Ceramic capacitors", ["chip"]], ["Resistors", ["carbon", "wire", "smd-resistor"]], ["Sockets and headers", ["socket", "right-angle-ic-sockets", "burg-strips"]]];
export default function Page() {
  return (
    <>
      <Ld data={listLd("Aprica Components", apricaRange.map((p) => [p.name, `/products/${p.slug}`]))} />
      <section className="own first under"><Photo name="photo-board" pos="70% 50%" eager /><div className="wrap">
        <div className="top"><h1 className="lockup"><ApricaLogo width="560" height="57" /><span className="sr">: capacitors, resistors, IC sockets and burg strips</span></h1>
          <div><p className="line"><b>At home in the heat.</b> Our film capacitors are rated for −40 to +85 °C.</p>
            <p>The range also covers SMD ceramic capacitors, resistors, IC sockets and burg strips. Check ratings and dimensions here, download the datasheet for each part, and order samples or production quantities.</p></div></div>
        <Lineup />
      </div></section>
      <Teardown />
      <div className="wrap page">
        {groups.map(([g, slugs]) => (
          <section key={g} className="rangeset"><h2>{g}</h2>
            <ul>{slugs.map((s) => { const p = apricaRange.find((x) => x.slug === s); return (
              <li key={s}><Link href={`/products/${s}`}><span className="tile"><Img name={p.img} sizes="(max-width:820px) 220px, 230px" width="300" height="300" /></span><b>{p.name}</b><span className="by">{s === "burg-strips" || s === "right-angle-ic-sockets" ? "Pin count and pitch to order" : span(p)}</span></Link>
                {sheetsOf(p).length === 1 ? <a className="pdf" href={sheetsOf(p)[0][1]}>Datasheet (PDF)</a> : <span className="pdf">Datasheets (PDF): {sheetsOf(p).map(([label, href], i) => <span key={href}>{i > 0 && ", "}<a className="pdf" href={href} aria-label={`Datasheet for ${label} (PDF)`}>{label.split(",")[0]}</a></span>)}</span>}</li>); })}</ul></section>
        ))}
        <section className="twoask"><div><h2>Choosing a part for a new design?</h2><p>Send the circuit conditions, such as bus voltage, ripple current and board space. We’ll suggest a rating and arrange samples.</p></div><Link className="btn big" href="/contact">Ask about a rating</Link></section>
      </div>
    </>
  );
}
