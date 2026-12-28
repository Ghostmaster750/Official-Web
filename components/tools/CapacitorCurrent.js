"use client";
import Link from "next/link";
import { useState } from "react";
import { capCurrent, capFromCurrent, reactance, si, tidy } from "@/lib/calc";

const N = ({ l, v, set, ...r }) => <label>{l}<input type="number" min="0" step="any" inputMode="decimal" value={v} onChange={(e) => set(e.target.value)} {...r} /></label>;
export default function CapacitorCurrent() {
  const [mode, setMode] = useState("find"), [c, setC] = useState("2.2"), [v, setV] = useState("230"), [hz, setHz] = useState("50"), [a, setA] = useState("1.3"), [vc, setVc] = useState("440"), [mark, setMark] = useState("10");
  const find = mode === "find", ok = find ? +c > 0 && +v > 0 : +a > 0 && +vc > 0, I = capCurrent(+c, +v, +hz), uf = capFromCurrent(+a, +vc, +hz), off = +mark > 0 ? (uf / +mark - 1) * 100 : null;
  return (
    <div className="calc">
      <div>
        <div className="seg" role="group" aria-label="What do you want to do?"><button type="button" aria-pressed={find} onClick={() => setMode("find")}>Find the current</button><button type="button" aria-pressed={!find} onClick={() => setMode("check")}>Check a capacitor</button></div>
        <div className="fields">
          {find ? <><N l="Capacitance, µF" v={c} set={setC} /><N l="Voltage across it, V AC" v={v} set={setV} /></>
            : <><N l="Measured current, A" v={a} set={setA} /><N l="Measured voltage across it, V AC" v={vc} set={setVc} /><N l="Value on the label, µF" v={mark} set={setMark} /></>}
          <label>Mains frequency<select value={hz} onChange={(e) => setHz(e.target.value)}><option value="50">50 Hz</option><option value="60">60 Hz</option></select></label>
        </div>
      </div>
      <div className="out" aria-live="polite">
        {!ok ? <><p>Fill in the values</p><p className="hint">The answer appears as you type.</p></>
          : find ? <><p>Current</p><strong>{si(I, "A")}</strong><dl><div><dt>Reactance</dt><dd>{si(reactance(+c, +hz), "Ω")}</dd></div><div><dt>Reactive power</dt><dd>{si(I * +v, "VAr")}</dd></div></dl><p className="hint">For a clean sine wave. Harmonics push the current higher.</p></>
            : <><p>Capacitance</p><strong>{tidy(uf, 3)} µF</strong>{off != null && <dl><div><dt>Against the label</dt><dd>{Math.abs(off) < 0.5 ? "The same" : `${tidy(Math.abs(off), 2)}% ${off < 0 ? "lower" : "higher"}`}</dd></div></dl>}
              {off != null && <p className="hint">{off < -10 ? "That is outside ±10%, the widest tolerance usual for a run capacitor. Plan to replace it." : off > 10 ? "That is more than a capacitor normally gains. Check the readings, and that the meter was on one lead only." : "That is within ±10% of the label."}</p>}</>}
        <Link className="btn" href={find ? "/products/ac-film" : "/products/motor-run"}>{find ? "See AC filter capacitors" : "See motor run capacitors"}</Link>
      </div>
    </div>
  );
}
