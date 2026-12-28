"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { line, LONG } from "@/lib/enquiry";
import { productBy } from "@/lib/products";
import { waLink } from "@/lib/site";
import Img from "./Img";
// The visitor's list, sliding in from the side so they keep their place on the page. Loaded the first time it is opened.
export default function Drawer({ list, open, shut, remove, setQty }) {
  const box = useRef(null);
  // --bar holds the width of the page’s scrollbar, so the page stays still when the panel hides it
  useEffect(() => { const d = box.current; if (open && !d.open) { const r = document.documentElement; r.style.setProperty("--bar", `${innerWidth - r.clientWidth}px`); d.showModal(); } if (!open && d.open) d.close(); }, [open]);
  const text = ["Hello, I would like a quotation for:", ...list.map((i) => `- ${line(i)}`)].join("\n"), fits = encodeURIComponent(text).length < LONG * 2;
  return (
    <dialog ref={box} className="drawer" aria-labelledby="drawer-h" onClose={shut} onClick={(e) => e.target === box.current && shut()}>
      <div className="inner">
        <div className="dtop"><h2 id="drawer-h">Your enquiry</h2><button type="button" className="x" aria-label="Close" onClick={shut}><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button></div>
        {list.length ? (
          <ul className="lines">{list.map((i) => { const p = productBy[i.id.split(":")[0]] || (i.match && productBy[i.match.slug]); return (
            <li key={i.id}><span className="tile">{p && <Img name={p.img} size={64} width="64" height="64" />}</span>
              <span className="what"><b>{i.name}</b>{i.detail && <small>{i.detail}</small>}<button type="button" className="link" aria-label={`Remove ${i.name} ${i.detail || ""}`} onClick={() => remove(i.id)}>Remove</button></span>
              <input aria-label={`Quantity of ${i.name} ${i.detail || ""}`} placeholder="Quantity" value={i.qty} onChange={(e) => setQty(i.id, e.target.value)} /></li>); })}</ul>
        ) : <p className="none">Your list is empty. Add parts from the <Link href="/products" onClick={shut}>catalogue</Link>, or <Link href="/contact#bom" onClick={shut}>paste a parts list</Link>.</p>}
        {list.length > 0 && <div className="dend">
          <Link className="btn big" href="/contact" onClick={shut}>Add your details and send</Link>
          {fits && <a className="btn big ghost" href={waLink(text)} target="_blank" rel="noopener">Send the list on WhatsApp</a>}
        </div>}
      </div>
    </dialog>
  );
}
