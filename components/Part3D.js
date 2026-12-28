"use client";
import { useEffect, useRef, useState } from "react";
// A part you can turn by dragging. Picking another rating resizes it, and a coin can be put beside it for scale.
export default function Part3D({ slug, rows, row }) {
  const cv = useRef(null), api = useRef(null), now = useRef(row), [state, setState] = useState("loading"), [coin, setCoin] = useState(false);
  now.current = row;
  useEffect(() => {
    let dead = false, f = 0, seen = true; const c = cv.current, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loop = () => { f = 0; if (!api.current || !seen) return; api.current.draw(calm); f = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) f ||= requestAnimationFrame(loop); }), size = new ResizeObserver(() => api.current?.size());
    (async () => {
      try { const { create } = await import("@/lib/part3d"); if (dead) return; const a = await create(c, slug, rows); if (now.current.d) a.set(now.current); a.size(); await a.ready(); if (dead) return a.end(); api.current = a; io.observe(c); size.observe(c); setState("ready"); f ||= requestAnimationFrame(loop); }
      catch { if (!dead) setState("failed"); }
    })();
    return () => { dead = true; cancelAnimationFrame(f); io.disconnect(); size.disconnect(); api.current?.end(); api.current = null; };
  }, [slug, rows]);
  useEffect(() => { if (row.d) api.current?.set(row); }, [row]);
  useEffect(() => { api.current?.coin(coin); }, [coin, state]);
  const from = useRef(null);
  const down = (e) => { from.current = [e.clientX, e.clientY]; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => { if (!from.current) return; api.current?.drag(e.clientX - from.current[0], e.clientY - from.current[1]); from.current = [e.clientX, e.clientY]; };
  const up = () => { from.current = null; };
  const key = (e) => { const k = { ArrowLeft: [-9, 0], ArrowRight: [9, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (k) { e.preventDefault(); api.current?.drag(...k); } };
  if (state === "failed") return <p className="nodraw">3D isn’t available in this browser. The drawing shows every dimension.</p>;
  return (
    <div className={`spin ${state}`}>
      <canvas ref={cv} tabIndex={0} role="img" aria-label={`3D model, ${row.label}. Drag, or use the arrow keys, to turn it.`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key} />
      {!row.d && <p className="nodraw">Dimensions for this rating come with your quotation.</p>}
      {row.d && <label className="tick"><input type="checkbox" checked={coin} onChange={(e) => setCoin(e.target.checked)} />Compare with a ₹10 coin</label>}
    </div>
  );
}
