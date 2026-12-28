import Link from "next/link";
import { site } from "@/lib/site";
// Breadcrumb links, with the same trail for search engines. trail = [[name, address], ...], here = this page.
export default function Crumbs({ trail, here }) {
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [...trail, here].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })) };
  return (
    <nav className="crumbs" aria-label="Breadcrumb">{trail.map(([name, path]) => <Link key={path} href={path}>{name}</Link>)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /></nav>
  );
}
