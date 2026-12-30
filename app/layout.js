import localFont from "next/font/local";
import "./globals.css";
import { site, meta } from "@/lib/site";
import { EnquiryProvider } from "@/components/Enquiry";

// Anek, the brand typeface. The normal width is for reading and headlines, the narrow one for table heads, captions and footers.
const anek = localFont({ src: "./fonts/AnekText.woff2", weight: "400 600", variable: "--anek" });
const narrow = localFont({ src: "./fonts/AnekCondensed.woff2", weight: "400", variable: "--anek-narrow", preload: false });

const home = meta({ title: site.short, description: "Electronic components from seven authorised dealerships and the Aprica Components range, supplied across India from Mumbai.", path: "/" });
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Electronic components distributor in Mumbai | SJ Impex", template: "%s | SJ Impex" },
  description: home.description, openGraph: { ...home.openGraph, url: undefined }, twitter: { card: "summary_large_image" },
};
export const viewport = { themeColor: "#030b1a" };

const company = {
  "@context": "https://schema.org", "@type": "WholesaleStore", "@id": `${site.url}/#company`, name: site.short, legalName: site.name, alternateName: site.name, url: site.url, logo: `${site.url}/icon.png`, image: `${site.url}/share/home.jpg`, foundingDate: "2014",
  description: "Electronic components distributor in Mumbai. Authorised distributor for seven Indian manufacturers, and owner of the Aprica brand.",
  email: site.email, telephone: site.tel, brand: { "@type": "Brand", name: "Aprica" }, hasMap: site.map, areaServed: { "@type": "Country", name: "India" }, geo: { "@type": "GeoCoordinates", latitude: site.geo[0], longitude: site.geo[1] },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: site.tel, email: site.email, areaServed: "IN" },
  employee: [{ "@type": "Person", name: "Sachin Mehta", jobTitle: "Partner" }, { "@type": "Person", name: site.person, jobTitle: "Partner" }],
  knowsAbout: ["Film capacitors", "DC-link capacitors", "X2 suppression capacitors", "Aluminium electrolytic capacitors", "Multilayer ceramic capacitors", "Motor run capacitors", "Wire-wound resistors", "SMD chip resistors", "IC sockets", "Pin headers", "Potentiometers"],
  address: { "@type": "PostalAddress", streetAddress: "Shop No. 2 & 3, Ground Floor, Peddar House, Proctor Road, Grant Road East", addressLocality: "Mumbai", addressRegion: "Maharashtra", postalCode: "400007", addressCountry: "IN" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "18:00" },
};
// Turns on animations before the first paint, and off again if the page script never loads.
const motion = `(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion");setTimeout(function(){window.__motion||d.classList.remove("motion")},5000)}})(document.documentElement)`;
export default function Root({ children }) {
  return (
    <html lang="en-IN" className={`${anek.variable} ${narrow.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning><body>
      <script dangerouslySetInnerHTML={{ __html: motion }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }} />
      <EnquiryProvider>{children}</EnquiryProvider>
    </body></html>
  );
}
