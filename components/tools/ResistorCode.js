"use client";
import Link from "next/link";
import { useState } from "react";
import { colours, readOhm, toBands, fromBands, ohmText, nearest, E24, E96 } from "@/lib/calc";

const ink = new Set(["White", "Yellow", "Gold", "Silver", "Orange"]);
export default function ResistorCode() {
  const [n, setN] = useState(4), [bands, setBands] = useState({ digits: [4, 7], exp: 2 }), [tol, setTol] = useState(5), [typed, setTyped] = useState("4.7k");
  const ohms = fromBands(bands.digits, bands.exp), series = n === 4 ? E24 : E96, want = readOhm(typed), standard = ohms > 0 && nearest(ohms, series);
  const show = (v) => (v >= 1e6 ? `${+(v / 1e6).toPrecision(4)}M` : v >= 1e3 ? `${+(v / 1e3).toPrecision(4)}k` : String(+v.toPrecision(4)));
  const type = (v) => { setTyped(v); const b = toBands(readOhm(v), n); if (b) setBands(b); };
  const change = (b) => { setBands(b); setTyped(show(fromBands(b.digits, b.exp))); };
  const count = (k) => { const b = toBands(ohms || 10, k); setN(k); if (b) { setBands(b); setTyped(show(fromBands(b.digits, b.exp))); } setTol(k === 4 ? 5 : 1); };
  const digit = colours.filter((c) => c[2] != null), mult = colours.filter((c) => c[3] != null), tols = colours.filter((c) => c[4]);
  const list = [...bands.digits.map((d, i) => ({ k: `d${i}`, l: `Band ${i + 1}`, from: digit, at: digit.findIndex((c) => c[2] === d), set: (c) => change({ ...bands, digits: bands.digits.map((x, j) => (j === i ? c[2] : x)) }), say: (c) => c[2] })),
    { k: "m", l: "Multiplier", from: mult, at: mult.findIndex((c) => c[3] === bands.exp), set: (c) => change({ ...bands, exp: c[3] }), say: (c) => `× ${ohmText(10 ** c[3])}` },
    { k: "t", l: "Tolerance", from: tols, at: tols.findIndex((c) => c[4] === tol), set: (c) => setTol(c[4]), say: (c) => `±${c[4]}%` }];
  const body = n === 4 ? "#e6d2a8" : "#8fbfe0", xs = n === 4 ? [92, 130, 168, 246] : [84, 116, 148, 180, 250];
  return (
    <div className="calc">
      <div>
        <div className="seg" role="group" aria-label="Number of bands">{[4, 5].map((k) => <button key={k} type="button" aria-pressed={n === k} onClick={() => count(k)}>{k} bands</button>)}</div>
        <svg className="resistor" viewBox="0 0 340 120" role="img" aria-label={`Resistor with bands ${list.map((x) => x.from[x.at]?.[0]).join(", ").toLowerCase()}`}>
          <path d="M0 60h340" stroke="#b7c0cf" strokeWidth="7" /><path id="rb" d="M62 24c-16 0-24 14-24 36s8 36 24 36c12 0 14-8 26-8h164c12 0 14 8 26 8 16 0 24-14 24-36s-8-36-24-36c-12 0-14 8-26 8H88c-12 0-14-8-26-8z" fill={body} />
          <clipPath id="rc"><use href="#rb" /></clipPath><g clipPath="url(#rc)">{list.map((x, i) => <rect key={x.k} x={xs[i]} y="0" width={n === 4 ? 17 : 15} height="120" fill={x.from[x.at]?.[1]} />)}<rect y="20" width="340" height="16" fill="#fff" opacity=".28" /><rect y="82" width="340" height="20" fill="#000" opacity=".12" /></g>
        </svg>
        <div className="bands" style={{ "--n": n }}>{list.map((x) => <label key={x.k}><span>{x.l}</span><select value={x.at} onChange={(e) => x.set(x.from[+e.target.value])} style={{ background: x.from[x.at]?.[1], color: ink.has(x.from[x.at]?.[0]) ? "#0a1730" : "#fff" }}>{x.from.map((c, i) => <option key={c[0]} value={i} style={{ background: "#fff", color: "#0a1730" }}>{c[0]} ({x.say(c)})</option>)}</select></label>)}</div>
        <label className="or">Or type the value, in ohms<input value={typed} onChange={(e) => type(e.target.value)} autoComplete="off" placeholder="4.7k" maxLength={12} /></label>
      </div>
      <div className="out" aria-live="polite"><p>Resistance</p><strong>{ohmText(ohms)}</strong>
        <dl><div><dt>Tolerance</dt><dd>±{tol}%</dd></div><div><dt>Lowest</dt><dd>{ohmText(ohms * (1 - tol / 100))}</dd></div><div><dt>Highest</dt><dd>{ohmText(ohms * (1 + tol / 100))}</dd></div>
          <div><dt>{n === 4 ? "E24" : "E96"} standard value</dt><dd>{standard === ohms ? "Yes" : standard ? `Nearest is ${ohmText(standard)}` : "No"}</dd></div></dl>
        {want && toBands(want, n)?.exact === false && <p className="hint">{n === 4 ? `Four bands can’t show ${typed.trim()} exactly. Try five bands.` : `Five bands can’t show ${typed.trim()} exactly, so this is the nearest.`}</p>}
        <Link className="btn" href={tol <= 1 ? "/products/metal" : "/products/carbon"}>{tol <= 1 ? "See metal film resistors" : "See carbon film resistors"}</Link></div>
    </div>
  );
}
