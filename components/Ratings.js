"use client";
import { useEffect, useState } from "react";
import Drawing from "./Drawing";
import { AddButton } from "./Enquiry";

// Ratings table for the Aprica range. Picking a row redraws the part and swaps its photo.
export default function Ratings({ product, table }) {
  const { rows, shape, slug, name } = product;
  const [i, setI] = useState(() => Math.max(0, rows.findIndex((r) => r.d)));
  const [chosen, setChosen] = useState(false); // true once the visitor picks a row, so WhatsApp can name the rating
  const pick = (k) => { setI(k); setChosen(true); };
  useEffect(() => {
    const want = new URLSearchParams(location.search).get("rating");
    const k = want ? rows.findIndex((r) => r.label === want) : -1;
    if (k >= 0) { setI(k); setChosen(true); }
  }, [rows]);
  const r = rows[i];
  return (
    <div className={`ratings${shape ? "" : " plain"}`} data-picked={chosen ? r.label : undefined}>
      {shape && (
        <figure>
          <Drawing key={i} shape={shape} d={r.d} label={r.label} />
          <figcaption><b>{r.label}</b>{r.d ? "Drawn to scale. Dimensions in mm." : ""}</figcaption>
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
                  <AddButton label="Add" className="btn tiny" item={{ id: `${slug}:${k}`, name: `Aprica ${name}`, detail: rows[k].d?.P && shape !== "axial" ? `${rows[k].label}, pitch ${rows[k].d.P} mm` : rows[k].label }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
