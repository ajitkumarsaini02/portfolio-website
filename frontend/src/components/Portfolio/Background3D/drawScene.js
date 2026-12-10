import { buildGeodesicSphere, createOrbitalRing, rotate3D, project3D } from "./geometry3d";

const SPHERE = buildGeodesicSphere();
const RING_1 = createOrbitalRing(1.28, 72, 1.12, 0.28);
const RING_2 = createOrbitalRing(1.44, 72, -0.82, -0.38);
const LIGHT_DIR = [0.55, -0.65, 0.52];

const drawOrbitalArc = (ctx, ring, cx, cy, scale, ax, ay, rgb, alpha, accentRgb) => {
  const proj = ring.map((v) => project3D(rotate3D(v, ax, ay), cx, cy, scale));
  ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  proj.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
  ctx.stroke();

  const node = proj[0];
  ctx.fillStyle = `rgba(${accentRgb}, 0.75)`;
  ctx.beginPath();
  ctx.arc(node.x, node.y, 2.4, 0, Math.PI * 2);
  ctx.fill();
};

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const glassRgb = isLight ? "209, 250, 229" : "215, 232, 255";
  const accentRgb = isLight ? "5, 150, 105" : "224, 90, 71";
  const scrollShift = (window.scrollY || 0) * 0.0005;
  const cx = w > 860 ? w * 0.74 : w * 0.5;
  const cy = h * 0.5;
  const scale = Math.min(w, h) * (w > 860 ? 0.39 : 0.34);
  const ax = angleX + mouseY * 0.6 + scrollShift;
  const ay = angleY + mouseX * 0.6;

  const halo = ctx.createRadialGradient(cx + scale * 0.25, cy - scale * 0.25, scale * 0.1, cx, cy, scale * 1.25);
  halo.addColorStop(0, `rgba(${glassRgb}, ${isLight ? 0.16 : 0.11})`);
  halo.addColorStop(0.55, `rgba(${accentRgb}, ${isLight ? 0.05 : 0.04})`);
  halo.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, scale * 1.25, 0, Math.PI * 2);
  ctx.fill();

  drawOrbitalArc(ctx, RING_1, cx, cy, scale, ax * 0.7, ay * 0.9, lineRgb, isLight ? 0.2 : 0.2, accentRgb);
  drawOrbitalArc(ctx, RING_2, cx, cy, scale, -ax * 0.6, ay * 0.75, lineRgb, isLight ? 0.11 : 0.1, lineRgb);

  const rotated = SPHERE.verts.map((v) => rotate3D(v, ax, ay));
  const projected = rotated.map((v) => project3D(v, cx, cy, scale));

  SPHERE.faces
    .map(([a, b, c]) => {
      const va = rotated[a], vb = rotated[b], vc = rotated[c];
      const ux = vb[0] - va[0], uy = vb[1] - va[1], uz = vb[2] - va[2];
      const vx = vc[0] - va[0], vy = vc[1] - va[1], vz = vc[2] - va[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const dotLight = Math.max(0, (nx * LIGHT_DIR[0] + ny * LIGHT_DIR[1] + nz * LIGHT_DIR[2]) / nLen);
      const fresnel = Math.pow(1 - Math.abs(nz / nLen), 1.8);
      return { a, b, c, front: nz / nLen > -0.05, zAvg: (va[2] + vb[2] + vc[2]) / 3, dotLight, fresnel };
    })
    .sort((f1, f2) => f1.zAvg - f2.zAvg)
    .forEach(({ a, b, c, front, dotLight, fresnel }) => {
      const pa = projected[a], pb = projected[b], pc = projected[c];
      const spec = Math.pow(dotLight, 2.2);
      const fillA = front ? (isLight ? 0.05 + spec * 0.28 + fresnel * 0.12 : 0.03 + spec * 0.34 + fresnel * 0.11) : 0.015;
      const edgeA = front ? (isLight ? 0.16 + dotLight * 0.24 : 0.13 + dotLight * 0.26) : 0.04;

      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.lineTo(pc.x, pc.y);
      ctx.closePath();

      const grad = ctx.createLinearGradient(pa.x, pa.y, pc.x, pc.y);
      grad.addColorStop(0, `rgba(${glassRgb}, ${(fillA * 1.45).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${lineRgb}, ${(fillA * 0.35).toFixed(3)})`);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = `rgba(${lineRgb}, ${edgeA.toFixed(3)})`;
      ctx.lineWidth = front ? 0.95 : 0.55;
      ctx.stroke();
    });
};

export { drawBackground3DScene };
