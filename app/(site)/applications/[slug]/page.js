import Link from "next/link";
import Band from "@/components/Band";
import Circuit from "@/components/Circuit";
import Crumbs from "@/components/Crumbs";
import Img from "@/components/Img";
import ProductCard from "@/components/ProductCard";
import { sectors, sectorBy, inline, listed } from "@/lib/brands";
import { circuits } from "@/lib/circuits";
import { products, productBy, nameOf, span } from "@/lib/products";
import { meta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => sectors.map((s) => ({ slug: s.slug }));
const placed = (slug) => circuits[slug].filter((c) => c.p);
export async function generateMetadata({ params }) {
  const s = sectorBy[(await params).slug], parts = listed([...new Set(placed(s.slug).map((c) => inline(nameOf(productBy[c.p]))))].slice(0, 4));
  return meta({ title: `Components for ${inline(s.name)}`, description: `Where ${parts} go in ${inline(s.name)}, and what to check in each one. From SJ IMPEX, Mumbai.`, path: `/applications/${s.slug}`, share: s.slug });
}
export default async function Page({ params }) {
  const s = sectorBy[(await params).slug], spots = placed(s.slug), used = new Set(spots.map((c) => c.p)), rest = products.filter((p) => p.apps.includes(s.slug) && !used.has(p.slug)), name = inline(s.name);
  return (
    <><Band title={`Components for ${name}`} lead={s.text} photo={s.photo} crumbs={<Crumbs trail={[["Applications", "/applications"]]} here={[s.name, `/applications/${s.slug}`]} />} />
    <section className="labs tight"><div className="wrap"><h2 className="sr">Follow the power</h2><Circuit start={s.slug} only /></div></section>
    <div className="wrap page">
      <section><h2>Where each part goes</h2>
        <ul className="spots">{spots.map((c, i) => { const p = productBy[c.p]; return <li key={i}><span className="tile"><Img name={p.img} size={120} width="120" height="120" /></span><div><h3><Link href={`/products/${p.slug}`}>{p.name}</Link></h3><p>{c.why}</p>{span(p) && <p className="by">{span(p)}</p>}</div><div><p className="mini">Tell us</p><ul>{p.ask.map((a) => <li key={a}>{a}</li>)}</ul></div></li>; })}</ul></section>
      <section className="spec"><h2>What matters in {name}</h2><div className="checks">{s.needs.map(([h, d]) => <div key={h}><h3>{h}</h3><p>{d}</p></div>)}</div></section>
      {rest.length > 0 && <section className="spec"><h2>Also used</h2><div className="grid">{rest.map((p) => <ProductCard key={p.slug} p={p} />)}</div></section>}
      <section className="twoask"><div><h2>Send us your parts list</h2><p>Paste the rows from your BOM. We’ll price it across every brand we handle, and tell you if a part looks wrong for the job.</p></div><Link className="btn big" href="/contact#bom">Send your BOM</Link></section>
    </div></>
  );
}
