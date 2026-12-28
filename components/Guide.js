import Link from "next/link";
import Crumbs from "./Crumbs";
import Img from "./Img";
import { guideBy, toolBy } from "@/lib/guides";
import { productBy, nameOf } from "@/lib/products";
import { site, meta } from "@/lib/site";
// Layout for a guide: the article, with its parts and tools alongside.
export const guideMeta = (slug) => { const g = guideBy[slug]; return meta({ title: g.title, description: g.desc, path: `/guides/${slug}`, share: slug }); };
export default function Guide({ slug, children }) {
  const g = guideBy[slug], url = `${site.url}/guides/${slug}`;
  const ld = { "@context": "https://schema.org", "@type": "TechArticle", headline: g.title, description: g.desc, url, mainEntityOfPage: url, image: `${site.url}/share/${slug}.jpg`, datePublished: "2026-12-28", dateModified: "2026-12-28", inLanguage: "en-IN", author: { "@id": `${site.url}/#company` }, publisher: { "@id": `${site.url}/#company` } };
  return (
    <article className="wrap page guide">
      <Crumbs trail={[["Tools and guides", "/tools"]]} here={[g.title, `/guides/${slug}`]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h1>{g.title}</h1><p className="lead">{g.lead}</p>
      <div className="gcols"><div className="prose">{children}</div>
        <aside><h2>Parts in this guide</h2><ul>{g.parts.map((s) => <li key={s}><Link href={`/products/${s}`}><span className="tile"><Img name={productBy[s].img} size={64} width="64" height="64" /></span>{nameOf(productBy[s])}</Link></li>)}</ul>
          <h2>Work it out</h2><ul className="plain">{g.tools.map((s) => <li key={s}><Link href={`/tools/${s}`}>{toolBy[s].title}</Link></li>)}</ul></aside></div>
    </article>
  );
}
// A comparison or reference table inside a guide
export const Table = ({ head, rows, note }) => <><div className="scroll" tabIndex={0} role="region" aria-label={`Table: ${head.filter(Boolean).join(", ")}`}><table className="wraps"><thead><tr>{head.map((h, i) => (h ? <th key={i} scope="col">{h}</th> : <td key={i} />))}</tr></thead><tbody>{rows.map((r, k) => <tr key={k}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody></table></div>{note && <p className="fine">{note}</p>}</>;
