import Photo from "./Photo";
// Navy page header with a photo behind it.
export default function Band({ title, lead, photo = "photo-board", pos = "70% 50%", children, crumbs }) {
  return (
    <section className="band under" data-scrub="top"><Photo name={photo} pos={pos} eager />
      <div className="wrap">{crumbs}<h1>{title}</h1>{lead && <p className="lead">{lead}</p>}{children}</div></section>
  );
}
