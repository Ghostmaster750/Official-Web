import Band from "@/components/Band";
import Circuit from "@/components/Circuit";
import Img from "@/components/Img";
import Link from "next/link";
import { sectors, inline } from "@/lib/brands";
import { products } from "@/lib/products";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Components for solar, EV, LED and controls", description: "Capacitors, resistors and connectors for solar inverters, EV chargers, controls, appliances and LED drivers. See where each part goes in the circuit.", path: "/applications", share: "applications" });
export default function Page() {
  return (
    <><Band title="Where our parts work" lead="Follow the power from input to output, and see which component does what." photo="photo-solar" pos="50% 30%" />
    <section className="labs"><div className="wrap"><h2 className="sr">Follow the power</h2><Circuit /></div></section>
    <div className="wrap page">
      {sectors.map((s) => (
        <section key={s.slug} id={s.slug} className="sector">
          <div><h2><Link href={`/applications/${s.slug}`}>{s.name}</Link></h2><p>{s.text}</p><Link href={`/applications/${s.slug}`}>Components for {inline(s.name)}</Link></div>
          <ul>{products.filter((p) => p.apps.includes(s.slug)).slice(0, 8).map((p) => <li key={p.slug}><Link href={`/products/${p.slug}`}><Img name={p.img} size={64} width="64" height="64" />{p.name}</Link></li>)}</ul>
        </section>
      ))}
    </div></>
  );
}
