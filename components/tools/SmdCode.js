"use client";
import Link from "next/link";
import { useState } from "react";
import { readSmd, smdMarks, readOhm, ohmText, nearest, E24, E96 } from "@/lib/calc";

const how = {
  three: (m) => `Three digits: ${m.digits}, then ${m.exp === 0 ? "no zeros" : m.exp === 1 ? "one zero" : `${m.exp} zeros`}. Usually a ±5% part.`,
  four: (m) => `Four digits: ${m.digits}, then ${m.exp === 0 ? "no zeros" : m.exp === 1 ? "one zero" : `${m.exp} zeros`}. Usually a ±1% part.`,
  e96: (m, t) => `E-96 code: ${t.slice(0, 2)} stands for ${m.digits}, and ${t.slice(2)} for ×${m.exp < 0 ? `1/${10 ** -m.exp}` : (10 ** m.exp).toLocaleString("en-US")}. A ±1% part.`,
  point: () => "R stands for the decimal point.", jumper: () => "A jumper. It works as a piece of wire that a machine can place.",
};
export default function SmdCode() {
  const [t, setT] = useState("103"), clean = t.replace(/\s/g, "").toUpperCase(), mark = readSmd(t), value = !mark && readOhm(t), ohms = mark ? mark.ohms : value, marks = ohms > 0 && smdMarks(ohms);
  const std = ohms > 0 && (nearest(ohms, E24) === ohms ? "E24" : nearest(ohms, E96) === ohms ? "E96" : "");
  return (
    <div className="calc">
      <div className="ask1">
        <label>Marking or value<input value={t} onChange={(e) => setT(e.target.value)} autoComplete="off" autoCapitalize="characters" spellCheck="false" maxLength={12} /></label>
        <p className="eg">Try {["1002", "30E", "5R6", "R22", "4.7k"].map((x, i) => <span key={x}>{i > 0 && ", "}<button type="button" onClick={() => setT(x)}>{x}</button></span>)}</p>
        <svg className="marked" viewBox="0 0 300 170" aria-hidden="true"><rect x="38" y="28" width="224" height="112" rx="4" fill="#e6e8ee" /><rect x="38" y="28" width="40" height="112" rx="4" fill="#b9c0cd" /><rect x="222" y="28" width="40" height="112" rx="4" fill="#b9c0cd" /><rect x="70" y="28" width="160" height="112" fill="#15181f" /><text x="150" y="86" textAnchor="middle" dominantBaseline="central" className="lite" textLength={clean.length > 6 ? 140 : undefined} lengthAdjust="spacingAndGlyphs">{mark ? clean : (marks && (marks.three || marks.four)) || " "}</text></svg>
      </div>
      <div className="out" aria-live="polite">
        {ohms != null && ohms !== false && (mark || value > 0) ? <><p>Resistance</p><strong>{ohmText(ohms)}</strong>
          {mark && <p className="hint">{how[mark.how](mark, clean)}</p>}
          {marks && <dl>
            <div><dt>Three digits</dt><dd>{marks.three || "Not possible"}</dd></div><div><dt>Four digits</dt><dd>{marks.four || "Not possible"}</dd></div><div><dt>E-96 code</dt><dd>{marks.e96 || "Not an E-96 value"}</dd></div>
            <div><dt>Standard value</dt><dd>{std ? `Yes, ${std}` : `Nearest is ${ohmText(nearest(ohms, E96))}`}</dd></div></dl>}
          <Link className="btn" href="/products/smd-resistor">See SMD chip resistors</Link></>
          : <><p>{t.trim() ? "Not a marking we can read" : "Type a marking or a value"}</p><p className="hint">Use a marking such as 103, 1002, 01C or 5R6, or a value such as 4.7k. If the part shows a letter G or H, check the maker’s datasheet, because makers use them differently.</p></>}
      </div>
    </div>
  );
}
