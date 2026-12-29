"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Img from "./Img";

const steps = [
  { h: "Inside our 75 µF capacitor", p: "Scroll to take one apart. This is our DC-link part, rated 700 V DC and modelled at its real proportions." },
  { h: "A case that resists flame", p: "The PBT case and epoxy fill use UL94 V‑0 grade materials. Together they seal the winding and keep the body rigid on the board." },
  { h: "Film that heals itself", p: "Inside is a winding of metallised polypropylene. If a weak spot breaks down, the thin metal around it clears and the capacitor keeps working." },
  { h: "Four leads, firmly planted", p: "Tinned copper leads, 1.2 mm thick, on a 52.5 by 20.3 mm pattern. Four contact points share the current and support the weight." },
  { h: "57.5 × 35 × 50 mm", p: "Rated from −40 to +85 °C, with a dissipation factor of 0.0020 or less at 1 kHz.", end: true },
];
const clamp = (x) => Math.max(0, Math.min(1, x)), ease = (x) => x * x * (3 - 2 * x), span = (p, a, b) => ease(clamp((p - a) / (b - a)));

async function scene(canvas, T, RoundedBoxGeometry, RoomEnvironment) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  const s = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 1, 60);
  const pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 0.42;
  const light = (c, i, x, y, z) => { const l = new T.DirectionalLight(c, i); l.position.set(x, y, z); s.add(l); };
  light("#ffffff", 1.5, 3, 7, 8); light("#3f7dff", 4, -9, 3, -4); light("#ffc261", 1.5, 9, -1, -3);
  const g = new T.Group(); s.add(g);
  // 1 unit = 10 mm
  const L = 5.75, H = 5, D = 3.5, std = (o) => new T.MeshPhysicalMaterial(o);
  const caseM = std({ color: "#39455a", roughness: 0.5, metalness: 0.05, clearcoat: 0.35, clearcoatRoughness: 0.5, transparent: true });
  const box = new T.Group(); const shell = new T.Mesh(new RoundedBoxGeometry(L, H, D, 5, 0.16), caseM); box.add(shell);
  const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512; const c = cv.getContext("2d");
  c.fillStyle = "#e3e6ea"; c.font = "112px Georgia, 'Times New Roman', serif"; c.fillText("Aprica", 60, 210); c.fillText("MPP", 720, 210); c.fillText("75MFD/700VDC", 60, 370, 900);
  const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const markM = new T.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.7, depthWrite: false });
  const mark = new T.Mesh(new T.PlaneGeometry(4.6, 2.3), markM); mark.position.set(0, 0.1, D / 2 + 0.006); box.add(mark);
  const edge = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(L, H, D)), new T.LineBasicMaterial({ color: "#f3c266", transparent: true, opacity: 0 })); box.add(edge); g.add(box);
  const stadium = (w, h) => { const sh = new T.Shape(), q = w / 2, y = h / 2 - q; sh.moveTo(-q, -y); sh.lineTo(-q, y); sh.absarc(0, y, q, Math.PI, 0, true); sh.lineTo(q, -y); sh.absarc(0, -y, q, 0, Math.PI, true); return sh; };
  const ex = (w, h, d, bevel = 0) => { const e = new T.ExtrudeGeometry(stadium(w, h), { depth: d, bevelEnabled: !!bevel, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 40 }); e.translate(0, 0, -d / 2); e.rotateY(Math.PI / 2); return e; };
  const film = new T.Group(); g.add(film);
  const W = 4.55, fw = 2.65, fh = 3.9;
  film.add(new T.Mesh(ex(fw, fh, W), std({ color: "#dfe5f0", metalness: 0.92, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.15 })));
  const ringM = new T.LineBasicMaterial({ color: "#c08a35", transparent: true, opacity: 0.9 });
  for (const sx of [-1, 1]) for (let k = 0; k < 15; k++) { const w = fw - 0.08 - k * 0.168, pts = stadium(w, fh - 0.08 - k * 0.168).getPoints(30); const ln = new T.LineLoop(new T.BufferGeometry().setFromPoints(pts.map((v) => new T.Vector3(sx * (W / 2 + 0.012), v.y, v.x))), ringM); film.add(ln); }
  const sprayM = std({ color: "#b98f45", metalness: 0.85, roughness: 0.55 });
  const sprays = [-1, 1].map((sx) => { const m = new T.Mesh(ex(fw + 0.04, fh + 0.04, 0.12, 0.03), sprayM); m.userData.x = sx * (W / 2 + 0.11); film.add(m); return m; });
  const legs = new T.Group(); g.add(legs);
  const cu = std({ color: "#dcdfe3", metalness: 1, roughness: 0.22 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const m = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 3, 20), cu); m.position.set(sx * 2.625, -1.7, sz * 1.015); legs.add(m); }
  const pot = new T.Mesh(new RoundedBoxGeometry(L - 0.14, 0.3, D - 0.14, 3, 0.06), std({ color: "#0d1220", roughness: 0.75, clearcoat: 0 })); pot.position.y = -2.32; g.add(pot);
  let cur = 0, px = 0, py = 0, tx = 0, ty = 0;
  await r.compileAsync(s, cam); // prepares the materials in the background, so the page stays responsive
  return {
    size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; r.setPixelRatio(Math.min(devicePixelRatio, w < 820 ? 1.75 : 2)); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); },
    point(x, y) { tx = x; ty = y; },
    draw(p, instant) {
      cur += (p - cur) * (instant ? 1 : 0.12); px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      const wide = cam.aspect > 1.05, back = span(cur, 0.8, 0.93);
      const lift = span(cur, 0.17, 0.36) * (1 - back), pull = span(cur, 0.4, 0.55) * (1 - back), drop = span(cur, 0.6, 0.74) * (1 - back);
      box.position.y = lift * 2.7; caseM.opacity = 1 - lift * 0.88; caseM.depthWrite = lift < 0.05; markM.opacity = 1 - lift; edge.material.opacity = lift * 0.85;
      film.visible = pot.visible = lift > 0.001;
      sprays.forEach((m) => { m.position.x = m.userData.x * (1 + pull * 0.34); });
      legs.position.y = -drop * 1.25; pot.position.y = -2.32 - drop * 0.75;
      g.rotation.y = -0.72 + span(cur, 0, 0.2) * 0.25 - pull * 0.42 + drop * 0.75 + back * 0.42 + px * 0.16; g.rotation.x = 0.3 - drop * 0.34 + back * 0.1 + py * 0.08;
      g.position.set(wide ? 3 : 0, (wide ? -0.25 : 3.1) - lift * 0.95 + drop * 0.45, 0);
      cam.position.set(0, 0, (wide ? 21 : 41) + lift * 2.5); r.render(s, cam);
      return Math.abs(p - cur) > 0.0004 || Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002;
    },
    end() { s.traverse((o) => { o.geometry?.dispose(); }); pm.dispose(); r.dispose(); },
  };
}

