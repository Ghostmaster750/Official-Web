import Link from "next/link";
import { dealers, imports, brandBy, jobOf, sectors } from "@/lib/brands";
import { products, nameOf } from "@/lib/products";
import { brandFaq } from "@/lib/faq";
import { meta } from "@/lib/site";
import Faq from "@/components/Faq";
import Crumbs from "@/components/Crumbs";
import Img from "@/components/Img";
import Jobs from "@/components/Jobs";
export const dynamicParams = false;
export const generateStaticParams = () => [...dealers, ...imports].map((b) => ({ slug: b.slug }));
export async function generateMetadata({ params }) {
  const b = brandBy[(await params).slug];
  return meta({ title: b.title, description: b.desc, path: `/dealerships/${b.slug}`, share: `brand-${b.slug}` });
}
export default async function Page({ params }) {
  const b = brandBy[(await params).slug], dealer = b.type === "dealer", list = products.filter((p) => p.brands.includes(b.slug));
  return (
    <div className="wrap page">
      <Crumbs trail={[["Dealerships", "/dealerships"]]} here={[b.name, `/dealerships/${b.slug}`]} />
      <div className="brandhead"><span className="logo"><Img name={`logo-${b.logo}`} size={280} alt={`${b.name} logo`} eager /></span>
        <div><h1>{b.h1}</h1><p className="lead">{dealer ? `SJ Impex is an authorised distributor for ${b.full.replace(/\.$/, "")}. We supply the full catalogue across India, so send us any part number you need.` : `SJ Impex imports and supplies ${b.name}. Send us the part number, package and quantity.`}</p>
          {b.about && <p className="about">{b.about}</p>}
          <div className="acts"><Link className="btn big" href={`/contact?part=${encodeURIComponent(b.name + " ")}`}>Ask for a part</Link><Link className="btn big ghost" href="/contact#bom">Paste a parts list</Link></div></div></div>
      {list.length > 0 && <><h2>What we supply from {b.name}</h2><Jobs rows={list.map((p) => [jobOf[p.slug], p])} logos={false} />
      <p className="fine">Photos show the type of component, and some show our Aprica parts. {b.name} parts carry their own markings.</p>
      <section className="spec"><h2>What to send for a quotation</h2><div className="checks">{list.map((p) => <div key={p.slug}><h3>{nameOf(p)}</h3><ul className="bul">{p.ask.map((a) => <li key={a}>{a}</li>)}</ul></div>)}</div></section>
      <section className="spec"><h2>Where these parts go</h2><p className="tags">{sectors.filter((s) => list.some((p) => p.apps.includes(s.slug))).map((s) => <Link key={s.slug} href={`/applications/${s.slug}`} prefetch={false}>{s.name}</Link>)}</p></section></>}
      <Faq items={brandFaq(b)} />
    </div>
  );
}
