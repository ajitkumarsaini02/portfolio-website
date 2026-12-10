import { createLatitudeRing, createLongitudeRing, rotate3D, project3D } from "./geometry3d";

const LAT_RINGS = [-0.75, -0.38, 0, 0.38, 0.75].map((a) => createLatitudeRing(a, 72));
const LON_RINGS = [0, 1, 2, 3].map((i) => createLongitudeRing((i * Math.PI) / 4, 72));
const ALL_RINGS = [...LAT_RINGS, ...LON_RINGS];

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, hoverBoost, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const glassRgb = isLight ? "167, 243, 208" : "225, 238, 255";
  const accentRgb = isLight ? "5, 150, 105" : "224, 90, 71";
  const scrollShift = (window.scrollY || 0) * 0.0005;
  const cx = (w > 860 ? w * 0.74 : w * 0.5) + mouseX * 28;
  const cy = h * 0.5 + mouseY * 22;
  const r = Math.min(w, h) * (w > 860 ? 0.36 : 0.31) * (1 + hoverBoost * 0.05);
  const ax = angleX + mouseY * 1.1 + scrollShift;
  const ay = angleY + mouseX * 1.1;

  const lx = 0.52 + mouseX * 1.2, ly = -0.58 + mouseY * 1.2;
  const spotX = cx + lx * r * 0.65, spotY = cy + ly * r * 0.65;

  const outerHalo = ctx.createRadialGradient(spotX, spotY, r * 0.1, cx, cy, r * 1.55);
  outerHalo.addColorStop(0, `rgba(${glassRgb}, ${isLight ? 0.2 : 0.14 + hoverBoost * 0.08})`);
  outerHalo.addColorStop(0.55, `rgba(${accentRgb}, ${isLight ? 0.05 : 0.04})`);
  outerHalo.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = outerHalo;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.55, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  const orbGrad = ctx.createRadialGradient(spotX, spotY, r * 0.04, cx, cy, r * 1.12);
  orbGrad.addColorStop(0, `rgba(${glassRgb}, ${isLight ? 0.42 : 0.28 + hoverBoost * 0.1})`);
  orbGrad.addColorStop(0.35, `rgba(${glassRgb}, ${isLight ? 0.14 : 0.07})`);
  orbGrad.addColorStop(0.75, `rgba(0, 0, 0, ${isLight ? 0.04 : 0.42})`);
  orbGrad.addColorStop(1, `rgba(${glassRgb}, ${isLight ? 0.18 : 0.14})`);
  ctx.fillStyle = orbGrad;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  ALL_RINGS.forEach((ring) => {
    const proj = ring.map((v) => project3D(rotate3D(v, ax, ay), cx, cy, r * 0.99));
    for (let i = 0; i < proj.length; i++) {
      const p1 = proj[i], p2 = proj[(i + 1) % proj.length];
      const front = (p1.z + p2.z) * 0.5 > 0;
      ctx.strokeStyle = `rgba(${lineRgb}, ${front ? (isLight ? 0.22 : 0.18 + hoverBoost * 0.12) : (isLight ? 0.05 : 0.035)})`;
      ctx.lineWidth = front ? 1.15 : 0.65;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
  });

  const gloss = ctx.createRadialGradient(spotX, spotY, 2, spotX, spotY, r * 0.55);
  gloss.addColorStop(0, `rgba(255, 255, 255, ${isLight ? 0.55 : 0.42 + hoverBoost * 0.16})`);
  gloss.addColorStop(0.4, `rgba(${glassRgb}, ${isLight ? 0.16 : 0.1})`);
  gloss.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = gloss;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();

  const rimGrad = ctx.createLinearGradient(spotX, spotY, cx - (spotX - cx), cy - (spotY - cy));
  rimGrad.addColorStop(0, `rgba(${glassRgb}, ${isLight ? 0.65 : 0.62 + hoverBoost * 0.2})`);
  rimGrad.addColorStop(0.5, `rgba(${lineRgb}, ${isLight ? 0.18 : 0.14})`);
  rimGrad.addColorStop(1, `rgba(${accentRgb}, ${isLight ? 0.22 : 0.22})`);
  ctx.save();
  ctx.strokeStyle = rimGrad;
  ctx.shadowColor = `rgba(${glassRgb}, ${isLight ? 0.35 : 0.5})`;
  ctx.shadowBlur = 14 + hoverBoost * 8;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
};

export { drawBackground3DScene };
