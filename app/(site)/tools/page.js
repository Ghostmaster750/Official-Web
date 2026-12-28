import Link from "next/link";
import ToolList from "@/components/ToolList";
import Img from "@/components/Img";
import { guides } from "@/lib/guides";
import { meta } from "@/lib/site";
export const metadata = meta({ title: "Tools and guides", description: "Free calculators for capacitor codes, resistor colours, capacitor current and discharge resistors, with guides to DC-link, X2, motor and fan regulator capacitors.", path: "/tools", share: "tools" });
export default function Page() {
  return (
    <div className="wrap page">
      <h1>Tools and guides</h1><p className="lead">Read a marking, size a resistor, or check the basics before you choose a part.</p>
      <ToolList heading="h2" />
      <section className="spec"><h2>Guides</h2>
        <ul className="reads">{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`}><span className="tile"><Img name={g.img} size={130} width="130" height="130" /></span><span><b>{g.title}</b><small>{g.text}</small></span></Link></li>)}</ul></section>
    </div>
  );
}
