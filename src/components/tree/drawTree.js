import { SEED_DEPTH, TRUNK_HEIGHT } from "./treeModel";

const INK = "#12251B";
const BARK = "#24382B";
const BARK_LIGHT = "#4A6350";
const LEAVES = ["#1E4731", "#2F6B3A", "#5B8F3B", "#9DBF4B", "#C25E37"];

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const pop = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2);

// Each leaf colour is painted once per size, then stamped. Stamping a size close to the
// one needed, instead of shrinking a big leaf, keeps thousands of leaves fast.
const SIZES = [12, 24, 48, 96];
const makeSprites = (size) =>
  LEAVES.map((color) => {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size / 2;
    const g = c.getContext("2d");
    g.scale(size / 96, size / 96);
    const blade = () => {
      g.beginPath();
      g.moveTo(2, 24);
      g.bezierCurveTo(24, 0, 62, 2, 94, 24);
      g.bezierCurveTo(62, 46, 24, 48, 2, 24);
    };
    blade();
    g.fillStyle = color;
    g.fill();
    g.save();
    blade();
    g.clip();
    g.fillStyle = "rgba(255,255,255,0.13)";
    g.fillRect(0, 0, 96, 24);
    g.restore();
    g.strokeStyle = "rgba(247,245,238,0.4)";
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(2, 24);
    g.lineTo(86, 24);
    g.stroke();
    return c;
  });

// Camera stops. u runs from 0 (seed) to 7 (whole tree); branch k is active from k + 1 to k + 2.
const cameraKeys = (w, h, tree, phone) => {
  const top = 80;
  const keys = [
    { u: 0, x: 0, y: 0, z: h / 420, fx: w / 2, fy: h * (phone ? 0.47 : 0.55) },
    { u: 0.34, x: 0, y: 0, z: h / 460, fx: w / 2, fy: h * (phone ? 0.49 : 0.56) },
    { u: 0.95, x: 0, y: -240, z: h / 800, fx: w / 2, fy: h * 0.55 },
  ];
  tree.limbs.forEach((l, k) => {
    const key = phone
      ? { x: l.side * 170, y: -l.h - 130, z: w / 620, fx: w / 2, fy: top + (h - top) * 0.2 }
      : { x: 0, y: -l.h - 90, z: Math.max(h / 800, w / 1650), fx: w * (l.side > 0 ? 0.2 : 0.8), fy: (h + top) / 2 };
    keys.push({ u: k + 1.28, ...key }, { u: k + 1.84, ...key });
  });
  // On phones the list of services needs about 385px of soil below the tree.
  const ground = phone ? Math.min(0.53, (h - 385) / h) : 0.79;
  const z = Math.min((w * (phone ? 0.98 : 0.62)) / 1640, (h * ground - top - 24) / 1540);
  keys.push({ u: 6.6, x: 0, y: 0, z, fx: w / 2, fy: h * ground }, { u: 7, x: 0, y: 0, z, fx: w / 2, fy: h * ground });
  return keys;
};

const cameraAt = (keys, u) => {
  let i = 0;
  while (i < keys.length - 2 && u > keys[i + 1].u) i += 1;
  const a = keys[i];
  const b = keys[i + 1];
  const t = ease(clamp((u - a.u) / (b.u - a.u)));
  const cam = {};
  ["x", "y", "fx", "fy"].forEach((k) => { cam[k] = lerp(a[k], b[k], t); });
  cam.z = Math.exp(lerp(Math.log(a.z), Math.log(b.z), t));
  return cam;
};

const shoot = Array.from({ length: 13 }, (_, i) => [Math.sin(i / 2.4) * 2.2 * (1 - i / 12), SEED_DEPTH * (1 - i / 12)]);
const tapRoot = Array.from({ length: 13 }, (_, i) => [Math.sin(i / 2) * 5 * (i / 12), i * 17]);

