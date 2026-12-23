import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { categories, dealers } from "@/lib/brands";
import { lights } from "@/lib/lighting";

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
          <div><h2>Aprica Lighting</h2><ul>{lights.map((l) => <li key={l.slug}><Link href={`/lighting/${l.slug}`}>{l.name}</Link></li>)}</ul></div>
        ) : (<>
          <div><h2>Products</h2><ul>{categories.map((c) => <li key={c.slug}><Link href={`/products?category=${c.slug}`}>{c.name}</Link></li>)}</ul></div>
          <div><h2>Dealerships</h2><ul>{dealers.map((b) => <li key={b.slug}><Link href={`/dealerships/${b.slug}`}>{b.name}</Link></li>)}</ul></div>
        </>)}
        <div>
          <h2>{lighting ? "SJ IMPEX LLP" : "Company"}</h2>
          <ul>
            {lighting ? <li><Link href="/">Electronic components</Link></li> : <li><Link href="/aprica-components">Aprica Components</Link></li>}
            {!lighting && <li><Link href="/lighting">Aprica Lighting</Link></li>}
            <li><Link href="/about">About</Link></li><li><Link href="/contact">Contact</Link></li><li><Link href="/privacy">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <h2>Talk to us</h2>
          <ul><li><a href={`tel:${site.tel}`}>{site.phone}</a></li><li><a href={waLink()}>WhatsApp</a></li><li><a href={`mailto:${site.email}`}>{site.email}</a></li></ul>
        </div>
      </div>
      <p className="wrap legal">© {new Date().getFullYear()} SJ IMPEX LLP. Aprica is a brand of SJ IMPEX LLP. Other names and logos belong to their owners.</p>
    </footer>
  );
}
