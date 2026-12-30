import Link from "next/link";
import { parts, partBy, partsOf, hrefOf, mmOf } from "@/lib/parts";
import { itemOf, nameOf, sheetsOf } from "@/lib/products";
import { catBy } from "@/lib/brands";
import { codeBy } from "@/lib/codes";
import { partLd } from "@/lib/ld";
import { meta } from "@/lib/site";
import { AddButton } from "@/components/Enquiry";
import AskWhatsApp from "@/components/AskWhatsApp";
import Crumbs from "@/components/Crumbs";
import Drawing from "@/components/Drawing";
import Img from "@/components/Img";
import Ld from "@/components/Ld";
import { Table } from "@/components/Guide";

// One Aprica rating to a page, such as /products/x2/0-68uf-310v-ac. The list comes from lib/parts.js.
export const dynamicParams = false;
export const generateStaticParams = () => parts.map((x) => ({ slug: x.p.slug, part: x.slug }));
export async function generateMetadata({ params }) { const { slug, part } = await params, x = partBy[`${slug}/${part}`]; return meta({ title: x.title, description: x.desc, path: hrefOf(x), share: slug }); }

// Guides and tools that go with each family
const help = {
  "dc-link": [["/tools/dc-link-capacitor", "DC-link capacitor calculator"], ["/guides/dc-link-capacitors", "How to choose a DC-link capacitor"]], "ac-film": [["/tools/capacitor-current", "Capacitor current on AC"]],
  x2: [["/guides/x2-capacitors", "X and Y capacitor classes explained"], ["/tools/discharge-resistor", "Discharge resistor calculator"]], fan: [["/guides/fan-regulator-capacitors", "How capacitors set the speed of a ceiling fan"], ["/guides/ceiling-fan-capacitor", "Ceiling fan capacitors"]],
  polyester: [["/tools/capacitor-code", "Capacitor code calculator"]], wire: [["/guides/resistor-wattage-size-chart", "Resistor wattage and size"], ["/tools/discharge-resistor", "Discharge resistor calculator"]],
  "smd-resistor": [["/tools/smd-resistor-code", "SMD resistor code calculator"], ["/guides/smd-size-chart", "SMD size chart"]], chip: [["/guides/x7r-x5r-c0g-y5v", "X7R, X5R, C0G and Y5V compared"], ["/guides/smd-size-chart", "SMD size chart"]], socket: [],
};
const Kv = ({ rows }) => <dl className="kv">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
const Plan = ({ shape, d, label, note }) => <figure className="plan"><Drawing shape={shape} d={d} label={label} /><figcaption><b>{label}</b>{note}</figcaption></figure>;

