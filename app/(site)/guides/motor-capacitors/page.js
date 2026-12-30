import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
import { Motors } from "@/components/Diagrams";
export const metadata = guideMeta("motor-capacitors");
export default function Page() {
  return (
    <Guide slug="motor-capacitors">
      <h2>The difference</h2>
      <p>A single-phase supply can keep a motor turning, but it cannot start one on its own. So the motor has a second, auxiliary winding. A capacitor in series with it shifts the timing of the current, and the two windings push in turn. A start capacitor gives a strong push for a moment. A run capacitor gives a gentler one all the time.</p>
      <Motors />
      <Table head={["", "Motor start", "Motor run"]} rows={[["In circuit", "Only while the motor speeds up", "Whenever the motor turns"], ["Typical value", "Tens to hundreds of µF", "About 2 to 80 µF"], ["What it gives", "Starting torque", "Smooth, efficient running"], ["Taken out by", "A centrifugal switch or a relay", "Nothing"], ["If it fails", "The motor hums and won’t start", "The motor is slow to start, runs hot or loses power"]]} />
      <h2>Reading the label</h2>
      <ul className="bul"><li><b>µF or MFD</b> is the capacitance. Match it.</li><li><b>VAC</b> is the rated voltage. The new part can be higher, never lower.</li><li><b>Class A, B, C or D</b> is the design life of a run capacitor under IEC 60252-1.</li><li><b>Temperature</b> is the hottest the case may get. A pump in the sun needs more than a fan indoors.</li></ul>
      <Table head={["Class", "Design life", "Suits"]} rows={[["A", "30,000 hours", "Motors that run most of the day"], ["B", "10,000 hours", "Regular daily use"], ["C", "3,000 hours", "Occasional use"], ["D", "1,000 hours", "Rare, short use"]]} note="Design life from IEC 60252-1. The last column is our own guide." />
      <h2>Checking a run capacitor</h2>
      <p>The current through a capacitor tells you its value. Measure the voltage across it and the current in one lead while the motor runs, then:</p>
      <p className="formula">C = I ÷ (2π × f × V)</p>
      <p>1.38 A at 440 V and 50 Hz means 10 µF. The <Link href="/tools/capacitor-current">capacitor current tool</Link> does the sum and compares it with the label.</p>
      <p className="warn"><b>Mains voltage can kill.</b> Leave live measurements to someone trained for them. For a safer check, switch off, discharge the capacitor through a resistor, and use a capacitance meter.</p>
      <h2>What to send us</h2>
      <ul className="bul"><li>Start or run, with the µF and voltage on the old part</li><li>Hours a day for a run capacitor, or starts per hour for a start capacitor</li><li>Case size, terminals and mounting. A photo of the old part helps.</li></ul>
      <Faq items={[
        ["Can a run capacitor be used to start a motor?", "Yes, if the µF matches, though it will be larger. Never do it the other way round. A start capacitor overheats if it stays in circuit."],
        ["Can I fit a run capacitor with a higher µF?", "Keep to the printed value. A larger one pushes more current through the auxiliary winding, which runs hotter and can burn out.", ["/guides/ceiling-fan-capacitor", "The same question for a ceiling fan"]],
        ["Which capacitor does a 1 HP single-phase motor need?", "There is no one value, because it depends on the winding. Read the motor’s nameplate or the old capacitor. If both are gone, ask the maker of the motor."],
        ["Does a motor capacitor have a plus and a minus?", "No. It works on AC, so either way round is right."],
      ]} />
      <Link className="btn" href="/contact?part=Motor+capacitor">Ask about a motor capacitor</Link>
    </Guide>
  );
}
