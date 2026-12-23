import Band from "@/components/Band";
import Link from "next/link";
import { dealers, imports } from "@/lib/brands";
import { products } from "@/lib/products";
export const metadata = { title: "Authorised dealerships", description: "SJ IMPEX is an authorised distributor for Keltron, Desai Electronics (DEC), Elcon India, GPEL, Kusum Enterprises, Thakor and Jimcap.", alternates: { canonical: "/dealerships" } };
const Row = ({ b }) => (
  <li><span className="logo"><img src={`/brands/${b.logo}.webp`} alt="" /></span>
    <div><h3><Link href={`/dealerships/${b.slug}`}>{b.full}</Link></h3><p>{b.range}</p></div>
    <p className="links">{products.filter((p) => p.brands.includes(b.slug)).map((p) => <Link key={p.slug} href={`/products/${p.slug}`}>{p.name}</Link>)}</p></li>
);
export default function Page() {
  return (
    <><Band title="Seven authorised dealerships" lead="We are authorised distributors for seven Indian manufacturers and supply every product in their catalogues. If a part isn’t listed here, send us the number." photo="photo-reel" pos="50% 60%" />
    <div className="wrap page">
      <ul className="brandlist">{dealers.map((b) => <Row key={b.slug} b={b} />)}</ul>
      <h2>Imported brands</h2>
      <p>We import and supply these brands. They are not authorised dealerships.</p>
      <ul className="brandlist">{imports.map((b) => <Row key={b.slug} b={b} />)}</ul>
      <div className="acts"><Link className="btn big" href="/contact">Request a quote</Link></div>
    </div></>
  );
}
