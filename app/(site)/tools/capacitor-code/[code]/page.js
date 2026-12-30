import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import Faq from "@/components/Faq";
import { Table } from "@/components/Guide";
import { codes, codeBy } from "@/lib/codes";
import { meta } from "@/lib/site";

// What one capacitor code means, and what we list in that value: /tools/capacitor-code/104. The list is in lib/codes.js.
export const dynamicParams = false;
export const generateStaticParams = () => codes.map((c) => ({ code: c.code }));
export async function generateMetadata({ params }) { const c = codeBy[(await params).code]; return meta({ title: c.title, description: c.desc, path: `/tools/capacitor-code/${c.code}`, share: "capacitor-code" }); }

const zeros = ["no zeros", "one zero", "two zeros", "three zeros", "four zeros", "five zeros", "six zeros"];
export default async function Page({ params }) {
  const c = codeBy[(await params).code], at = codes.indexOf(c), z = zeros[+c.code[2]], near = codes.slice(Math.max(0, at - 3), at + 4).filter((x) => x !== c), big = c.pf >= 1e5;
  return (
    <article className="wrap page guide">
      <Crumbs trail={[["Tools and guides", "/tools"], ["Capacitor code calculator", "/tools/capacitor-code"]]} here={[`${c.code} capacitor`, `/tools/capacitor-code/${c.code}`]} />
      <h1>{c.code} capacitor: {c.value}</h1>
      <p className="lead">{c.code} means {c.code.slice(0, 2)} followed by {z}, in picofarads. That is {c.u.pF} pF, {c.u.nF} nF or {c.u["µF"]} µF.</p>
      <div className="gcols"><div className="prose">
        <h2>{c.code} in every unit</h2>
        <Table head={["pF", "nF or KPF", "µF or MFD"]} rows={[[c.u.pF, c.u.nF, c.u["µF"]]]} />
        <h2>The letter after the digits</h2>
        <p>The letter is the tolerance. It tells you how far the real value can be from {c.value}.</p>
        <Table head={["Marking", "Tolerance", "Real value"]} rows={c.letters} />
        <p>A digit and a letter in front give the DC voltage. 1H{c.code} is 50 V DC, 2A{c.code} is 100 V DC and 2J{c.code} is 630 V DC.</p>
        <h2>Where {c.value} is used</h2><p>{c.use}</p>
        {c.film.length > 0 && <><h2>Film capacitors we list at {c.value}</h2><Table head={["Type", "Rating", "Body L × T × H"]} rows={c.film.map(([name, rating, size, href], i) => [<Link key={i} href={href} prefetch={false}>{name}</Link>, rating, size])} note="From the Aprica range. Open a type for its drawing and datasheet." /></>}
        {c.smd.length > 0 && <><h2>SMD ceramic capacitors at {c.value}</h2><p>The highest voltage we list for this value, by size and dielectric.</p><Table head={["Size", ...c.kinds]} rows={c.smd.map(([size, ...v]) => [<Link key={size} href={`/products/chip/${size}`} prefetch={false}>{size}</Link>, ...v])} note="A dash means that the value is not listed. Ceramic chips carry no marking, so the code is on the reel." /></>}
        <Faq items={[
          [`What is the value of a ${c.code} capacitor?`, `${c.u["µF"]} µF, which is ${c.u.nF} nF or ${c.u.pF} pF.`],
          [`What is the difference between ${c.code}J and ${c.code}K?`, `Only the tolerance. ${c.code}J is ±5% and ${c.code}K is ±10%. A J part can replace a K part of the same voltage and type.`],
          [big ? `Can I use a ${c.code} capacitor across 230 V mains?` : `Can I use a different value in place of ${c.code}?`, big ? "Only if it is an X2 part, or a motor or fan part with an AC rating. The DC voltage on an ordinary film or ceramic capacitor does not count on the mains." : "For bypass on a supply, a nearby value usually works. In a timer, a filter or an oscillator, keep to the value, because it sets the time or the frequency."],
        ]} />
        <Link className="btn" href={`/contact?part=${encodeURIComponent(`${c.code} capacitor, ${c.value}`)}`}>Ask for a {c.code} capacitor</Link>
      </div>
      <aside><h2>Nearby codes</h2><ul className="plain">{near.map((x) => <li key={x.code}><Link href={`/tools/capacitor-code/${x.code}`} prefetch={false}>{x.code} is {x.value}</Link></li>)}</ul>
        <h2>Work it out</h2><ul className="plain"><li><Link href="/tools/capacitor-code">Read any capacitor code</Link></li><li><Link href="/tools/capacitor-current">Capacitor current on AC</Link></li></ul></aside></div>
    </article>
  );
}
