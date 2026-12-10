import { createOrbitalRing, rotate3D, project3D } from "./geometry3d";

const RINGS = [
  { pts: createOrbitalRing(0.52, 96, 0.24, 0.12), speed: 1.2, tiltMul: 0.45, dashed: false, accent: true, width: 3.4 },
  { pts: createOrbitalRing(0.84, 108, -0.34, 0.24), speed: -0.9, tiltMul: 0.6, dashed: true, accent: false, width: 2.6 },
  { pts: createOrbitalRing(1.18, 120, 0.44, -0.18), speed: 0.72, tiltMul: 0.72, dashed: false, accent: true, width: 3.8 },
  { pts: createOrbitalRing(1.52, 132, -0.26, -0.30), speed: -0.52, tiltMul: 0.52, dashed: false, accent: false, width: 2.8 },
  { pts: createOrbitalRing(1.88, 144, 0.36, 0.24), speed: 0.38, tiltMul: 0.65, dashed: true, accent: true, width: 3.2 },
  { pts: createOrbitalRing(2.24, 156, -0.18, 0.10), speed: -0.26, tiltMul: 0.35, dashed: false, accent: false, width: 2.6 },
];

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, hoverBoost, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const glassRgb = isLight ? "52, 211, 153" : "240, 248, 255";
  const accentRgb = isLight ? "5, 150, 105" : "224, 90, 71";
  const scrollShift = (window.scrollY || 0) * 0.00045;
  const cx = (w > 860 ? w * 0.72 : w * 0.5) + mouseX * 30;
  const cy = h * 0.5 + mouseY * 24;
  const scale = Math.min(w, h) * (w > 860 ? 0.42 : 0.36) * (1 + hoverBoost * 0.05);
  const ax = angleX * 0.45 + mouseY * 0.85 + scrollShift;
  const ay = angleY * 0.55 + mouseX * 0.85;
  const spotX = cx + (0.55 + mouseX * 1.3) * scale * 0.9;
  const spotY = cy + (-0.6 + mouseY * 1.3) * scale * 0.9;

  const coreGlow = ctx.createRadialGradient(spotX, spotY, 8, cx, cy, scale * 1.7);
  coreGlow.addColorStop(0, `rgba(${glassRgb}, ${isLight ? 0.18 : 0.16 + hoverBoost * 0.1})`);
  coreGlow.addColorStop(0.5, `rgba(${accentRgb}, ${isLight ? 0.06 : 0.05})`);
  coreGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, scale * 1.7, 0, Math.PI * 2);
  ctx.fill();

  RINGS.forEach((ring, idx) => {
    const proj = ring.pts.map((v) => project3D(rotate3D(v, ax * ring.tiltMul, ay * ring.speed + idx * 0.6), cx, cy, scale));
    const grad = ctx.createLinearGradient(spotX, spotY, cx - (spotX - cx), cy - (spotY - cy));
    grad.addColorStop(0, `rgba(${glassRgb}, ${(isLight ? 0.55 : 0.65 + hoverBoost * 0.25).toFixed(3)})`);
    grad.addColorStop(0.45, `rgba(${lineRgb}, ${(isLight ? 0.18 : 0.14).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${lineRgb}, 0.04)`);

    ctx.save();
    if (ring.dashed) ctx.setLineDash([8, 12]);
    ctx.lineWidth = ring.width;
    ctx.strokeStyle = grad;
    ctx.shadowColor = `rgba(${glassRgb}, ${isLight ? 0.25 : 0.45})`;
    ctx.shadowBlur = 10 + hoverBoost * 8;
    ctx.beginPath();
    proj.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    const len = proj.length;
    const nodeIdx = Math.floor(((angleY * 22 * Math.abs(ring.speed) + idx * 19) % len + len) % len);
    const beamRgb = ring.accent ? accentRgb : glassRgb;
    const np = proj[nodeIdx];
    const trailGrad = ctx.createRadialGradient(np.x, np.y, 2, np.x, np.y, 110);
    trailGrad.addColorStop(0, `rgba(${beamRgb}, 0.95)`);
    trailGrad.addColorStop(0.45, `rgba(${beamRgb}, 0.45)`);
    trailGrad.addColorStop(1, "rgba(0,0,0,0)");

    ctx.save();
    if (!isLight) ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = trailGrad;
    ctx.shadowColor = `rgba(${beamRgb}, 0.85)`;
    ctx.shadowBlur = 18;
    ctx.lineWidth = ring.width + 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let t = 0; t <= 24; t++) {
      const p = proj[(nodeIdx - t + len) % len];
      if (t === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    ctx.fillStyle = `rgba(255, 255, 255, 0.95)`;
    ctx.beginPath();
    ctx.arc(np.x, np.y, ring.accent ? 4.6 : 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
};

export { drawBackground3DScene };
