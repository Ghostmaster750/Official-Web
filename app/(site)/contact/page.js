import EnquiryForm from "@/components/EnquiryForm";
import Link from "next/link";
import { site, waLink, meta } from "@/lib/site";
export const metadata = meta({ title: "Contact SJ Impex, Grant Road East, Mumbai", description: "Send SJ Impex your part numbers or paste a parts list for a quotation. Call or WhatsApp +91 97693 54250, or visit us at Grant Road East, Mumbai.", path: "/contact", share: "contact" });
export default function Page() {
  return (
    <div className="wrap page contact">
      <div className="side"><h1>Send an enquiry</h1>
        <p>Give the maker, part number and quantity if you have them. If not, describe the circuit and we’ll suggest a part.</p>
        <dl><div><dt>{site.person}</dt><dd><a href={`tel:${site.tel}`}>{site.phone}</a></dd><dd><a href={waLink()}>WhatsApp</a></dd><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd><dd><a href="/sj-impex.vcf" download>Save to your contacts</a></dd></div>
          <div><dt>Office</dt>{site.address.map((l) => <dd key={l}>{l}</dd>)}<dd><a href={site.map}>Open in Google Maps</a></dd><dd><Link href="/electronic-components-mumbai">How to find us</Link></dd></div>
          <div><dt>Hours</dt><dd>{site.hours}</dd><dd>Closed on some public holidays</dd></div>
          <div><dt>Before you write</dt><dd><Link href="/faqs">Questions buyers ask</Link></dd></div></dl></div>
      <EnquiryForm />
    </div>
  );
}
