/**
 * Procedural blueprint for THRONZ HQ: a twisting glass skyscraper that assembles as
 * the visitor scrolls. Three part types share one format:
 *   structure = white architectural concrete/aluminium
 *   glass     = reflective curtain wall
 *   light     = cyan emissive light strips (picked up by bloom)
 * "d" is the scroll progress (0..1) at which a part lands. Negative = standing at load.
 */
export type Part = { p: [number, number, number]; s: [number, number, number]; r: number; d: number };
export type Blueprint = { structure: Part[]; glass: Part[]; light: Part[]; topY: number };

export const FLOORS = 26;
const FH = 0.46;
const BASE = 1.9;

export function buildBlueprint(): Blueprint {
  const structure: Part[] = [];
  const glass: Part[] = [];
  const light: Part[] = [];

  const rot = (x: number, z: number, a: number): [number, number] => [x * Math.cos(a) - z * Math.sin(a), x * Math.sin(a) + z * Math.cos(a)];

  // ---------------- Podium: an X of stepped platforms (visible at load, like the reference)
  structure.push({ p: [0, BASE / 2, 0], s: [4.4, BASE, 4.4], r: 0, d: -1 });
  glass.push({ p: [0, 0.55, 0], s: [4.5, 0.9, 4.5], r: 0, d: -1 }); // glazed lobby band
  light.push({ p: [0, 0.03, 0], s: [4.62, 0.05, 4.62], r: 0, d: -1 });
  for (let arm = 0; arm < 4; arm++) {
    const a = Math.PI / 4 + (arm * Math.PI) / 2;
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    for (let k = 0; k < 5; k++) {
      const h = BASE - 0.05 - k * 0.34;
      const dist = 2.9 + k * 1.05;
      structure.push({ p: [dx * dist, h / 2, dz * dist], s: [1.1, h, 1.7], r: -a, d: -1 });
      light.push({ p: [dx * dist, 0.025, dz * dist], s: [1.16, 0.05, 1.76], r: -a, d: -1 });
      // cyan reveal line under each tread
      light.push({ p: [dx * (dist + 0.56), h - 0.06, dz * (dist + 0.56)], s: [0.02, 0.025, 1.7], r: -a, d: -1 });
    }
  }

  // ---------------- Tower: 26 twisting, tapering floors
  const span = 0.82;
  let lastW = 0;
  let lastRot = 0;
  for (let f = 0; f < FLOORS; f++) {
    const y = BASE + f * FH;
    const k = f / FLOORS;
    const w = 3.5 * (1 - 0.22 * Math.pow(k, 1.4));
    const a = f * 0.036;
    const t0 = 0.03 + k * span;
    const st = span / FLOORS;
    const h = w / 2;
    lastW = w;
    lastRot = a;

    structure.push({ p: [0, y + 0.045, 0], s: [w + 0.34, 0.09, w + 0.34], r: a, d: t0 });
    if (f % 3 === 0) light.push({ p: [0, y + 0.005, 0], s: [w + 0.37, 0.028, w + 0.37], r: a, d: t0 + st * 0.1 });
    glass.push({ p: [0, y + 0.09 + (FH - 0.09) / 2, 0], s: [w - 0.06, FH - 0.09, w - 0.06], r: a, d: t0 + st * 0.25 });

    for (const [cx, cz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const [x, z] = rot(cx * (h + 0.06), cz * (h + 0.06), -a);
      structure.push({ p: [x, y + FH / 2 + 0.045, z], s: [0.2, FH - 0.09, 0.2], r: a, d: t0 + st * 0.35 });
    }
    // curtain wall mullions, 3 per face
    for (let side = 0; side < 4; side++) {
      for (let i = -1; i <= 1; i++) {
        const off = i * (w / 4);
        const lx = side % 2 === 0 ? off : (side === 1 ? 1 : -1) * (h + 0.01);
        const lz = side % 2 === 0 ? (side === 0 ? 1 : -1) * (h + 0.01) : off;
        const [x, z] = rot(lx, lz, -a);
        const sz: [number, number, number] = side % 2 === 0 ? [0.025, FH - 0.1, 0.06] : [0.06, FH - 0.1, 0.025];
        structure.push({ p: [x, y + FH / 2 + 0.045, z], s: sz, r: a, d: t0 + st * (0.5 + 0.12 * (i + 1)) });
      }
    }
    // cantilevered sky gardens
    if (f === 7 || f === 15 || f === 21) {
      const dir = f === 15 ? -1 : 1;
      const len = f === 21 ? 2.2 : 2.9;
      const [x, z] = rot(dir * (h + len / 2 - 0.2), 0.4 * dir, -a);
      structure.push({ p: [x, y + 0.14, z], s: [len, 0.26, 2.2], r: a, d: t0 + st * 0.7 });
      light.push({ p: [x, y - 0.005, z], s: [len + 0.03, 0.03, 2.23], r: a, d: t0 + st * 0.75 });
      const [gx, gz] = rot(dir * (h + len - 0.25), 0.4 * dir, -a);
      glass.push({ p: [gx, y + 0.45, gz], s: [0.05, 0.36, 2.15], r: a, d: t0 + st * 0.85 });
    }
  }

  // ---------------- Crown: stepped tapering rings, light bands and spire
  let y = BASE + FLOORS * FH;
  for (let i = 0; i < 5; i++) {
    const w = lastW * (0.92 - i * 0.15);
    const hh = 0.32 - i * 0.03;
    const a = lastRot + (i + 1) * 0.06;
    const d = 0.86 + i * 0.022;
    structure.push({ p: [0, y + 0.04, 0], s: [w + 0.2, 0.08, w + 0.2], r: a, d });
    glass.push({ p: [0, y + 0.08 + hh / 2, 0], s: [w, hh, w], r: a, d: d + 0.006 });
    light.push({ p: [0, y + 0.08 + hh, 0], s: [w + 0.04, 0.03, w + 0.04], r: a, d: d + 0.01 });
    y += 0.08 + hh;
  }
  structure.push({ p: [0, y + 1.5, 0], s: [0.12, 3, 0.12], r: 0, d: 0.975 });
  light.push({ p: [0, y + 3.05, 0], s: [0.14, 0.14, 0.14], r: 0, d: 0.985 });

  return { structure, glass, light, topY: y };
}
