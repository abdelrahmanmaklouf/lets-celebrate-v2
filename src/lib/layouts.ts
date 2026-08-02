export type LayoutName =
  | "collage"
  | "triangle"
  | "polaroids"
  | "leftLargeTwoSmall"
  | "horizontal";

export interface SlotStyle {
  top: string;
  left: string;
  width: string;
  height: string;
  rotate: number;
  z: number;
}

/** Position presets per layout, keyed by slot index (supports up to 4 photos). */
const PRESETS: Record<LayoutName, SlotStyle[]> = {
  collage: [
    { top: "6%", left: "6%", width: "44%", height: "46%", rotate: -4, z: 2 },
    { top: "2%", left: "54%", width: "40%", height: "38%", rotate: 3, z: 3 },
    { top: "50%", left: "8%", width: "38%", height: "42%", rotate: 2, z: 1 },
    { top: "46%", left: "50%", width: "44%", height: "48%", rotate: -3, z: 4 },
  ],
  triangle: [
    { top: "4%", left: "30%", width: "40%", height: "46%", rotate: -2, z: 3 },
    { top: "52%", left: "4%", width: "38%", height: "44%", rotate: 4, z: 2 },
    { top: "52%", left: "56%", width: "38%", height: "44%", rotate: -3, z: 1 },
    { top: "52%", left: "56%", width: "38%", height: "44%", rotate: -3, z: 1 },
  ],
  polaroids: [
    { top: "18%", left: "10%", width: "38%", height: "44%", rotate: -8, z: 1 },
    { top: "8%", left: "32%", width: "40%", height: "46%", rotate: 3, z: 3 },
    { top: "20%", left: "52%", width: "38%", height: "44%", rotate: 9, z: 2 },
    { top: "20%", left: "52%", width: "38%", height: "44%", rotate: 9, z: 2 },
  ],
  leftLargeTwoSmall: [
    { top: "6%", left: "4%", width: "52%", height: "86%", rotate: -2, z: 2 },
    { top: "6%", left: "60%", width: "36%", height: "40%", rotate: 3, z: 3 },
    { top: "50%", left: "60%", width: "36%", height: "40%", rotate: -3, z: 1 },
    { top: "50%", left: "60%", width: "36%", height: "40%", rotate: -3, z: 1 },
  ],
  horizontal: [
    { top: "18%", left: "2%", width: "30%", height: "62%", rotate: -3, z: 1 },
    { top: "8%", left: "35%", width: "30%", height: "80%", rotate: 0, z: 3 },
    { top: "18%", left: "68%", width: "30%", height: "62%", rotate: 3, z: 1 },
    { top: "18%", left: "68%", width: "30%", height: "62%", rotate: 3, z: 1 },
  ],
};

export const ALL_LAYOUTS: LayoutName[] = [
  "collage",
  "triangle",
  "polaroids",
  "leftLargeTwoSmall",
  "horizontal",
];

export function getSlotStyles(layout: LayoutName, count: number): SlotStyle[] {
  return PRESETS[layout].slice(0, Math.max(count, 2));
}
