// Wiring diagrams for the guides. Lines are drawn in ink, the capacitor being explained in gold.
const Cap = ({ x, y, r = 0, hot = true }) => <g transform={`translate(${x} ${y}) rotate(${r})`} className={hot ? "hot" : ""}><path d="M-26 0h19M26 0H7M-7-16v32M7-16v32" /></g>;
const Box = ({ x, y, w, h, children }) => <g><rect x={x} y={y} width={w} height={h} rx="6" />{[].concat(children).map((t, i, all) => <text key={t} x={x + w / 2} y={y + h / 2 + (i - (all.length - 1) / 2) * 19} textAnchor="middle" dominantBaseline="central">{t}</text>)}</g>;
const T = ({ x, y, a = "middle", b, children }) => <text x={x} y={y} textAnchor={a} dominantBaseline="central" className={b ? "b" : ""}>{children}</text>;
const Fig = ({ label, w, h, children, caption }) => <figure className="wiring"><div className="scroll" tabIndex={0} role="region" aria-label="Wiring diagram"><svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} style={{ minWidth: Math.min(w * 0.85, 520) }}>{children}</svg></div><figcaption>{caption}</figcaption></figure>;

export const DcLink = () => (
  <Fig w={640} h={230} label="A source feeds a DC bus. The DC-link capacitor sits across the bus, next to the inverter bridge" caption="The source gives steady current. The bridge takes it in pulses. The capacitor carries the difference.">
    <path d="M130 50h380M130 180h380" /><path d="M320 50v39M320 141v39" className="hot" /><Cap x={320} y={115} r={90} />
    <Box x={20} y={30} w={110} h={170}>{["Rectifier", "or panels"]}</Box><Box x={510} y={30} w={110} h={170}>{["Inverter", "bridge"]}</Box>
    <path d="M178 22h84" className="pulse" /><path d="M376 30v-14h14v14h14v-14h14v14h14v-14h14v14h14v-14h14v14" className="pulse" />
    <T x={218} y={72}>Steady</T><T x={425} y={72}>Pulsed</T><T x={352} y={115} a="start" b>Ripple current</T>
  </Fig>
);
export const Mains = () => (
  <Fig w={650} h={262} label="An X capacitor connects live to neutral. Two Y capacitors connect live and neutral to earth" caption="An X capacitor bridges the two supply lines. A Y capacitor connects each line to earth. The small arc shows wires that cross without touching.">
    <path d="M84 44h436M84 126h436M84 226h436" />
    <path d="M196 44v15M196 111v15M330 44v74a8 8 0 010 16v16M330 202v24M430 126v24M430 202v24" className="hot" />
    <Cap x={196} y={85} r={90} /><Cap x={330} y={176} r={90} /><Cap x={430} y={176} r={90} />
    {[[196, 44], [196, 126], [330, 44], [330, 226], [430, 126], [430, 226]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" className="dot" />)}
    <T x={72} y={44} a="end">Live</T><T x={72} y={126} a="end">Neutral</T><T x={72} y={226} a="end">Earth</T>
    <T x={224} y={85} a="start" b>X</T><T x={358} y={176} a="start" b>Y</T><T x={458} y={176} a="start" b>Y</T>
    <Box x={520} y={26} w={116} h={118}>{["Your", "equipment"]}</Box>
  </Fig>
);
const Coil = ({ x, y }) => <path d={`M${x} ${y}${"a9 9 0 010 18".repeat(4)}`} />;
// The capacitor is in series with the auxiliary winding. The main winding sits straight across the supply.
const Motor = ({ x, label, start }) => (
  <g transform={`translate(${x} 0)`}>
    <path d={`M20 34h220v54M240 160v54H20${start ? "M110 34v4M110 90v10M110 130v4M110 206v8" : "M110 34v18M110 104v26M110 202v12"}`} />
    <Cap x={110} y={start ? 64 : 78} r={90} /><Coil x={110} y={start ? 134 : 130} /><Coil x={240} y={88} />
    {start && <><path d="M110 129L92 103" /><circle cx="110" cy="100" r="4" className="dot" /><circle cx="110" cy="130" r="4" className="dot" /><T x={82} y={116} a="end">Switch</T></>}
    {[[110, 34], [110, 214]].map(([a, b]) => <circle key={b} cx={a} cy={b} r="4" className="dot" />)}
    <T x={138} y={start ? 64 : 78} a="start" b>{start ? "Start" : "Run"}</T><T x={132} y={start ? 170 : 166} a="start">Auxiliary</T><T x={262} y={124} a="start">Main</T><T x={134} y={246}>{label}</T>
  </g>
);
export const Motors = () => (
  <Fig w={650} h={262} label="A run capacitor stays in series with the auxiliary winding. A start capacitor is disconnected by a switch once the motor is up to speed" caption="The capacitor is in series with the motor’s auxiliary winding. On the right, a switch takes it out once the motor is up to speed.">
    <Motor x={0} label="Always connected" /><Motor x={340} label="Connected at start-up only" start />
  </Fig>
);
export const RunMotor = () => (
  <Fig w={330} h={262} label="In a ceiling fan, the capacitor sits in series with the auxiliary winding. The main winding connects straight across the mains" caption="The capacitor stays in series with the auxiliary winding for as long as the fan is on.">
    <Motor x={0} label="Always connected" />
  </Fig>
);
export const Regulator = () => (
  <Fig w={650} h={262} label="A step regulator places one or both capacitors in series with the ceiling fan, or connects it directly" caption="Simplified. Each switch position puts one or both capacitors in the path to the fan. The last position connects it directly.">
    <path d="M84 60h110M194 60v120M194 60h40M194 120h40M194 180h146M286 60h54M286 120h54M374 60h34v120h-34M374 120h92M84 232h482v-56" /><circle cx="566" cy="120" r="56" /><path d="M466 120h44" /><T x={566} y={111}>Ceiling</T><T x={566} y={131}>fan</T>
    <path d="M340 60l31-17M340 120l31-17M340 180l31-17" /><Cap x={260} y={60} /><Cap x={260} y={120} />
    {[[340, 60], [374, 60], [340, 120], [374, 120], [340, 180], [374, 180], [194, 60], [194, 120], [408, 120]].map(([a, b]) => <circle key={`${a}-${b}`} cx={a} cy={b} r="4" className="dot" />)}
    <T x={260} y={29} b>2.2 µF</T><T x={260} y={92} b>3.3 µF</T><T x={264} y={199}>Full speed</T><T x={72} y={60} a="end">Live</T><T x={72} y={232} a="end">Neutral</T>
  </Fig>
);
