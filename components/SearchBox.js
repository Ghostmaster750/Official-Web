"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { search } from "@/lib/search";
import { pageOf } from "@/lib/products";
import Img from "./Img";

export default function SearchBox({ examples = [] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const res = useMemo(() => (q.trim() ? search(q) : null), [q]);
  const list = res ? res.hits.slice(0, 5) : [];
  const go = (v) => router.push(`/products?q=${encodeURIComponent(v)}`);
  return (
    <div className="find" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <form role="search" action="/products" onSubmit={(e) => { e.preventDefault(); go(q); }}>
        <label className="sr" htmlFor="q">Search by rating, code or product</label>
        <input id="q" name="q" type="search" autoComplete="off" placeholder="Rating, code or product" value={q} onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); }} />
        <button className="btn navy">Search</button>
      </form>
      {open && res && (
        <div className="sugg">
          {list.map(({ product: p, rows }) => (
            <Link key={p.slug} href={rows.length === 1 ? pageOf(p, p.rows.indexOf(rows[0])) : `/products/${p.slug}`}>
              <Img name={p.img} size={44} width="44" height="44" />
              <span><b>{p.name}</b>{rows.length > 0 && <small>{[...new Set(rows.map((r) => r.label))].slice(0, 3).join("; ")}</small>}</span>
            </Link>
          ))}
          {!list.length && <p>{res.also.length ? "No listed rating matches. We can quote it from our dealerships." : "Nothing listed matches. Send us the part number and we will check."}</p>}
          <Link className="all" href={list.length || res.also.length ? `/products?q=${encodeURIComponent(q)}` : `/contact?part=${encodeURIComponent(q)}`}>{list.length || res.also.length ? "See all results" : "Ask about this part"}</Link>
        </div>
      )}
      {examples.length > 0 && <p className="eg">Try {examples.map((x, i) => <span key={x}>{i > 0 && (i === examples.length - 1 ? " or " : ", ")}<button type="button" onClick={() => go(x)}>{x}</button></span>)}</p>}
    </div>
  );
}
