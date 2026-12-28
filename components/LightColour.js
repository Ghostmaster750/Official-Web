"use client";
import { useRef, useState } from "react";
// Changes the light in the photo behind it. The colours are in globals.css, under .nhero[data-k].
const colours = [["2700", "Warm white, for lawns and building exteriors"], ["4000", "Neutral white, for offices and shops"], ["5500", "Daylight, for workshops and detailed work"], ["6500", "Cool white, our standard for roads, yards and factories"]];
export default function LightColour() {
  const [k, setK] = useState("6500"), box = useRef(null);
  const pick = (v) => { setK(v); box.current.closest(".nhero").dataset.k = v; };
  return (
    <div className="kelvin" ref={box}>
      <div className="seg dark" role="group" aria-label="Colour of the light, in kelvin">{colours.map(([v]) => <button key={v} type="button" aria-pressed={k === v} onClick={() => pick(v)}><i className={`k${v}`} aria-hidden="true" />{v} K</button>)}</div>
      <p role="status">{colours.find(([v]) => v === k)[1]}{k === "6500" ? "" : ". Made on request"}.</p>
    </div>
  );
}
