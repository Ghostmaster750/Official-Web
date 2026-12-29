const common = [
  ["Input voltage", "230 V ±15%"], ["Surge protection", "6 kV"], ["Light output", "130 to 140 lm per watt"],
  ["Colour temperature", "6500 K. 2700, 4000 and 5500 K on request"], ["Operating temperature", "−20 to +80 °C"],
];
export const lights = [
  {
    slug: "street", name: "Street lights", img: "street", watts: [50, 80, 100, 120, 160], ip: "IP66", beam: "90° or 120°", cover: "Clear polycarbonate",
    text: "Pole-mounted lights for roads, industrial estates and campuses.", uses: ["Internal and public roads", "Industrial estates", "Warehouse yards"],
    dim: { unit: "mm", head: ["Power", "Length", "Width", "Height"], rows: [["50 W", 280, 100, 60], ["80 W", 410, 100, 60], ["120 W", 430, 100, 60], ["160 W", 430, 225, 60]] },
    ask: "Pole height, spacing and road width",
  },
  {
    slug: "flood", name: "Flood lights", img: "flood", watts: [50, 80, 100, 150, 200], ip: "IP66", beam: "90° or 120°", cover: "Clear polycarbonate",
    text: "Directional light for yards, high masts, sports areas and building exteriors.", uses: ["Outdoor and high mast lighting", "Sports complexes", "Parking areas", "Lawns and billboards"],
    dim: { unit: "mm", head: ["Power", "Length", "Width", "Height"], rows: [["50 W", 115, 100, 80], ["80 and 100 W", 240, 100, 80], ["150 W", 240, 210, 80], ["200 W", 240, 210, 80]] },
    ask: "Mounting height and the area to light",
  },
  {
    slug: "high-bay", name: "High bay lights", img: "high-bay", watts: [50, 80, 100, 120, 150, 200], ip: "IP66", beam: "90° or 120°", cover: "Clear polycarbonate",
    text: "Suspended lights for factories, workshops and warehouses with high ceilings.", uses: ["Industrial workshops", "Warehouses", "Indoor sports halls"],
    ask: "Ceiling height, floor area and target lux",
  },
  {
    slug: "panel", name: "Panel lights", img: "panel", watts: [10, 20, 30, 60], ip: "IP54", beam: "120°", cover: "Polycarbonate diffuser",
    text: "Slim square and round panels for offices, shops and corridors.", uses: ["Offices", "Retail spaces", "Corridors and lobbies"],
    dim: { unit: "inches", head: ["Power", "Side or diameter", "Height"], rows: [["10 W", 4.5, 1.5], ["20 W", 6.5, 1.5], ["30 W", 8.5, 1.5], ["60 W", 24, 2.7]] },
    ask: "Ceiling type, room size and number of panels",
  },
].map((l) => ({ ...l, specs: [["Protection", l.ip], ["Beam angle", l.beam], ["Cover", l.cover], ...common] }));
export const lightBy = Object.fromEntries(lights.map((l) => [l.slug, l]));
export const lm = (w) => `${(w * 130).toLocaleString("en-IN")} to ${(w * 140).toLocaleString("en-IN")} lm`;
export const otherLights = ["Downlights", "Spotlights", "Architectural lights", "Stadium lights", "Clean room lights", "Underwater lights", "Flameproof lights"];
