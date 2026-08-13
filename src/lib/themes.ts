export type PaletteId = "cyber" | "aurora" | "ember" | "ocean" | "noir";

export type PaletteMeta = {
  id: PaletteId;
  name: string;
  tagline: string;
  swatches: [string, string, string];
};

export const PALETTES: PaletteMeta[] = [
  {
    id: "cyber",
    name: "Cyber Teal",
    tagline: "Electric product UI",
    swatches: ["#0d9488", "#38bdf8", "#f97316"],
  },
  {
    id: "aurora",
    name: "Aurora",
    tagline: "Mint glow nights",
    swatches: ["#34d399", "#67e8f9", "#a3e635"],
  },
  {
    id: "ember",
    name: "Ember",
    tagline: "Warm founder energy",
    swatches: ["#f97316", "#fb7185", "#fbbf24"],
  },
  {
    id: "ocean",
    name: "Deep Ocean",
    tagline: "Calm executive blue",
    swatches: ["#3b82f6", "#22d3ee", "#60a5fa"],
  },
  {
    id: "noir",
    name: "Noir Signal",
    tagline: "Minimal high-contrast",
    swatches: ["#e5e5e5", "#a3a3a3", "#84cc16"],
  },
];

export const PALETTE_STORAGE_KEY = "portfolio-palette";
