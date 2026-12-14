import {
  buildGeodesicSphere,
  createOrbitalRing,
  rotate3D,
  project3D,
} from "./geometry3d";

const SPHERE = buildGeodesicSphere();
const ORBITS = [
  {
    pts: createOrbitalRing(1.18, 96, 1.15, 0.22),
    mulX: 0.72,
    mulY: 0.92,
    speed: 1.0,
    width: 1.6,
    topA: 0.88,
    sideA: 0.14,
  },
  {
    pts: createOrbitalRing(1.29, 96, -0.78, -0.42),
    mulX: -0.6,
    mulY: 0.74,
    speed: -0.8,
    width: 1.35,
    topA: 0.74,
    sideA: 0.11,
  },
  {
    pts: createOrbitalRing(1.42, 96, 0.52, -0.68),
    mulX: 0.5,
    mulY: -0.65,
    speed: 0.65,
    width: 1.45,
    topA: 0.8,
    sideA: 0.12,
  },
];

const drawOrbit = (
  ctx,
  orbit,
  { cx, cy, scale, ax, ay, angleY, lineRgb, hoverBoost, isLight, idx },
) => {
  const proj = orbit.pts.map((v) =>
    project3D(rotate3D(v, ax * orbit.mulX, ay * orbit.mulY), cx, cy, scale),
  );
  const grad = ctx.createLinearGradient(
    cx,
    cy - scale * 1.25,
    cx,
    cy + scale * 1.25,
  );
  grad.addColorStop(
    0,
    `rgba(${lineRgb}, ${Math.min(1, isLight ? orbit.topA * 0.75 : orbit.topA + hoverBoost * 0.12).toFixed(3)})`,
  );
  grad.addColorStop(0.5, `rgba(${lineRgb}, ${orbit.sideA})`);
  grad.addColorStop(1, `rgba(${lineRgb}, ${(orbit.sideA * 0.35).toFixed(3)})`);

  ctx.save();
  ctx.shadowColor = `rgba(${lineRgb}, ${isLight ? 0.35 : 0.8})`;
  ctx.shadowBlur = 12 + hoverBoost * 6;
  ctx.strokeStyle = grad;
  ctx.lineWidth = orbit.width;
  ctx.beginPath();
  proj.forEach((p, i) =>
    i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y),
  );
  ctx.closePath();
  ctx.stroke();

  const len = proj.length;
  const head = Math.floor(
    (((angleY * 22 * Math.abs(orbit.speed) + idx * 23) % len) + len) % len,
  );
  const beamGrad = ctx.createRadialGradient(
    proj[head].x,
    proj[head].y,
    1,
    proj[head].x,
    proj[head].y,
    85,
  );
  beamGrad.addColorStop(0, `rgba(${lineRgb}, ${isLight ? 0.75 : 0.95})`);
  beamGrad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.strokeStyle = beamGrad;
  ctx.shadowBlur = 18;
  ctx.lineWidth = orbit.width + 1.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let t = 0; t <= 16; t++) {
    const p = proj[(head - t + len) % len];
    if (t === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.stroke();
  ctx.restore();
};

const drawBackground3DScene = (
  ctx,
  { w, h, angleX, angleY, mouseX, mouseY, hoverBoost, isLight },
) => {
  ctx.clearRect(0, 0, w, h);
  const lineRgb = isLight ? "18, 18, 22" : "255, 255, 255";
  const scrollShift = (window.scrollY || 0) * 0.0005;
  const isMobile = w <= 560,
    isTablet = w > 560 && w <= 960;
  const cx =
    (isMobile ? w * 0.5 : isTablet ? w * 0.68 : w * 0.72) +
    mouseX * (isMobile ? 8 : 18);
  const cy = (isMobile ? h * 0.44 : h * 0.5) + mouseY * (isMobile ? 8 : 14);
  const scale =
    Math.min(w, h) *
    (isMobile ? 0.3 : isTablet ? 0.36 : 0.41) *
    (1 + hoverBoost * 0.03);
  const ax = angleX + mouseY * 0.9 + scrollShift;
  const ay = angleY + mouseX * 0.9;

  const lx = 0.45 + mouseX * 1.25,
    ly = -0.55 + mouseY * 1.25,
    lz = 0.7;
  const lLen = Math.hypot(lx, ly, lz) || 1;
  const lightDir = [lx / lLen, ly / lLen, lz / lLen];

  ORBITS.slice(2).forEach((o, i) =>
    drawOrbit(ctx, o, {
      cx,
      cy,
      scale,
      ax,
      ay,
      angleY,
      lineRgb,
      hoverBoost,
      isLight,
      idx: i + 2,
    }),
  );

  const rotated = SPHERE.verts.map((v) => rotate3D(v, ax, ay));
  const projected = rotated.map((v) => project3D(v, cx, cy, scale));

  SPHERE.faces
    .map(([a, b, c]) => {
      const va = rotated[a],
        vb = rotated[b],
        vc = rotated[c];
      const ux = vb[0] - va[0],
        uy = vb[1] - va[1],
        uz = vb[2] - va[2];
      const vx = vc[0] - va[0],
        vy = vc[1] - va[1],
        vz = vc[2] - va[2];
      const nx = uy * vz - uz * vy,
        ny = uz * vx - ux * vz,
        nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      if (nz / nLen <= -0.05) return null;
      const dotLight = Math.max(
        0,
        (nx * lightDir[0] + ny * lightDir[1] + nz * lightDir[2]) / nLen,
      );
      return { a, b, c, zAvg: (va[2] + vb[2] + vc[2]) / 3, dotLight };
    })
    .filter(Boolean)
    .sort((f1, f2) => f1.zAvg - f2.zAvg)
    .forEach(({ a, b, c, dotLight }) => {
      const pa = projected[a],
        pb = projected[b],
        pc = projected[c];
      const sheen =
        dotLight > 0.56
          ? Math.pow((dotLight - 0.56) / 0.44, 1.5) * (0.72 + hoverBoost * 0.2)
          : 0;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.lineTo(pc.x, pc.y);
      ctx.closePath();
      if (sheen > 0.01) {
        const grad = ctx.createLinearGradient(pa.x, pa.y, pc.x, pc.y);
        grad.addColorStop(
          0,
          `rgba(${lineRgb}, ${Math.min(0.92, isLight ? sheen * 0.75 : sheen).toFixed(3)})`,
        );
        grad.addColorStop(
          0.55,
          `rgba(${lineRgb}, ${(sheen * 0.22).toFixed(3)})`,
        );
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fill();
      } else if (!isLight) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.fill();
      }
      if (dotLight > 0.68) {
        ctx.shadowColor = `rgba(${lineRgb}, ${isLight ? 0.45 : 0.85})`;
        ctx.shadowBlur = 14 + hoverBoost * 8;
      }
      ctx.strokeStyle = `rgba(${lineRgb}, ${Math.min(0.95, isLight ? 0.14 + sheen * 0.6 : 0.1 + sheen * 0.75).toFixed(3)})`;
      ctx.lineWidth = dotLight > 0.68 ? 1.45 : 0.85;
      ctx.stroke();
      ctx.restore();
    });

  ORBITS.slice(0, 2).forEach((o, i) =>
    drawOrbit(ctx, o, {
      cx,
      cy,
      scale,
      ax,
      ay,
      angleY,
      lineRgb,
      hoverBoost,
      isLight,
      idx: i,
    }),
  );
};

export { drawBackground3DScene };
