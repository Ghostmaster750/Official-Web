import Link from "next/link";
import Ld from "./Ld";
// Questions and answers from lib/faq.js, shown on the page and given to search engines in the same words.
export default function Faq({ items, title = "Questions buyers ask", id = "questions", heading: H = "h2" }) {
  if (!items?.length) return null;
  const Q = title ? "h3" : "h2";
  return (
    <section className="spec" id={id}>
      {title && <H>{title}</H>}
      <div className="qa">{items.map(([q, a, to]) => <div key={q}><Q>{q}</Q><p>{a}{to && <> <Link href={to[0]}>{to[1]}</Link></>}</p></div>)}</div>
      <Ld data={{ "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    </section>
  );
}
