"use client"; // keeps a page from downloading the pictures of the pages it links to
// A product photo or logo in the size the screen needs. scripts/images.mjs makes the sizes.
// size = how wide it is shown, in pixels. Give sizes instead when it changes with the screen.
export default function Img({ name, size = 240, sizes, alt = "", eager = false, ...rest }) {
  const w = name.startsWith("logo-") ? (size <= 200 ? [200, 400] : [400, 720]) : size <= 160 ? [160, 320] : size <= 340 ? [160, 320, 640] : [320, 640, 900];
  return <img src={`/i/${name}-${w[0]}.webp`} srcSet={w.map((x) => `/i/${name}-${x}.webp ${x}w`).join(", ")} sizes={sizes || `${size}px`} alt={alt} loading={eager ? undefined : "lazy"} decoding="async" {...rest} />;
}
