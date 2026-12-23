import { site } from "@/lib/site"; import { products } from "@/lib/products"; import { dealers, imports } from "@/lib/brands"; import { lights } from "@/lib/lighting";
export const dynamic = "force-static";
export default function sitemap() {
  return ["", "/products", "/dealerships", "/aprica-components", "/applications", "/about", "/contact", "/lighting", "/lighting/enquiry", "/privacy",
    ...products.map((p) => `/products/${p.slug}`), ...[...dealers, ...imports].map((b) => `/dealerships/${b.slug}`), ...lights.map((l) => `/lighting/${l.slug}`)].map((u) => ({ url: site.url + u }));
}
