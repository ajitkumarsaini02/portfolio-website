import { buildGeodesicSphere, createOrbitalRing, rotate3D, project3D } from "./geometry3d";

const SPHERE = buildGeodesicSphere();
const RING_1 = createOrbitalRing(1.26, 72, 1.12, 0.28);
const RING_2 = createOrbitalRing(1.38, 72, -0.82, -0.38);
const LIGHT_DIR = [0.55, -0.65, 0.52];

const drawOrbitalArc = (ctx, ring, cx, cy, scale, ax, ay, color) => {
  const proj = ring.map((v) => project3D(rotate3D(v, ax, ay), cx, cy, scale));
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  proj.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
  ctx.stroke();
};

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const scrollShift = (window.scrollY || 0) * 0.0005;
  const cx = w > 860 ? w * 0.74 : w * 0.5;
  const cy = h * 0.5;
  const scale = Math.min(w, h) * (w > 860 ? 0.39 : 0.34);
  const ax = angleX + mouseY * 0.6 + scrollShift;
  const ay = angleY + mouseX * 0.6;

  drawOrbitalArc(ctx, RING_1, cx, cy, scale, ax * 0.7, ay * 0.9, `rgba(${lineRgb}, ${isLight ? 0.14 : 0.14})`);
  drawOrbitalArc(ctx, RING_2, cx, cy, scale, -ax * 0.6, ay * 0.75, `rgba(${lineRgb}, ${isLight ? 0.08 : 0.07})`);

  const rotated = SPHERE.verts.map((v) => rotate3D(v, ax, ay));
  const projected = rotated.map((v) => project3D(v, cx, cy, scale));

  const visibleFaces = SPHERE.faces
    .map(([a, b, c]) => {
      const va = rotated[a], vb = rotated[b], vc = rotated[c];
      const ux = vb[0] - va[0], uy = vb[1] - va[1], uz = vb[2] - va[2];
      const vx = vc[0] - va[0], vy = vc[1] - va[1], vz = vc[2] - va[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const dotView = nz / nLen;
      if (dotView <= -0.05) return null;
      const dotLight = Math.max(0, (nx * LIGHT_DIR[0] + ny * LIGHT_DIR[1] + nz * LIGHT_DIR[2]) / nLen);
      const zAvg = (va[2] + vb[2] + vc[2]) / 3;
      return { a, b, c, zAvg, dotLight };
    })
    .filter(Boolean)
    .sort((f1, f2) => f1.zAvg - f2.zAvg);

  visibleFaces.forEach(({ a, b, c, dotLight }) => {
    const pa = projected[a], pb = projected[b], pc = projected[c];
    const spec = Math.pow(dotLight, 3.2);
    const fillAlpha = isLight ? 0.015 + spec * 0.14 : 0.01 + spec * 0.24;
    const edgeAlpha = isLight ? 0.08 + dotLight * 0.14 : 0.06 + dotLight * 0.16;

    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.lineTo(pc.x, pc.y);
    ctx.closePath();

    ctx.fillStyle = `rgba(${lineRgb}, ${fillAlpha.toFixed(3)})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(${lineRgb}, ${edgeAlpha.toFixed(3)})`;
    ctx.lineWidth = 0.85;
    ctx.stroke();
  });
};

export { drawBackground3DScene };