// A limb that always ends in a fine point, however far it has grown.
const taper = (g, pts, grown, width, shift = 0) => {
  const n = grown * (pts.length - 1);
  if (n <= 0.05 || width <= 0) return;
  const left = [];
  const right = [];
  const last = Math.ceil(n);
  for (let i = 0; i <= last; i += 1) {
    let [x, y] = pts[Math.min(i, pts.length - 1)];
    const [px, py] = pts[Math.max(0, i - 1)];
    const [qx, qy] = pts[Math.min(pts.length - 1, i + 1)];
    const f = Math.min(i, n);
    if (i > n) {
      const k = n - (i - 1);
      x = px + (x - px) * k;
      y = py + (y - py) * k;
    }
    const dx = qx - px;
    const dy = qy - py;
    const d = Math.hypot(dx, dy) || 1;
    const r = (width / 2) * (1 - f / n) ** 0.72 + 0.5;
    const nx = (-dy / d) * r;
    const ny = (dx / d) * r;
    left.push([x + nx + shift * r, y + ny]);
    right.push([x - nx + shift * r, y - ny]);
  }
  g.beginPath();
  g.moveTo(left[0][0], left[0][1]);
  for (let i = 1; i < left.length; i += 1) g.lineTo(left[i][0], left[i][1]);
  for (let i = right.length - 1; i >= 0; i -= 1) g.lineTo(right[i][0], right[i][1]);
  g.closePath();
  g.fill();
};

const HILLS = [
  { f: 0.3, color: "#E6E6D4", amp: 92, lift: 118, len: 610, off: 0.4 },
  { f: 0.5, color: "#D5DDC3", amp: 58, lift: 64, len: 430, off: 2.2 },
  { f: 0.74, color: "#BCCBA6", amp: 30, lift: 24, len: 330, off: 4.1 },
];

