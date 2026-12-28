import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { categories, dealers } from "@/lib/brands";
import { lights } from "@/lib/lighting";
// Footer links are fetched when they are used, so a page view stays light.
const L = (p) => <Link prefetch={false} {...p} />;

export default function Footer({ lighting = false }) {
  return (
    <footer className="foot">
      <div className="wrap cols">
        <div className="who">
          <img src="/sj-gold-white.svg" alt="SJ IMPEX LLP" width="190" height="32" loading="lazy" />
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
          <h2>{lighting ? "SJ IMPEX LLP" : "Company"}</h2>
          <ul>
            {lighting ? <li><L href="/">Electronic components</L></li> : <li><L href="/aprica-components">Aprica Components</L></li>}
            {!lighting && <><li><L href="/lighting">Aprica Lighting</L></li><li><L href="/applications">Applications</L></li><li><L href="/tools">Tools and guides</L></li></>}
            <li><L href="/about">About</L></li><li><L href="/contact">Contact</L></li><li><L href="/privacy">Privacy</L></li>
          </ul>
        </div>
        <div>
          <h2>Talk to us</h2>
          <ul><li><a href={`tel:${site.tel}`}>{site.phone}</a></li><li><a href={waLink()}>WhatsApp</a></li><li><a href={`mailto:${site.email}`}>{site.email}</a></li><li><a href={site.map}>Get directions</a></li>{!lighting && <li><a href="/datasheets/sj-impex-line-card.pdf">Line card (PDF)</a></li>}</ul>
        </div>
      </div>
      <p className="wrap legal">© {new Date().getFullYear()} SJ IMPEX LLP. Aprica is a brand of SJ IMPEX LLP. Other names and logos belong to their owners.</p>
    </footer>
  );
}
