import Link from "next/link";
import { productBy } from "@/lib/products";
// Aprica capacitors, front view, all at one scale.
const pick = [["film", 8], ["x2", 0], ["x2", 7], ["polyester", 0], ["ac-film", 0], ["fan", 6], ["dc-link", 0], ["ac-film", 1], ["dc-link", 1], ["dc-link", 2]];
export default function Lineup() {
  const base = 54, gap = 9; let x = 2;
  const items = pick.map(([slug, k]) => { const p = productBy[slug], r = p.rows[k], it = { p, r, x }; x += Math.max(r.d.L, 17) + gap; return it; });
  const W = x - gap + 2;
  return (
    <div className="lineup" tabIndex={0} role="region" aria-label="Aprica capacitors drawn at one scale">
      <svg viewBox={`0 0 ${W} 82`} role="group">
        {items.map(({ p, r, x }) => {
          const { L, H, P, D } = r.d, w = Math.max(L, 17), ox = x + (w - L) / 2, y = base - H, lx = ox + (L - P) / 2, cx = x + w / 2;
          return (
            <Link key={p.slug + r.label} href={`/products/${p.slug}?rating=${encodeURIComponent(r.label)}`} aria-label={`${p.name}, ${r.label}`}>
              <rect className="hit" x={x - 2} y="0" width={w + 4} height="80" />
              <rect className="body" x={ox} y={y} width={L} height={H} rx={p.shape === "dip" ? 2.6 : 0.8} />
              <path className="leg" d={`M${lx} ${base}v7M${lx + P} ${base}v7`} strokeWidth={Math.max(D, 0.6)} />
              <text x={cx} y="69" textAnchor="middle">{r.label.split(" ").slice(0, 2).join(" ")} </text>
              <text className="sub" x={cx} y="74.2" textAnchor="middle">{r.label.split(" ").slice(2).join(" ")}</text>
            </Link>
          );
        })}
      </svg>
      <p>Front views at one scale. The largest is {productBy["dc-link"].rows[2].d.L} mm long. Pick one to see its drawing.</p>
    </div>
  );
}
