import EnquiryForm from "@/components/EnquiryForm";
import { site, waLink } from "@/lib/site";
export const metadata = { title: "Contact and enquiries", description: "Send SJ IMPEX your part numbers or bill of materials for a quotation. Call or WhatsApp +91 97693 54250.", alternates: { canonical: "/contact" } };
export default function Page() {
  return (
    <div className="wrap page contact">
      <div className="side"><h1>Send an enquiry</h1>
        <p>Give the maker, part number and quantity if you have them. If not, describe the circuit and we’ll suggest a part.</p>
        <dl><div><dt>{site.person}</dt><dd><a href={`tel:${site.tel}`}>{site.phone}</a></dd><dd><a href={waLink()}>WhatsApp</a></dd><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Office</dt>{site.address.map((l) => <dd key={l}>{l}</dd>)}<dd><a href={site.map}>Open in Google Maps</a></dd></div>
          <div><dt>Hours</dt><dd>{site.hours}</dd><dd>Closed on some public holidays</dd></div></dl></div>
      <EnquiryForm />
    </div>
  );
}
