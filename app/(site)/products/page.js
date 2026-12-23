import Band from "@/components/Band";
import Catalogue from "@/components/Catalogue";
export const metadata = { title: "Product catalogue", description: "Search capacitors, resistors, IC sockets, potentiometers and SMD diodes by rating, code, brand or application.", alternates: { canonical: "/products" } };
export default function Page() { return <><Band title="Product catalogue" lead="Search by rating, part code or product. Every family links to the brands that make it." photo="photo-parts" pos="80% 40%" /><div className="wrap page"><Catalogue /></div></>; }
