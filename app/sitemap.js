import { site } from "@/lib/site"; import { products } from "@/lib/products"; import { categories, dealers, imports, sectors } from "@/lib/brands"; import { lights } from "@/lib/lighting"; import { tools, guides } from "@/lib/guides";
export const dynamic = "force-static";
const updated = "2026-12-29"; // change this when the content changes
export default function sitemap() {
  const at = (base, list) => list.map((x) => `${base}/${x.slug}`);
  return ["/", "/products", ...at("/products", [...categories, ...products]), "/aprica-components", "/dealerships", ...at("/dealerships", [...dealers, ...imports]), "/applications", ...at("/applications", sectors), "/tools", ...at("/tools", tools), ...at("/guides", guides),
    "/about", "/contact", "/lighting", ...at("/lighting", lights), "/lighting/enquiry", "/privacy"].map((u) => ({ url: site.url + (u === "/" ? "" : u), lastModified: updated }));
}
