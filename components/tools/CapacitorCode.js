"use client";
import Link from "next/link";
import { useState } from "react";
import { readCap, capIn, capText, capCode, capRange } from "@/lib/calc";

export default function CapacitorCode() {
  const [t, setT] = useState("2A104J");
  const m = readCap(t), all = m && capIn(m.pf), code = m && capCode(m.pf), span = m && capRange(m.pf, m.tol);
  return (
    <div className="calc">
      <div className="ask1">
        <label>Marking or value<input value={t} onChange={(e) => setT(e.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck="false" maxLength={18} /></label>
        <p className="eg">Try {["104K", "225K", "4n7", "0.1 µF", "10 KPF"].map((x, i) => <span key={x}>{i > 0 && ", "}<button type="button" onClick={() => setT(x)}>{x}</button></span>)}</p>
        <svg className="marked" viewBox="0 0 300 170" aria-hidden="true"><path d="M110 104v62M190 104v62" stroke="#aeb9cb" strokeWidth="5" strokeLinecap="round" /><rect x="58" y="8" width="184" height="104" rx="26" fill="url(#g)" /><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d082" /><stop offset="1" stopColor="#dda03c" /></linearGradient></defs><text x="150" y="60" textAnchor="middle" dominantBaseline="central" textLength={t.trim().length > 9 ? 160 : undefined} lengthAdjust="spacingAndGlyphs">{t.trim().toUpperCase().replace(/µ|Μ/g, "µ") || " "}</text></svg>
      </div>
      <div className="out" aria-live="polite">
        {m ? <><p>Capacitance</p><strong>{capText(m.pf)}</strong>
          <dl>{Object.entries(all).map(([u, v]) => <div key={u}><dt>In {u}</dt><dd>{v}</dd></div>)}
            <div><dt>Code</dt><dd>{code || "No three-digit code"}</dd></div>
            <div><dt>Tolerance</dt><dd>{!m.tol ? "Not marked" : typeof m.tol === "string" ? `${m.tol} (${m.letter})` : Array.isArray(m.tol) ? `+80%, −20% (${m.letter})` : `±${m.tol}% (${m.letter})`}</dd></div>
            {span && <div><dt>Real value between</dt><dd>{capText(span[0], m.pf)} and {capText(span[1], m.pf)}</dd></div>}
            {m.volts && <div><dt>Rated voltage</dt><dd>{m.volts.toLocaleString("en-IN")} V DC</dd></div>}</dl>
          <Link className="btn" href={`/products?q=${encodeURIComponent(m.pf >= 1e3 ? `${all["µF"]} µF` : `${all.pF} pF`)}`}>Find it in the catalogue</Link></>
          : <><p>{t.trim() ? "Not a marking we can read" : "Type a marking or a value"}</p><p className="hint">Use a code such as 104K, or a value with its unit, such as 0.1 µF. If the part has more printed on it, send us a photo on WhatsApp.</p></>}
      </div>
    </div>
  );
}
