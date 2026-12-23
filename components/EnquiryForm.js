"use client";
import { useEffect, useRef, useState } from "react";
import { site, waLink } from "@/lib/site";
import { lights } from "@/lib/lighting";
import { useEnquiry } from "./Enquiry";

const line = (i) => `${i.name}${i.detail ? `, ${i.detail}` : ""}${i.qty ? `: ${i.qty}` : ""}`;

export default function EnquiryForm({ lighting = false }) {
  const { items, remove, setQty } = useEnquiry();
  const list = lighting ? [] : items;
  const [origin, setOrigin] = useState(site.url);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const form = useRef(null);
  useEffect(() => {
    setOrigin(location.origin);
    const p = new URLSearchParams(location.search), part = p.get("part"), light = p.get("fixture"), est = p.get("estimate");
    const m = form.current?.elements;
    if (part && m.Message) m.Message.value = `Part: ${part}\nQuantity: `;
    if (light && m.Fixture) m.Fixture.value = light;
    if (est && m.Message) m.Message.value = est;
    const back = () => setBusy(false); addEventListener("pageshow", back); return () => removeEventListener("pageshow", back);
  }, []);

  const check = () => {
    const f = form.current.elements;
    if (!f.Name.value.trim()) return ["Enter your name.", f.Name];
    if (!f.Phone.value.trim() && !f.email.value.trim()) return ["Enter a phone number or an email address, so we can reply.", f.Phone];
    if (f.email.value && !f.email.checkValidity()) return ["Check the email address.", f.email];
    if (!lighting && !list.length && !f.Message.value.trim() && !f.attachment.files.length) return ["Add a product, write a message or attach your list.", f.Message];
    if (f.attachment.files[0]?.size > 9.5e6) return ["The file is over 9.5 MB. Send a smaller one, or email it to us.", f.attachment];
    return null;
  };
  const wa = () => {
    const f = form.current.elements, out = [lighting ? "Lighting enquiry" : "Component enquiry", ...list.map((i) => `- ${line(i)}`)];
    if (lighting) for (const k of ["Fixture", "Quantity", "Site"]) if (f[k].value) out.push(`${k}: ${f[k].value}`);
    for (const [k, l] of [["Message", ""], ["Name", "Name: "], ["Company", "Company: "]]) if (f[k].value.trim()) out.push(l + f[k].value.trim());
    window.open(waLink(out.join("\n")), "_blank", "noopener");
  };
  return (
    <form ref={form} className="enq" action={site.form} method="POST" encType="multipart/form-data" noValidate
      onSubmit={(e) => { const bad = check(); if (bad) { e.preventDefault(); setErr(bad[0]); bad[1].focus(); } else { setErr(""); setBusy(true); } }}>
      <input type="hidden" name="_subject" value={lighting ? "Aprica Lighting enquiry" : "Component enquiry from the website"} />
      <input type="hidden" name="_next" value={`${origin}/thank-you`} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="sr" aria-hidden="true" />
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
          <input type="hidden" name="Products" value={list.map(line).join("\n") || "None selected"} />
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
      <label>{lighting ? "Site plan or photo" : "Bill of materials or drawing"}<input type="file" name="attachment" accept=".pdf,.xls,.xlsx,.csv,.doc,.docx,.jpg,.jpeg,.png,.zip,.dwg" /></label>
      <div className="two">
        <label>Name<input name="Name" autoComplete="name" required /></label>
        <label>Company<input name="Company" autoComplete="organization" /></label>
        <label>Phone<input name="Phone" type="tel" autoComplete="tel" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" /></label>
      </div>
      <p className="err" role="alert">{err}</p>
      <div className="acts">
        <button className="btn big" disabled={busy}>{busy ? "Sending" : "Send enquiry"}</button>
        <button type="button" className="btn big ghost" onClick={wa}>Send on WhatsApp</button>
      </div>
      <p className="fine">Files can be up to 9.5 MB. WhatsApp opens with your enquiry typed in, and you attach files there.</p>
    </form>
  );
}
