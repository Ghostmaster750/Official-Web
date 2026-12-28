import Link from "next/link";
import Img from "./Img";
import { QuickAdd } from "./Enquiry";
import { brandBy } from "@/lib/brands";
import { itemOf } from "@/lib/products";
// rows = the ratings that matched a search. With exactly one, the card opens and adds that rating.
export default function ProductCard({ p, rows = [] }) {
  const one = rows.length === 1 ? `?rating=${encodeURIComponent(rows[0].label)}` : "";
  const labels = [...new Set(rows.map((r) => r.label))];
  return (
    <div className="prod" style={{ "--vt": `p-${p.slug}` }}>
      <span className="tile"><Img name={p.img} sizes="(max-width:820px) 140px, 230px" width="300" height="300" /></span>
      <Link href={`/products/${p.slug}${one}`}>{p.name}</Link>
      <span className="by">{p.brands.map((b) => brandBy[b].name).join(", ")}</span>
      {labels.length > 0 && <span className="match">{labels.slice(0, 4).join(", ")}{labels.length > 4 ? ` and ${labels.length - 4} more` : ""}</span>}
      <QuickAdd item={rows.length === 1 ? itemOf(p, p.rows.indexOf(rows[0])) : itemOf(p)} />
    </div>
  );
}
