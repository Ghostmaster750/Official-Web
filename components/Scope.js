"use client";
import { useEffect, useRef, useState } from "react";
import { scopes } from "@/lib/scopes";

const mix = (a, b, k) => a + (b - a) * k, cold = [150, 178, 220], gold = [240, 190, 92];
// An oscilloscope that shows a signal with and without a part. It switches the part in by itself the first time it is seen.
export default function Scope({ slug, compact = false }) {
  const d = scopes[slug], box = useRef(null), cv = useRef(null), touched = useRef(false), [on, setOn] = useState(false), want = useRef(0), poke = useRef(() => {});
  want.current = on ? 1 : 0;
  useEffect(() => { poke.current(); }, [on]);
  useEffect(() => {
    const c = cv.current, g = c.getContext("2d"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let f = 0, k = 0, w = 0, h = 0, seen = false, first = 0, timer = 0, r = 1;
    const line = (fn, from, to, colour, width) => {
      g.beginPath(); const n = Math.max(2, Math.round((to - from) * w * 0.75));
      for (let i = 0; i <= n; i++) { const x = from + ((to - from) * i) / n, y = h * 0.53 - fn(x) * h * 0.4; i ? g.lineTo(x * w, y) : g.moveTo(x * w, y); }
      g.strokeStyle = colour; g.lineWidth = width; g.stroke();
    };
    const paint = (now) => {
      f = 0; if (!w) return; first ||= now; const t = (now - first) / 1000;
      k = calm ? want.current : Math.abs(want.current - k) < 0.002 ? want.current : k + (want.current - k) * 0.085;
      const move = d.once || calm ? 0 : t * 0.11, rgb = cold.map((v, i) => Math.round(mix(v, gold[i], k))).join(","), now1 = (x) => mix(d.a(x + move), d.b(x + move), k);
      g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); g.lineJoin = "round"; g.lineCap = "round";
      if (d.ref) line((x) => d.ref(x + move), 0, 1, "rgba(169,216,255,.5)", 2);
      if (k > 0.02) line((x) => d.a(x + move), 0, 1, `rgba(150,178,220,${0.26 * k})`, 1.5); // a faint memory of the signal without the part
      const head = d.once && !calm ? Math.min(1, (t % 5.2) / 2.6) : 1;
      if (head < 1) line(now1, head, 1, `rgba(${rgb},.16)`, 2);
      line(now1, 0, head, `rgba(${rgb},.2)`, 9); line(now1, 0, head, `rgb(${rgb})`, 2.6);
      if (head < 1) { g.beginPath(); g.arc(head * w, h * 0.53 - now1(head) * h * 0.4, 5, 0, 7); g.fillStyle = "#fff"; g.fill(); }
      if (seen && !calm) f = requestAnimationFrame(paint);
    };
    const go = () => { f ||= requestAnimationFrame(paint); };
    poke.current = go;
    const size = new ResizeObserver(() => { w = c.clientWidth; h = c.clientHeight; r = Math.min(2, devicePixelRatio || 1); c.width = w * r; c.height = h * r; go(); }); size.observe(c);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) return clearTimeout(timer); go(); if (!touched.current) timer = setTimeout(() => { touched.current = true; setOn(true); }, calm ? 0 : 1500); }, { threshold: 0.45 }); io.observe(box.current);
    return () => { io.disconnect(); size.disconnect(); clearTimeout(timer); cancelAnimationFrame(f); };
  }, [d]);
  const pick = (v) => { touched.current = true; setOn(v); };
  return (
    <div className={`scope${compact ? " compact" : ""}`} ref={box}>
      <div className="screen"><canvas ref={cv} role="img" aria-label={`${d.y}: ${on ? d.on : d.off}. ${d.say}`} /><span className="yl">{d.y}</span>{d.ref && <span className="yr">Main winding in blue</span>}</div>
      <div className="seg dark" role="group" aria-label={d.y}><button type="button" aria-pressed={!on} onClick={() => pick(false)}>{d.off}</button><button type="button" aria-pressed={on} onClick={() => pick(true)}>{d.on}</button></div>
    </div>
  );
}
// A small still version: the signal without the part in grey, with it in gold.
export function ScopeMini({ slug }) {
  const d = scopes[slug]; if (!d) return null;
  const path = (fn) => Array.from({ length: 111 }, (_, i) => `${i ? "" : "M"}${(i * 1.2).toFixed(1)} ${(32 - fn(i / 110) * 27).toFixed(1)}`).join("L");
  return <svg className="mini-scope" viewBox="0 0 132 64" aria-hidden="true"><path d={path(d.a)} /><path d={path(d.b)} className="on" /></svg>;
}
