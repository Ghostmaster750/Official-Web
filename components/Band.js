// Navy page header with a photo behind it.
export default function Band({ title, lead, photo = "photo-board", pos = "70% 50%", children }) {
  return (
    <section className="band under" data-scrub="top"><img className="bg" src={`/images/${photo}.webp`} alt="" fetchPriority="high" style={{ objectPosition: pos }} />
      <div className="wrap"><h1>{title}</h1>{lead && <p className="lead">{lead}</p>}{children}</div></section>
  );
}
