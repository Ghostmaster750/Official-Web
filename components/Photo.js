"use client"; // keeps a page from downloading the photos of the pages it links to
// A wide photo. Phones get a tighter, lighter crop. scripts/images.mjs makes the sizes.
export default function Photo({ name, phone = name, alt = "", pos, eager = false }) {
  const set = (t) => `/i/${name}-1280.${t} 1280w, /i/${name}-1920.${t} 1920w`;
  return (
    <picture className="bg" style={pos ? { "--pos": pos } : undefined}>
      <source media="(max-width:600px)" type="image/avif" srcSet={`/i/${phone}-phone.avif`} />
      <source media="(max-width:600px)" srcSet={`/i/${phone}-phone.webp`} />
      <source type="image/avif" srcSet={set("avif")} sizes="100vw" />
      <img src={`/i/${name}-1280.webp`} srcSet={set("webp")} sizes="100vw" alt={alt} fetchPriority={eager ? "high" : undefined} loading={eager ? undefined : "lazy"} decoding="async" />
    </picture>
  );
}
