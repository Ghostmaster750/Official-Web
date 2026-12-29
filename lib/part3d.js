// Builds a simple 3D model of a part from its listed dimensions. 1 unit = 10 mm. Loaded only when someone asks for 3D.
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { capCode } from "./calc.js";

const code = (r) => capCode(r.s.uf * 1e6);
// Body colour and printed marking of each family, as on the real parts
const dome = (r) => r.s.uf >= 10 && r.s.uf <= 20 && r.d.T >= 24; // the blue bodies with a rounded top
const looks = {
  "dc-link": { fill: (r) => (dome(r) ? "#5f88b4" : "#56616e"), arch: dome, serif: true, print: (r) => ["Aprica     MPP", `${r.s.uf}MFD/${r.s.v}VDC`], leg: 0.6 },
  "ac-film": { fill: (r) => (dome(r) ? "#5f88b4" : "#56616e"), serif: true, print: (r) => ["Aprica     MPP", `${r.s.uf}MFD/${r.s.v}VAC`], leg: 0.6, arch: dome },
  x2: { fill: "#2468d8", print: () => ["Aprica", "X2"], leg: 1.5 },
  film: { fill: "#1370c4", print: (r) => [`${code(r)}J`, "100V"], leg: 1.5 },
  fan: { fill: "#ff7208", print: (r) => ["Aprica/SAFETY", `MPP${r.code}250VAC`], leg: 1.7, gloss: true },
  polyester: { fill: "#ad1014", print: () => ["Aprica", "104K630V"], leg: 1.7, gloss: true },
  carbon: { fill: "#dfb988", bands: ["#7b431d", "#17191e", "#f07c12", "#c5962a"], waist: 0.86 },
  "smd-resistor": { fill: "#141417", tilt: 0.62, print: (r) => (["0201", "0402"].includes(r.s.size) ? null : [r.s.size === "0603" ? "30E" : "1003"]) }, // 0201 and 0402 are not marked
  chip: { fill: "#c39a6e", tilt: 0.62 }, // not marked
  wire: { fill: (r) => (r.s.w >= 5 ? "#c4c8cf" : "#2d6b49"), bands: (r) => (r.s.w >= 5 ? null : ["#8e979f"]), waist: 0.94, print: (r) => (r.s.w >= 5 ? [`KNP ${r.s.w}W`] : null) },
};
const of = (v, r) => (typeof v === "function" ? v(r) : v);