export const createTreePainter = (tree) => {
  const spriteSets = SIZES.map(makeSprites);
  const sprites = spriteSets[3];
  let keys = [];
  let W = 0;
  let H = 0;
  let dpr = 1;
  let phone = false;
  let baked = new Map();

  const resize = (w, h, ratio, isPhone) => {
    W = w;
    H = h;
    dpr = ratio;
    phone = isPhone;
    keys = cameraKeys(w, h, tree, isPhone);
    baked = new Map();
  };

  const backdrop = (g, cam, u) => {
    const rise = -cam.y * cam.z;
    const s = H / 760;
    g.fillStyle = "#F7F5EE";
    g.fillRect(0, 0, W, H);

    const sx = W * (phone ? 0.76 : 0.73) - u * W * 0.012;
    const sy = H * (phone ? 0.47 : 0.34) + rise * 0.1 - u * 8;
    const sr = (phone ? 62 : 96) * s;
    const glow = g.createRadialGradient(sx, sy, sr * 0.6, sx, sy, sr * 3.4);
    glow.addColorStop(0, "rgba(226,150,108,0.24)");
    glow.addColorStop(1, "rgba(226,150,108,0)");
    g.fillStyle = glow;
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#EBC3A6";
    g.beginPath();
    g.arc(sx, sy, sr, 0, 7);
    g.fill();

    HILLS.forEach((l) => {
      const base = cam.fy + rise * l.f - l.lift * s;
      if (base - l.amp * s > H) return;
      g.fillStyle = l.color;
      g.beginPath();
      g.moveTo(0, H);
      for (let x = 0; x <= W + 24; x += 24) {
        const v = (x - W / 2 + (cam.fx - W / 2) * l.f + cam.x * l.f * cam.z * -1) / s / l.len + l.off;
        g.lineTo(x, base - (Math.sin(v) * 0.62 + Math.sin(v * 2.3 + 1) * 0.25) * l.amp * s);
      }
      g.lineTo(W + 24, H);
      g.fill();
    });
  };

  const soil = (g, cam, u) => {
    const y0 = cam.fy - cam.y * cam.z;
    if (y0 > H + 30) return;
    const top = (x) => y0 + Math.sin((x - cam.fx) / 190) * 4;
    g.fillStyle = INK;
    g.beginPath();
    g.moveTo(0, H + 2);
    for (let x = 0; x <= W + 20; x += 20) g.lineTo(x, top(x));
    g.lineTo(W + 20, H + 2);
    g.fill();
    g.strokeStyle = "rgba(247,245,238,0.07)";
    g.lineWidth = 1;
    for (let i = 1; i < 6; i += 1) {
      g.beginPath();
      for (let x = 0; x <= W + 20; x += 20) {
        const y = y0 + i * i * 13 * cam.z + Math.sin((x - cam.fx) / (150 + i * 40) + i) * 7;
        if (x) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.stroke();
    }
    // Small stones, fixed in the soil so they move with it.
    for (let i = 0; i < 46; i += 1) {
      const a = Math.abs(Math.sin((i + 1) * 78.233) * 43758.5453) % 1;
      const b = Math.abs(Math.sin((i + 1) * 39.425) * 24634.6345) % 1;
      const x = cam.fx + ((a - 0.5) * 1500 - cam.x) * cam.z;
      const y = y0 + (16 + b * 210) * cam.z;
      if (x < -20 || x > W + 20 || y > H + 20) continue;
      g.fillStyle = i % 3 ? "rgba(247,245,238,0.09)" : "rgba(185,169,138,0.26)";
      g.beginPath();
      g.ellipse(x, y, (1.6 + a * 3.4) * cam.z, (1.1 + b * 2) * cam.z, a * 3, 0, 7);
      g.fill();
    }
    // Young grass along the surface.
    g.strokeStyle = "#1E4731";
    g.lineWidth = Math.max(1, 1.6 * cam.z);
    g.beginPath();
    for (let x = (((cam.fx - cam.x * cam.z) % 17) + 17) % 17; x < W; x += 17) {
      const i = Math.round((x - cam.fx + cam.x * cam.z) / 17);
      const n = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
      if (n < 0.45) continue;
      const len = (5 + n * 11) * clamp(u * 1.4 + 0.25) * Math.min(1.2, cam.z + 0.35);
      const y = top(x) + 1;
      g.moveTo(x, y);
      g.quadraticCurveTo(x + (n - 0.7) * 6, y - len * 0.6, x + (n - 0.7) * 20, y - len);
    }
    g.stroke();
  };

  const paintLeaves = (g, limb, q, cam, time, back, view = { w: W, h: H, dpr }) => {
    const { z } = cam;
    const need = 34 * z * view.dpr;
    const set = SIZES.findIndex((s) => s >= need);
    const level = set < 0 ? 3 : set;
    const stamps = spriteSets[level];
    const px = SIZES[level];
    for (const l of limb.leaves) {
      if (l.back !== back) continue;
      const k = pop((q - l.t) / 0.14);
      if (k <= 0) continue;
      const x = cam.fx + (l.x - cam.x) * z;
      const y = cam.fy + (l.y - cam.y) * z;
      if (x < -40 || x > view.w + 40 || y < -40 || y > view.h + 40) continue;
      const a = l.a + Math.sin(time * 1.1 + l.phase + l.x * 0.004) * 0.07;
      const m = ((l.size * k * z) / px) * view.dpr;
      const c = Math.cos(a) * m;
      const s = Math.sin(a) * m;
      g.setTransform(c, s, -s, c, x * view.dpr, y * view.dpr);
      g.drawImage(stamps[back && l.color < 4 ? Math.max(0, l.color - 1) : l.color], 0, -px / 4);
    }
  };

  // A finished branch is saved as two pictures (leaves behind and in front of the wood),
  // so only the branch that is growing is drawn leaf by leaf.
  const bake = (limb, scale, time) => {
    const xs = limb.leaves.map((l) => l.x);
    const ys = limb.leaves.map((l) => l.y);
    const x = Math.min(...xs) - 50;
    const y = Math.min(...ys) - 50;
    const w = Math.max(...xs) + 50 - x;
    const h = Math.max(...ys) + 50 - y;
    const layer = (back) => {
      const c = document.createElement("canvas");
      c.width = Math.ceil(w * scale);
      c.height = Math.ceil(h * scale);
      paintLeaves(c.getContext("2d"), limb, 1, { x, y, z: scale, fx: 0, fy: 0 }, time, back, { w: c.width, h: c.height, dpr: 1 });
      return c;
    };
    return { x, y, w, h, back: layer(true), front: layer(false) };
  };

  const paintWood = (g, limb, q, age) => {
    for (const b of limb.wood) {
      const grown = ease(clamp((q - b.t0) / (b.t1 - b.t0)));
      if (grown <= 0) continue;
      taper(g, b.pts, grown, b.twig ? b.w : b.w * age * (0.35 + 0.65 * grown));
    }
  };

  // Returns the camera, so the labels can be placed on the branch tips.
  const draw = (g, u, time) => {
    const cam = cameraAt(keys, u);
    const world = () => g.setTransform(cam.z * dpr, 0, 0, cam.z * dpr, (cam.fx - cam.x * cam.z) * dpr, (cam.fy - cam.y * cam.z) * dpr);
    const screen = () => g.setTransform(dpr, 0, 0, dpr, 0, 0);

    screen();
    backdrop(g, cam, u);
    soil(g, cam, u);

    const groundVisible = cam.fy - cam.y * cam.z < H + 10;
    if (groundVisible) {
      world();
      g.fillStyle = "#B9A98A";
      tree.roots.forEach((r) => {
        const grown = ease(clamp((u - r.t0) / (r.t1 - r.t0)));
        taper(g, r.pts, grown, r.w * (0.35 + 0.65 * clamp(u / 4)));
      });
      const shootAlpha = 1 - clamp((u - 0.6) / 0.25);
      if (shootAlpha > 0) {
        g.globalAlpha = shootAlpha;
        g.fillStyle = "#9DBF4B";
        taper(g, shoot, ease(clamp((u - 0.1) / 0.28)), 8);
        g.globalAlpha = 1;
        g.fillStyle = "#B9A98A";
      }
      // The main root, which takes over from the first shoot as the trunk gains weight.
      const tap = clamp((u - 0.42) / 0.3);
      if (tap > 0) taper(g, tapRoot, 1, lerp(13, 46, clamp((u - 0.55) / 5)) * tap);
      const seed = 1 - clamp((u - 0.8) / 0.5);
      if (seed > 0) {
        g.globalAlpha = seed;
        const warm = g.createRadialGradient(0, SEED_DEPTH, 4, 0, SEED_DEPTH, 62);
        warm.addColorStop(0, "rgba(226,150,108,0.42)");
        warm.addColorStop(1, "rgba(226,150,108,0)");
        g.fillStyle = warm;
        g.fillRect(-62, SEED_DEPTH - 62, 124, 124);
        // Two halves that part a little as the shoot leaves the seed.
        const gap = 0.16 * ease(clamp((u - 0.06) / 0.2));
        [-1, 1].forEach((s) => {
          g.save();
          g.translate(0, SEED_DEPTH + 12);
          g.rotate(0.3 + s * gap);
          g.fillStyle = s < 0 ? "#C25E37" : "#D9794F";
          g.beginPath();
          g.ellipse(0, -10, 12, 17, 0, s < 0 ? Math.PI / 2 : -Math.PI / 2, s < 0 ? Math.PI * 1.5 : Math.PI / 2);
          g.fill();
          g.restore();
        });
        g.globalAlpha = 1;
      }
    }

    const limbs = tree.limbs.map((l, k) => ({ l, close: true, phase: k * 1.9, done: u - (k + 1.72), q: clamp((u - (k + 0.98)) / 0.72), age: 0.62 + 0.38 * clamp((u - k - 1) / 3) }));
    const crown = tree.crown.map((l, i) => ({ l, phase: i * 2.3, done: u - (6.37 + i * 0.05), q: clamp((u - 5.6 - i * 0.05) / 0.75), age: 1 }));
    const all = [...crown, ...limbs].filter((b) => b.q > 0);

    all.forEach((b) => {
      if (b.done < 0) return;
      if (!baked.has(b.l)) baked.set(b.l, bake(b.l, (b.close ? keys[3].z : cam.z) * dpr, time));
      b.art = baked.get(b.l);
      b.sway = Math.sin(time * 0.8 + b.phase) * 0.005 * clamp(b.done / 0.25);
    });
    // Turns the whole branch very slightly around the point where it joins the trunk.
    const branch = (b) => {
      world();
      if (!b.sway) return;
      g.translate(b.l.start.x, b.l.start.y);
      g.rotate(b.sway);
      g.translate(-b.l.start.x, -b.l.start.y);
    };
    const leaves = (b, back) => {
      if (!b.art) {
        paintLeaves(g, b.l, b.q, cam, time, back);
        return;
      }
      branch(b);
      g.drawImage(back ? b.art.back : b.art.front, b.art.x, b.art.y, b.art.w, b.art.h);
    };

    all.forEach((b) => leaves(b, true));

    // The trunk always stays a little ahead of the branch that comes next.
    const height = u < 1 ? 330 * ease(clamp((u - 0.34) / 0.66)) : Math.min(TRUNK_HEIGHT, 330 + 230 * ease(clamp((u - 1) / 0.5)) + (u - 1) * 165);
    const grown = height / TRUNK_HEIGHT;
    const width = u < 1 ? 5 + 17 * clamp(u) : lerp(22, 96, clamp((u - 1) / 5.4) ** 0.62);
    g.fillStyle = BARK;
    all.forEach((b) => {
      branch(b);
      paintWood(g, b.l, b.q, b.age);
    });
    world();
    if (height > 1) {
      taper(g, tree.trunk, grown, width);
      // A flare where the trunk meets the soil.
      const flare = width * 0.62;
      const [bx] = tree.trunk[0];
      g.beginPath();
      g.moveTo(bx - width * 0.46, -width * 1.1);
      g.quadraticCurveTo(bx - width * 0.5, -4, bx - width * 0.5 - flare, 5);
      g.lineTo(bx + width * 0.5 + flare, 5);
      g.quadraticCurveTo(bx + width * 0.5, -4, bx + width * 0.46, -width * 1.1);
      g.fill();
      g.globalAlpha = 0.5 * clamp((u - 0.8) / 1.5);
      g.fillStyle = BARK_LIGHT;
      taper(g, tree.trunk, grown * 0.94, width * 0.16, 3.6);
      taper(g, tree.trunk, grown * 0.72, width * 0.06, -4);
      g.globalAlpha = 1;
    }

    // Leaves at the growing tip, from the first sprout until the crown takes over.
    const tuft = clamp((u - 0.4) / 0.35) * (1 - clamp((u - 5.7) / 0.5));
    if (tuft > 0) {
      const size = lerp(30, 46, clamp(u - 0.5));
      for (let i = 0; i < 9; i += 1) {
        const h = height - i * 17 - 2;
        if (h < 16) break;
        const p = tree.trunk[Math.min(tree.trunk.length - 1, Math.round((h / TRUNK_HEIGHT) * 70))];
        const side = i % 2 ? 1 : -1;
        const a = i === 0 ? -Math.PI / 2 : -Math.PI / 2 + side * (0.5 + i * 0.1) + Math.sin(time * 1.2 + i) * 0.05;
        const m = ((size * (0.62 + Math.min(i, 5) * 0.1) * tuft * cam.z) / 96) * dpr;
        const c = Math.cos(a) * m;
        const s = Math.sin(a) * m;
        g.setTransform(c, s, -s, c, (cam.fx + (p[0] - cam.x) * cam.z) * dpr, (cam.fy + (-h - cam.y) * cam.z) * dpr);
        g.drawImage(sprites[i < 3 ? 3 : 2], 0, -24);
      }
    }

    all.forEach((b) => leaves(b, false));
    screen();
    return cam;
  };

  return { resize, draw };
};
