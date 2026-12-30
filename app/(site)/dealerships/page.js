import Band from "@/components/Band";
import Link from "next/link";
import { dealers, imports } from "@/lib/brands";
import { products } from "@/lib/products";
import Img from "@/components/Img";
import Route from "@/components/Route";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Authorised component distributor in Mumbai", description: "SJ Impex is an authorised distributor in Mumbai for Keltron, Desai Electronics (DEC), Elcon India, GPEL, Kusum (KOhm), Thakor and Jimcap. One list, one quote.", path: "/dealerships", share: "dealerships" });
const Row = ({ b }) => (
  <li><span className="logo"><Img name={`logo-${b.logo}`} size={170} /></span>
    <div><h2><Link href={`/dealerships/${b.slug}`}>{b.full}</Link></h2><p>{b.range}</p></div>
    <p className="links">{products.filter((p) => p.brands.includes(b.slug)).map((p) => <Link key={p.slug} href={`/products/${p.slug}`}>{p.name}</Link>)}</p></li>
);
export default function Page() {
  return (
    <><Band title="Authorised distributor for seven Indian makers" lead="We are authorised distributors for seven Indian manufacturers and supply every product in their catalogues. If a part isn’t listed here, send us the number." photo="photo-reel" pos="50% 60%" />
    <div className="wrap page">
      <ul className="brandlist">{dealers.map((b) => <Row key={b.slug} b={b} />)}</ul>
      <h2>Imported brands</h2>
      <p>We import and supply these brands. They are not authorised dealerships.</p>
      <ul className="brandlist">{imports.map((b) => <Row key={b.slug} b={b} />)}</ul>
      <div className="acts"><Link className="btn big" href="/contact">Request a quote</Link><a className="btn big ghost" href="/Aprica-Components-line-card.pdf">Line card (PDF)</a></div>
    </div>
    <section className="bom"><div className="wrap pic"><h2>One enquiry reaches every brand</h2><Route /></div></section></>
  );
}
