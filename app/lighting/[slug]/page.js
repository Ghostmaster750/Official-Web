import Link from "next/link";
import Crumbs from "@/components/Crumbs";
import Img from "@/components/Img";
import AskWhatsApp from "@/components/AskWhatsApp";
import { lights, lightBy, lm } from "@/lib/lighting";
import { meta } from "@/lib/site";
export const dynamicParams = false;
export const generateStaticParams = () => lights.map((l) => ({ slug: l.slug }));
export async function generateMetadata({ params }) { const l = lightBy[(await params).slug]; return meta({ absolute: `LED ${l.name.toLowerCase()}, ${l.watts[0]} to ${l.watts.at(-1)} W | Aprica Lighting`, description: `${l.text} ${l.ip}, 130 to 140 lm per watt, 230 V. Made in India. From Aprica Lighting, Mumbai.`, path: `/lighting/${l.slug}`, share: `lighting-${l.slug}` }); }
export default async function Page({ params }) {
  const l = lightBy[(await params).slug];
  return (
    <article className="wrap page item">
      <Crumbs trail={[["Aprica Lighting", "/lighting"]]} here={[l.name, `/lighting/${l.slug}`]} />
      <div className="intro"><div className={`lamp large ${l.slug}`}><Img name={l.img} size={600} sizes="(max-width:820px) 80vw, 520px" eager fetchPriority="high" alt={`Aprica ${l.name.toLowerCase()}`} />{l.slug === "panel" && <Img name="panel-round" size={300} eager alt="Round panel light" />}</div>
        <div><h1>{l.name}</h1><p className="lead">{l.text}</p><h2 className="mini">Suits</h2><ul className="ask">{l.uses.map((u) => <li key={u}>{u}</li>)}</ul>
          <div className="acts"><Link className="btn ice big" href={`/lighting/enquiry?fixture=${encodeURIComponent(l.name)}`}>Request a quote</Link><AskWhatsApp name={`Aprica ${l.name.toLowerCase()}`} className="btn big line" /><a className="btn big line" href={`/datasheets/Aprica-${l.name.toLowerCase().replaceAll(" ", "-")}.pdf`}>Datasheet (PDF)</a></div>
          <p className="fine">Tell us: {l.ask.toLowerCase()}. The photo is for reference.</p></div></div>
      <section className="spec"><h2>Power and light output</h2><div className="scroll"><table><thead><tr><th scope="col">Power</th><th scope="col">Light output</th></tr></thead><tbody>{l.watts.map((w) => <tr key={w}><th scope="row">{w} W</th><td>{lm(w)}</td></tr>)}</tbody></table></div><p className="fine">Calculated at 130 to 140 lm per watt.</p></section>
      <section className="spec"><h2>Dimensions</h2>{l.dim ? <><div className="scroll" tabIndex={0} role="region" aria-label="Dimensions"><table><thead><tr>{l.dim.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{l.dim.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div><p className="fine">In {l.dim.unit}. Other sizes come with your quotation.</p></> : <p>Dimensions depend on the model, and come with your quotation.</p>}</section>
      <section className="spec"><h2>Specifications</h2><dl className="kv">{l.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
    </article>
  );
}
