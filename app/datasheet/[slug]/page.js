// Print layout for the PDFs in public/datasheets. After changing a product, open /datasheet/<name> and print it to PDF.
import Drawing from "@/components/Drawing";
import { products, productBy, table } from "@/lib/products";
import { lights, lightBy, lm } from "@/lib/lighting";
import { site } from "@/lib/site";
export const metadata = { robots: { index: false } };
export const dynamicParams = false;
export const generateStaticParams = () => [...products.filter((p) => p.sheet).map((p) => ({ slug: p.slug })), ...lights.map((l) => ({ slug: `lighting-${l.slug}` }))];
const Kv = ({ rows }) => <dl className="kv">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
const T = ({ head, rows }) => <table><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => j ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>)}</tr>)}</tbody></table>;
export default async function Page({ params }) {
  const { slug } = await params, isL = slug.startsWith("lighting-"), l = isL && lightBy[slug.slice(9)], p = !isL && productBy[slug], x = l || p;
  const draw = p && p.rows.filter((r) => r.d), show = p && (p.slug === "dc-link" || p.slug === "ac-film" ? draw : [draw[Math.floor(draw.length / 2)]]);
  return (
    <main className="sheet">
      <header><span className="lockup"><img src="/aprica.svg" alt="Aprica" /><span>{isL ? "Lighting" : "Components"}</span></span><span>Datasheet</span></header>
      <div className="st"><div><h1>{x.name}</h1><p>{p && p.slug === "polyester" ? "General-purpose dipped film capacitors for coupling, bypass and filtering." : x.text}</p></div><img src={`/images/${x.img}.webp`} alt="" /></div>
      {p && <><h2>Ratings and dimensions</h2><T {...table(p)} /><p className="fine">Dimensions in mm. {p.note}</p>
        <div className={`draws n${show.length}`}>{show.map((r) => <figure key={r.label}><Drawing shape={p.shape} d={r.d} label={r.label} /><figcaption>{r.label}</figcaption></figure>)}</div></>}
      {l && <><h2>Power and dimensions</h2><div className="pair"><T head={["Power", "Light output"]} rows={l.watts.map((w) => [`${w} W`, lm(w)])} />{l.dim ? <T head={l.dim.head} rows={l.dim.rows} /> : <p>Dimensions depend on the model, and come with your quotation.</p>}</div><p className="fine">Light output is calculated at 130 to 140 lm per watt.{l.dim ? ` Dimensions in ${l.dim.unit}.` : ""}</p></>}
      <div className="pair"><section><h2>Specifications</h2><Kv rows={x.specs} /></section>{p?.extra && <section><h2>{p.extra.title}</h2><Kv rows={p.extra.rows} /></section>}{l && <section><h2>Suits</h2><ul>{l.uses.map((u) => <li key={u}>{u}</li>)}</ul></section>}</div>
      <footer><img src="/sj-impex.svg" alt="SJ IMPEX LLP" /><span>{site.phone}<br />{site.email}</span><span>{site.address[1]}, {site.address[2]}<br />www.sjimpexllp.com</span></footer>
      <p className="fine">Issued December 2026. Specifications can change. Confirm critical values with us before design-in.</p>
    </main>
  );
}
