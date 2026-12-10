import { buildCuboid, rotate3D, project3D } from "./geometry3d";

const OUTER_CUBOID = buildCuboid(0.76, 1.12, 0.76);
const INNER_CUBOID = buildCuboid(0.32, 0.48, 0.32);

const renderCuboid = (ctx, cuboid, opts) => {
  const { cx, cy, scale, ax, ay, az, lightDir, spotX, spotY, glassRgb, lineRgb, accentRgb, hoverBoost, isLight, isInner } = opts;
  const rotated = cuboid.verts.map((v) => rotate3D(v, ax, ay, az));
  const projected = rotated.map((v) => project3D(v, cx, cy, scale));

  const sorted = cuboid.faces
    .map((idxList) => {
      const va = rotated[idxList[0]], vb = rotated[idxList[1]], vc = rotated[idxList[2]];
      const ux = vb[0] - va[0], uy = vb[1] - va[1], uz = vb[2] - va[2];
      const vx = vc[0] - va[0], vy = vc[1] - va[1], vz = vc[2] - va[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const dotLight = Math.max(0, (nx * lightDir[0] + ny * lightDir[1] + nz * lightDir[2]) / nLen);
      const zAvg = idxList.reduce((acc, i) => acc + rotated[i][2], 0) / 4;
      return { idxList, front: nz / nLen > -0.02, zAvg, dotLight };
    })
    .sort((a, b) => a.zAvg - b.zAvg);

  sorted.forEach(({ idxList, front, dotLight }) => {
    const pts = idxList.map((i) => projected[i]);
    const spec = Math.pow(dotLight, 3.2);
    const fillA = isInner
      ? (isLight ? 0.08 + spec * 0.25 : 0.06 + spec * 0.28)
      : front
        ? (isLight ? 0.06 + spec * 0.34 : 0.03 + spec * (0.36 + hoverBoost * 0.14))
        : 0.015;
    const edgeA = front ? (isLight ? 0.22 + dotLight * 0.35 : 0.16 + dotLight * (0.42 + hoverBoost * 0.2)) : 0.06;

    ctx.save();
    ctx.beginPath();
    pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();

    const grad = ctx.createLinearGradient(spotX, spotY, pts[2].x, pts[2].y);
    const tint = isInner ? accentRgb : glassRgb;
    grad.addColorStop(0, `rgba(${tint}, ${Math.min(0.65, fillA * 1.55).toFixed(3)})`);
    grad.addColorStop(0.55, `rgba(${tint}, ${(fillA * 0.45).toFixed(3)})`);
    grad.addColorStop(1, `rgba(0, 0, 0, ${isLight ? 0.02 : 0.28})`);
    ctx.fillStyle = grad;
    ctx.fill();

    if (front && dotLight > 0.55) {
      ctx.shadowColor = `rgba(${tint}, ${isLight ? 0.35 : 0.65})`;
      ctx.shadowBlur = 14 + hoverBoost * 8;
    }
    ctx.strokeStyle = `rgba(${isInner ? accentRgb : lineRgb}, ${Math.min(0.9, edgeA).toFixed(3)})`;
    ctx.lineWidth = front ? (dotLight > 0.65 ? 1.8 : 1.15) : 0.65;
    ctx.stroke();
    ctx.restore();
  });
};

const drawBackground3DScene = (ctx, { w, h, angleX, angleY, mouseX, mouseY, hoverBoost, isLight }) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "6, 78, 59" : "255, 255, 255";
  const glassRgb = isLight ? "167, 243, 208" : "220, 236, 255";
  const accentRgb = isLight ? "5, 150, 105" : "224, 90, 71";
  const scrollShift = (window.scrollY || 0) * 0.0005;
  const cx = (w > 860 ? w * 0.74 : w * 0.5) + mouseX * 28;
  const cy = h * 0.5 + mouseY * 22;
  const scale = Math.min(w, h) * (w > 860 ? 0.32 : 0.27) * (1 + hoverBoost * 0.055);
  const ax = angleX + mouseY * 1.1 + scrollShift;
  const ay = angleY + mouseX * 1.1;

  const lx = 0.55 + mouseX * 1.4, ly = -0.65 + mouseY * 1.4, lz = 0.52;
  const lLen = Math.hypot(lx, ly, lz) || 1;
  const lightDir = [lx / lLen, ly / lLen, lz / lLen];
  const spotX = cx + lightDir[0] * scale * 1.15, spotY = cy + lightDir[1] * scale * 1.15;

  const spot = ctx.createRadialGradient(spotX, spotY, 6, cx, cy, scale * 1.65);
  spot.addColorStop(0, `rgba(${glassRgb}, ${isLight ? 0.24 : 0.2 + hoverBoost * 0.1})`);
  spot.addColorStop(0.5, `rgba(${accentRgb}, ${isLight ? 0.06 : 0.05})`);
  spot.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = spot;
  ctx.beginPath();
  ctx.arc(cx, cy, scale * 1.65, 0, Math.PI * 2);
  ctx.fill();

  const shared = { cx, cy, scale, lightDir, spotX, spotY, glassRgb, lineRgb, accentRgb, hoverBoost, isLight };
  renderCuboid(ctx, INNER_CUBOID, { ...shared, ax: -ax * 1.2, ay: -ay * 1.35, az: 0.35, isInner: true });
  renderCuboid(ctx, OUTER_CUBOID, { ...shared, ax, ay, az: 0.22, isInner: false });
};

export { drawBackground3DScene };
