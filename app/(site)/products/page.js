import Band from "@/components/Band";
import Catalogue from "@/components/Catalogue";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Product catalogue", description: "Search capacitors, resistors, IC sockets, potentiometers and SMD diodes by rating, code, brand or application.", path: "/products", share: "products" });
export default function Page() { return <><Band title="Product catalogue" lead="Search by rating, part code or product. Every family links to the brands that make it." photo="photo-parts" pos="80% 40%" /><div className="wrap page"><Catalogue /></div></>; }
