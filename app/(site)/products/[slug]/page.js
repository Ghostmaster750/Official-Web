import Link from "next/link";
import { products, productBy, table } from "@/lib/products";
import { brandBy, catBy, sectorBy } from "@/lib/brands";
import Ratings from "@/components/Ratings";
import { AddButton } from "@/components/Enquiry";
import ProductCard from "@/components/ProductCard";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }) {
  const p = productBy[(await params).slug];
  return { title: `${p.name} from ${p.brands.map((b) => brandBy[b].name).join(", ")}`, description: p.text, alternates: { canonical: `/products/${p.slug}` } };
}
export default async function Page({ params }) {
  const p = productBy[(await params).slug], t = table(p), aprica = p.brands.includes("aprica"), others = p.brands.filter((b) => b !== "aprica");
  const near = products.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 4);
  const pics = [...new Set([p.img, ...(p.rows || []).map((r) => r.img).filter(Boolean)])];
  return (
    <article className="wrap page item">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/products">Products</Link><Link href={`/products?category=${p.cat}`}>{catBy[p.cat].name}</Link></nav>
      <div className="intro">
        <div className={`tile shots n${pics.length}`}>{pics.map((i) => <img key={i} src={`/images/${i}.webp`} alt={i === p.img ? p.name : ""} width="600" height="600" />)}</div>
        <div>
          <h1>{p.name}</h1>
          <p className="lead">{p.text}</p>
          <ul className="made" aria-label="Available from">{p.brands.map((b) => <li key={b}><Link href={b === "aprica" ? "/aprica-components" : `/dealerships/${b}`}>{b === "aprica" ? <img src="/aprica.svg" alt="Aprica Components" /> : <img src={`/brands/${brandBy[b].logo}.webp`} alt={brandBy[b].name} />}</Link></li>)}</ul>
          <h2 className="mini">Tell us</h2>
          <ul className="ask">{p.ask.map((a) => <li key={a}>{a}</li>)}</ul>
          <div className="acts"><AddButton className="btn big" item={{ id: p.slug, name: p.name }} />{p.sheet && <a className="btn big ghost" href={`/datasheets/aprica-${p.slug}.pdf`}>Aprica datasheet (PDF)</a>}</div>
          <p className="fine">Photos are for reference. Appearance varies by brand and series.</p>
        </div>
      </div>
      {t && (
        <section className="spec">
          <h2>{others.length ? "Aprica ratings" : p.pins ? "Versions" : "Ratings"}</h2>
          {others.length > 0 && <p>For {others.map((b) => brandBy[b].name).join(" and ")} parts, send us the rating or part number and we’ll quote from the maker’s catalogue.</p>}
          <Ratings product={p} table={t} />
          {p.note && <p className="fine">{p.note}</p>}
        </section>
      )}
      {p.specs && <section className="spec"><h2>{aprica && others.length ? "Aprica specifications" : "Specifications"}</h2><div className="pair"><dl className="kv">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        {p.extra && <div><h3>{p.extra.title}</h3><dl className="kv">{p.extra.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>}</div></section>}
      <section className="spec"><h2>Used in</h2><p className="tags">{p.apps.map((a) => <Link key={a} href={`/applications#${a}`}>{sectorBy[a].name}</Link>)}</p></section>
      {near.length > 0 && <section className="spec"><h2>Related products</h2><div className="grid">{near.map((x) => <ProductCard key={x.slug} p={x} />)}</div></section>}
    </article>
  );
}
