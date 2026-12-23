import "@fontsource-variable/geist";
import "./globals.css";
import { site } from "@/lib/site";
import { EnquiryProvider } from "@/components/Enquiry";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SJ IMPEX LLP | Passive electronic components, Mumbai", template: "%s | SJ IMPEX LLP" },
  description: "Authorised distributor for Keltron, Desai (DEC), Elcon, GPEL, Kusum, Thakor and Jimcap, with its own Aprica Components range. Capacitors, resistors, IC sockets and more, from Mumbai.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};
export const viewport = { themeColor: "#030b1a" };

const org = {
  "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/icon.png`, foundingDate: "2014",
  email: site.email, telephone: site.tel, brand: { "@type": "Brand", name: "Aprica" },
  address: { "@type": "PostalAddress", streetAddress: "Shop No. 2 & 3, Ground Floor, Peddar House, Proctor Road, Grant Road East", addressLocality: "Mumbai", postalCode: "400007", addressCountry: "IN" },
};
// Turns on animations before the first paint, and off again if the page script never loads.
const motion = `(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion");setTimeout(function(){window.__motion||d.classList.remove("motion")},5000)}})(document.documentElement)`;
export default function Root({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" suppressHydrationWarning><body>
      <script dangerouslySetInnerHTML={{ __html: motion }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <EnquiryProvider>{children}</EnquiryProvider>
    </body></html>
  );
}