export default async function Page({ params }) {
  const { slug, part } = await params, x = partBy[`${slug}/${part}`], { p, kind } = x, rows = x.at.map((k) => ({ ...p.rows[k], k })), cat = catBy[p.cat], many = kind === "film" && rows.length > 1;
  const pic = rows[0].img || p.img, sheet = rows[0].sheet ? `/datasheets/${rows[0].sheet}.pdf` : sheetsOf(p)[0][1], rest = partsOf(slug).filter((y) => y !== x);
  const side = !many && ["film", "wire", "chipR"].includes(kind) || kind === "socket" && x.list.length === 1 && !x.sil; // the drawing and the figures side by side on a wide screen
  const code = kind === "film" && codeBy[x.facts.find(([k]) => k === "Code")[1]], links = [...(code ? [[`/tools/capacitor-code/${code.code}`, `What ${code.code} means`]] : []), ...help[slug]];
  const plans = kind === "socket" ? [...x.list.map(([i]) => ["pins", { pins: x.pins, rows: +mmOf[i] }, `${x.pins} pin, ${i} inch rows`]), ...(x.sil ? [["pins", { pins: x.pins, rows: 0 }, `${x.pins} pin, single in-line`]] : [])]
    : rows.map((r) => [p.shape, r.d, many ? `Pitch ${r.d.P} mm` : x.short]);
  return (
    <article className="wrap page item">
      <Crumbs trail={[["Products", "/products"], [cat.name, `/products/${cat.slug}`], [nameOf(p), `/products/${p.slug}`]]} here={[x.short, hrefOf(x)]} />
      <Ld data={partLd({ name: x.name, desc: x.desc, path: hrefOf(x), img: pic, category: cat.name, facts: x.facts, also: x.also, family: [p.name, `/products/${p.slug}`] })} />
      <div className="intro">
        <div className="tile shots n1"><Img name={pic} sizes="(max-width:820px) 88vw, 520px" size={500} eager fetchPriority="high" alt={`Aprica ${x.name}`} width="600" height="600" /></div>
        <div>
          <h1>{x.name.replace(/(\d) (?=pin\b)/, "$1\u00a0")}</h1>
          <p className="lead">{x.lead}</p>
          <Kv rows={x.facts} />
          <div className="acts"><AddButton className="btn big" item={itemOf(p, x.at[0])} /><AskWhatsApp name={`Aprica ${x.name}`} /><a className="btn big ghost" href={sheet}>Datasheet (PDF)</a></div>
          <p className="fine">{kind.startsWith("chip") ? "The picture shows the family, not one size." : kind === "socket" ? "The photo shows a 24 pin socket." : "Photos are for reference. The marking changes with the rating."}</p>
        </div>
      </div>

      <div className={side ? "beside" : undefined}>
        <section className="spec"><h2>{kind === "socket" ? "Will it fit your IC?" : "Will it fit your board?"}</h2>
          <div className={`plans n${plans.length}`}>{plans.map(([shape, d, label]) => <Plan key={label} shape={shape} d={d} label={label} note={kind === "socket" ? "From above. Dimensions in mm." : "Drawn to scale. Dimensions in mm."} />)}</div>
          {many && <div className="scroll"><table><thead><tr>{["Body L × T × H, mm", "Pitch, mm", "Lead Ø, mm"].map((h) => <th key={h} scope="col">{h}</th>)}<th><span className="sr">Enquire</span></th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.k}><th scope="row">{r.d.L} × {r.d.T} × {r.d.H}</th><td>{r.d.P}</td><td>{r.d.D}</td><td className="act"><AddButton label="Add" className="btn tiny" item={itemOf(p, r.k)} /></td></tr>)}</tbody></table></div>}
          <p className="fine">{kind === "socket" ? "The outline is a guide. Lay your IC on the drawings in the datasheet, printed at 100%, to check the rows. We confirm the body size with your quotation." : p.note}</p>
          {x.hot && <div className="hot2"><h3>On a hot day, use less</h3><Table head={["Around the part", "Power you can use"]} rows={x.hot.map(([t, w]) => [t === 70 ? "Up to 70 °C" : `${t} °C`, `${w} W`])} note="From the derating line in the datasheet. It falls straight from 70 °C to zero at 155 °C." /></div>}
          {side && x.mark && <div className="hot2"><h3>Reading the marking</h3><p>{x.mark}</p></div>}</section>
        {x.work && <section className="spec"><h2>{kind === "socket" ? "For your board layout" : "Worked out for this rating"}</h2><Kv rows={x.work} /><p className="soft worknote">{x.workNote}</p>{links.length > 0 && <p className="tags help">{links.map(([href, t]) => <Link key={href} href={href}>{t}</Link>)}</p>}</section>}
        {x.table && <section className="spec"><h2>{x.table.title}</h2><Table head={x.table.head} rows={x.table.rows} note={x.table.note} /></section>}
      </div>
      {!x.work && links.length > 0 && <section className="spec"><h2>Help with choosing</h2><p className="tags">{links.map(([href, t]) => <Link key={href} href={href}>{t}</Link>)}</p></section>}

      <section className="spec"><h2>{kind === "socket" ? "Other pin counts" : kind === "film" ? `Other ${nameOf(p).replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}` : kind === "wire" ? "Other wattages" : "Other sizes"}</h2>
        <p className="tags">{rest.map((y) => <Link key={y.slug} href={hrefOf(y)} prefetch={false}>{y.short}</Link>)}<Link href={`/products/${p.slug}`}>All {nameOf(p).replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}</Link></p></section>
      <section className="twoask"><div><h2>Not sure it’s the right part?</h2><p>Tell us the circuit, the voltage and the heat around it. A photo of the old part also works.</p></div><Link className="btn big" href={`/contact?part=${encodeURIComponent(`Aprica ${x.name}`)}`}>Ask us</Link></section>
    </article>
  );
}
