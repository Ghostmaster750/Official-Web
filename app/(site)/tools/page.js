import Link from "next/link";
import ToolList from "@/components/ToolList";
import Img from "@/components/Img";
import { guides } from "@/lib/guides";
import { codes } from "@/lib/codes";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Electronics calculators, size charts and guides", description: "Free calculators for capacitor codes, SMD and colour codes, DC-link and discharge resistors, with size charts, HSN codes and guides to choosing parts.", path: "/tools", share: "tools" });
export default function Page() {
  return (
    <div className="wrap page">
      <h1>Calculators and guides for electronics</h1><p className="lead">Read a marking, size a resistor, or check the basics before you choose a part.</p>
      <ToolList heading="h2" />
      <section className="spec"><h2>Guides</h2>
        <ul className="reads">{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}><span className="tile"><Img name={g.img} size={130} width="130" height="130" /></span><span><b>{g.title}</b><small>{g.text}</small></span></Link></li>)}</ul></section>
      <section className="spec"><h2>Common capacitor codes</h2><p className="tags">{codes.map((c) => <Link key={c.code} href={`/tools/capacitor-code/${c.code}`} prefetch={false}>{c.code}, {c.value}</Link>)}</p></section>
    </div>
  );
}
