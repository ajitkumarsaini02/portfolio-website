import { createOrbitalRing, rotate3D, project3D } from "./geometry3d";

const RINGS = [
  { pts: createOrbitalRing(0.36, 84, 0.22, 0.12), speed: 1.3, tiltMul: 0.45, dashed: false, accent: true },
  { pts: createOrbitalRing(0.58, 96, -0.35, 0.24), speed: -0.95, tiltMul: 0.6, dashed: true, accent: false },
  { pts: createOrbitalRing(0.82, 108, 0.48, -0.18), speed: 0.75, tiltMul: 0.72, dashed: false, accent: true },
  { pts: createOrbitalRing(1.06, 120, -0.28, -0.32), speed: -0.55, tiltMul: 0.52, dashed: false, accent: false },
  { pts: createOrbitalRing(1.30, 128, 0.38, 0.26), speed: 0.42, tiltMul: 0.65, dashed: true, accent: true },
  { pts: createOrbitalRing(1.54, 136, -0.18, 0.10), speed: -0.3, tiltMul: 0.35, dashed: false, accent: false },
];

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, hoverBoost, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const accentRgb = isLight ? "5, 150, 105" : "224, 90, 71";
  const scrollShift = (window.scrollY || 0) * 0.00045;
  const cx = (w > 860 ? w * 0.74 : w * 0.5) + mouseX * 28;
  const cy = h * 0.5 + mouseY * 24;
  const scale = Math.min(w, h) * (w > 860 ? 0.34 : 0.3) * (1 + hoverBoost * 0.05);
  const ax = angleX * 0.45 + mouseY * 0.85 + scrollShift;
  const ay = angleY * 0.55 + mouseX * 0.85;

  const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.45);
  coreGlow.addColorStop(0, `rgba(${accentRgb}, ${isLight ? 0.12 : 0.1 + hoverBoost * 0.08})`);
  coreGlow.addColorStop(0.45, `rgba(${lineRgb}, ${isLight ? 0.04 : 0.03})`);
  coreGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
  ctx.fill();

  RINGS.forEach((ring, idx) => {
    const rAx = ax * ring.tiltMul;
    const rAy = ay * ring.speed + idx * 0.6;
    const proj = ring.pts.map((v) => project3D(rotate3D(v, rAx, rAy), cx, cy, scale));

    ctx.save();
    if (ring.dashed) ctx.setLineDash([4, 8]);
    ctx.lineWidth = idx % 2 === 0 ? 1.15 : 0.85;
    ctx.strokeStyle = `rgba(${lineRgb}, ${(isLight ? 0.14 : 0.12) + hoverBoost * 0.08})`;
    ctx.beginPath();
    proj.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    const nodeIdx = Math.floor(((angleY * 18 * Math.abs(ring.speed) + idx * 19) % proj.length + proj.length) % proj.length);
    const node = proj[nodeIdx];
    ctx.fillStyle = ring.accent ? `rgba(${accentRgb}, ${0.75 + hoverBoost * 0.2})` : `rgba(${lineRgb}, 0.55)`;
    ctx.beginPath();
    ctx.arc(node.x, node.y, ring.accent ? 2.6 : 1.9, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = `rgba(${accentRgb}, ${0.45 + hoverBoost * 0.35})`;
  ctx.beginPath();
  ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
  ctx.fill();
};

export { drawBackground3DScene };
