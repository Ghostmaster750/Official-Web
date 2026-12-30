// Parts side by side, all to the same scale. items = [[label, length, width, small print, address], ...], in mm. kind = "resistor", "capacitor" or "axial".
import Link from "next/link";
export default function SizeChart({ items, kind = "resistor", caption }) {
  const cap = (L) => Math.min(L * 0.2, 0.9);
  return (
    <figure className={`sizes of-${kind}`}>
      <ul>{items.map(([label, L, W, text, href]) => (
        <li key={label}>
          <svg viewBox={kind === "axial" ? `${-L * 0.16} 0 ${L * 1.32} ${W}` : `0 0 ${L} ${W}`} style={{ width: `calc(${kind === "axial" ? L * 1.32 : L} * var(--mm))` }} role="img" aria-label={`${label}: ${L} × ${W} mm`}>
            {kind === "axial" ? <><path d={`M${-L * 0.16} ${W / 2}H${L * 1.16}`} strokeWidth={Math.max(0.42, W * 0.09)} className="lead" /><rect width={L} height={W} rx={W * 0.24} className="body" /></>
              : <><rect width={L} height={W} className="end" /><rect x={cap(L)} width={L - 2 * cap(L)} height={W} className="body" /></>}
          </svg>
          <b>{href ? <Link href={href} prefetch={false}>{label}</Link> : label}</b><small>{text}</small>
        </li>))}</ul>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
