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
  if (shape === "pins") { // an IC socket from above, on its 2.54 mm pitch. rows = distance between the two rows, 0 for single in-line
    const { pins, rows } = d, P = 2.54, side = rows ? pins / 2 : pins, L = side * P, W = rows + P, u = Math.max(L + W, 22) / 34, x = u * 11, y = u * 6, two = side > 2, at = (i) => x + P / 2 + i * P, low = y + P / 2 + rows, span = +((side - 1) * P).toFixed(2);
    return (
      <svg className="drawing" viewBox={`0 0 ${x + L + u * 4} ${y + W + u * 9.5}`} role="img" aria-label={`${label}: pins ${P} mm apart${rows ? `, rows ${rows} mm apart` : ", in one row"}, ${span} mm from the first pin to the last`}>
        <g className="part" strokeWidth={u * 0.3}>
          <path d={`M${x} ${y}h${L}v${W}h${-L}${rows ? `v${-(W / 2 - P * 0.45)}a${P * 0.45} ${P * 0.45} 0 000 ${-P * 0.9}` : ""}z`} />
          {Array.from({ length: side }, (_, i) => <circle key={i} cx={at(i)} cy={low} r={P * 0.27} className={i ? "" : "hole"} />)}
          {rows > 0 && Array.from({ length: side }, (_, i) => <circle key={i} cx={at(i)} cy={y + P / 2} r={P * 0.27} />)}
        </g>
        <Dim a={[at(0), y]} b={[at(side - 1), y]} off={-u * 2} label={f1(span)} u={u * 0.8} />
        {two && <Dim a={[at(side - 2), y + W]} b={[at(side - 1), y + W]} off={u * 2} label={String(P)} u={u * 0.8} />}
        {rows > 0 && <Dim a={[x, y + P / 2]} b={[x, low]} off={-u * 3} label={String(rows)} u={u * 0.8} vertical />}
        <text className="dimt" x={at(0)} y={y + W + u * 5.2} fontSize={u * 2.9} textAnchor="middle">Pin 1</text>
      </svg>
    );
  }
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
  if (shape === "chip") { // top, side and underside
    const { L, W, t, a, b } = d, u = L / 24, x = u * 3, y = u * 13, xb = x + L + u * 17, yt = y + W + u * 14, n = Math.min(W * 0.13, 0.3), q = a * 0.52, c = Math.min(t * 0.1, 0.05);
    const end = (s) => { const X = (v) => (s ? x + L - v : x + v); return `M${X(0)} ${y}H${X(q)}V${y + n}H${X(a)}V${y + W - n}H${X(q)}V${y + W}H${X(0)}Z`; };
    const side = (s) => { const X = (v) => (s ? x + L - v : x + v); return `M${X(a)} ${yt + c}V${yt}H${X(0)}V${yt + t}H${X(b)}V${yt + t - c}H${X(c)}V${yt + c}Z`; };
    return (
      <svg className="drawing" viewBox={`0 0 ${xb + L + u * 3} ${yt + t + u * 8}`} role="img" aria-label={`${label}: length ${L}, width ${W}, thickness ${t} mm. Terminations ${a} mm long on the top and ${b} mm on the underside.`}>
        <g className="part" strokeWidth={u * 0.18}>
          <rect x={x} y={y} width={L} height={W} /><path className="cap" d={end(0)} /><path className="cap" d={end(1)} /><rect className="film" x={x + a} y={y} width={L - 2 * a} height={W} />
          <rect x={x + c} y={yt + c} width={L - 2 * c} height={t - 2 * c} /><path className="cap" d={side(0)} /><path className="cap" d={side(1)} /><rect className="film" x={x + a} y={yt - c * 0.6} width={L - 2 * a} height={c * 1.6} />
          <rect x={xb} y={y} width={L} height={W} /><rect className="cap" x={xb} y={y} width={b} height={W} /><rect className="cap" x={xb + L - b} y={y} width={b} height={W} />
        </g>
        <Dim a={[x, y]} b={[x + L, y]} off={-u * 7} label={f1(L)} u={u * 0.6} />
        <Dim a={[x, y]} b={[x + a, y]} off={-u * 2} label={f1(a)} u={u * 0.6} />
        <Dim a={[x + L, y]} b={[x + L, y + W]} off={u * 2} label={f1(W)} u={u * 0.6} vertical />
        <Dim a={[x + L, yt]} b={[x + L, yt + t]} off={u * 2} label={f1(t)} u={u * 0.6} vertical />
        <Dim a={[xb, y]} b={[xb + b, y]} off={-u * 2} label={f1(b)} u={u * 0.6} />
        {[["Top", x, y + W], ["Underside", xb, y + W], ["Side", x, yt + t]].map(([w, h, v]) => <text key={w} className="dimt" x={h + L / 2} y={v + u * 4} fontSize={u * 2.1} textAnchor="middle">{w}</text>)}
      </svg>
    );
  }
  if (shape === "mlcc") { // top, end and side, with the thickest body made in this size
    const { L, W, t0, t, m } = d, u = L / 24, x = u * 3, y = u * 13, xe = x + L + u * 15, ys = y + W + u * 14, thick = t0 === t ? f1(t) : `${f1(t0)} to ${f1(t)}`, body = u * 0.35;
    const two = (Y, h) => [0, L - m].map((o) => <rect key={o} className="cap" x={x + o} y={Y} width={m} height={h} />);
    return (
      <svg className="drawing" viewBox={`0 0 ${Math.max(xe + W + u * 3, x + L + u * 16)} ${ys + t + u * 8}`} role="img" aria-label={`${label}: length ${L}, width ${W}, thickness ${thick} mm. Terminations ${m} mm long.`}>
        <g className="part" strokeWidth={u * 0.18}>
          <rect className="clay" x={x + m} y={y + body} width={L - 2 * m} height={W - 2 * body} />{two(y, W)}
          <rect className="clay" x={x + m} y={ys + body} width={L - 2 * m} height={t - 2 * body} />{two(ys, t)}
          <rect className="cap" x={xe} y={y} width={W} height={t} />
        </g>
        <Dim a={[x, y]} b={[x + L, y]} off={-u * 7} label={f1(L)} u={u * 0.6} />
        <Dim a={[x, y]} b={[x + m, y]} off={-u * 2} label={f1(m)} u={u * 0.6} />
        <Dim a={[x + L, y]} b={[x + L, y + W]} off={u * 2} label={f1(W)} u={u * 0.6} vertical />
        <Dim a={[x + L, ys]} b={[x + L, ys + t]} off={u * 2} label={thick} u={u * 0.6} vertical />
        <Dim a={[xe, y]} b={[xe + W, y]} off={-u * 2} label={f1(W)} u={u * 0.6} />
        {[["Top", x + L / 2, y + W], ["End", xe + W / 2, y + t], ["Side", x + L / 2, ys + t]].map(([w, h, v]) => <text key={w} className="dimt" x={h} y={v + u * 4} fontSize={u * 2.1} textAnchor="middle">{w}</text>)}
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
