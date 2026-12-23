import Link from "next/link";
import { brandBy } from "@/lib/brands";
export default function ProductCard({ p, rows = [] }) {
  const one = rows.length === 1 ? `?rating=${encodeURIComponent(rows[0].label)}` : "";
  const labels = [...new Set(rows.map((r) => r.label))];
  return (
    <Link href={`/products/${p.slug}${one}`} className="prod">
      <span className="tile"><img src={`/images/${p.img}.webp`} alt="" width="300" height="300" loading="lazy" /></span>
      <b>{p.name}</b>
      <span className="by">{p.brands.map((b) => brandBy[b].name).join(", ")}</span>
      {labels.length > 0 && <span className="match">{labels.slice(0, 4).join(", ")}{labels.length > 4 ? ` and ${labels.length - 4} more` : ""}</span>}
    </Link>
  );
}
