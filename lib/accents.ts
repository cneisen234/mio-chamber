/** The seal's colors, for something that comes in several of them. */
export const ACCENTS = {
  green: { text: "text-green-deep", fill: "bg-green-deep" },
  sky: { text: "text-sky-deep", fill: "bg-sky-deep" },
  navy: { text: "text-navy", fill: "bg-navy" },
};
export type Accent = keyof typeof ACCENTS;
