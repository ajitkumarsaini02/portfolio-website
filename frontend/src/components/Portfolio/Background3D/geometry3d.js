const createLatitudeRing = (latAngle, count = 64) => {
  const r = Math.cos(latAngle), y = Math.sin(latAngle);
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
};

const createLongitudeRing = (lonAngle, count = 64) => {
  const c = Math.cos(lonAngle), s = Math.sin(lonAngle);
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    const x = Math.cos(a), y = Math.sin(a);
    return [x * c, y, x * s];
  });
};

const rotate3D = ([x, y, z], ax, ay) => {
  const cosY = Math.cos(ay), sinY = Math.sin(ay);
  const x1 = x * cosY - z * sinY, z1 = x * sinY + z * cosY;
  const cosX = Math.cos(ax), sinX = Math.sin(ax);
  return [x1, y * cosX - z1 * sinX, y * sinX + z1 * cosX];
};

const project3D = ([x, y, z], cx, cy, radius, fov = 4.2) => {
  const factor = fov / (fov - z);
  return { x: cx + x * radius * factor, y: cy + y * radius * factor, z };
};

export { createLatitudeRing, createLongitudeRing, rotate3D, project3D };
