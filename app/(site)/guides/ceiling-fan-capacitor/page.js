import Link from "next/link";
import Guide, { guideMeta, Table } from "@/components/Guide";
import Faq from "@/components/Faq";
import Img from "@/components/Img";
import { RunMotor } from "@/components/Diagrams";
import { reactance } from "@/lib/calc";
export const metadata = guideMeta("ceiling-fan-capacitor");
const xc = (uf) => `${Math.round(reactance(uf, 50)).toLocaleString("en-IN")} Ω`;
export default function Page() {
  return (
    <Guide slug="ceiling-fan-capacitor">
      <h2>What the capacitor does</h2>
      <p>A ceiling fan has two windings. The mains feeds the main winding directly. The capacitor sits in series with the second one, and shifts the timing of its current. The two windings then push in turn, and the fan turns. The capacitor works all the time, so it is a motor run type.</p>
      <div className="seen"><span className="tile"><Img name="fan-run" sizes="(max-width:820px) 80vw, 300px" size={300} alt="Ceiling fan capacitor marked 2.5 µF ±5%, 440 V AC, with two wires" width="300" height="300" /></span><RunMotor /></div>
      <h2>Which value to fit</h2>
      <p>Read the old capacitor. The value is in µF, often written MFD or mfd, and the voltage is usually 440 V AC. Fit the same µF, and the same voltage or higher.</p>
      <Table head={["Value", "Opposition at 50 Hz"]} rows={[2.25, 2.5, 3.15, 4].map((v) => [`${v} µF`, xc(v)])} note="Values sold for ceiling fans in India, at 440 V AC. A larger value holds back less current." />
      <h2>Why 3.15 µF is not an upgrade</h2>
      <p>A 3.15 µF capacitor lets about a quarter more current into the second winding than a 2.5 µF one. The fan may turn a little faster. The winding also runs hotter, all day, for as long as the fan is on. The maker chose the value for that winding, so keep to it.</p>
      <p>If the marking has worn off, look up the fan’s model, or ask the maker. A guess can cost you the motor.</p>
      <h2>Signs of a weak capacitor</h2>
      <ul className="bul"><li>The fan is slow at full speed, and the regulator makes no difference.</li><li>It hums but does not turn, or turns only with a push.</li><li>The case is swollen, cracked or leaking.</li></ul>
      <p>A dry bearing also slows a fan. Switch off and turn the blades by hand. If they stop quickly or feel rough, start with the bearing.</p>
      <h2>How to change it</h2>
      <p className="warn"><b>Mains voltage can kill.</b> If you are not trained to work on wiring, call an electrician. It is a ten-minute job for one.</p>
      <ol className="steps2"><li>Switch off the breaker for that circuit, not only the wall switch. Check with a tester that the fan is dead.</li><li>Take a photo of the wiring before you touch it.</li><li>Discharge the old capacitor by joining its two leads through a resistor, such as 10 kΩ, 1 W, for a few seconds.</li><li>Connect the new one to the same two points. It has no plus or minus, so either way round is right.</li><li>Insulate the joints, close the cover, and switch on.</li></ol>
      <h2>For fan makers and repair shops</h2>
      <p>We supply <Link href="/products/motor-run">motor run capacitors</Link> from Jimcap, as an authorised distributor. For the wall regulator, see our <Link href="/products/fan">fan regulator capacitors</Link>, from 1 to 4 µF.</p>
      <ul className="bul"><li>Tell us the value, the voltage and the tolerance.</li><li>Tell us the shape, the leads and the hours of use a day.</li><li>A photo of the part you use now saves a question.</li></ul>
      <Faq items={[
        ["Can I use a 2.5 µF capacitor in place of 2.25 µF?", "They are 11% apart, which is close to the tolerance of the part itself. The fan will run, but the printed value is still the safer choice."],
        ["Does a new capacitor make a fan faster?", "Only if the old one had lost value. It brings the fan back to its normal speed. It can’t take it beyond that."],
        ["Is the fan capacitor the same as the regulator capacitor?", "No. The one in the fan makes the motor turn, at 440 V AC. The ones in the regulator set the speed, usually at 250 V AC.", ["/guides/fan-regulator-capacitors", "How regulator capacitors work"]],
        ["Do BLDC fans have this capacitor?", "No. A BLDC fan runs from its own electronic drive, so it has no motor run capacitor to change."],
      ]} />
      <Link className="btn" href="/contact?part=Ceiling+fan+capacitors">Ask about fan capacitors</Link>
    </Guide>
  );
}
