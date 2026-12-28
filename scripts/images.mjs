// Runs before every build. Makes right-sized copies of the photos in public/images and public/brands, in public/i.
// To change a photo, replace the original and keep its file name. Nothing in public/i needs editing.
import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";
import { products } from "../lib/products.js";
import { categories, dealers, imports, sectors } from "../lib/brands.js";
import { tools, guides } from "../lib/guides.js";
import { lights } from "../lib/lighting.js";

const root = fileURLToPath(new URL("..", import.meta.url)), out = path.join(root, "public/i");
const webp = { quality: 80, effort: 5 }, avif = { quality: 52, effort: 4 };
// Wide photos also get a phone crop. The number is the part of the picture to keep, from 0 (left) to 1 (right).
const photos = { "photo-parts": 0.8, "photo-parts-m": 0.5, "photo-board": 0.7, "photo-reel": 0.5, "photo-solar": 0.5, "photo-highbay": 0.78 };

const jobs = [];
const add = (src, name, make) => jobs.push(async () => {
  const to = path.join(out, name), done = await stat(to).catch(() => null);
  if (done && done.mtimeMs > (await stat(src)).mtimeMs) return;
  await make(sharp(src)).toFile(to);
});
const sized = (src, name, widths) => widths.forEach((w) => add(src, `${name}-${w}.webp`, (s) => s.resize({ width: w, withoutEnlargement: true }).webp(webp)));

await mkdir(out, { recursive: true });
for (const f of await readdir(path.join(root, "public/images"))) {
  const name = path.parse(f).name, src = path.join(root, "public/images", f);
  if (!(name in photos)) { sized(src, name, [160, 320, 640, 900]); continue; }
  const { width: w, height: h } = await sharp(src).metadata(), side = Math.min(w, h), crop = { left: Math.round((w - side) * photos[name]), top: Math.round((h - side) / 2), width: side, height: side };
  for (const [ext, opt] of [["avif", avif], ["webp", webp]]) {
    add(src, `${name}-phone.${ext}`, (s) => s.extract(crop).resize({ width: 828, withoutEnlargement: true })[ext](opt));
    for (const width of [1280, 1920]) add(src, `${name}-${width}.${ext}`, (s) => s.resize({ width, withoutEnlargement: true })[ext](opt));
  }
}
for (const f of await readdir(path.join(root, "public/brands"))) sized(path.join(root, "public/brands", f), `logo-${path.parse(f).name}`, [200, 400, 720]);

const started = Date.now(), count = jobs.length;
await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()(); }));
// Link previews: a new page uses the home picture until it has its own in public/share
const share = path.join(root, "public/share"), have = new Set(await readdir(share));
for (const n of [...products, ...categories, ...sectors, ...tools, ...guides].map((x) => x.slug).concat([...dealers, ...imports].map((b) => `brand-${b.slug}`), lights.map((l) => `lighting-${l.slug}`)))
  if (!have.has(`${n}.jpg`)) { console.log(`No share picture for ${n}, using the home one`); await copyFile(path.join(share, "home.jpg"), path.join(share, `${n}.jpg`)); }

console.log(`Images ready: ${count} files in ${((Date.now() - started) / 1000).toFixed(1)} s`);
