// The marker from the brand guidelines: a gold diamond for SJ Impex, a sun for Aprica. One on a screen, beside the first thing to do.
export default function Mark({ sun = false }) {
  return <svg className="mark" viewBox="0 0 20 20" aria-hidden="true">{sun ? <circle cx="10" cy="10" r="9" fill="#ffb81c" /> : <path d="M10 0l10 10-10 10L0 10z" fill="#eebb58" />}</svg>;
}
