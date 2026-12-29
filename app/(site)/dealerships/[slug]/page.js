import Link from "next/link";
import { dealers, imports, brandBy, jobOf } from "@/lib/brands";
import { products } from "@/lib/products";
import { meta } from "@/lib/site";
import Crumbs from "@/components/Crumbs";
import Img from "@/components/Img";
import Jobs from "@/components/Jobs";
export const dynamicParams = false;
export const generateStaticParams = () => [...dealers, ...imports].map((b) => ({ slug: b.slug }));
export async function generateMetadata({ params }) {
  const b = brandBy[(await params).slug], dealer = b.type === "dealer";
  return meta({ title: dealer ? `${b.name} authorised distributor in Mumbai` : `${b.name} components in Mumbai`, description: dealer ? `SJ Impex is an authorised ${b.name} distributor in Mumbai. ${b.range === "Full catalogue on enquiry" ? "Full catalogue" : b.range} for manufacturers. Send a part number and quantity for a quote.` : `${b.range} from ${b.full}, imported and supplied by SJ Impex, Mumbai. Send a part number for a quote.`, path: `/dealerships/${b.slug}`, share: `brand-${b.slug}` });
}
export default async function Page({ params }) {
  const b = brandBy[(await params).slug], dealer = b.type === "dealer", list = products.filter((p) => p.brands.includes(b.slug));
  return (
    <div className="wrap page">
      <Crumbs trail={[["Dealerships", "/dealerships"]]} here={[b.name, `/dealerships/${b.slug}`]} />
      <div className="brandhead"><span className="logo"><Img name={`logo-${b.logo}`} size={280} alt={`${b.name} logo`} eager /></span>
        <div><h1>{b.full}</h1><p className="lead">{dealer ? `SJ Impex is an authorised distributor for ${b.name} in Mumbai. We supply the full catalogue, so send us any part number you need.` : `SJ Impex imports and supplies ${b.name}. Send us the part number, package and quantity.`}</p>
          {b.about && <p className="about">{b.about}</p>}
          <div className="acts"><Link className="btn big" href={`/contact?part=${encodeURIComponent(b.name + " ")}`}>Ask for a part</Link><Link className="btn big ghost" href="/contact#bom">Paste a parts list</Link></div></div></div>
      {list.length > 0 && <><h2>What we supply from {b.name}</h2><Jobs rows={list.map((p) => [jobOf[p.slug], p])} logos={false} />
      <p className="fine">Photos show the type of component, and some show our Aprica parts. {b.name} parts carry their own markings.</p></>}
    </div>
  );
}
