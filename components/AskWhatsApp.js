"use client";
import { waLink } from "@/lib/site";
// Opens WhatsApp with the part already typed in, and the rating too if one was picked from the table.
export default function AskWhatsApp({ name, className = "btn big ghost", children = "Ask on WhatsApp" }) {
  const text = (rating) => `Hello, I would like a quotation for ${name}${rating ? `, ${rating}` : ""}.\nQuantity: `;
  return <a className={className} href={waLink(text())} target="_blank" rel="noopener" onClick={(e) => { const r = document.querySelector("[data-picked]")?.dataset.picked; e.currentTarget.href = waLink(text(r)); }}>{children}</a>;
}
