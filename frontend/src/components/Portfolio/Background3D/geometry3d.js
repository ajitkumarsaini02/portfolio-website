const createOrbitalRing = (radius, count = 96, tiltX = 0, tiltZ = 0) => {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x = Math.cos(a) * radius;
    const y0 = Math.sin(a) * radius;
    const y = y0 * Math.cos(tiltX);
    const z = y0 * Math.sin(tiltX);
    pts.push([x * Math.cos(tiltZ) - y * Math.sin(tiltZ), x * Math.sin(tiltZ) + y * Math.cos(tiltZ), z]);
  }
  return pts;
};

const rotate3D = ([x, y, z], ax, ay) => {
  const cosY = Math.cos(ay), sinY = Math.sin(ay);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  const cosX = Math.cos(ax), sinX = Math.sin(ax);
  return [x1, y * cosX - z1 * sinX, y * sinX + z1 * cosX];
};

const project3D = ([x, y, z], cx, cy, scale, fov = 3.6) => {
  const factor = fov / (fov - z);
  return { x: cx + x * scale * factor, y: cy + y * scale * factor, z };
};

export { createOrbitalRing, rotate3D, project3D };
