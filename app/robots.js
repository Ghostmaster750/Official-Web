import { site } from "@/lib/site";
export const dynamic = "force-static";
export default function robots() { return { rules: { userAgent: "*", allow: "/", disallow: "/datasheet/" }, sitemap: `${site.url}/sitemap.xml` }; }
