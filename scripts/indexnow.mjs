// Tells Bing and the other search engines that use IndexNow which addresses to read again. Run it after a change goes live: npm run indexnow
// The key is a text file in public. It proves that the site is ours, so keep the file where it is.
import { readdir } from "node:fs/promises";
const site = "https://www.sjimpexllp.com";
const key = (await readdir(new URL("../public", import.meta.url))).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error("The key file is missing from public.");
if ((await (await fetch(`${site}/${key}.txt`)).text()).trim() !== key) throw new Error("The key is not live yet. Put the change live first.");
const urls = [...(await (await fetch(`${site}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList: urls }) });
console.log(r.ok ? `Sent ${urls.length} addresses.` : `Not accepted: ${r.status} ${await r.text()}`);
