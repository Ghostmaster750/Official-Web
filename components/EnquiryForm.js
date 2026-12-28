"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site, waLink } from "@/lib/site";
import { lights } from "@/lib/lighting";
import { readBom } from "@/lib/bom";
import { useEnquiry } from "./Enquiry";

const line = (i) => `${i.name}${i.detail ? `, ${i.detail}` : ""}${i.qty ? `: ${i.qty}` : ""}`;
const LONG = 1900; // some email apps cut off links longer than this

export default function EnquiryForm({ lighting = false }) {
  const { items, add, remove, setQty, clear } = useEnquiry();
  const list = lighting ? [] : items;
  const [err, setErr] = useState("");
  const [sent, setSent] = useState("");
  const [long, setLong] = useState(false);
  const [copied, setCopied] = useState(false);
  const [paste, setPaste] = useState("");
  const form = useRef(null);
  useEffect(() => {
    const p = new URLSearchParams(location.search), part = p.get("part"), light = p.get("fixture"), est = p.get("estimate"), about = p.get("about");
    const m = form.current?.elements;
    if (part && m.Message) m.Message.value = `Part: ${part}\nQuantity: `;
    if (about && m.Message) m.Message.value = `${about}\n`;
    if (light && m.Fixture) m.Fixture.value = light;
    if (est && m.Message) m.Message.value = est;
    if (location.hash === "#bom") { const d = form.current?.querySelector(".paste"); if (d) { d.open = true; d.querySelector("textarea").focus({ preventScroll: true }); } }
  }, []);

  const rows = paste.trim() ? readBom(paste) : [], known = rows.filter((r) => r.match).length;
  const addRows = () => {
    add(rows.map((r) => ({ id: `list:${r.name.toLowerCase()}`, name: r.name, qty: r.qty, match: r.match })), `${rows.length} ${rows.length === 1 ? "line" : "lines"} added`);
    setPaste("");
  };
  const check = (wa) => {
    const f = form.current.elements;
    if (!lighting && !list.length && !f.Message.value.trim()) return ["Add a product, paste a list or write a message.", f.Message];
    if (!f.Name.value.trim()) return ["Enter your name.", f.Name];
    if (!wa && !f.Phone.value.trim() && !f.email.value.trim()) return ["Enter a phone number or an email address, so we can reply.", f.Phone];
    if (f.email.value && !f.email.checkValidity()) return ["Check the email address.", f.email];
    return null;
  };
  const text = (part = "all") => {
    const f = form.current.elements, val = (k) => f[k].value.trim(), what = [], who = [];
    what.push(...list.map((i) => `- ${line(i)}`));
    if (lighting) for (const k of ["Fixture", "Quantity", "Site"]) if (val(k)) what.push(`${k}: ${val(k)}`);
    if (val("Message")) what.push(...(what.length ? [""] : []), val("Message"));
    for (const [k, l] of [["Name", "Name"], ["Company", "Company"], ["Phone", "Phone"], ["email", "Email"]]) if (val(k)) who.push(`${l}: ${val(k)}`);
    if (part === "what") return what.join("\n");
    return [lighting ? "Lighting enquiry" : "Component enquiry", "", ...(part === "short" ? [`${list.length} parts. The list is copied, so paste it here:`, ""] : what), "", ...who].join("\n");
  };
  // Opens the visitor's own email app or WhatsApp with everything typed in. No outside form service is involved.
  // A long list would not fit in the link, so it is copied for the visitor to paste.
  const send = async (how) => {
    const bad = check(how === "wa"); if (bad) { setErr(bad[0]); bad[1].focus(); return; }
    const big = encodeURIComponent(text()).length > (how === "wa" ? LONG * 2 : LONG);
    setErr(""); setCopied(false); setSent(how); setLong(big);
    if (big) try { await navigator.clipboard.writeText(text("what")); } catch {}
    const body = text(big ? "short" : "all");
    if (how === "wa") { if (big) window.location.href = waLink(body); else window.open(waLink(body), "_blank", "noopener"); }
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(lighting ? "Aprica Lighting enquiry" : "Component enquiry")}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  };
  const copy = async () => { try { await navigator.clipboard.writeText(text()); setCopied(true); } catch { setErr(`Copying was blocked. Email us at ${site.email}.`); } };
  return (
    <form ref={form} className="enq" noValidate onSubmit={(e) => { e.preventDefault(); send("mail"); }}>
      {!lighting && (
        <fieldset className="basket">
          <legend>Your list</legend>
          {list.length ? (<>
            <ul>{list.map((i) => (
              <li key={i.id}><span><b>{i.name}</b>{i.detail && <small>{i.detail}</small>}{i.match && <small>Looks like our <Link href={`/products/${i.match.slug}`}>{i.match.name}</Link></small>}</span>
                <input aria-label={`Quantity of ${i.name} ${i.detail || ""}`} placeholder="Quantity" value={i.qty} onChange={(e) => setQty(i.id, e.target.value)} />
                <button type="button" className="link" aria-label={`Remove ${i.name} ${i.detail || ""}`} onClick={() => remove(i.id)}>Remove</button></li>
            ))}</ul>
            {list.length > 4 && <button type="button" className="link wipe" onClick={() => confirm(`Remove all ${list.length} lines?`) && clear()}>Remove all</button>}
          </>) : <p>Nothing added yet. Paste a parts list, add parts from the catalogue, or write what you need below.</p>}
          <details className="paste" id="bom">
            <summary>Paste a parts list</summary>
            <label>Copy the rows from Excel or your BOM, one part per line<textarea rows={5} value={paste} onChange={(e) => setPaste(e.target.value)} placeholder={"0.1 µF 275 VAC X2, 500\n10k 1/4 W 5%, 1000\nBC547, 200"} /></label>
            {rows.length > 0 && <p role="status">{rows.length} {rows.length === 1 ? "line" : "lines"} read{known === rows.length ? ", all matched to our catalogue." : known ? `, ${known} matched to our catalogue. We’ll check the rest with our dealerships.` : ". We’ll check them with our dealerships."}</p>}
            <button type="button" className="btn" disabled={!rows.length} onClick={addRows}>Add to list</button>
          </details>
        </fieldset>
      )}
      {lighting && (
        <div className="two">
          <label>Fixture<select name="Fixture" defaultValue=""><option value="">Not sure yet</option>{lights.map((l) => <option key={l.slug}>{l.name}</option>)}<option>Another type</option></select></label>
          <label>Quantity<input name="Quantity" inputMode="numeric" /></label>
          <label className="wide">Site<input name="Site" placeholder="Location, mounting height and area" /></label>
        </div>
      )}
      <label>Message<textarea name="Message" rows={5} placeholder={lighting ? "Light level you need, operating hours, what is installed now" : "Part numbers, ratings, quantities and target date"} /></label>
      <div className="two">
        <label>Name<input name="Name" autoComplete="name" required /></label>
        <label>Company<input name="Company" autoComplete="organization" /></label>
        <label>Phone<input name="Phone" type="tel" autoComplete="tel" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" /></label>
      </div>
      <p className="err" role="alert">{err}</p>
      <div className="acts">
        <button className="btn big">Send by email</button>
        <button type="button" className="btn big ghost" onClick={() => send("wa")}>Send on WhatsApp</button>
      </div>
      <p className="fine">Your email app or WhatsApp opens with the enquiry typed in. {lighting ? "Attach your site plan or photos" : "Attach a drawing or your BOM file"} there, then press send.</p>
      {sent && <p className="after" role="status">{long ? "Your list is long, so we copied it. Paste it into the message before you send it." : sent === "wa" ? "WhatsApp should have opened." : "Your email app should have opened."} If {long ? "nothing opened" : "it didn’t"}, <button type="button" className="link" onClick={copy}>{copied ? "copied" : "copy the enquiry"}</button> and send it to <a href={`mailto:${site.email}`}>{site.email}</a>, or call <a href={`tel:${site.tel}`}>{site.phone}</a>.</p>}
    </form>
  );
}
