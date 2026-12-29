"use client";
import { useEffect } from "react";
// Reveals, scroll-linked effects and count-ups for the current page. Elements opt in with data attributes:
// data-r (reveal once), data-scrub (gets --p from 0 to 1 while crossing the screen), data-count (counts up to its number).
export default function Motion() {
  useEffect(() => {
    window.__motion = true;
    // The page someone arrives on is marked, so only the pages they move to after it fade in
    if (!("nav" in document.documentElement.dataset)) { document.querySelector(".enter")?.setAttribute("data-first", ""); document.documentElement.dataset.nav = ""; }
    const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add("in");
      const n = +e.target.dataset.count; if (!n || calm) return;
      const t0 = performance.now(), from = n > 1000 ? n - 30 : 0;
      const step = (t) => { const k = Math.min(1, (t - t0) / 1300), v = 1 - (1 - k) ** 4; e.target.firstChild.nodeValue = Math.round(from + (n - from) * v); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
    document.querySelectorAll("[data-r],[data-count]").forEach((el) => io.observe(el));
    const scrub = [...document.querySelectorAll("[data-scrub]")];
    let f = 0;
    const run = () => {
      f = 0; const vh = innerHeight; root.toggleAttribute("data-scrolled", scrollY > 24);
      for (const el of scrub) {
        const b = el.getBoundingClientRect(); if (b.bottom < -200 || b.top > vh + 200) continue;
        const p = el.dataset.scrub === "pin" ? -b.top / Math.max(1, b.height - vh) : el.dataset.scrub === "top" ? -b.top / b.height : (vh * 0.92 - b.top) / (vh * 0.55 + b.height * 0.5);
        el.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(4));
      }
    };
    const on = () => { f ||= requestAnimationFrame(run); };
    run(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { io.disconnect(); cancelAnimationFrame(f); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  return null;
}
