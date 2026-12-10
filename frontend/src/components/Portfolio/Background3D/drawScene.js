import { createOrbitalRing, rotate3D, project3D } from "./geometry3d";

const RINGS = [
  { pts: createOrbitalRing(0.52, 96, 0.24, 0.12), speed: 1.2, tiltMul: 0.45, dashed: false, accent: true, width: 1.8 },
  { pts: createOrbitalRing(0.84, 108, -0.34, 0.24), speed: -0.9, tiltMul: 0.6, dashed: true, accent: false, width: 1.4 },
  { pts: createOrbitalRing(1.18, 120, 0.44, -0.18), speed: 0.72, tiltMul: 0.72, dashed: false, accent: true, width: 2.0 },
  { pts: createOrbitalRing(1.52, 132, -0.26, -0.30), speed: -0.52, tiltMul: 0.52, dashed: false, accent: false, width: 1.5 },
  { pts: createOrbitalRing(1.88, 144, 0.36, 0.24), speed: 0.38, tiltMul: 0.65, dashed: true, accent: true, width: 1.8 },
  { pts: createOrbitalRing(2.24, 156, -0.18, 0.10), speed: -0.26, tiltMul: 0.35, dashed: false, accent: false, width: 1.4 },
];

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, hoverBoost, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const accentRgb = isLight ? "5, 150, 105" : "224, 90, 71";
  const scrollShift = (window.scrollY || 0) * 0.00045;
  const cx = (w > 860 ? w * 0.72 : w * 0.5) + mouseX * 30;
  const cy = h * 0.5 + mouseY * 24;
  const scale = Math.min(w, h) * (w > 860 ? 0.42 : 0.36) * (1 + hoverBoost * 0.05);
  const ax = angleX * 0.45 + mouseY * 0.85 + scrollShift;
  const ay = angleY * 0.55 + mouseX * 0.85;

  const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.6);
  coreGlow.addColorStop(0, `rgba(${accentRgb}, ${isLight ? 0.11 : 0.09 + hoverBoost * 0.08})`);
  coreGlow.addColorStop(0.5, `rgba(${lineRgb}, ${isLight ? 0.04 : 0.03})`);
  coreGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, scale * 1.6, 0, Math.PI * 2);
  ctx.fill();

  RINGS.forEach((ring, idx) => {
    const rAx = ax * ring.tiltMul;
    const rAy = ay * ring.speed + idx * 0.6;
    const proj = ring.pts.map((v) => project3D(rotate3D(v, rAx, rAy), cx, cy, scale));

    ctx.save();
    if (ring.dashed) ctx.setLineDash([6, 10]);
    ctx.lineWidth = ring.width;
    ctx.strokeStyle = `rgba(${lineRgb}, ${(isLight ? 0.14 : 0.12) + hoverBoost * 0.08})`;
    ctx.beginPath();
    proj.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    const nodeIdx = Math.floor(((angleY * 18 * Math.abs(ring.speed) + idx * 19) % proj.length + proj.length) % proj.length);
    const node = proj[nodeIdx];
    ctx.fillStyle = ring.accent ? `rgba(${accentRgb}, ${0.8 + hoverBoost * 0.2})` : `rgba(${lineRgb}, 0.6)`;
    ctx.beginPath();
    ctx.arc(node.x, node.y, ring.accent ? 3.2 : 2.3, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = `rgba(${accentRgb}, ${0.45 + hoverBoost * 0.35})`;
  ctx.beginPath();
  ctx.arc(cx, cy, 3.6, 0, Math.PI * 2);
  ctx.fill();
};

export { drawBackground3DScene };
