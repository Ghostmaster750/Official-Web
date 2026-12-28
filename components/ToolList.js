import Link from "next/link";
import ToolArt from "./ToolArt";
import { tools } from "@/lib/guides";
// The four calculators as cards.
export default function ToolList({ heading: H = "h3" }) {
  return <ul className="tools">{tools.map((t) => <li key={t.slug}><Link href={`/tools/${t.slug}`}><ToolArt slug={t.slug} /><H>{t.title}</H><p>{t.text}</p></Link></li>)}</ul>;
}
