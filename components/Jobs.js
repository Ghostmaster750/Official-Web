import Link from "next/link";
import Img from "./Img";
import { ScopeMini } from "./Scope";
import { brandBy } from "@/lib/brands";
import { span } from "@/lib/products";
// Product families listed by the job they do. rows = [[job, product], ...]
export default function Jobs({ rows, logos = true }) {
  return (
    <ul className="jobs">{rows.map(([job, p]) => (
      <li key={p.slug}>
        <span className="tile"><Img name={p.img} size={100} width="100" height="100" /></span>
        <p className="job">{job}</p>
        <span className="sig"><ScopeMini slug={p.slug} /></span>
        <p className="fam"><Link href={`/products/${p.slug}`}>{p.name}</Link><small>{span(p) || "From the maker’s catalogue"}</small></p>
        {logos && <span className="from">{p.brands.map((b) => (b === "aprica" ? <img key={b} src="/aprica.svg" alt="Aprica Components" width="100" height="29" loading="lazy" /> : <Img key={b} name={`logo-${brandBy[b].logo}`} size={110} alt={brandBy[b].name} />))}</span>}
      </li>
    ))}</ul>
  );
}
