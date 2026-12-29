"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { categories, dealers } from "@/lib/brands";
import { site, waLink } from "@/lib/site";
import { useEnquiry } from "./Enquiry";
import Img from "./Img";
import SearchBox from "./SearchBox";

const light = [["/lighting#range", "Range"], ["/lighting#unimatrix", "UniMatrix"], ["/lighting#savings", "Savings calculator"]];
const aprica = [["dc-link", "DC-link capacitors"], ["ac-film", "AC filter capacitors"], ["x2", "X2 suppression capacitors"], ["fan", "Metallised polypropylene safety film capacitors (for fan regulators)"], ["wire", "Wire-wound resistors"], ["smd-resistor", "SMD chip resistors"], ["chip", "SMD ceramic capacitors"], ["socket", "Round-pin IC sockets"]];
// Menu pictures load once someone reaches for the header, not on every page view.
const tiles = (list, warm) => list.map(([href, name, img]) => <li key={href}><Link href={href} prefetch={false}><span className="tile">{warm && <Img name={img} size={150} width="150" height="150" />}</span>{name}</Link></li>);
const main = [
  { h: "/products", t: "Products", menu: (warm) => <ul className="pics6 five">{tiles(categories.map((c) => [`/products/${c.slug}`, c.name, c.img]), warm)}</ul> },
  { h: "/dealerships", t: "Dealerships", menu: (warm) => <ul className="logos7">{dealers.map((b) => <li key={b.slug}><Link href={`/dealerships/${b.slug}`} prefetch={false} aria-label={b.name}>{warm && <Img name={`logo-${b.logo}`} size={164} />}</Link></li>)}</ul> },
  { h: "/aprica-components", t: "Aprica Components", menu: (warm) => <ul className="pics6 eight">{tiles(aprica.map(([s, t]) => [`/products/${s}`, t, s]), warm)}</ul> },
  { h: "/applications", t: "Applications" }, { h: "/tools", t: "Tools", also: "/guides" }, { h: "/about", t: "About" }, { h: "/contact", t: "Contact", phone: true }, // the Enquiry button covers Contact on wide screens
];

export default function Header({ lighting = false }) {
  const [open, setOpen] = useState(false), [find, setFind] = useState(false), [menu, setMenu] = useState(""), [warm, setWarm] = useState(false);
  const path = usePathname(), { items, show } = useEnquiry(), form = lighting ? "/lighting/enquiry" : "/contact";
  const shut = () => { setOpen(false); setFind(false); setMenu(""); };
  useEffect(shut, [path]);
  useEffect(() => { const esc = (e) => e.key === "Escape" && shut(); addEventListener("keydown", esc); return () => removeEventListener("keydown", esc); }, []);
  useEffect(() => { if (find) document.querySelector(".findbar input")?.focus(); }, [find]);
  const on = (h) => path === h || path.startsWith(h + "/");
  // With parts on the list, Enquiry opens the list beside the page. Otherwise it goes to the form.
  const many = !lighting && items.length > 0, list = (e) => { if (!many || path === form || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); shut(); show(); };
  // On a product page, the WhatsApp message names the product
  const chat = (e) => { const part = /^\/(products|lighting)\/./.test(path) && document.querySelector("h1")?.textContent; e.currentTarget.href = waLink(part ? `Hello, I would like a quotation for ${lighting ? "Aprica " : ""}${part}.` : "Hello, I have an enquiry."); };
  return (
    <>
      <header className={`head${open || find || menu ? " busy" : ""}`} onMouseLeave={() => setMenu("")} onPointerEnter={() => setWarm(true)} onFocus={() => setWarm(true)}>
        <a className="skip" href="#main">Skip to content</a>
        <div className="wrap bar">
          {lighting ? <Link href="/lighting" className="logo" aria-label="Aprica Lighting home"><img className="side" src="/aprica-lighting-white.svg" alt="Aprica Lighting" width="212" height="28" /><img className="stack" src="/aprica-lighting-stacked-white.svg" alt="Aprica Lighting" width="112" height="34" /></Link>
            : <Link href="/" className="logo" aria-label="SJ Impex home"><img src="/sj-gold-white.svg" alt="SJ Impex LLP" width="196" height="33" /></Link>}
          <nav id="nav" className={open ? "open" : ""} aria-label="Main">
            <ul>{lighting ? light.map(([h, t]) => <li key={h}><Link href={h} onClick={shut}>{t}</Link></li>)
              : main.map((m) => <li key={m.h} onMouseEnter={() => matchMedia("(hover:hover)").matches && setMenu(m.menu ? m.h : "")} className={`${menu === m.h ? "show" : ""}${m.phone ? " phone" : ""}`}>
                <Link href={m.h} aria-current={on(m.h) || (m.also && on(m.also)) ? "page" : undefined} onClick={shut}>{m.t}</Link>
                {m.menu && <><button type="button" className="more" aria-expanded={menu === m.h} aria-label={`${m.t} menu`} onClick={() => setMenu(menu === m.h ? "" : m.h)}><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
                  <div className="mega" onClick={(e) => e.target.closest("a") && shut()}><div className="wrap">{m.menu(warm)}</div></div></>}</li>)}</ul>
            <Link className="cross" href={lighting ? "/" : "/lighting"}>{lighting ? "SJ Impex components" : "Aprica Lighting"}</Link>
          </nav>
          {!lighting && <button type="button" className="glass" aria-label="Search products" aria-expanded={find} onClick={() => { setFind(!find); setOpen(false); }}><svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true"><path d="M9.5 16a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM14.3 14.3L20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>}
          <Link className="btn line" href={form} onClick={list}>Enquiry{many && <b className="count" key={items.length}>{items.length}</b>}</Link>
          <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => { setOpen(!open); setFind(false); }}>{open ? "Close" : "Menu"}</button>
        </div>
        {find && <div className="findbar"><div className="wrap"><SearchBox examples={["0.1 µF 275 V AC", "10 W wire-wound", "24 pin socket"]} /></div></div>}
      </header>
      {path !== form && <nav className="quick" aria-label="Contact">
        <a href={`tel:${site.tel}`}>Call</a><a href={waLink()} onClick={chat} target="_blank" rel="noopener">WhatsApp</a><Link href={form} onClick={list}>Enquiry{many && <b className="count" key={items.length}>{items.length}</b>}</Link>
      </nav>}
    </>
  );
}
