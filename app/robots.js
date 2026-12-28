import { site } from "@/lib/site";
export const dynamic = "force-static";
// The /datasheet print pages carry their own "noindex", which search engines can only see if they may open them.
export default function robots() { return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` }; }