export async function create(canvas, slug, rows) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(27, 1, 0.5, 80), pm = new T.PMREMGenerator(r);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.5;
  const key = new T.DirectionalLight("#fff6e8", 1.75); key.position.set(4, 7, 8); const rim = new T.DirectionalLight("#b9d4ff", 0.9); rim.position.set(-7, 3, -3); scene.add(key, rim);
  const stage = new T.Group(), turn = new T.Group(); scene.add(stage); stage.add(turn);
  const look = looks[slug], metal = new T.MeshStandardMaterial({ color: "#d9dce1", metalness: 1, roughness: 0.28 });
  const label = (lines, w, h, serif, ink = "#f1f3f6", flat = 0.8) => {
    const k = 1024 / w, c = document.createElement("canvas"); c.width = 1024; c.height = Math.max(64, Math.round(h * k)); const g = c.getContext("2d"), face = serif ? "Georgia,'Times New Roman',serif" : "Arial,Helvetica,sans-serif";
    let px = Math.min((c.height * flat) / (lines.length * 1.25), 400); g.font = `${px}px ${face}`; px = Math.min(px, (px * 1024 * 0.8) / Math.max(...lines.map((l) => g.measureText(l).width)));
    g.font = `${px}px ${face}`; g.fillStyle = ink; g.textAlign = "center"; g.textBaseline = "middle"; lines.forEach((l, i) => g.fillText(l, 512, c.height / 2 + (i - (lines.length - 1) / 2) * px * 1.25));
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return new T.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 });
  };
  const blob = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), q = g.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, "rgba(12,28,60,.5)"); q.addColorStop(0.55, "rgba(12,28,60,.16)"); q.addColorStop(1, "rgba(12,28,60,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); return new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }); })();
  const rod = (d, len) => new T.Mesh(new T.CylinderGeometry(d / 2, d / 2, len, 18), metal);

  // Returns the model with its size, so the camera can frame it
  const build = (row) => {
    const g = new T.Group(), body = new T.Group(), d = row.d, mat = new T.MeshPhysicalMaterial({ color: of(look.fill, row), roughness: look.gloss ? 0.3 : 0.52, clearcoat: look.gloss ? 0.7 : 0.25, clearcoatRoughness: 0.35 }), print = look.print?.(row); g.add(body);
    if (d.B) { // axial: a turned body with a lead at each end
      const L = d.L / 10, R = d.B / 20, w = look.waist, pts = [[0, -L / 2], [R * 0.72, -L / 2], [R, -L / 2 + L * 0.06], [R, -L / 2 + L * 0.2], [R * w, -L / 2 + L * 0.3], [R * w, L / 2 - L * 0.3], [R, L / 2 - L * 0.2], [R, L / 2 - L * 0.06], [R * 0.72, L / 2], [0, L / 2]];
      const m = new T.Mesh(new T.LatheGeometry(new T.SplineCurve(pts.slice(1, -1).map(([x, y]) => new T.Vector2(x, y))).getPoints(48), 48), mat), ends = [-1, 1].map((s) => { const e = new T.Mesh(new T.CircleGeometry(R * 0.72, 32), mat); e.position.y = (s * L) / 2; e.rotation.x = (-s * Math.PI) / 2; return e; }); body.add(m, ...ends);
      const bands = of(look.bands, row); bands?.forEach((c, i) => { const at = bands.length > 1 ? [-0.31, -0.13, 0.03, 0.3][i] : 0.26, wide = Math.abs(at) > 0.24 ? 1.012 : w * 1.012, b = new T.Mesh(new T.CylinderGeometry(R * wide, R * wide, L * 0.075, 48, 1, true), new T.MeshStandardMaterial({ color: c, roughness: 0.5 })); b.position.y = at * L; body.add(b); });
      if (print) { const h = L * 0.5, t = new T.Mesh(new T.CylinderGeometry(R * w * 1.01, R * w * 1.01, h, 40, 1, true, -0.8, 1.6), label(print, h, R * 1.55, false, "#1b2430", 0.62)); t.material.map.center.set(0.5, 0.5); t.material.map.rotation = -Math.PI / 2; body.add(t); }
      for (const s of [-1, 1]) { const l = rod(d.D / 10, 1.5); l.position.y = s * (L / 2 + 0.74); g.add(l); }
      g.rotation.z = Math.PI / 2; const wrap = new T.Group(); wrap.add(g); const shade = new T.Mesh(new T.PlaneGeometry(L + 2.4, R * 5.5), blob); shade.rotation.x = -Math.PI / 2; shade.position.y = -R - 0.25; wrap.add(shade);
      return { g: wrap, body, size: [L, R * 2, R * 2], span: L + 2.4, top: R, foot: -R - 0.25 };
    }
    if (d.m) { // a chip capacitor, lying flat: the ceramic body and two wrapped ends
      const L = d.L / 10, W = d.W / 10, H = d.t / 10, m = d.m / 10, k = Math.min(0.006, H * 0.05);
      const box = (l, h, w, x, q) => { const s = new T.Mesh(new RoundedBoxGeometry(l, h, w, 3, Math.min(l, h, w) * 0.12), q); s.position.set(x, 0, 0); body.add(s); };
      box(L - m, H - k * 2, W - k * 2, 0, mat); for (const s of [-1, 1]) box(m, H, W, (s * (L - m)) / 2, metal);
      const shade = new T.Mesh(new T.PlaneGeometry(L * 1.6, W * 1.9), blob); shade.rotation.x = -Math.PI / 2; shade.position.y = -H / 2 - 0.001; g.add(shade);
      return { g, body, size: [L, H, W], span: Math.hypot(L, W), top: H / 2, foot: -H / 2 };
    }
    if (d.t) { // a chip resistor, lying flat: ceramic, two wrapped ends and the coated top
      const L = d.L / 10, W = d.W / 10, H = d.t / 10, a = d.a / 10, b = d.b / 10, k = Math.min(0.005, H * 0.12), white = new T.MeshStandardMaterial({ color: "#efece4", roughness: 0.6 });
      const slab = (l, h, w, x, y, m) => { const s = new T.Mesh(new RoundedBoxGeometry(l, h, w, 2, Math.min(l, h, w) * 0.3), m); s.position.set(x, y, 0); body.add(s); };
      slab(L - k * 2, H - k * 2, W - k * 0.6, 0, 0, white); slab(L - a * 2, k * 1.8, W - k * 0.6, 0, H / 2 - k * 0.4, mat);
      for (const s of [-1, 1]) { slab(k * 2, H, W, s * (L / 2 - k), 0, metal); slab(a, k * 2, W, s * (L - a) / 2, H / 2 - k, metal); slab(b, k * 2, W, s * (L - b) / 2, -H / 2 + k, metal); }
      if (print) { const w = L - a * 2.1, t = new T.Mesh(new T.PlaneGeometry(w, W * 0.9), label(print, w, W * 0.9, false, "#f1f1ec", 0.86)); t.rotation.x = -Math.PI / 2; t.position.y = H / 2 + k * 0.5 + 0.0006; body.add(t); }
      const shade = new T.Mesh(new T.PlaneGeometry(L * 1.6, W * 1.9), blob); shade.rotation.x = -Math.PI / 2; shade.position.y = -H / 2 - 0.001; g.add(shade);
      return { g, body, size: [L, H, W], span: Math.hypot(L, W), top: H / 2, foot: -H / 2 };
    }
    const L = d.L / 10, H = d.H / 10, W = d.T / 10, leg = look.leg, up = leg / 2; let shell;
    if (look.arch?.(row)) { // the 10 µF AC part has a domed top
      const s = new T.Shape(), b = 0.04, q = W / 2 - b, lo = -H / 2 + b, hi = H / 2 - b; s.moveTo(-q, lo); s.lineTo(q, lo); s.lineTo(q, hi - q); s.absarc(0, hi - q, q, 0, Math.PI, false); s.lineTo(-q, lo);
      const e = new T.ExtrudeGeometry(s, { depth: L - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 32 }); e.translate(0, 0, -L / 2 + b); e.rotateY(Math.PI / 2); shell = new T.Mesh(e, mat);
      for (const x of [-1, 1]) { const ear = new T.Mesh(new RoundedBoxGeometry(0.28, q * 0.86, W - 0.02, 3, 0.04), mat); ear.position.set(x * (L / 2 - 0.42), H / 2 - q * 0.43, 0); body.add(ear); }
    } else shell = new T.Mesh(new RoundedBoxGeometry(L, H, W, look.gloss ? 7 : 4, look.gloss ? Math.min(H, W) * 0.43 : Math.min(0.07, W * 0.12)), mat);
    body.add(shell); body.position.y = up;
    if (print) { const low = look.arch?.(row) ? 0.56 : 0.92, p = new T.Mesh(new T.PlaneGeometry(L * 0.94, H * low), label(print, L * 0.94, H * low, look.serif, "#eef1f5", look.gloss ? 0.6 : 0.62)); p.position.set(0, look.arch?.(row) ? -H * 0.16 : 0, W / 2 + 0.004); body.add(p); }
    for (const x of [-1, 1]) for (const z of d.P2 ? [-1, 1] : [0]) { const l = rod(d.D / 10, leg + 0.12); l.position.set((x * d.P) / 20, up - H / 2 - leg / 2 + 0.06, d.P2 ? (z * d.P2) / 20 : 0); g.add(l); }
    const foot = up - H / 2 - leg, shade = new T.Mesh(new T.PlaneGeometry(L * 1.7, W * 1.6 + 1), blob); shade.rotation.x = -Math.PI / 2; shade.position.y = foot; g.add(shade);
    return { g, body, size: [L, H, W], span: Math.hypot(L, W), top: up + H / 2, foot };
  };
  // A plain two-colour disc the size of a ₹10 coin, 27 mm across
  const coin = new T.Group(); { const ring = new T.Mesh(new T.CylinderGeometry(1.35, 1.35, 0.177, 72), new T.MeshStandardMaterial({ color: "#e3b252", metalness: 0.42, roughness: 0.36 })), core = new T.Mesh(new T.CylinderGeometry(0.86, 0.86, 0.181, 64), new T.MeshStandardMaterial({ color: "#e2e5ea", metalness: 0.42, roughness: 0.38 })); const edge = new T.Mesh(new T.TorusGeometry(1.3, 0.05, 10, 72), ring.material); edge.rotation.x = Math.PI / 2; edge.position.y = 0.085; coin.add(ring, core, edge); coin.rotation.set(Math.PI / 2, 0, 0.0); }
  const holder = new T.Group(); holder.add(coin); stage.add(holder); const cs = new T.Mesh(new T.PlaneGeometry(3.2, 1.2), blob); cs.rotation.x = -Math.PI / 2; holder.add(cs);

  const spans = rows.filter((x) => x.d).map((x) => build(x)).map((m) => { m.g.traverse((o) => o.geometry?.dispose()); return m.span; }), widest = Math.max(...spans);
  let cur = null, yaw = -0.62, pitch = look.tilt || 0.24, vy = 0, idle = true, grow = [1, 1, 1], dist = 0, want = 0, show = false, slide = 0, last = null;
  // Smaller ratings look smaller, but never tiny. With the coin, both are at one true scale.
  let mid = 0, midWant = 0; const half = Math.tan((cam.fov * Math.PI) / 360);
  const aim = () => {
    if (!cur) return; // nothing to show yet: the chosen rating has no listed dimensions
    const top = show ? Math.max(cur.top, cur.foot + 2.7) : cur.top, tall = top - cur.foot, s = show ? cur.span + 3.4 : widest * 0.5 + cur.span * 0.5;
    want = (Math.max(s / cam.aspect, tall, show ? 0 : s / 1.5) / 2 / half) * 1.08 + cur.span * 0.36; midWant = (top + cur.foot) / 2;
  };
  return {
    set(row) {
      const next = build(row); if (last) grow = last.map((v, i) => v / next.size[i]); last = next.size;
      if (cur) { turn.remove(cur.g); cur.g.traverse((o) => { o.geometry?.dispose(); if (o.material?.map && o.material !== blob) o.material.map.dispose(); }); }
      cur = next; turn.add(cur.g); aim(); if (!dist) { dist = want; mid = midWant; }
    },
    coin(v) { show = v; aim(); },
    size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (cur) { aim(); dist = want; mid = midWant; } },
    drag(dx, dy) { idle = false; vy = dx * 0.009; yaw += vy; pitch = Math.max(-0.35, Math.min(1.1, pitch + dy * 0.007)); },
    let_go() {},
    ready: () => r.compileAsync(scene, cam),
    draw(calm) {
      if (!cur) return;
      if (idle && !calm) yaw += 0.0045; else if (!idle) { yaw += vy; vy *= 0.93; }
      dist += (want - dist) * (calm ? 1 : 0.1); slide += ((show ? 1 : 0) - slide) * (calm ? 1 : 0.1); grow = grow.map((v) => v + (1 - v) * (calm ? 1 : 0.13));
      const [a, b, c] = grow; cur.body.scale.set(cur.size[2] === cur.size[1] && rows[0].d?.B ? b : a, rows[0].d?.B ? a : b, c);
      mid += (midWant - mid) * (calm ? 1 : 0.1); turn.rotation.set(0, yaw, 0); stage.rotation.x = pitch; const wide = cur.span + 3.4;
      turn.position.set((wide / 2 - cur.span / 2) * slide, -mid, 0); holder.position.set(-wide / 2 + 1.35, cur.foot + 1.35 - mid, 0); cs.position.y = -1.345; holder.visible = slide > 0.02; holder.scale.setScalar(Math.max(0.001, slide));
      cam.position.set(0, 0, dist); cam.lookAt(0, 0, 0); r.render(scene, cam);
    },
    end() { scene.traverse((o) => o.geometry?.dispose()); pm.dispose(); r.dispose(); },
  };
}
