import { site } from "@/lib/site"; import { products } from "@/lib/products"; import { categories, dealers, imports, sectors } from "@/lib/brands"; import { lights } from "@/lib/lighting"; import { tools, guides } from "@/lib/guides"; import { parts, hrefOf } from "@/lib/parts"; import { codes } from "@/lib/codes"; import { photo } from "@/lib/ld";
export const dynamic = "force-static";
// Change a date when the content of those pages changes. Google stops trusting dates that move when nothing has changed.
const now = "2026-12-30", lit = "2026-12-29";
const share = (name) => `${site.url}/share/${name}.jpg`;
export default function sitemap() {
  const page = (path, images = [], date = now) => ({ url: site.url + (path === "/" ? "" : path), lastModified: date, ...(images.length ? { images: images.map((i) => (i.startsWith("http") ? i : photo(i))) } : {}) });
  const pics = (p) => [...new Set([p.img, ...(p.rows || []).map((r) => r.img).filter(Boolean)])];
  return [
    page("/", [share("home")]), page("/products"), ...categories.map((c) => page(`/products/${c.slug}`, [c.img])), ...products.map((p) => page(`/products/${p.slug}`, pics(p))), ...parts.map((x) => page(hrefOf(x), [x.p.rows[x.at[0]].img || x.p.img])),
    page("/aprica-components"), page("/dealerships"), ...[...dealers, ...imports].map((b) => page(`/dealerships/${b.slug}`)), page("/applications"), ...sectors.map((s) => page(`/applications/${s.slug}`)),
    page("/tools"), ...tools.map((t) => page(`/tools/${t.slug}`)), ...codes.map((c) => page(`/tools/capacitor-code/${c.code}`)), ...guides.map((g) => page(`/guides/${g.slug}`, [g.img])),
    page("/about", ["partners"]), page("/contact"), page("/electronic-components-mumbai"), page("/faqs"),
    page("/lighting", [], lit), ...lights.map((l) => page(`/lighting/${l.slug}`, [], lit)), page("/lighting/enquiry", [], lit), page("/privacy", [], lit),
  ];
}
