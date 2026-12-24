import Link from "next/link";
import { dealers, imports, brandBy } from "@/lib/brands";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
export const dynamicParams = false;
export const generateStaticParams = () => [...dealers, ...imports].map((b) => ({ slug: b.slug }));
export async function generateMetadata({ params }) {
  const b = brandBy[(await params).slug];
  return { title: b.type === "dealer" ? `${b.name} authorised distributor in Mumbai` : `${b.name} components`, description: `${b.full}. ${b.range} from SJ IMPEX LLP, Mumbai.`, alternates: { canonical: `/dealerships/${b.slug}` } };
}
export default async function Page({ params }) {
  const b = brandBy[(await params).slug];
  const list = products.filter((p) => p.brands.includes(b.slug));
  return (
    <div className="wrap page">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/dealerships">Dealerships</Link></nav>
      <div className="brandhead"><span className="logo"><img src={`/brands/${b.logo}.webp`} alt={`${b.name} logo`} /></span>
        <div><h1>{b.full}</h1><p className="lead">{b.type === "dealer" ? `SJ IMPEX is an authorised distributor for ${b.name}. We supply the full catalogue, so send us any part number you need.` : `SJ IMPEX imports and supplies ${b.name}. Send us the part number, package and quantity.`}</p>
          <Link className="btn big" href={`/contact?part=${encodeURIComponent(b.name + " ")}`}>Ask for a part</Link></div></div>
      {list.length > 0 && <><div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      <p className="fine">Photos show the type of component, and some show our Aprica parts. {b.name} parts carry their own markings.</p></>}
    </div>
  );
}
