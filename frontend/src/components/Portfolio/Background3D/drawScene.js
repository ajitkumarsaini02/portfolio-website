import { buildGeodesicSphere, createOrbitalRing, rotate3D, project3D } from "./geometry3d";

const SPHERE = buildGeodesicSphere();
const RING_1 = createOrbitalRing(1.28, 72, 1.12, 0.28);
const RING_2 = createOrbitalRing(1.42, 72, -0.82, -0.38);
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
  const glassRgb = isLight ? "167, 243, 208" : "220, 232, 255";
  const scrollShift = (window.scrollY || 0) * 0.0005;
  const cx = w > 860 ? w * 0.74 : w * 0.5;
  const cy = h * 0.5;
  const scale = Math.min(w, h) * (w > 860 ? 0.39 : 0.34);
  const ax = angleX + mouseY * 0.6 + scrollShift;
  const ay = angleY + mouseX * 0.6;

  const rim = ctx.createRadialGradient(cx, cy, scale * 0.55, cx, cy, scale * 1.15);
  rim.addColorStop(0, `rgba(${glassRgb}, ${isLight ? 0.06 : 0.04})`);
  rim.addColorStop(0.75, `rgba(${glassRgb}, ${isLight ? 0.11 : 0.07})`);
  rim.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(cx, cy, scale * 1.15, 0, Math.PI * 2);
  ctx.fill();

  drawOrbitalArc(ctx, RING_1, cx, cy, scale, ax * 0.7, ay * 0.9, `rgba(${lineRgb}, ${isLight ? 0.16 : 0.16})`);
  drawOrbitalArc(ctx, RING_2, cx, cy, scale, -ax * 0.6, ay * 0.75, `rgba(${lineRgb}, ${isLight ? 0.09 : 0.08})`);

  const rotated = SPHERE.verts.map((v) => rotate3D(v, ax, ay));
  const projected = rotated.map((v) => project3D(v, cx, cy, scale));

  const faces = SPHERE.faces
    .map(([a, b, c]) => {
      const va = rotated[a], vb = rotated[b], vc = rotated[c];
      const ux = vb[0] - va[0], uy = vb[1] - va[1], uz = vb[2] - va[2];
      const vx = vc[0] - va[0], vy = vc[1] - va[1], vz = vc[2] - va[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const front = nz / nLen > -0.05;
      const dotLight = Math.max(0, (nx * LIGHT_DIR[0] + ny * LIGHT_DIR[1] + nz * LIGHT_DIR[2]) / nLen);
      const fresnel = Math.pow(1 - Math.abs(nz / nLen), 2.1);
      return { a, b, c, front, zAvg: (va[2] + vb[2] + vc[2]) / 3, dotLight, fresnel };
    })
    .sort((f1, f2) => f1.zAvg - f2.zAvg);

  faces.forEach(({ a, b, c, front, dotLight, fresnel }) => {
    const pa = projected[a], pb = projected[b], pc = projected[c];
    const spec = Math.pow(dotLight, 3.0);
    const fillA = front ? (isLight ? 0.04 + spec * 0.22 + fresnel * 0.09 : 0.025 + spec * 0.26 + fresnel * 0.08) : 0.012;
    const edgeA = front ? (isLight ? 0.12 + dotLight * 0.18 : 0.1 + dotLight * 0.2) : 0.035;

    ctx.beginPath();
    ctx.moveTo(pa.x, pa.y);
    ctx.lineTo(pb.x, pb.y);
    ctx.lineTo(pc.x, pc.y);
    ctx.closePath();

    const grad = ctx.createLinearGradient(pa.x, pa.y, pc.x, pc.y);
    grad.addColorStop(0, `rgba(${glassRgb}, ${(fillA * 1.35).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${lineRgb}, ${(fillA * 0.45).toFixed(3)})`);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = `rgba(${lineRgb}, ${edgeA.toFixed(3)})`;
    ctx.lineWidth = front ? 0.9 : 0.6;
    ctx.stroke();
  });
};

export { drawBackground3DScene };
