// Print layout for public/datasheets/sj-impex-line-card.pdf. After a change, open /datasheet/line-card and print it to PDF.
import { dealers, imports, sectors, inline, listed } from "@/lib/brands";
import { apricaRange, nameOf, span } from "@/lib/products";
import { site } from "@/lib/site";
export const metadata = { title: "Line card", robots: { index: false } };
const Foot = () => <footer><img src="/sj-impex.svg" alt="SJ IMPEX LLP" /><span>{site.phone}<br />{site.email}</span><span>{site.address[1]}, {site.address[2]}<br />www.sjimpexllp.com</span></footer>;
const Brands = ({ list }) => <ul className="lcb">{list.map((b) => <li key={b.slug}><span><img src={`/i/logo-${b.logo}-400.webp`} alt="" /></span><div><b>{b.full}</b><p>{b.range}</p></div></li>)}</ul>;
export default function Page() {
  return (
    <>
      <main className="sheet lc">
        <header><img src="/sj-gold-white.svg" alt="SJ IMPEX LLP" /><h1>Components for electronics manufacturers</h1><p>Authorised distributor for seven Indian makers, with three imported brands and our own Aprica Components range. Send one parts list, and deal with one team.</p></header>
        <h2>Authorised dealerships</h2><p className="fine">We supply the full catalogue of each maker.</p><Brands list={dealers} />
        <h2>Imported brands</h2><Brands list={imports} />
        <Foot />
      </main>
      <main className="sheet lc two">
        <div className="lch"><img src="/aprica.svg" alt="Aprica" /><span>Components</span></div>
        <p>Our own range of film capacitors, resistors, IC sockets and headers. Datasheets are on our website.</p>
        <div className="lcp">{["dc-link", "ac-film", "x2", "fan", "polyester", "wire", "socket"].map((s) => <img key={s} src={`/i/${s}-320.webp`} alt="" />)}</div>
        <table><thead><tr><th>Product</th><th>Range</th></tr></thead><tbody>{apricaRange.map((p) => <tr key={p.slug}><th scope="row">{p.name}</th><td>{span(p) || "Pin count and pitch to order"}</td></tr>)}</tbody></table>
        <h2>Where our parts are used</h2><p>{listed(sectors.map((s, i) => (i ? inline(s.name) : s.name)))}.</p>
        <h2>How to order</h2><p>Send the maker, part number and quantity. If you don’t have a part number, describe the circuit and we’ll suggest a part. We supply prototype quantities as well as repeat production orders.</p>
        <div className="lcc"><div><b>{site.person}, Partner</b><p>{site.phone}, also on WhatsApp<br />{site.email}</p></div><div><b>Office</b><p>{site.address[0]}<br />{site.address[1]}<br />{site.address[2]}</p></div><div><b>Hours</b><p>{site.hours}</p></div></div>
        <Foot />
      </main>
    </>
  );
}
