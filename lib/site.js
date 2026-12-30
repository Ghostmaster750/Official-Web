// Company details. Change them here and the whole site follows.
export const site = {
  url: "https://www.sjimpexllp.com",
  name: "SJ Impex LLP", // the registered name, for legal lines and labels
  short: "SJ Impex", // in a sentence
  person: "Dev Mehta",
  phone: "+91 97693 54250",
  tel: "+919769354250",
  whatsapp: "919769354250",
  email: "dev@sjimpexllp.com",
  address: ["Shop No. 2 & 3, Ground Floor, Peddar House", "Proctor Road, Grant Road East", "Mumbai 400007, India"],
  hours: "Monday to Saturday, 10 am to 6 pm",
  geo: [18.96155, 72.81556], // where the pin sits on Google Maps
  // Opens the company's own listing in Google Maps
  map: "https://www.google.com/maps/search/?api=1&query=SJ+Impex+LLP+Peddar+House+Grant+Road+East+Mumbai&query_place_id=ChIJbWlqYVzP5zsRhGGFN2LNOO0",
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// Title, description, address and share picture for a page. Share pictures are in public/share.
export function meta({ title, absolute, description, path, share = "home" }) {
  const t = absolute || title;
  return {
    title: absolute ? { absolute } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.short, locale: "en_IN", url: path, title: t, description, images: [{ url: `/share/${share}.jpg`, width: 1200, height: 630, alt: t }] },
  };
}
