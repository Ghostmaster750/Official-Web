// Line drawings for the tool cards.
const wave = (a, shift) => Array.from({ length: 61 }, (_, i) => `${i ? "L" : "M"}${20 + i * 3.35} ${(70 - a * Math.sin((i / 60) * Math.PI * 3 + shift)).toFixed(1)}`).join("");
const fall = Array.from({ length: 50 }, (_, i) => `${i ? "L" : "M"}${34 + i * 3.8} ${(112 - 88 * Math.exp(-i / 13)).toFixed(1)}`).join("");
const art = {
  "capacitor-code": <><path d="M96 86v44M144 86v44" className="w" /><rect x="58" y="16" width="124" height="74" rx="20" className="gold" /><text x="120" y="55" textAnchor="middle" dominantBaseline="central">104K</text></>,
  "resistor-colour-code": <><path d="M8 70h224" className="w" /><rect x="52" y="42" width="136" height="56" rx="18" className="g" />{[["#f5cd1b", 80], ["#8b5fd0", 103], ["#e2453f", 126], ["#eebb58", 158]].map(([c, x]) => <rect key={x} x={x} y="43.5" width="11" height="53" fill={c} />)}</>,
  "capacitor-current": <><path d="M20 70h202" className="d" /><path d={wave(46, 0)} className="w" /><path d={wave(34, Math.PI / 2)} className="g" /></>,
  "discharge-resistor": <><path d="M34 18v94h190" className="w" /><path d="M34 90h190" className="d" /><path d={fall} className="g" /><circle cx="101" cy="90" r="6" className="gold" /></>,
};
export default function ToolArt({ slug }) { return <svg className="art" viewBox="0 0 240 140" aria-hidden="true">{art[slug]}</svg>; }
