import Band from "@/components/Band";
import Circuit from "@/components/Circuit";
import Link from "next/link";
import { sectors } from "@/lib/brands";
import { products } from "@/lib/products";
export const metadata = { title: "Components by application", description: "Capacitors, resistors and connectors for solar inverters, EV chargers, industrial controls, appliances and LED drivers.", alternates: { canonical: "/applications" } };
export default function Page() {
  return (
    <><Band title="Where our parts work" lead="Follow the power from input to output, and see which component does what." photo="photo-solar" pos="50% 30%" />
    <section className="labs"><div className="wrap"><Circuit /></div></section>
    <div className="wrap page">
      {sectors.map((s) => (
        <section key={s.slug} id={s.slug} className="sector">
          <div><h2>{s.name}</h2><p>{s.text}</p><Link href={`/products?industry=${s.slug}`}>Open in the catalogue</Link></div>
          <ul>{products.filter((p) => p.apps.includes(s.slug)).slice(0, 8).map((p) => <li key={p.slug}><Link href={`/products/${p.slug}`}><img src={`/images/${p.img}.webp`} alt="" width="64" height="64" loading="lazy" />{p.name}</Link></li>)}</ul>
        </section>
      ))}
    </div></>
  );
}
