// Builds the tree once, from a fixed seed, so it looks the same on every visit.
// World units: the ground is y = 0 and up is negative.
const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const rad = (d) => (d * Math.PI) / 180;

// lean is measured from straight up: negative is left, positive is right.
const path = (x, y, lean, len, bend, steps, wobble, rand) => {
  const pts = [[x, y]];
  let a = lean;
  for (let i = 0; i < steps; i += 1) {
    a += bend / steps + (rand() - 0.5) * wobble;
    x += (Math.sin(a) * len) / steps;
    y -= (Math.cos(a) * len) / steps;
    pts.push([x, y]);
  }
  return pts;
};

const at = (pts, f) => {
  const p = f * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(p));
  const k = p - i;
  const [ax, ay] = pts[i];
  const [bx, by] = pts[i + 1];
  return { x: ax + (bx - ax) * k, y: ay + (by - ay) * k, lean: Math.atan2(bx - ax, ay - by) };
};

export const TRUNK_HEIGHT = 1190;
// How far below the ground the seed lies.
export const SEED_DEPTH = 80;
// One limb for each service group, from the lowest to the highest.
const LIMBS = [
  { side: 1, h: 430, len: 760, lean: 68, bend: -14, w: 36 },
  { side: -1, h: 590, len: 740, lean: 64, bend: -14, w: 33 },
  { side: 1, h: 755, len: 660, lean: 58, bend: -14, w: 29 },
  { side: -1, h: 905, len: 560, lean: 51, bend: -14, w: 25 },
  { side: 1, h: 1035, len: 430, lean: 38, bend: -12, w: 21 },
];
// These fill the crown at the very end.
const CROWN = [
  { side: -1, h: 1090, len: 330, lean: 30, bend: -12, w: 17 },
  { side: 1, h: 1140, len: 300, lean: 14, bend: 8, w: 15 },
  { side: -1, h: 1165, len: 290, lean: 8, bend: 6, w: 14 },
  { side: 1, h: 900, len: 330, lean: 48, bend: -16, w: 15 },
  { side: -1, h: 1020, len: 360, lean: 44, bend: -16, w: 16 },
  { side: -1, h: 750, len: 400, lean: 58, bend: -24, w: 15 },
];

// When a limb that eases from t0 over `span` passes the point f, so nothing sprouts before its branch arrives.
const reach = (t0, span, f) => t0 + span * (0.5 - Math.sin(Math.asin(1 - 2 * Math.min(1, f)) / 3)) + 0.02;

const addLeaves = (leaves, pts, from, count, t0, span, size, rand) => {
  for (let i = 0; i < count; i += 1) {
    const f = from + (1 - from) * ((i + rand() * 0.8) / count);
    const p = at(pts, Math.min(0.999, f));
    const s = i % 2 ? 1 : -1;
    const c = rand();
    leaves.push({
      x: p.x, y: p.y,
      a: p.lean - Math.PI / 2 + s * rad(28 + rand() * 46),
      size: size * (0.72 + rand() * 0.56),
      color: c < 0.28 ? 0 : c < 0.58 ? 1 : c < 0.82 ? 2 : c < 0.965 ? 3 : 4,
      back: rand() < 0.42,
      t: Math.min(0.86, reach(t0, span, f)),
      phase: rand() * 6.28,
    });
  }
};

const buildLimb = (spec, trunk, rand, dense) => {
  const start = at(trunk, spec.h / TRUNK_HEIGHT);
  const main = path(start.x, start.y, rad(spec.lean) * spec.side, spec.len, rad(spec.bend) * spec.side, 22, 0.1, rand);
  const wood = [{ pts: main, w: spec.w, t0: 0, t1: 0.56 }];
  const leaves = [];
  addLeaves(leaves, main, 0.45, Math.round(12 * dense), 0, 0.56, 30, rand);
  const subs = Math.max(6, Math.round(spec.len / 52));
  for (let i = 0; i < subs; i += 1) {
    const f = 0.2 + (0.78 * i) / (subs - 1);
    const p = at(main, Math.min(0.99, f));
    const dir = i % 2 ? 1 : -1;
    const len = spec.len * 0.4 * (1.12 - f * 0.55) * (0.8 + rand() * 0.4);
    const pts = path(p.x, p.y, p.lean + dir * rad(34 + rand() * 22), len, -dir * rad(16 + rand() * 18), 10, 0.16, rand);
    const t0 = reach(0, 0.56, f);
    wood.push({ pts, w: spec.w * (0.4 - f * 0.16), t0, t1: t0 + 0.26 });
    addLeaves(leaves, pts, 0.28, Math.round(13 * dense), t0, 0.26, 30, rand);
    const twigs = Math.max(3, Math.round(len / 38));
    for (let j = 0; j < twigs; j += 1) {
      const g = 0.25 + (0.72 * j) / twigs;
      const q = at(pts, g);
      const td = j % 2 ? 1 : -1;
      const twig = path(q.x, q.y, q.lean + td * rad(30 + rand() * 30), 48 + rand() * 52, -td * rad(14), 5, 0.2, rand);
      const tt = reach(t0, 0.26, g);
      wood.push({ pts: twig, w: 2.6, t0: tt, t1: tt + 0.12, twig: true });
      addLeaves(leaves, twig, 0.12, Math.round(8 * dense), tt, 0.12, 28, rand);
    }
  }
  return { ...spec, wood, leaves, start, tip: main[main.length - 1], mid: at(main, 0.5) };
};

export const buildTree = (dense = 1) => {
  const rand = rng(26400);
  const trunk = [];
  for (let i = 0; i <= 70; i += 1) {
    const h = (TRUNK_HEIGHT * i) / 70;
    trunk.push([Math.sin(h / 235) * 13 + Math.sin(h / 92) * 3.5, -h]);
  }
  const roots = [-78, -52, -27, -6, 18, 44, 70, -98, 94].map((d, i) => ({
    pts: path(0, SEED_DEPTH * (0.25 + (i % 4) * 0.24), Math.PI + rad(d), 190 + rand() * 170, rad(d > 0 ? -22 : 22), 16, 0.34, rand),
    w: 15 - (i % 4) * 2.2,
    t0: 0.2 + i * 0.05,
    t1: 1.2 + i * 0.12,
  }));
  return {
    trunk,
    roots,
    limbs: LIMBS.map((l) => buildLimb(l, trunk, rand, dense)),
    crown: CROWN.map((l) => buildLimb(l, trunk, rand, dense)),
  };
};
