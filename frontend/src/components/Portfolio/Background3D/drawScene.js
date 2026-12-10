import { buildGeodesicSphere, createOrbitalRing, rotate3D, project3D } from "./geometry3d";

const SPHERE = buildGeodesicSphere();
const RING_1 = createOrbitalRing(1.26, 96, 1.18, 0.24);
const RING_2 = createOrbitalRing(1.36, 96, -0.78, -0.42);

const drawRing = (ctx, ring, cx, cy, scale, ax, ay, lineRgb, topAlpha, sideAlpha, width) => {
  const proj = ring.map((v) => project3D(rotate3D(v, ax, ay), cx, cy, scale));
  const grad = ctx.createLinearGradient(cx, cy - scale * 1.1, cx, cy + scale * 1.1);
  grad.addColorStop(0, `rgba(${lineRgb}, ${topAlpha})`);
  grad.addColorStop(0.5, `rgba(${lineRgb}, ${sideAlpha})`);
  grad.addColorStop(1, `rgba(${lineRgb}, ${(sideAlpha * 0.4).toFixed(3)})`);
  ctx.strokeStyle = grad;
  ctx.lineWidth = width;
  ctx.beginPath();
  proj.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
  ctx.stroke();
};

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, hoverBoost, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const scrollShift = (window.scrollY || 0) * 0.0005;
  const isMobile = w <= 560;
  const isTablet = w > 560 && w <= 960;
  const cx = (isMobile ? w * 0.5 : isTablet ? w * 0.68 : w * 0.72) + mouseX * (isMobile ? 8 : 18);
  const cy = (isMobile ? h * 0.44 : h * 0.5) + mouseY * (isMobile ? 8 : 14);
  const baseScale = isMobile ? 0.30 : isTablet ? 0.36 : 0.41;
  const scale = Math.min(w, h) * baseScale * (1 + hoverBoost * 0.03);
  const ax = angleX + mouseY * 0.9 + scrollShift;
  const ay = angleY + mouseX * 0.9;

  const lx = 0.45 + mouseX * 1.2, ly = -0.55 + mouseY * 1.2, lz = 0.7;
  const lLen = Math.hypot(lx, ly, lz) || 1;
  const lightDir = [lx / lLen, ly / lLen, lz / lLen];

  drawRing(ctx, RING_2, cx, cy, scale, -ax * 0.6, ay * 0.7, lineRgb, isLight ? 0.16 : 0.14, isLight ? 0.06 : 0.05, 1.0);

  const rotated = SPHERE.verts.map((v) => rotate3D(v, ax, ay));
  const projected = rotated.map((v) => project3D(v, cx, cy, scale));

  SPHERE.faces
    .map(([a, b, c]) => {
      const va = rotated[a], vb = rotated[b], vc = rotated[c];
      const ux = vb[0] - va[0], uy = vb[1] - va[1], uz = vb[2] - va[2];
      const vx = vc[0] - va[0], vy = vc[1] - va[1], vz = vc[2] - va[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      if (nz / nLen <= -0.05) return null;
      const dotLight = Math.max(0, (nx * lightDir[0] + ny * lightDir[1] + nz * lightDir[2]) / nLen);
      return { a, b, c, zAvg: (va[2] + vb[2] + vc[2]) / 3, dotLight };
    })
    .filter(Boolean)
    .sort((f1, f2) => f1.zAvg - f2.zAvg)
    .forEach(({ a, b, c, dotLight }) => {
      const pa = projected[a], pb = projected[b], pc = projected[c];
      const sheen = dotLight > 0.72 ? Math.pow((dotLight - 0.72) / 0.28, 1.8) * (0.24 + hoverBoost * 0.1) : 0;

      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.lineTo(pc.x, pc.y);
      ctx.closePath();

      if (sheen > 0.005) {
        const grad = ctx.createLinearGradient(pa.x, pa.y, pc.x, pc.y);
        grad.addColorStop(0, `rgba(${lineRgb}, ${(isLight ? sheen * 0.7 : sheen).toFixed(3)})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fill();
      } else if (!isLight) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
        ctx.fill();
      }

      ctx.strokeStyle = `rgba(${lineRgb}, ${(isLight ? 0.11 : 0.085 + (sheen > 0 ? 0.08 : 0)).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();
    });

  drawRing(ctx, RING_1, cx, cy, scale, ax * 0.75, ay * 0.9, lineRgb, isLight ? 0.45 : 0.52 + hoverBoost * 0.15, isLight ? 0.12 : 0.09, 1.4);
};

export { drawBackground3DScene };
