import Link from "next/link";
import ClearList from "@/components/ClearList";
import { site, waLink } from "@/lib/site";
export const metadata = { title: "Enquiry sent", robots: { index: false } };
export default function Page() {
  return <div className="wrap page short"><ClearList /><h1>Enquiry sent</h1><p className="lead">We’ll reply by phone or email. For anything urgent, call <a href={`tel:${site.tel}`}>{site.phone}</a> or <a href={waLink()}>message us on WhatsApp</a>.</p><div className="acts"><Link className="btn" href="/products">Back to the catalogue</Link></div></div>;
}
