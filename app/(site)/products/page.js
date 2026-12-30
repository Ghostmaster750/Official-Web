import Band from "@/components/Band";
import Catalogue from "@/components/Catalogue";
import Ld from "@/components/Ld";
import { categories } from "@/lib/brands";
import { products } from "@/lib/products";
import { listLd } from "@/lib/ld";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Electronic components catalogue, by rating", description: "Search capacitors, resistors, IC sockets, potentiometers and SMD diodes by rating, code, brand or application. Type 0.1 µF 275 V AC, 104K or 10 W.", path: "/products", share: "products" });
export default function Page() { return <><Ld data={listLd("Electronic components", [...categories, ...products].map((x) => [x.name, `/products/${x.slug}`]))} /><Band title="Electronic components catalogue" lead="Search by rating, part code or product. Every family links to the brands that make it." photo="photo-parts" pos="80% 40%" /><div className="wrap page"><Catalogue /></div></>; }
