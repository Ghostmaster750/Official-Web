"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
// Names the parts in the home photo. The labels take turns until someone points at one.
// Positions are pixels in the 1920 x 817 photo. The stylesheet keeps them on the parts at any window size.
const spots = [[1354, 115, "Electrolytic capacitors", "/products/electrolytic"], [1568, 365, "Film capacitors", "/aprica-components"], [1158, 695, "Resistors", "/products/resistors"], [1562, 104, "IC sockets", "/products/socket"]];
export default function HeroParts() {
  const [at, setAt] = useState(-1), [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => !document.hidden && setAt((a) => (a + 1) % spots.length), 2800); return () => clearInterval(t);
  }, [hold]);
  return (
    <nav className="hot" aria-label="Parts in this photo" onPointerEnter={() => { setHold(true); setAt(-1); }} onPointerLeave={() => setHold(false)} onFocus={() => { setHold(true); setAt(-1); }} onBlur={() => setHold(false)}>
      {spots.map(([x, y, name, href], i) => <Link key={href} href={href} prefetch={false} className={i === at ? "on" : ""} style={{ "--x": x, "--y": y }}><i aria-hidden="true" /><span>{name}</span></Link>)}
    </nav>
  );
}
