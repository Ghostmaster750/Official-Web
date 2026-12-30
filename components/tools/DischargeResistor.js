"use client";
import Link from "next/link";
import { useState } from "react";
import { bleed, ohmText, si, tidy } from "@/lib/calc";

const start = { ac: { c: "0.68", v: "264", to: "34", s: "1" }, dc: { c: "75", v: "700", to: "60", s: "60" } };
export default function DischargeResistor() {
  const [on, setOn] = useState("ac"), [x, setX] = useState(start.ac);
  const ac = on === "ac", peak = ac ? +x.v * Math.SQRT2 : +x.v, ok = +x.c > 0 && +x.s > 0 && +x.to > 0 && peak > +x.to;
  const r = ok && bleed({ uf: +x.c, v: +x.v, ac, to: +x.to, s: +x.s }), film = r?.rating?.[1] <= 3;
  const N = (k, l) => <label key={k}>{l}<input type="number" min="0" step="any" inputMode="decimal" value={x[k]} onChange={(e) => setX({ ...x, [k]: e.target.value })} /></label>;
  return (
    <div className="calc">
      <div>
        <div className="seg" role="group" aria-label="Where is the capacitor?">{[["ac", "Across the mains"], ["dc", "On a DC bus"]].map(([k, l]) => <button key={k} type="button" aria-pressed={on === k} onClick={() => { setOn(k); setX(start[k]); }}>{l}</button>)}</div>
        <div className="fields">{N("c", "Capacitance, µF")}{N("v", ac ? "Highest mains voltage, V AC" : "Highest bus voltage, V DC")}{N("to", "Safe voltage, V")}{N("s", "Time allowed, seconds")}</div>
      </div>
      <div className="out" aria-live="polite">
        {r ? <><p>Largest resistance that works</p><strong>{ohmText(+r.max.toPrecision(3))}</strong>
          <dl>{ac && <div><dt>Voltage at the mains peak</dt><dd>{Math.round(peak)} V</dd></div>}<div><dt>Standard value to use</dt><dd>{r.n > 1 ? `${r.n} × ${ohmText(r.each)} in series` : ohmText(r.each)}</dd></div><div><dt>Time that takes</dt><dd>{tidy(r.time, 3)} s</dd></div><div><dt>Power used all the time</dt><dd>{si(r.loss, "W")}</dd></div><div><dt>Rating{r.n > 1 ? " of each" : ""}</dt><dd>{r.rating ? r.rating[0] : "Over 20 W"}</dd></div></dl>
          <p className="hint">{r.loss > 10 ? "That is a lot of heat to lose all the time. A resistor that switches in only when the power goes off may suit you better." : r.n > 1 ? "Resistors in series share the voltage, so none of them sees more than about 250 V." : "Check the resistor’s own voltage rating as well as its power."}</p>
          <Link className="btn" href={film ? `/products/carbon?rating=${encodeURIComponent(r.rating[0])}` : r.rating ? `/products/wire/${r.rating[1]}w` : "/products/wire"}>{film ? "See carbon film resistors" : "See wire-wound resistors"}</Link></>
          : <><p>Check the values</p><p className="hint">The safe voltage has to be lower than the starting voltage{ac && peak ? `, which peaks at ${Math.round(peak)} V` : ""}.</p></>}
      </div>
    </div>
  );
}
