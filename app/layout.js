import localFont from "next/font/local";
import "./globals.css";
import { site, meta } from "@/lib/site";
import { EnquiryProvider } from "@/components/Enquiry";

const geist = localFont({ src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", weight: "100 900", variable: "--geist" });
// Only fetched on pages that show a rupee sign
const rupee = localFont({ src: "../node_modules/@fontsource-variable/geist/files/geist-latin-ext-wght-normal.woff2", weight: "100 900", variable: "--rupee", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+20B9" }] });

const home = meta({ title: site.name, description: "Passive electronic components from seven authorised dealerships and the Aprica Components range, from Mumbai.", path: "/" });
export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SJ IMPEX LLP | Passive electronic components, Mumbai", template: "%s | SJ IMPEX LLP" },
  description: home.description, openGraph: { ...home.openGraph, url: undefined }, twitter: { card: "summary_large_image" },
};
export const viewport = { themeColor: "#030b1a" };

const company = {
  "@context": "https://schema.org", "@type": "WholesaleStore", "@id": `${site.url}/#company`, name: site.name, url: site.url, logo: `${site.url}/icon.png`, image: `${site.url}/share/home.jpg`, foundingDate: "2014",
  description: "Electronic components distributor in Mumbai. Authorised dealer for seven Indian manufacturers, and owner of the Aprica brand.",
  email: site.email, telephone: site.tel, brand: { "@type": "Brand", name: "Aprica" }, hasMap: site.map, areaServed: "IN",
  address: { "@type": "PostalAddress", streetAddress: "Shop No. 2 & 3, Ground Floor, Peddar House, Proctor Road, Grant Road East", addressLocality: "Mumbai", addressRegion: "Maharashtra", postalCode: "400007", addressCountry: "IN" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "18:00" },
};
// Turns on animations before the first paint, and off again if the page script never loads.
const motion = `(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion");setTimeout(function(){window.__motion||d.classList.remove("motion")},5000)}})(document.documentElement)`;
export default function Root({ children }) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${rupee.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning><body>
      <script dangerouslySetInnerHTML={{ __html: motion }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(company) }} />
      <EnquiryProvider>{children}</EnquiryProvider>
    </body></html>
  );
}
