export type FigureStatus = "live" | "upcoming" | "sold-out";

export type Figure = {
  slug: string;
  name: string;
  series: string;
  tagline: string;
  image: string;
  /** Price in whole US cents. */
  price: number;
  edition: string;
  scale: string;
  height: string;
  material: string;
  status: FigureStatus;
  /** ISO timestamp of the drop, relative to load time. */
  dropAt: string;
};

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Build an ISO string offset from now so countdowns stay live on every load. */
function dropFromNow(offsetMs: number): string {
  return new Date(Date.now() + offsetMs).toISOString();
}

export const figures: Figure[] = [
  {
    slug: "crimson-vow-sword-maiden",
    name: "Sword Maiden — Crimson Vow",
    series: "Ashen Bloom",
    tagline: "A vow sworn in blood, drawn in a single breath.",
    image: "/figures/sword-maiden.svg",
    price: 28900,
    edition: "Limited 500",
    scale: "1/7 Scale",
    height: "265 mm",
    material: "PVC / ABS",
    status: "upcoming",
    dropAt: dropFromNow(1 * DAY + 14 * HOUR),
  },
  {
    slug: "azure-vanguard-mecha",
    name: "Azure Vanguard",
    series: "Orbital Divide",
    tagline: "Cold steel, colder resolve. The frontline holds.",
    image: "/figures/mecha.svg",
    price: 34900,
    edition: "Limited 750",
    scale: "1/100 Scale",
    height: "210 mm",
    material: "Die-cast / PVC",
    status: "live",
    dropAt: dropFromNow(-2 * HOUR),
  },
  {
    slug: "celestial-mage-lumen",
    name: "Lumen the Celestial Mage",
    series: "Starfall Codex",
    tagline: "She reads the sky like a second spellbook.",
    image: "/figures/celestial-mage.svg",
    price: 31900,
    edition: "Limited 600",
    scale: "1/7 Scale",
    height: "250 mm",
    material: "PVC / Resin",
    status: "live",
    dropAt: dropFromNow(-45 * MINUTE),
  },
  {
    slug: "shadow-ronin-kage",
    name: "Kage — The Shadow Ronin",
    series: "Severed Path",
    tagline: "No master. No name. One last cut.",
    image: "/figures/shadow-ronin.svg",
    price: 26900,
    edition: "Limited 400",
    scale: "1/8 Scale",
    height: "230 mm",
    material: "PVC / ABS",
    status: "upcoming",
    dropAt: dropFromNow(5 * HOUR),
  },
  {
    slug: "neon-idol-mika",
    name: "Mika — Neon Idol",
    series: "Midnight Frequency",
    tagline: "Center stage, encore forever.",
    image: "/figures/neon-idol.svg",
    price: 23900,
    edition: "Limited 1000",
    scale: "1/7 Scale",
    height: "245 mm",
    material: "PVC / ABS",
    status: "upcoming",
    dropAt: dropFromNow(2 * DAY + 6 * HOUR),
  },
  {
    slug: "ninetails-spirit-fox",
    name: "Kitsune — Ninetails Spirit",
    series: "Hollow Shrine",
    tagline: "Nine tails, nine truths, none of them kind.",
    image: "/figures/spirit-fox.svg",
    price: 37900,
    edition: "Limited 333",
    scale: "1/7 Scale",
    height: "280 mm",
    material: "PVC / Resin",
    status: "sold-out",
    dropAt: dropFromNow(-2 * DAY),
  },
  {
    slug: "dragon-knight-valdros",
    name: "Valdros — Dragon Knight",
    series: "Emberfall",
    tagline: "Forged in the throat of the last wyrm.",
    image: "/figures/dragon-knight.svg",
    price: 42900,
    edition: "Limited 250",
    scale: "1/6 Scale",
    height: "320 mm",
    material: "Die-cast / Resin",
    status: "live",
    dropAt: dropFromNow(-20 * MINUTE),
  },
];

/** Format a whole-cent price as a tabular USD string, e.g. 28900 -> "$289". */
export function formatPrice(cents: number): string {
  const dollars = cents / 100;
  const hasFraction = dollars % 1 !== 0;
  return `$${dollars.toLocaleString("en-US", {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export function getAllFigures(): Figure[] {
  return figures;
}

/** The hero drop — the headline release at the top of the home screen. */
export function getFeatured(): Figure {
  return figures[0];
}

export function getLiveFigures(): Figure[] {
  return figures.filter((f) => f.status === "live");
}

export function getUpcomingFigures(): Figure[] {
  return figures
    .filter((f) => f.status === "upcoming")
    .sort((a, b) => +new Date(a.dropAt) - +new Date(b.dropAt));
}

export function getBySlug(slug: string): Figure | undefined {
  return figures.find((f) => f.slug === slug);
}
