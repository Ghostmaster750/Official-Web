// Draws a part to scale from its listed dimensions (mm).
const f1 = (n) => String(+n.toFixed(2));

function Dim({ a, b, off, label, u, vertical }) {
  // a and b are the measured points; off is the distance of the dimension line from them
  const p = vertical ? [[a[0] + off, a[1]], [b[0] + off, b[1]]] : [[a[0], a[1] + off], [b[0], b[1] + off]];
  const t = u * 1.5, over = Math.sign(off) * u;
  const ext = vertical
    ? `M${a[0] + Math.sign(off) * u} ${a[1]}H${p[0][0] + over}M${b[0] + Math.sign(off) * u} ${b[1]}H${p[1][0] + over}`
    : `M${a[0]} ${a[1] + Math.sign(off) * u}V${p[0][1] + over}M${b[0]} ${b[1] + Math.sign(off) * u}V${p[1][1] + over}`;
  const mid = [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2];
  const len = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]);
  const small = len < label.length * u * 2.3 + 2 * t;
  const arrow = vertical
    ? `M${p[0][0] - t / 3} ${p[0][1] + t}L${p[0][0]} ${p[0][1]}l${t / 3} ${t}M${p[1][0] - t / 3} ${p[1][1] - t}L${p[1][0]} ${p[1][1]}l${t / 3} ${-t}`
    : `M${p[0][0] + t} ${p[0][1] - t / 3}L${p[0][0]} ${p[0][1]}l${t} ${t / 3}M${p[1][0] - t} ${p[1][1] - t / 3}L${p[1][0]} ${p[1][1]}l${-t} ${t / 3}`;
  return (
    <g className="dim">
      <path d={`${ext}M${p[0]}L${p[1]}${small ? "" : arrow}`} strokeWidth={u * 0.22} fill="none" />
      <text x={vertical ? mid[0] + Math.sign(off) * u * 1.4 : mid[0]} y={vertical ? mid[1] + u * 1.2 : mid[1] + (off > 0 ? u * 4 : -u * 1.2)} fontSize={u * 3.6} textAnchor={vertical ? (off > 0 ? "start" : "end") : "middle"}>{label}</text>
    </g>
  );
}

export default function Drawing({ shape, d, label }) {
  if (!d) return <p className="nodraw">Dimensions for this rating come with your quotation.</p>;
  if (shape === "axial") {
    const { L, B, D, A } = d, W = L + 2 * A, u = W / 62, x = u * 2, y = u * 11 + B / 2;
    const cx = x + W + u * 7 + B / 2;
    return (
      <svg className="drawing" viewBox={`0 0 ${cx + B / 2 + u * 9} ${y + B / 2 + u * 9}`} role="img" aria-label={`${label}: body ${L} by ${B} mm, lead diameter ${D} mm`}>
        <g className="part" strokeWidth={u * 0.36}>
          <path d={`M${x} ${y - D / 2}h${A}v${D}h${-A}zM${x + A + L} ${y - D / 2}h${A}v${D}h${-A}z`} />
          <rect x={x + A} y={y - B / 2} width={L} height={B} rx={B * 0.22} />
          <circle cx={cx} cy={y} r={B / 2} /><circle cx={cx} cy={y} r={D / 2} />
        </g>
        <Dim a={[x + A, y - B / 2]} b={[x + A + L, y - B / 2]} off={-u * 4} label={f1(L)} u={u} />
        <Dim a={[x, y + D / 2]} b={[x + A, y + D / 2]} off={B / 2 + u * 2} label={String(A)} u={u} />
        <Dim a={[cx + B / 2, y - B / 2]} b={[cx + B / 2, y + B / 2]} off={u * 2.4} label={`Ø ${f1(B)}`} u={u} vertical />
      </svg>
    );
  }
  const { L, T, H, P, P2, D } = d;
  const u = (L + T + Math.max(H, L * 0.6)) / 62;
  const lead = Math.max(H * 0.34, u * 7), gap = u * 15;
  const x = u * 11, y = u * 7, sx = x + L + gap, r = shape === "dip" ? Math.min(H, T) * 0.32 : u * 0.5;
  const by = y + H + lead + u * 6, lx = x + (L - P) / 2, sl = P2 ? [sx + (T - P2) / 2, sx + (T + P2) / 2] : [sx + T / 2];
  const bl = P2 ? [by + (T - P2) / 2, by + (T + P2) / 2] : [by + T / 2];
  const pin = (cx) => `M${cx - D / 2} ${y + H}h${D}v${lead}h${-D}z`;
  return (
    <svg className="drawing" viewBox={`0 0 ${sx + T + u * 9} ${by + T + u * 10}`} role="img"
      aria-label={`${label}: length ${L}, thickness ${T}, height ${H}, lead pitch ${P}${P2 ? ` by ${P2}` : ""}, lead diameter ${D} mm`}>
      <g className="part" strokeWidth={u * 0.36}>
        <rect x={x} y={y} width={L} height={H} rx={r} /><path d={pin(lx) + pin(lx + P)} />
        <rect x={sx} y={y} width={T} height={H} rx={r} /><path d={sl.map(pin).join("")} />
        <rect x={x} y={by} width={L} height={T} rx={r} />
        {bl.flatMap((cy) => [lx, lx + P].map((cx) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={Math.max(D / 2, u * 0.4)} className="hole" />))}
      </g>
      <Dim a={[x, y]} b={[x + L, y]} off={-u * 2.6} label={f1(L)} u={u} />
      <Dim a={[x, y]} b={[x, y + H]} off={-u * 2.6} label={f1(H)} u={u} vertical />
      <Dim a={[sx, y]} b={[sx + T, y]} off={-u * 2.6} label={f1(T)} u={u} />
      <Dim a={[lx, by + T]} b={[lx + P, by + T]} off={u * 2.6} label={`Pitch ${f1(P)}`} u={u} />
      {P2 && <Dim a={[x + L, bl[0]]} b={[x + L, bl[1]]} off={u * 2.6} label={f1(P2)} u={u} vertical />}
      <text className="dimt" x={sx + T / 2} y={y + H + lead + u * 4} fontSize={u * 3.6} textAnchor="middle">Lead Ø {f1(D)}</text>
    </svg>
  );
}