export default function Teardown() {
  const host = useRef(null), canvas = useRef(null), [at, setAt] = useState(0), [state, setState] = useState("");
  useEffect(() => {
    const el = host.current; let api, f = 0, seen = false, dead = false, loading = false;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prog = () => { const b = el.getBoundingClientRect(); return clamp(-b.top / (b.height - innerHeight)); };
    const tick = () => { f = 0; if (!seen) return; const p = prog(); setAt(Math.min(4, Math.floor(p * 5.05))); el.style.setProperty("--p", p.toFixed(4)); if (api?.draw(p, calm)) f = requestAnimationFrame(tick); };
    const on = () => { f ||= requestAnimationFrame(tick); };
    // Waits for the page to load and the visitor to start scrolling, so the first view stays quick. Visitors saving data get a photo instead.
    const calmly = () => new Promise((go) => {
      const idle = () => (window.requestIdleCallback ? requestIdleCallback(go, { timeout: 1200 }) : setTimeout(go, 200));
      const moved = () => { ["scroll", "pointerdown", "keydown"].forEach((e) => removeEventListener(e, moved)); document.readyState === "complete" ? idle() : addEventListener("load", idle, { once: true }); };
      scrollY > 0 ? moved() : ["scroll", "pointerdown", "keydown"].forEach((e) => addEventListener(e, moved, { passive: true }));
    });
    const load = async () => {
      if (loading) return; loading = true;
      if (navigator.connection?.saveData) { setState("flat"); return; }
      try {
        await calmly(); if (dead) return;
        const [T, a, b] = await Promise.all([import("three"), import("three/addons/geometries/RoundedBoxGeometry.js"), import("three/addons/environments/RoomEnvironment.js")]);
        if (dead) return; api = await scene(canvas.current, T, a.RoundedBoxGeometry, b.RoomEnvironment); api.size(); api.draw(prog(), true); setState("ready"); on();
      } catch { setState("flat"); }
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { load(); on(); } }, { rootMargin: "60% 0px" }); io.observe(el);
    const rs = () => { api?.size(); on(); }, mv = (e) => { api?.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); on(); };
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", rs); if (!calm) el.addEventListener("pointermove", mv);
    return () => { dead = true; io.disconnect(); cancelAnimationFrame(f); removeEventListener("scroll", on); removeEventListener("resize", rs); el.removeEventListener("pointermove", mv); api?.end(); };
  }, []);
  return (
    <section className={`teardown ${state}`} ref={host} aria-label="Inside an Aprica DC-link capacitor">
      <div className="pin"><canvas ref={canvas} aria-hidden="true" />{state === "flat" && <Img className="flatpic" name="dc-link" size={460} alt="Aprica 75 µF, 700 V DC capacitor" />}
        <div className="wrap"><div className="steps">{steps.map((s, i) => (
          <article key={s.h} className={i === at ? "on" : i < at ? "gone" : ""}><h2>{s.h}</h2><p>{s.p}</p>{s.end && <div className="acts"><Link className="btn" href={`/products/dc-link?rating=${encodeURIComponent("75 µF, 700 V DC")}`}>See ratings and drawings</Link><Link className="btn line" href="/aprica-components">All Aprica Components</Link></div>}</article>
        ))}</div></div>
        <span className="rail" aria-hidden="true" /><p className="wrap fine">Simplified model of the construction.</p></div>
    </section>
  );
}
