/**
 * Procedural blueprint for the SOVRA headquarters that assembles as the visitor scrolls.
 *
 * Every element is a box: position, size, Y rotation and a "delay" between 0 and 1.
 * The delay is the scroll progress at which the block arrives. Blocks with a
 * negative delay are already standing when the page loads (the stepped podium
 * the hero opens on). The last blocks (the crown) land as the footer arrives.
 */
export type Block = {
  p: [number, number, number];
  s: [number, number, number];
  r: number;
  d: number;
  /** 1 = solid white architecture, 0 = dark glass */
  m: number;
};

const FLOORS = 14;
const FLOOR_H = 0.56;
const BASE_Y = 1.6;

export function buildBlueprint(): Block[] {
  const blocks: Block[] = [];
  const add = (p: Block["p"], s: Block["s"], d: number, r = 0, m = 1) => blocks.push({ p, s, r, d, m });

  // ---- Podium: an X of stepped platforms around a central core (visible at load)
  add([0, BASE_Y / 2, 0], [2.6, BASE_Y, 2.6], -1);
  for (let arm = 0; arm < 4; arm++) {
    const a = Math.PI / 4 + (arm * Math.PI) / 2;
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    for (let k = 0; k < 4; k++) {
      const h = BASE_Y - 0.1 - k * 0.36;
      const dist = 1.85 + k * 0.92;
      add([dx * dist, h / 2, dz * dist], [0.95, h, 1.25], -1, -a);
    }
    // a raised plinth half way along each arm, like a landing
    const dist = 3.3;
    add([dx * dist, 1.18, dz * dist], [0.7, 0.24, 0.9], -1, -a);
  }

  // ---- Tower: floor by floor
  const span = 0.84; // tower occupies progress 0.04 to 0.88
  for (let f = 0; f < FLOORS; f++) {
    const y = BASE_Y + f * FLOOR_H;
    const setback = f >= 10 ? 0.78 : f >= 6 ? 0.9 : 1;
    const w = 2.5 * setback;
    const t0 = 0.04 + (f / FLOORS) * span;
    const step = span / FLOORS;
    const half = w / 2;

    // floor slab
    add([0, y + 0.04, 0], [w + 0.18, 0.08, w + 0.18], t0);
    // dark glass core of the floor
    add([0, y + FLOOR_H / 2 + 0.04, 0], [w - 0.3, FLOOR_H - 0.1, w - 0.3], t0 + step * 0.2, 0, 0);
    // corner columns
    for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      add([cx * (half - 0.06), y + FLOOR_H / 2 + 0.04, cz * (half - 0.06)], [0.16, FLOOR_H - 0.08, 0.16], t0 + step * 0.3);
    }
    // facade fins, 3 per side
    for (let side = 0; side < 4; side++) {
      for (let i = -1; i <= 1; i++) {
        const off = i * (w / 4);
        const along = side % 2 === 0;
        const sign = side < 2 ? 1 : -1;
        const px = along ? off : sign * (half + 0.02);
        const pz = along ? sign * (half + 0.02) : off;
        add([px, y + FLOOR_H / 2 + 0.04, pz], along ? [0.05, FLOOR_H - 0.12, 0.14] : [0.14, FLOOR_H - 0.12, 0.05], t0 + step * (0.45 + 0.1 * (i + 1)));
      }
    }
    // cantilevered terraces: the platforms reaching out from the tower
    if (f === 3 || f === 8) {
      const dir = f === 3 ? 1 : -1;
      add([dir * (half + 0.9), y + 0.12, 0.3 * dir], [1.9, 0.24, 1.3], t0 + step * 0.8);
      add([dir * (half + 1.6), y + 0.42, 0.3 * dir], [0.5, 0.36, 1.3], t0 + step * 0.9);
    }
    if (f === 5 || f === 11) {
      const dir = f === 5 ? 1 : -1;
      add([0.2 * dir, y + 0.12, dir * (half + 0.8)], [1.2, 0.24, 1.7], t0 + step * 0.85);
    }
  }

  // ---- Crown: sovereign blades on top
  const topY = BASE_Y + FLOORS * FLOOR_H;
  add([0, topY + 0.06, 0], [2.3, 0.12, 2.3], 0.885);
  const heights = [0.7, 1.15, 1.7, 1.15, 0.7];
  for (let side = 0; side < 2; side++) {
    heights.forEach((h, i) => {
      const x = (i - 2) * 0.42;
      const z = side === 0 ? 0.85 : -0.85;
      add([x, topY + 0.12 + h / 2, z], [0.16, h, 0.16], 0.9 + i * 0.012 + side * 0.03);
    });
  }
  for (let side = 0; side < 2; side++) {
    [0.7, 1.15, 0.7].forEach((h, i) => {
      const z = (i - 1) * 0.55;
      const x = side === 0 ? 0.85 : -0.85;
      add([x, topY + 0.12 + h / 2, z], [0.16, h, 0.16], 0.95 + i * 0.01);
    });
  }
  // spire
  add([0, topY + 1.4, 0], [0.12, 2.6, 0.12], 0.985);

  return blocks;
}

export const TOWER_TOP = BASE_Y + FLOORS * FLOOR_H + 2.7;
