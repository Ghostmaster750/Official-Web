// A statement whose words light up as you scroll through it.
export default function Words({ text }) {
  const w = text.split(" ");
  return <p className="words" data-scrub="" style={{ "--n": w.length }}><span className="sr">{text}</span>{w.map((x, i) => <span key={i} aria-hidden="true" style={{ "--i": i }}>{x} </span>)}</p>;
}
