import Link from "next/link";
import { site, waLink } from "@/lib/site";
import Mark from "./Mark";
import { categories, dealers } from "@/lib/brands";
import { lights } from "@/lib/lighting";
import { tools, guides } from "@/lib/guides";
// Footer links are fetched when they are used, so a page view stays light.
const L = (p) => <Link prefetch={false} {...p} />;
// Pages that people look for by name, linked from every page so that search engines find them too
const more = [
  ["Parts by rating", [["/products/x2/0-1uf-310v-ac", "0.1 µF X2"], ["/products/fan/2-2uf-250v-ac", "2.2 µF 250 V AC"], ["/products/dc-link/75uf-700v-dc", "75 µF DC-link"], ["/products/polyester/0-1uf-630v-dc", "104K 630 V"], ["/products/wire/10w", "10 W wire-wound"], ["/products/smd-resistor/0805", "0805 resistor"], ["/products/chip/0805", "0805 capacitor"], ["/products/socket/8-pin", "8 pin IC base"], ["/products/socket/40-pin", "40 pin IC base"]]],
  ["Calculators", tools.map((t) => [`/tools/${t.slug}`, t.title.replace(/ calculator$/, "")])],
  ["Guides", guides.map((g) => [`/guides/${g.slug}`, { "dc-link-capacitors": "Choosing a DC-link capacitor", "x2-capacitors": "X and Y capacitor classes", "x7r-x5r-c0g-y5v": "X7R, X5R and C0G", "motor-capacitors": "Motor start or run", "ceiling-fan-capacitor": "Ceiling fan capacitor", "fan-regulator-capacitors": "Fan regulator capacitors", "smd-size-chart": "SMD size chart", "carbon-film-or-metal-film": "Carbon or metal film", "resistor-wattage-size-chart": "Resistor wattage and size", "hsn-codes-electronic-components": "HSN codes" }[g.slug] || g.title])],
];

export default function Footer({ lighting = false }) {
  return (
    <footer className="foot">
      <p className="wrap call"><Mark sun={lighting} /><span>{lighting ? <>Planning a site? Call Dev Mehta on </> : <><a href={waLink("Hello, I would like a quotation for:")}>Send your list on WhatsApp</a>, or call Dev Mehta on </>}<a href={`tel:${site.tel}`}>{site.phone}</a></span></p>
      <div className="wrap cols">
        <div className="who">
          <img src="/sj-gold-white.svg" alt="SJ Impex LLP" width="190" height="32" loading="lazy" />
          <address>{site.address.map((l) => <span key={l}>{l}</span>)}</address>
          <p>{site.hours}</p>
        </div>
        {lighting ? (
          <div><h2>Aprica Lighting</h2><ul>{lights.map((l) => <li key={l.slug}><L href={`/lighting/${l.slug}`}>{l.name}</L></li>)}</ul></div>
        ) : (<>
          <div><h2>Products</h2><ul>{categories.map((c) => <li key={c.slug}><L href={`/products/${c.slug}`}>{c.name}</L></li>)}<li><L href="/products">Full catalogue</L></li></ul></div>
          <div><h2>Dealerships</h2><ul>{dealers.map((b) => <li key={b.slug}><L href={`/dealerships/${b.slug}`}>{b.name}</L></li>)}</ul></div>
        </>)}
        <div>
          <h2>{lighting ? "SJ Impex" : "Company"}</h2>
          <ul>
            {lighting ? <li><L href="/">Electronic components</L></li> : <li><L href="/aprica-components">Aprica Components</L></li>}
            {!lighting && <><li><L href="/lighting">Aprica Lighting</L></li><li><L href="/applications">Applications</L></li><li><L href="/tools">Tools and guides</L></li></>}
            <li><L href="/about">About</L></li>{!lighting && <><li><L href="/electronic-components-mumbai">Visit us in Mumbai</L></li><li><L href="/faqs">Questions buyers ask</L></li></>}<li><L href="/contact">Contact</L></li><li><L href="/privacy">Privacy</L></li>
          </ul>
        </div>
        <div>
          <h2>Talk to us</h2>
          <ul><li><a href={`tel:${site.tel}`}>{site.phone}</a></li><li><a href={waLink()}>WhatsApp</a></li><li><a href={`mailto:${site.email}`}>{site.email}</a></li><li><a href={site.map}>Get directions</a></li>{!lighting && <li><a href="/Aprica-Components-line-card.pdf">Line card (PDF)</a></li>}</ul>
        </div>
      </div>
      {!lighting && <div className="wrap more">{more.map(([t, list]) => <div key={t}><h2>{t}</h2><ul>{list.map(([href, x]) => <li key={href}><L href={href}>{x}</L></li>)}</ul></div>)}</div>}
      <p className="wrap legal">© {new Date().getFullYear()} {site.name}. Aprica is a brand of {site.name}. Other names and logos belong to their owners.</p>
    </footer>
  );
}
