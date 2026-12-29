"use client";
import { useEffect, useRef, useState } from "react";
import Drawing from "./Drawing";
import { AddButton } from "./Enquiry";
import Part3D from "./Part3D";
import { itemOf } from "@/lib/products";

// Ratings table for the Aprica range. Picking a row redraws the part and swaps its photo.
export default function Ratings({ product, table }) {
  const { rows, shape, slug } = product;
  const [i, setI] = useState(() => Math.max(0, rows.findIndex((r) => r.d)));
  const [chosen, setChosen] = useState(false); // true once the visitor picks a row, so WhatsApp can name the rating
  const pick = (k) => { setI(k); setChosen(true); };
  const [solid, setSolid] = useState(false), [flat, setFlat] = useState(false), box = useRef(null); // solid = the 3D model instead of the drawing, flat = this browser can’t show it
  useEffect(() => { const go = () => { setSolid(true); box.current.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }); }; addEventListener("show-3d", go); return () => removeEventListener("show-3d", go); }, []);
  useEffect(() => {
    const want = new URLSearchParams(location.search).get("rating");
    const bare = (s) => s.replace(/[\s,]+/g, ""), k = want ? rows.findIndex((r) => bare(r.label) === bare(want)) : -1;
    if (k >= 0) { setI(k); setChosen(true); }
  }, [rows]);
  const r = rows[i];
  return (
    <div className={`ratings${shape ? "" : " plain"}`} data-picked={chosen ? r.label : undefined}>
      {shape && (
        <figure ref={box}>
          {!flat && <div className="seg" role="group" aria-label="How to show the part"><button type="button" aria-pressed={!solid} onClick={() => setSolid(false)}>Drawing</button><button type="button" aria-pressed={solid} onClick={() => setSolid(true)}>3D model</button></div>}
          {solid && !flat ? <Part3D slug={slug} rows={rows} row={r} fail={() => setFlat(true)} /> : <Drawing key={i} shape={shape} d={r.d} label={r.label} />}
          <figcaption><b>{r.label}</b>{!r.d ? "" : solid && !flat ? "Simplified model, in proportion. Drag to turn it." : `Drawn to scale. Dimensions in mm.${flat ? " This browser can’t show the 3D model." : ""}`}</figcaption>
        </figure>
      )}
      <div className="scroll">
        <table>
          <thead><tr>{table.head.map((h) => <th key={h} scope="col">{h}</th>)}<th><span className="sr">Enquire</span></th></tr></thead>
          <tbody>
            {table.rows.map((row, k) => (
              <tr key={k} className={shape && k === i ? "on" : ""} onClick={shape ? () => pick(k) : undefined}>
                {row.map((c, j) => j === 0
                  ? <th key={j} scope="row">{shape ? <button type="button" className="pick" aria-pressed={k === i} onClick={(e) => { e.stopPropagation(); pick(k); }}>{c}</button> : c}</th>
                  : <td key={j} className={c === "On request" ? "soft" : ""}>{c}</td>)}
                <td className="act" onClick={(e) => e.stopPropagation()}>
                  {rows[k].sheet && <a className="pdf" href={`/datasheets/${rows[k].sheet}.pdf`} aria-label={`Datasheet for ${rows[k].label} (PDF)`}>Datasheet</a>}
                  <AddButton label="Add" className="btn tiny" item={itemOf(product, k)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
