import Link from "next/link";
import Teardown from "@/components/Teardown";
import Lineup from "@/components/Lineup";
import Img from "@/components/Img";
import ApricaLogo from "@/components/ApricaLogo";
import Photo from "@/components/Photo";
import { apricaRange, span } from "@/lib/products";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Aprica film capacitors, resistors and IC sockets", description: "Aprica Components: DC-link, AC filter, X2, fan regulator and polyester capacitors, resistors, IC sockets and burg strips, with drawings and datasheets.", path: "/aprica-components", share: "aprica-components" });
const groups = [["Film capacitors", ["dc-link", "ac-film", "x2", "fan", "polyester", "film"]], ["Resistors", ["carbon", "wire"]], ["Sockets and headers", ["socket", "right-angle-ic-sockets", "burg-strips"]]];
export default function Page() {
  return (
    <>
      <section className="own first under"><Photo name="photo-board" pos="70% 50%" eager /><div className="wrap">
        <div className="top"><h1 className="lockup"><ApricaLogo width="300" height="79" /><span>Components</span></h1>
          <p>Aprica Components is our own growing range of electronic components. You can check ratings and dimensions here, download datasheets for the capacitors and resistors, and order samples or production quantities.</p></div>
        <Lineup />
      </div></section>
      <Teardown />
      <div className="wrap page">
        {groups.map(([g, slugs]) => (
          <section key={g} className="rangeset"><h2>{g}</h2>
            <ul>{slugs.map((s) => { const p = apricaRange.find((x) => x.slug === s); return (
              <li key={s}><Link href={`/products/${s}`}><span className="tile"><Img name={p.img} sizes="(max-width:820px) 220px, 230px" width="300" height="300" /></span><b>{p.name}</b><span className="by">{s === "burg-strips" || s === "right-angle-ic-sockets" ? "Pin count and pitch to order" : span(p)}</span></Link>
                {p.sheet && <a className="pdf" href={`/datasheets/aprica-${s}.pdf`}>Datasheet (PDF)</a>}</li>); })}</ul></section>
        ))}
        <section className="twoask"><div><h2>Choosing a part for a new design?</h2><p>Send the circuit conditions, such as bus voltage, ripple current and board space. We’ll suggest a rating and arrange samples.</p></div><Link className="btn big" href="/contact">Ask about a rating</Link></section>
      </div>
    </>
  );
}
