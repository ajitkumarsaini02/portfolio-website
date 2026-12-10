import { ICO_VERTS, ICO_EDGES, OCTA_VERTS, OCTA_EDGES, createOrbitalRing, rotate3D, project3D } from "./geometry3d";

const RING_1 = createOrbitalRing(1.38, 56, 1.05, 0.35);
const RING_2 = createOrbitalRing(1.62, 64, -0.75, -0.45);
const STARS = Array.from({ length: 28 }, (_, i) => [
  Math.sin(i * 12.9898) * 1.9,
  Math.cos(i * 78.233) * 1.35,
  Math.sin(i * 45.164) * 1.2,
]);

const drawWire = (ctx, verts, edges, cx, cy, scale, ax, ay, rgb, accentRgb, baseAlpha) => {
  const proj = verts.map((v) => project3D(rotate3D(v, ax, ay), cx, cy, scale));
  edges.forEach(([a, b]) => {
    const p1 = proj[a], p2 = proj[b];
    const depth = Math.max(0.15, ((p1.z + p2.z) * 0.5 + 1.2) / 2.4);
    ctx.strokeStyle = `rgba(${rgb}, ${(baseAlpha * depth).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  });
  proj.forEach((p) => {
    ctx.fillStyle = `rgba(${accentRgb}, ${(baseAlpha * 1.45).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.9 * p.factor, 0, Math.PI * 2);
    ctx.fill();
  });
};

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const accentRgb = isLight ? "5, 150, 105" : "224, 90, 71";
  const scrollShift = (window.scrollY || 0) * 0.0007;
  const cx = w > 860 ? w * 0.76 : w * 0.5;
  const cy = h * 0.5;
  const scale = Math.min(w, h) * (w > 860 ? 0.25 : 0.28);
  const ax = angleX + mouseY + scrollShift;
  const ay = angleY + mouseX;

  [RING_1, RING_2].forEach((ring, idx) => {
    const proj = ring.map((v) => project3D(rotate3D(v, ax * 0.8, ay * (idx ? -0.9 : 1.1)), cx, cy, scale));
    ctx.strokeStyle = `rgba(${lineRgb}, ${isLight ? 0.11 : 0.08})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    proj.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.stroke();
  });

  drawWire(ctx, ICO_VERTS, ICO_EDGES, cx, cy, scale, ax, ay, lineRgb, accentRgb, isLight ? 0.22 : 0.18);
  drawWire(ctx, OCTA_VERTS, OCTA_EDGES, cx, cy, scale, -ax * 1.2, -ay * 1.3, accentRgb, accentRgb, isLight ? 0.32 : 0.28);

  STARS.forEach((s) => {
    const p = project3D(rotate3D(s, ax * 0.3, ay * 0.4), w * 0.5, cy, Math.max(w, h) * 0.35);
    ctx.fillStyle = `rgba(${lineRgb}, ${isLight ? 0.16 : 0.14})`;
    ctx.fillRect(p.x, p.y, 1.8, 1.8);
  });
};

export { drawBackground3DScene };
