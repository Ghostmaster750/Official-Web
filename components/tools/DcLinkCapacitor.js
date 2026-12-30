"use client";
import Link from "next/link";
import { useState } from "react";
import { link3, link1, si, tidy } from "@/lib/calc";
import { productBy } from "@/lib/products";

const N = ({ l, v, set, ...r }) => <label>{l}<input type="number" min="0" step="any" inputMode="decimal" value={v} onChange={(e) => set(e.target.value)} {...r} /></label>;
const ours = productBy["dc-link"].rows;
const show = (uf) => (uf >= 1000 ? `${Math.round(uf).toLocaleString("en-IN")} µF` : `${tidy(uf, 3)} µF`);
export default function DcLinkCapacitor() {
  const [mode, setMode] = useState("three"), three = mode === "three";
  const [f, setF] = useState({ vdc: "650", vll: "415", irms: "10", pf: "0.9", khz: "10", dv: "10" }), [g, setG] = useState({ vdc: "400", va: "3000", hz: "50", dv: "20" });
  const s = three ? f : g, set = (k) => (v) => (three ? setF({ ...f, [k]: v }) : setG({ ...g, [k]: v })), n = Object.fromEntries(Object.entries(s).map(([k, v]) => [k, +v]));
  const ok = Object.values(n).every((v) => v > 0) && (!three || n.pf <= 1), r = ok && (three ? link3(n) : link1(n));
  // Our parts that stand this bus voltage, and how many would add up to the capacitance
  const fit = ok && !r.over ? ours.filter((x) => x.s.v >= n.vdc).map((x) => [Math.ceil(r.uf / x.s.uf - 1e-9), x]).filter(([k]) => k <= 12).sort((a, b) => a[0] - b[0] || a[1].s.uf - b[1].s.uf) : [];
  const text = !ok || r.over ? "" : `DC-link capacitor, ${n.vdc} V DC bus, ${show(r.uf)} or more, ripple current ${si(r.ripple, "A")} RMS${three ? ` at ${n.khz} kHz` : ` at ${n.hz * 2} Hz`}`;
  return (
    <div className="calc">
      <div>
        <div className="seg" role="group" aria-label="Kind of inverter"><button type="button" aria-pressed={three} onClick={() => setMode("three")}>Three-phase</button><button type="button" aria-pressed={!three} onClick={() => setMode("one")}>Single-phase</button></div>
        <div className="fields">
          {three ? <><N l="DC bus voltage, V" v={f.vdc} set={set("vdc")} /><N l="Output line voltage, V AC" v={f.vll} set={set("vll")} /><N l="Output current, A RMS" v={f.irms} set={set("irms")} /><N l="Power factor" v={f.pf} set={set("pf")} max="1" /><N l="Switching frequency, kHz" v={f.khz} set={set("khz")} /><N l="Ripple allowed, V peak to peak" v={f.dv} set={set("dv")} /></>
            : <><N l="DC bus voltage, V" v={g.vdc} set={set("vdc")} /><N l="Output power, VA" v={g.va} set={set("va")} /><label>Output frequency<select value={g.hz} onChange={(e) => set("hz")(e.target.value)}><option value="50">50 Hz</option><option value="60">60 Hz</option></select></label><N l="Ripple allowed, V peak to peak" v={g.dv} set={set("dv")} /></>}
        </div>
      </div>
      <div className="out" aria-live="polite">
        {!ok ? <><p>Fill in the values</p><p className="hint">The answer appears as you type. The power factor goes up to 1.</p></>
          : r.over ? <><p>The bus is too low</p><p className="hint">A {n.vdc} V bus can’t make {n.vll} V AC without clipping the wave. It needs {Math.ceil(n.vll * Math.SQRT2)} V or more.</p></>
            : <><p>Smallest capacitance</p><strong>{show(r.uf)}</strong>
              <dl><div><dt>Ripple current</dt><dd>{si(r.ripple, "A")} RMS</dd></div>{three && <div><dt>Modulation index</dt><dd>{r.M.toFixed(2)}</dd></div>}<div><dt>From our range</dt><dd>{fit.length ? fit.slice(0, 2).map(([k, x]) => <span key={x.label} className="row">{k} × {x.label}</span>) : n.vdc > 800 ? "Ask us for this voltage" : "Better with electrolytics"}</dd></div></dl>
              <p className="hint">{three ? "Now check the ripple current. It often calls for more parts than the capacitance does." : "The bus carries the pulse of single-phase power, so this is far more than a three-phase bridge needs. Electrolytics usually do this job."}</p>
              <Link className="btn" href={`/contact?part=${encodeURIComponent(text)}`}>Ask us to check it</Link></>}
      </div>
    </div>
  );
}
