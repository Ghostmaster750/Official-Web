"use client";
import Link from "next/link";
import { useState } from "react";
import { circuits } from "@/lib/circuits";
import { sectors, inline } from "@/lib/brands";
import Img from "./Img";
import Scope from "./Scope";
import { scopes } from "@/lib/scopes";
import { productBy } from "@/lib/products";

const W = { b: 150, bp: 150, s: 96, r: 128 }, GAP = 26, A = 74, B = 206;
const isRes = (p) => ["wire", "preset", "fusible"].includes(p);
const Sym = ({ part, s }) => { // drawn around 0,0. s = across the line
  const g = isRes(part) ? <path d="M-24 0h6l3-9 6 18 6-18 6 18 6-18 6 18 3-9h6" transform="scale(1)" /> : part === "tvs" ? <path d="M-24 0h13M11 0h13M-11-10v20L0 0zM11-10v20L0 0zM-5-14l5 4v20l5 4" /> : <path d="M-24 0h19M24 0H5M-5-15v30M5-15v30" />;
  return <g transform={s ? "rotate(90)" : undefined}>{g}</g>;
};
// `only` shows one kind of equipment, without the choice of the others
export default function Circuit({ start = "solar", only = false }) {
  const [sec, setSec] = useState(start);
  const chain = circuits[sec], first = chain.findIndex((c) => c.p);
  const [at, setAt] = useState(first);
  const choose = (s) => { setSec(s); setAt(circuits[s].findIndex((c) => c.p)); };
  let x = 6; const items = chain.map((c, i) => { const it = { ...c, i, x, w: W[c.k] }; x += W[c.k] + GAP; return it; });
  const total = x - GAP + 6, cur = chain[at], p = productBy[cur.p], info = sectors.find((s) => s.slug === sec);
  const act = (i) => ({ role: "button", tabIndex: 0, "aria-pressed": i === at, "aria-label": `${chain[i].t ? `${chain[i].t}: ` : ""}${productBy[chain[i].p].name}`, onClick: () => setAt(i), onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setAt(i); } } });
  return (
    <div className="circuit">
      {!only && <div className="tabs" role="group" aria-label="Choose equipment">{sectors.map((s) => <button key={s.slug} type="button" aria-pressed={s.slug === sec} onClick={() => choose(s.slug)}>{s.name}</button>)}</div>}
      <div className="board" key={sec}>
        <div className="scroll"><svg viewBox={`0 0 ${total} 262`} style={{ minWidth: Math.min(total, 860) }} role="group" aria-label={`${info.name}: simplified power path`}>
          <path className="rail" d={`M80 ${A}H${total - 80}M80 ${B}H${total - 80}`} /><path className="flow" d={`M80 ${A}H${total - 80}`} /><path className="flow back" d={`M80 ${B}H${total - 80}`} />
          {items.map((c) => c.k === "b" || c.k === "bp" ? (
            <g key={c.i} className={c.p ? "part stage" : "stage"} {...(c.p ? act(c.i) : {})}><rect x={c.x} y={A - 34} width={c.w} height={B - A + 68} rx="8" />
              <text x={c.x + c.w / 2} y={(A + B) / 2 + (c.t.includes(" ") ? -6 : 6)} textAnchor="middle">{(c.t.includes(" ") ? [c.t.split(" ").slice(0, -1).join(" "), c.t.split(" ").at(-1)] : [c.t]).map((l, k) => <tspan key={k} x={c.x + c.w / 2} dy={k ? 23 : 0}>{l} </tspan>)}</text></g>
          ) : (
            <g key={c.i} className="part" {...act(c.i)} transform={`translate(${c.x + c.w / 2} ${c.k === "s" ? (A + B) / 2 : A})`}>
              {c.k === "s" ? <path className="wire" d={`M0 ${A - (A + B) / 2}V${B - (A + B) / 2}`} /> : null}
              <circle className="halo" r="40" /><circle r="34" /><Sym part={c.p} s={c.k === "s"} /></g>
          ))}
        </svg></div>
        <div className={`picked${scopes[cur.p] ? "" : " noscope"}`} key={at}>
          <span className="tile"><Img name={p.img} size={200} width="220" height="220" /></span>
          <div><h3>{p.name}</h3><p>{cur.why}</p><p className="links"><Link href={`/products/${p.slug}`}>See the part</Link>{!only && <Link href={`/applications/${sec}`}>All parts for {inline(info.name)}</Link>}</p></div>
          {scopes[cur.p] && <Scope slug={cur.p} compact />}
        </div>
      </div>
      <p className="fine">Simplified diagrams. Select a gold symbol to see the part.</p>
    </div>
  );
}
