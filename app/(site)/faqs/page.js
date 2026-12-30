import Link from "next/link";
import Faq from "@/components/Faq";
import { faq } from "@/lib/faq";
import { products, nameOf } from "@/lib/products";
import { site, waLink, meta } from "@/lib/site";
export const metadata = meta({ title: "Buying electronic components: common questions", description: "How to order from SJ Impex, Mumbai: prices, small quantities, delivery across India, equivalents, datasheets, HSN codes and GST. Short, straight answers.", path: "/faqs", share: "faqs" });
// The questions are in lib/faq.js, under "buying". This address was already in Google from the earlier site, so keep it.
export default function Page() {
  return (
    <div className="wrap page">
      <h1>Questions buyers ask</h1><p className="lead">Prices, quantities, delivery, equivalents and tax. If yours isn’t here, call {site.person} on <a className="nb" href={`tel:${site.tel}`}>{site.phone}</a>.</p>
      <Faq items={faq.buying} title="" />
      <section className="spec"><h2>Questions about a part</h2><p>Each product page answers the questions buyers ask about it.</p>
        <p className="tags">{products.filter((p) => faq[p.slug]).map((p) => <Link key={p.slug} href={`/products/${p.slug}#questions`} prefetch={false}>{nameOf(p)}</Link>)}</p></section>
      <section className="twoask"><div><h2>Ask us directly</h2><p>Send the part, the rating and the quantity. A photo of the old part also works.</p></div><a className="btn big" href={waLink("Hello, I have a question about: ")}>Ask on WhatsApp</a></section>
    </div>
  );
}
