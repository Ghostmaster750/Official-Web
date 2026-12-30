import Link from "next/link";
import { products, productBy, table, nameOf, itemOf, sheetsOf } from "@/lib/products";
import { partsOf, hrefOf } from "@/lib/parts";
import { brandBy, catBy, categories, sectorBy } from "@/lib/brands";
import { notes } from "@/lib/notes";
import { titles } from "@/lib/titles";
import { faq } from "@/lib/faq";
import { helpLink } from "@/lib/guides";
import { listLd, partLd } from "@/lib/ld";
import { meta } from "@/lib/site";
import Faq from "@/components/Faq";
import Ld from "@/components/Ld";
import Ratings from "@/components/Ratings";
import { AddButton } from "@/components/Enquiry";
import AskWhatsApp from "@/components/AskWhatsApp";
import Crumbs from "@/components/Crumbs";
import Img from "@/components/Img";
import Jobs from "@/components/Jobs";
import ProductCard from "@/components/ProductCard";
import Scope from "@/components/Scope";
import SubNav from "@/components/SubNav";
import Turn3D from "@/components/Turn3D";
import { scopes } from "@/lib/scopes";

// One address pattern for both: /products/capacitors is a category, /products/x2 is a family.
export const dynamicParams = false;
export const generateStaticParams = () => [...categories, ...products].map((x) => ({ slug: x.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params, c = catBy[slug], [title, description] = c ? [c.title, c.desc] : titles[slug];
  return meta({ title, description, path: `/products/${slug}`, share: slug });
}
export default async function Page({ params }) { const { slug } = await params; return catBy[slug] ? <Category c={catBy[slug]} /> : <Product p={productBy[slug]} />; }

function Category({ c }) {
  return (
    <div className="wrap page">
      <Crumbs trail={[["Products", "/products"]]} here={[c.name, `/products/${c.slug}`]} />
      <Ld data={listLd(c.name, c.jobs.map(([, slug]) => [productBy[slug].name, `/products/${slug}`]))} />
      <h1>{c.h1}</h1><p className="lead">{c.lead}</p>
      <Jobs rows={c.jobs.map(([job, slug]) => [job, productBy[slug]])} />
      {c.see.length > 0 && <section className="spec"><h2>Help with choosing</h2><p className="tags">{c.see.map(helpLink).map(([href, t]) => <Link key={href} href={href}>{t}</Link>)}</p></section>}
      <Faq items={faq[c.slug]} />
      <section className="twoask"><div><h2>Not sure which one you need?</h2><p>Describe the circuit, or send a photo of the old part. We’ll suggest a type and a rating.</p></div><Link className="btn big" href="/contact">Ask us</Link></section>
    </div>
  );
}

function Product({ p }) {
  const t = table(p), aprica = p.brands.includes("aprica"), n = notes[p.slug], cat = catBy[p.cat];
  const near = products.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 4), each = partsOf(p.slug);
  const parts = [scopes[p.slug] && ["does", "What it does"], t && ["ratings", p.pins ? "Versions" : "Ratings"], ["check", "What to check"], p.specs && ["specs", "Specifications"], ["questions", "Questions"]].filter(Boolean);
  const sheets = sheetsOf(p), pics = [...new Set([p.img, ...(p.rows || []).map((r) => r.img).filter(Boolean)])];
  return (
    <article className="wrap page item">
      <SubNav name={nameOf(p)} links={parts} item={itemOf(p)} />
      <Crumbs trail={[["Products", "/products"], [cat.name, `/products/${cat.slug}`]]} here={[nameOf(p), `/products/${p.slug}`]} />
      {each.length > 0 ? <Ld data={listLd(p.name, each.map((x) => [x.name, hrefOf(x)]))} /> : aprica && <Ld data={partLd({ name: p.name, desc: titles[p.slug][1], path: `/products/${p.slug}`, img: p.img, category: cat.name, facts: p.specs || [] })} />}
      <div className="intro">
        <div className={`tile shots n${pics.length}`}>{pics.map((i, k) => <Img key={i} name={i} sizes={pics.length === 1 ? "(max-width:820px) 88vw, 520px" : "(max-width:820px) 44vw, 300px"} size={500} eager={k === 0} fetchPriority={k === 0 ? "high" : undefined} alt={`${aprica ? "Aprica " : ""}${i === p.img ? p.name : `${nameOf(p)}, ${p.rows.find((r) => r.img === i).label}`}`} width="600" height="600" />)}{p.shape && <Turn3D />}</div>
        <div>
          <h1>{p.h1 || p.name}</h1>
          <p className="lead">{p.text}</p>
          <ul className="made" aria-label="Available from">{p.brands.map((b) => <li key={b}><Link href={b === "aprica" ? "/aprica-components" : `/dealerships/${b}`}>{b === "aprica" ? <img src="/aprica.svg" alt="Aprica Components" width="112" height="32" loading="lazy" /> : <Img name={`logo-${brandBy[b].logo}`} size={120} alt={brandBy[b].name} />}</Link></li>)}</ul>
          <h2 className="mini">Tell us</h2>
          <ul className="ask">{p.ask.map((a) => <li key={a}>{a}</li>)}</ul>
          <div className="acts"><AddButton className="btn big" item={itemOf(p)} /><AskWhatsApp name={`${aprica ? "Aprica " : ""}${p.name}`} />{sheets.length === 1 && <a className="btn big ghost" href={sheets[0][1]}>Datasheet (PDF)</a>}</div>
          {sheets.length > 1 && <p className="pdfs"><b>Datasheets (PDF)</b>{sheets.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</p>}
          <p className="fine">Photos are for reference. Appearance varies by brand and series.</p>
        </div>
      </div>
      {scopes[p.slug] && <section className="does" id="does"><div><h2>See what it does</h2><p>{scopes[p.slug].say}</p><p className="fine">Illustration, not a measurement.</p></div><Scope slug={p.slug} /></section>}
      {t && <section className="spec" id="ratings"><h2>{p.pins ? "Versions" : "Ratings"}</h2><Ratings product={p} table={t} />{p.note && <p className="fine">{p.note}</p>}
        {each.length > 0 && <div className="each"><h3>{p.pins ? "Pin plan and ICs for each socket" : p.shape === "axial" ? "Current and voltage limits for each wattage" : ["chip", "mlcc"].includes(p.shape) ? "Limits and drawing for each size" : "Drawing and worked values for each rating"}</h3><p className="tags">{each.map((x) => <Link key={x.slug} href={hrefOf(x)} prefetch={false}>{x.short}</Link>)}</p></div>}</section>}
      <section className="spec" id="check"><h2>What to check</h2>
        <div className="checks">{n.check.map(([h, d]) => <div key={h}><h3>{h}</h3><p>{d}</p></div>)}</div>
        {n.see && <p className="tags help">{n.see.map(([href, text]) => <Link key={href} href={href}>{text}</Link>)}</p>}</section>
      {n.ref && <section className="spec narrow"><h2>{n.ref.title}</h2><div className="scroll" tabIndex={0} role="region" aria-label={n.ref.title}><table className="wraps"><thead><tr>{n.ref.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{n.ref.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody></table></div>{n.ref.note && <p className="fine">{n.ref.note}</p>}</section>}
      {p.specs && <section className="spec" id="specs"><h2>Specifications</h2><div className="pair"><dl className="kv">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        {p.extra && <div><h3>{p.extra.title}</h3><dl className="kv">{p.extra.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>}</div></section>}
      <Faq items={faq[p.slug]} />
      <section className="spec"><h2>Used in</h2><p className="tags">{p.apps.map((a) => <Link key={a} href={`/applications/${a}`}>{sectorBy[a].name}</Link>)}</p></section>
      {near.length > 0 && <section className="spec"><h2>Related products</h2><div className="grid">{near.map((x) => <ProductCard key={x.slug} p={x} />)}</div></section>}
    </article>
  );
}
