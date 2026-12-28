import EnquiryForm from "@/components/EnquiryForm";
import { site, waLink, meta } from "@/lib/site";
export const metadata = meta({ absolute: "Lighting enquiry | Aprica Lighting", description: "Send Aprica Lighting your site plan, mounting height and light level for a quotation. Call or WhatsApp +91 97693 54250.", path: "/lighting/enquiry", share: "lighting" });
export default function Page() {
  return <div className="wrap page contact"><div className="side"><h1>Lighting enquiry</h1><p>A site plan, the mounting height and the light level you need are enough for us to start.</p><dl><div><dt>{site.person}</dt><dd><a href={`tel:${site.tel}`}>{site.phone}</a></dd><dd><a href={waLink("Lighting enquiry")}>WhatsApp</a></dd><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div><div><dt>Hours</dt><dd>{site.hours}</dd></div></dl></div><EnquiryForm lighting /></div>;
}
