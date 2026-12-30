import { site } from "./site.js";
// Builders for the facts given to search engines (JSON-LD)
const abs = (p) => (p.startsWith("http") ? p : site.url + p);
export const photo = (name) => `${site.url}/i/${name}-640.webp`;
export const company = { "@id": `${site.url}/#company` };
// A list of pages, in order: rows = [[name, address], ...]
export const listLd = (name, rows) => ({ "@type": "ItemList", name, numberOfItems: rows.length, itemListElement: rows.map(([n, href], i) => ({ "@type": "ListItem", position: i + 1, name: n, url: abs(href) })) });
// One Aprica part. ProductModel is the type for a datasheet. "Product" is left out on purpose: Google wants a price or a review with it, and we show neither.
export const partLd = ({ name, desc, path, img, category, facts, also, family }) => ({
  "@type": "ProductModel", "@id": `${abs(path)}#part`, name: `Aprica ${name}`, ...(also?.length ? { alternateName: also } : {}), description: desc, url: abs(path), image: photo(img), category,
  brand: { "@type": "Brand", name: "Aprica" }, additionalProperty: facts.map(([k, v]) => ({ "@type": "PropertyValue", name: k, value: String(v) })),
  ...(family ? { isVariantOf: { "@type": "ProductModel", name: family[0], url: abs(family[1]) } } : {}),
});
