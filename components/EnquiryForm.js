"use client";
import { useEffect, useRef, useState } from "react";
import { site, waLink } from "@/lib/site";
import { lights } from "@/lib/lighting";
import { useEnquiry } from "./Enquiry";

const line = (i) => `${i.name}${i.detail ? `, ${i.detail}` : ""}${i.qty ? `: ${i.qty}` : ""}`;

export default function EnquiryForm({ lighting = false }) {
  const { items, remove, setQty } = useEnquiry();
  const list = lighting ? [] : items;
  const [err, setErr] = useState("");
  const [sent, setSent] = useState("");
  const [copied, setCopied] = useState(false);
  const form = useRef(null);
  useEffect(() => {
    const p = new URLSearchParams(location.search), part = p.get("part"), light = p.get("fixture"), est = p.get("estimate");
    const m = form.current?.elements;
    if (part && m.Message) m.Message.value = `Part: ${part}\nQuantity: `;
    if (light && m.Fixture) m.Fixture.value = light;
    if (est && m.Message) m.Message.value = est;
  }, []);

  const check = (wa) => {
    const f = form.current.elements;
    if (!f.Name.value.trim()) return ["Enter your name.", f.Name];
    if (!wa && !f.Phone.value.trim() && !f.email.value.trim()) return ["Enter a phone number or an email address, so we can reply.", f.Phone];
    if (f.email.value && !f.email.checkValidity()) return ["Check the email address.", f.email];
    if (!lighting && !list.length && !f.Message.value.trim()) return ["Add a product or write a message.", f.Message];
    return null;
  };
  const text = () => {
    const f = form.current.elements, out = [lighting ? "Lighting enquiry" : "Component enquiry", "", ...list.map((i) => `- ${line(i)}`)];
    if (lighting) for (const k of ["Fixture", "Quantity", "Site"]) if (f[k].value) out.push(`${k}: ${f[k].value}`);
    if (f.Message.value.trim()) out.push("", f.Message.value.trim());
    out.push("");
    for (const [k, l] of [["Name", "Name"], ["Company", "Company"], ["Phone", "Phone"], ["email", "Email"]]) if (f[k].value.trim()) out.push(`${l}: ${f[k].value.trim()}`);
    return out.join("\n");
  };
  // Opens the visitor's own email app or WhatsApp with everything typed in. No outside form service is involved.
  const send = (how) => {
    const bad = check(how === "wa"); if (bad) { setErr(bad[0]); bad[1].focus(); return; }
    setErr(""); setCopied(false); setSent(how);
    if (how === "wa") window.open(waLink(text()), "_blank", "noopener");
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(lighting ? "Aprica Lighting enquiry" : "Component enquiry")}&body=${encodeURIComponent(text().replace(/\n/g, "\r\n"))}`;
  };
  const copy = async () => { try { await navigator.clipboard.writeText(text()); setCopied(true); } catch { setErr(`Copying was blocked. Email us at ${site.email}.`); } };
  return (
    <form ref={form} className="enq" noValidate onSubmit={(e) => { e.preventDefault(); send("mail"); }}>
      {!lighting && (
        <fieldset className="basket">
          <legend>Your list</legend>
          {list.length ? (
            <ul>{list.map((i) => (
              <li key={i.id}><span><b>{i.name}</b>{i.detail && <small>{i.detail}</small>}</span>
                <input aria-label={`Quantity of ${i.name} ${i.detail || ""}`} placeholder="Quantity" value={i.qty} onChange={(e) => setQty(i.id, e.target.value)} />
                <button type="button" className="link" aria-label={`Remove ${i.name} ${i.detail || ""}`} onClick={() => remove(i.id)}>Remove</button></li>
            ))}</ul>
          ) : <p>Nothing added yet. Add parts from the catalogue, or write what you need below.</p>}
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
      <p className="fine">Your email app or WhatsApp opens with the enquiry typed in. Attach your {lighting ? "site plan or photos" : "BOM or drawing"} there, then press send.</p>
      {sent && <p className="after" role="status">{sent === "wa" ? "WhatsApp should have opened." : "Your email app should have opened."} If it didn’t, <button type="button" className="link" onClick={copy}>{copied ? "copied" : "copy the enquiry"}</button> and send it to <a href={`mailto:${site.email}`}>{site.email}</a>, or call <a href={`tel:${site.tel}`}>{site.phone}</a>.</p>}
    </form>
  );
}
