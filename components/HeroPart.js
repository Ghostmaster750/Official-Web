"use client";
import Link from "next/link";
import { useState } from "react";

// Where each photo's edges sit, in % of the square image, so dimensions can be drawn onto the part.
const parts = [
  { img: "dc-link", slug: "dc-link", label: "75 µF 700 VDC", L: 57.5, T: 35, H: 50, pts: { L: [[6.46, 20.04], [71.82, 12.08]], T: [[71.82, 12.08], [93.35, 16.29]], H: [[93.45, 16.57], [93.54, 68.45]] } },
  { img: "dc-link-20", slug: "dc-link", label: "20 µF 800 VDC", L: 42, T: 24, H: 44, pts: { L: [[9.48, 9.96], [91.67, 9.58]], T: [[6.61, 77.59], [22.89, 81.42]], H: [[93.3, 9.77], [93.3, 76.63]] }, under: true },
  { img: "dc-link-12", slug: "dc-link", label: "12 µF 800 VDC", L: 31.5, T: 18, H: 33, pts: { T: [[24.18, 9.55], [42, 6.28]], L: [[42, 6.28], [75.56, 9.38]], H: [[75.56, 9.55], [75.82, 59.12]] } },
  { img: "ac-film", slug: "ac-film", label: "0.33 µF 440 VAC", L: 26.5, T: 10, H: 19, pts: { L: [[6.98, 19.24], [75.69, 10.04]], T: [[75.69, 10.04], [93.23, 14.38]], H: [[93.45, 14.8], [93.55, 66.17]] } },
];

function Line({ a, b, off, text, side }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n;
  const nx = uy * off, ny = -ux * off; // offset to the left-hand side of a→b, which is outward for these edges
  const p = [a[0] + nx, a[1] + ny], q = [b[0] + nx, b[1] + ny], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const ang = side ? 0 : (Math.atan2(dy, dx) * 180) / Math.PI;
  const k = 1.25, s = Math.sign(off), gx = uy * s, gy = -ux * s;
  return (
    <g>
      <path d={`M${a[0] + gx} ${a[1] + gy}L${p[0] + gx} ${p[1] + gy}M${b[0] + gx} ${b[1] + gy}L${q[0] + gx} ${q[1] + gy}M${p}L${q}
        M${p[0] + ux * k * 1.4 + uy * 0.45} ${p[1] + uy * k * 1.4 - ux * 0.45}L${p}L${p[0] + ux * k * 1.4 - uy * 0.45} ${p[1] + uy * k * 1.4 + ux * 0.45}
        M${q[0] - ux * k * 1.4 + uy * 0.45} ${q[1] - uy * k * 1.4 - ux * 0.45}L${q}L${q[0] - ux * k * 1.4 - uy * 0.45} ${q[1] - uy * k * 1.4 + ux * 0.45}`} />
      <text x={side ? m[0] + 1.6 : m[0] + gx * (s > 0 ? 1.3 : 3.4)} y={side ? m[1] + 1.2 : m[1] + gy * (s > 0 ? 1.3 : 3.4)} transform={ang ? `rotate(${ang} ${m[0]} ${m[1]})` : undefined} textAnchor={side ? "start" : "middle"}>{text}</text>
    </g>
  );
}

export default function HeroPart() {
  const [i, setI] = useState(0);
  const p = parts[i];
  return (
    <div className="heropart">
      <div className="stage">
        <img src={`/images/${p.img}.webp`} alt={`Aprica ${p.label} capacitor`} width="900" height="900" fetchPriority="high" />
        <svg viewBox="-4 -8 116 108" aria-hidden="true">
          <Line a={p.pts.L[0]} b={p.pts.L[1]} off={4.5} text={`${p.L} mm`} />
          <Line a={p.pts.T[0]} b={p.pts.T[1]} off={p.under ? -13 : 4.5} text={p.under ? `${p.T}` : `${p.T}`} />
          <Line a={p.pts.H[0]} b={p.pts.H[1]} off={4.5} text={`${p.H}`} side />
        </svg>
      </div>
      <div className="swap" role="group" aria-label="Choose a capacitor">
        {parts.map((x, k) => <button key={x.label} type="button" aria-pressed={k === i} onClick={() => setI(k)}>{x.label}</button>)}
      </div>
      <Link className="more" href={`/products/${p.slug}?rating=${encodeURIComponent(p.label)}`}>Aprica {p.label}: drawing and datasheet</Link>
    </div>
  );
}
