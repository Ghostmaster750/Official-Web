import { dealers } from "@/lib/brands";
// A circuit board picture of how an enquiry works: every maker runs into SJ IMPEX, and one quotation comes out.
const makers = [...dealers.map((b) => [b.name, `/dealerships/${b.slug}`]), ["Aprica Components", "/aprica-components"]];
const Quote = ({ x, y }) => (
  <g className="quote" transform={`translate(${x} ${y})`}><rect width="132" height="164" rx="10" /><path className="fold" d="M100 0v32h32" />
    {[48, 72, 96, 120].map((v, i) => <g key={v} className="row" style={{ "--i": i }}><path className="tick2" d={`M20 ${v}l5 5 9-10`} /><path className="bar" d={`M46 ${v}h${[62, 48, 58, 40][i]}`} /></g>)}</g>
);
const Chip = ({ x, y, w, h, pins }) => <g className="chip">{pins.map(([px, py, pw, ph], i) => <rect key={i} className="pin" x={px} y={py} width={pw} height={ph} rx="1.5" />)}<rect className="die" x={x} y={y} width={w} height={h} rx="12" /><circle className="notch" cx={x + 20} cy={y + 20} r="5" /><image href="/sj-gold-white.svg" x={x + w * 0.1} y={y + h / 2 - w * 0.068} width={w * 0.8} height={w * 0.136} /></g>;

export default function Route() {
  const mid = 214, wide = makers.map(([name, href], i) => { const k = i - 3.5, y = mid + k * 52, pin = mid + k * 23, d = Math.abs(pin - y); return { name, href, y, pin, path: `M212 ${y}H${500 - d}L500 ${pin}H574` }; });
  const tall = makers.map(([name, href], i) => { const left = i % 2 === 0, r = Math.floor(i / 2), y = 24 + r * 46, X = left ? 171 - r * 9 : 189 + r * 9, s = left ? -1 : 1; return { name, href, y, left, X, path: `M${left ? 136 : 224} ${y}H${X + s * 7}L${X} ${y + 7}V214` }; });
  return (
    <div className="route" data-r="">
      <svg className="wide" viewBox="0 0 1200 428" role="group" aria-label="Every brand we handle, on one quotation">
        {wide.map((m, i) => <a key={m.href} href={m.href} style={{ "--i": i }}><rect className="hit" x="0" y={m.y - 24} width="500" height="48" /><path className="trace" d={m.path} /><path className="pulse2" d={m.path} pathLength="100" /><circle className="via" cx="205" cy={m.y} r="7" /><text x="186" y={m.y + 6} textAnchor="end">{m.name}</text></a>)}
        <path className="trace thick" d={`M806 ${mid}H966`} /><path className="pulse2 thick" d={`M806 ${mid}H966`} pathLength="100" style={{ "--i": 3 }} />
        <Chip x={590} y={mid - 104} w={200} h={208} pins={[...wide.map((m) => [574, m.pin - 5, 18, 10]), ...wide.map((m) => [788, m.pin - 5, 18, 10])]} />
        <Quote x={974} y={mid - 82} /><text className="big" x="1040" y={mid + 122} textAnchor="middle">One quotation</text>
      </svg>
      <svg className="tall" viewBox="0 0 360 560" role="group" aria-label="Every brand we handle, on one quotation">
        {tall.map((m, i) => <a key={m.href} href={m.href} style={{ "--i": i }}><rect className="hit" x={m.left ? 0 : 200} y={m.y - 22} width="160" height="44" /><path className="trace" d={m.path} /><path className="pulse2" d={m.path} pathLength="100" /><circle className="via" cx={m.left ? 131 : 229} cy={m.y} r="5.5" /><text x={m.left ? 118 : 242} y={m.y + 5} textAnchor={m.left ? "end" : "start"}>{m.name.replace(" Components", "")}</text></a>)}
        <path className="trace thick" d="M180 312V352" /><path className="pulse2 thick" d="M180 312V352" pathLength="100" style={{ "--i": 3 }} />
        <Chip x={94} y={226} w={172} h={74} pins={[...tall.map((m) => [m.X - 3, 212, 6, 16]), ...tall.map((m) => [m.X - 3, 298, 6, 16])]} />
        <Quote x={114} y={360} /><text className="big" x="180" y="553" textAnchor="middle">One quotation</text>
      </svg>
    </div>
  );
}
