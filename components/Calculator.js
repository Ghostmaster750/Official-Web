"use client";
import Link from "next/link";
import { useState } from "react";
const F = [["n", "Number of lights"], ["old", "Watts per light now"], ["neu", "Watts per LED light"], ["h", "Hours a day"], ["d", "Days a year"], ["t", "Tariff, ₹ per kWh"]];
const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export default function Calculator() {
  const [v, setV] = useState({ n: "50", old: "250", neu: "100", h: "12", d: "300", t: "8" });
  const x = Object.fromEntries(Object.entries(v).map(([k, s]) => [k, Math.max(0, +s || 0)]));
  const cost = (w) => (x.n * w * x.h * x.d * x.t) / 1000, a = cost(x.old), b = cost(x.neu), save = a - b;
  const text = `${x.n} lights, ${x.old} W now, ${x.neu} W LED, ${x.h} hours a day, ${x.d} days a year, ₹${x.t} per kWh. Estimated saving ${inr(save)} a year.`;
  return (
    <div className="calc">
      <div className="fields">{F.map(([k, l]) => <label key={k}>{l}<input type="number" min="0" step="any" inputMode="decimal" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} /></label>)}</div>
      <div className="out" aria-live="polite">
        <p>{save >= 0 ? "Electricity saved each year" : "Extra electricity cost each year"}</p>
        <strong>{inr(Math.abs(save))}</strong>
        <dl><div><dt>Now</dt><dd>{inr(a)}</dd></div><div><dt>With LED</dt><dd>{inr(b)}</dd></div></dl>
        <Link className="btn" href={`/lighting/enquiry?estimate=${encodeURIComponent(text)}`}>Use this in an enquiry</Link>
      </div>
      <p className="fine">These figures are examples, so enter your own. The estimate covers electricity only. Check light levels before you choose a lower wattage.</p>
    </div>
  );
}
