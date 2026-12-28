"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories, brands as every, sectors, sectorBy, inline } from "@/lib/brands";
import { search } from "@/lib/search";
import { products } from "@/lib/products";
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
  const { hits, also, fixed } = useMemo(() => {
    const ok = (p) => (!s.category || p.cat === s.category) && (!s.brand || p.brands.includes(s.brand)) && (!s.industry || p.apps.includes(s.industry));
    const r = search(s.q); return { hits: r.hits.filter((h) => ok(h.product)), also: r.also.filter(ok), fixed: r.used !== s.q.toLowerCase().replace(/[µμ]/g, "u") && r.used };
  }, [s]);
  const filtered = Object.values(s).some(Boolean);
  return (
    <>
      <div className="filters">
        <input type="search" aria-label="Search by rating, code or product" placeholder="Rating, code or product" value={s.q} onChange={(e) => set({ q: e.target.value })} />
        <select aria-label="Category" value={s.category} onChange={(e) => set({ category: e.target.value })}><option value="">All categories</option>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
        <select aria-label="Brand" value={s.brand} onChange={(e) => set({ brand: e.target.value })}><option value="">All brands</option>{brands.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}</select>
        <select aria-label="Application" value={s.industry} onChange={(e) => set({ industry: e.target.value })}><option value="">All applications</option>{sectors.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}</select>
      </div>
      <p className="tally" role="status">
        {hits.length} {hits.length === 1 ? "product family" : "product families"}{s.industry && sectorBy[s.industry] ? ` for ${inline(sectorBy[s.industry].name)}` : ""}
        {fixed && <span>Showing results for “{fixed}”</span>}
        {filtered && <button type="button" className="link" onClick={() => set(blank)}>Clear filters</button>}
      </p>
      {hits.length > 0 && <div className="grid">{hits.map(({ product, rows }) => <ProductCard key={product.slug} p={product} rows={rows} />)}</div>}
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
