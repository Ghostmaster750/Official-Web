"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { categories, brands as every, sectors, sectorBy, inline } from "@/lib/brands";
import { search } from "@/lib/search";
import { products } from "@/lib/products";
import Img from "./Img";
import ProductCard from "./ProductCard";

// Only brands with products listed here, so no choice leads to an empty page
const brands = every.filter((b) => products.some((p) => p.brands.includes(b.slug)));
const blank = { q: "", category: "", brand: "", industry: "" };

export default function Catalogue() {
  const [s, setS] = useState(blank);
  useEffect(() => {
    const read = () => { const p = new URLSearchParams(location.search); const known = { category: categories, brand: brands, industry: sectors }; setS(Object.fromEntries(Object.keys(blank).map((k) => { const v = p.get(k) || ""; return [k, !known[k] || known[k].some((x) => x.slug === v) ? v : ""]; }))); };
    read(); addEventListener("popstate", read); return () => removeEventListener("popstate", read);
  }, []);
  const set = (patch) => {
    const n = { ...s, ...patch }; setS(n);
    const p = new URLSearchParams(Object.entries(n).filter(([, v]) => v));
    history.replaceState(null, "", `${location.pathname}${p.size ? `?${p}` : ""}`);
  };
  // Choosing a filter slides the cards to their new places. Typing doesn't, so results keep up with the keys.
  const swap = (patch) => {
    const root = document.documentElement;
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return set(patch);
    root.dataset.swap = ""; document.startViewTransition(() => flushSync(() => set(patch))).finished.finally(() => { delete root.dataset.swap; });
  };
  const { hits, also, fixed } = useMemo(() => {
    const ok = (p) => (!s.category || p.cat === s.category) && (!s.brand || p.brands.includes(s.brand)) && (!s.industry || p.apps.includes(s.industry));
    const r = search(s.q); return { hits: r.hits.filter((h) => ok(h.product)), also: r.also.filter(ok), fixed: r.used !== s.q.toLowerCase().replace(/[µμ]/g, "u") && r.used };
  }, [s]);
  const filtered = Object.values(s).some(Boolean);
  return (
    <>
      <div className="kinds" role="group" aria-label="Category">
        <button type="button" aria-pressed={!s.category} onClick={() => swap({ category: "" })}><span className="tile all" aria-hidden="true">{products.length}</span>All families</button>
        {categories.map((c) => <button key={c.slug} type="button" aria-pressed={s.category === c.slug} onClick={() => swap({ category: s.category === c.slug ? "" : c.slug })}><span className="tile"><Img name={c.img} size={72} width="72" height="72" /></span>{c.name}</button>)}
      </div>
      <div className="filters">
        <input type="search" aria-label="Search by rating, code or product" placeholder="Rating, code or product" value={s.q} onChange={(e) => set({ q: e.target.value })} />
        <select aria-label="Brand" value={s.brand} onChange={(e) => swap({ brand: e.target.value })}><option value="">All brands</option>{brands.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}</select>
        <select aria-label="Application" value={s.industry} onChange={(e) => swap({ industry: e.target.value })}><option value="">All applications</option>{sectors.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}</select>
      </div>
      <p className="tally" role="status">
        {hits.length} {hits.length === 1 ? "product family" : "product families"}{s.industry && sectorBy[s.industry] ? ` for ${inline(sectorBy[s.industry].name)}` : ""}
        {fixed && <span>Showing results for “{fixed}”</span>}
        {filtered && <button type="button" className="link" onClick={() => swap(blank)}>Clear filters</button>}
      </p>
      {hits.length > 0 && <div className="grid sort">{hits.map(({ product, rows }) => <ProductCard key={product.slug} p={product} rows={rows} />)}</div>}
      {also.length > 0 && (
        <section className="also"><h2>{hits.length ? "Also worth asking about" : "We can quote these"}</h2><p>We don’t list every rating for these families. Send us the value and we’ll check it against the manufacturer’s catalogue.</p>
          <div className="grid">{also.map((p) => <ProductCard key={p.slug} p={p} />)}</div></section>
      )}
      {!hits.length && !also.length && (
        <div className="empty"><h2>No match for these filters</h2><p>Our dealerships cover far more than we list here. Send us the part number and quantity, and we’ll check.</p>
          <Link className="btn" href={`/contact${s.q ? `?part=${encodeURIComponent(s.q)}` : ""}`}>Ask about a part</Link></div>
      )}
    </>
  );
}
