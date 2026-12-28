"use client";
import { useEffect, useState } from "react";
import { AddButton } from "./Enquiry";
// A slim bar that follows the reader down a product page. links = [[id, label], ...]
export default function SubNav({ name, links, item }) {
  const [on, setOn] = useState(false), [at, setAt] = useState("");
  useEffect(() => {
    const past = new IntersectionObserver(([e]) => setOn(!e.isIntersecting && e.boundingClientRect.top < 80), { rootMargin: "-72px 0px 0px" }), here = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(e.target.id)), { rootMargin: "-32% 0px -60%" });
    past.observe(document.querySelector(".intro .acts")); links.forEach(([id]) => here.observe(document.getElementById(id)));
    return () => { past.disconnect(); here.disconnect(); };
  }, [links]);
  return (
    <nav className={`subnav${on ? " on" : ""}`} aria-label="On this page" inert={!on}><div className="wrap">
      <b>{name}</b><ul>{links.map(([id, t]) => <li key={id}><a href={`#${id}`} aria-current={at === id ? "true" : undefined}>{t}</a></li>)}</ul>
      <AddButton className="btn small" item={item} />
    </div></nav>
  );
}
