"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories, dealers } from "@/lib/brands";
import { useEnquiry } from "./Enquiry";
import SearchBox from "./SearchBox";

const light = [["/lighting#range", "Range"], ["/lighting#unimatrix", "UniMatrix"], ["/lighting#savings", "Savings calculator"]];
const aprica = [["dc-link", "DC-link capacitors"], ["ac-film", "AC filter capacitors"], ["x2", "X2 suppression capacitors"], ["fan", "Metallised polypropylene safety film capacitors (for fan regulators)"], ["wire", "Wire-wound resistors"], ["socket", "Round-pin IC sockets"]];
const main = [
  { h: "/products", t: "Products", menu: <ul className="pics6 five">{categories.map((c) => <li key={c.slug}><Link href={`/products?category=${c.slug}`}><span className="tile"><img src={`/images/${c.img}.webp`} alt="" width="150" height="150" loading="lazy" /></span>{c.name}</Link></li>)}</ul> },
  { h: "/dealerships", t: "Dealerships", menu: <ul className="logos7">{dealers.map((b) => <li key={b.slug}><Link href={`/dealerships/${b.slug}`} aria-label={b.name}><img src={`/brands/${b.logo}.webp`} alt="" loading="lazy" /></Link></li>)}</ul> },
  { h: "/aprica-components", t: "Aprica Components", menu: <ul className="pics6">{aprica.map(([s, t]) => <li key={s}><Link href={`/products/${s}`}><span className="tile"><img src={`/images/${s}.webp`} alt="" width="150" height="150" loading="lazy" /></span>{t}</Link></li>)}</ul> },
  { h: "/applications", t: "Applications" }, { h: "/about", t: "About" }, { h: "/contact", t: "Contact" },
];

export default function Header({ lighting = false }) {
  const [open, setOpen] = useState(false), [find, setFind] = useState(false), [menu, setMenu] = useState("");
  const path = usePathname(), { items } = useEnquiry();
  const shut = () => { setOpen(false); setFind(false); setMenu(""); };
  useEffect(shut, [path]);
  useEffect(() => { const esc = (e) => e.key === "Escape" && shut(); addEventListener("keydown", esc); return () => removeEventListener("keydown", esc); }, []);
  useEffect(() => { if (find) document.querySelector(".findbar input")?.focus(); }, [find]);
  const cur = (h) => (path === h || path.startsWith(h + "/") ? "page" : undefined);
  return (
    <header className={`head${open || find || menu ? " busy" : ""}`} onMouseLeave={() => setMenu("")}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap bar">
        {lighting ? <Link href="/lighting" className="logo lockup" aria-label="Aprica Lighting home"><img src="/aprica-white.svg" alt="Aprica" width="116" height="31" /><span>Lighting</span></Link>
          : <Link href="/" className="logo" aria-label="SJ IMPEX LLP home"><img src="/sj-gold-white.svg" alt="SJ IMPEX LLP" width="196" height="33" /></Link>}
        <nav id="nav" className={open ? "open" : ""} aria-label="Main">
          <ul>{lighting ? light.map(([h, t]) => <li key={h}><Link href={h} onClick={shut}>{t}</Link></li>)
            : main.map((m) => <li key={m.h} onMouseEnter={() => matchMedia("(hover:hover)").matches && setMenu(m.menu ? m.h : "")} className={menu === m.h ? "show" : ""}>
              <Link href={m.h} aria-current={cur(m.h)} onClick={shut}>{m.t}</Link>
              {m.menu && <><button type="button" className="more" aria-expanded={menu === m.h} aria-label={`${m.t} menu`} onClick={() => setMenu(menu === m.h ? "" : m.h)}><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
                <div className="mega" onClick={(e) => e.target.closest("a") && shut()}><div className="wrap">{m.menu}</div></div></>}</li>)}</ul>
          <Link className="cross" href={lighting ? "/" : "/lighting"}>{lighting ? "SJ IMPEX components" : "Aprica Lighting"}</Link>
        </nav>
        {!lighting && <button type="button" className="glass" aria-label="Search products" aria-expanded={find} onClick={() => { setFind(!find); setOpen(false); }}><svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true"><path d="M9.5 16a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM14.3 14.3L20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>}
        <Link className="btn" href={lighting ? "/lighting/enquiry" : "/contact"}>Enquiry{!lighting && items.length > 0 && <b className="count">{items.length}</b>}</Link>
        <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => { setOpen(!open); setFind(false); }}>{open ? "Close" : "Menu"}</button>
      </div>
      {find && <div className="findbar"><div className="wrap"><SearchBox examples={["0.1 µF 275 VAC", "10 W wire-wound", "24 pin socket"]} /></div></div>}
    </header>
  );
}
