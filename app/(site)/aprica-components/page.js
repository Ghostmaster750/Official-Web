import Link from "next/link";
import Teardown from "@/components/Teardown";
import Lineup from "@/components/Lineup";
import { apricaRange } from "@/lib/products";
export const metadata = { title: "Aprica Components: film capacitors, resistors and IC sockets", description: "Aprica Components is the SJ IMPEX range of DC-link, AC filter, X2, fan regulator and polyester capacitors, resistors, IC sockets and burg strips, with dimensions and datasheets.", alternates: { canonical: "/aprica-components" } };
const groups = [["Film capacitors", ["dc-link", "ac-film", "x2", "fan", "polyester", "film"]], ["Resistors", ["carbon", "wire"]], ["Sockets and headers", ["socket", "right-angle-ic-sockets", "burg-strips"]]];
const span = (p) => {
  if (!p.rows) return "Made to your pin count";
  if (p.pins) return "4 to 40 pins, dual and single in-line";
  const r = p.rows;
  if (p.shape === "axial") return `${r[0].label} to ${r.at(-1).label}`;
  const u = [...new Set(r.map((x) => x.s.uf))].sort((a, b) => a - b), v = [...new Set(r.map((x) => `${x.s.v} V${x.s.t}`))];
  return `${u.length > 1 ? `${u[0]} to ${u.at(-1)}` : u[0]} µF, ${v.join(" and ").replace(/^(.*) and (.*) and /, "$1, $2 and ")}`;
};
export default function Page() {
  return (
    <>
      <section className="own first under"><img className="bg" src="/images/photo-board.webp" alt="" /><div className="wrap">
        <div className="top"><h1 className="lockup"><img src="/aprica-white.svg" alt="Aprica" width="300" height="79" /><span>Components</span></h1>
          <p>Aprica Components is our own growing range of electronic components. You can check ratings and dimensions here, download datasheets for the capacitors and resistors, and order samples or production quantities.</p></div>
        <Lineup />
      </div></section>
      <Teardown />
      <div className="wrap page">
        {groups.map(([g, slugs]) => (
          <section key={g} className="rangeset"><h2>{g}</h2>
            <ul>{slugs.map((s) => { const p = apricaRange.find((x) => x.slug === s); return (
              <li key={s}><Link href={`/products/${s}`}><span className="tile"><img src={`/images/${p.img}.webp`} alt="" loading="lazy" width="300" height="300" /></span><b>{p.name}</b><span className="by">{s === "burg-strips" || s === "right-angle-ic-sockets" ? "Pin count and pitch to order" : span(p)}</span></Link>
                {p.sheet && <a className="pdf" href={`/datasheets/aprica-${s}.pdf`}>Datasheet (PDF)</a>}</li>); })}</ul></section>
        ))}
        <section className="twoask"><div><h2>Choosing a part for a new design?</h2><p>Send the circuit conditions, such as bus voltage, ripple current and board space. We’ll suggest a rating and arrange samples.</p></div><Link className="btn big" href="/contact">Ask about a rating</Link></section>
      </div>
    </>
  );
}
