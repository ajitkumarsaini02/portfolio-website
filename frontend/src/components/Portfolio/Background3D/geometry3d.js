const PHI = (1 + Math.sqrt(5)) / 2;

const normalize = ([x, y, z]) => {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
};

const ICO_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(normalize);

const ICO_EDGES = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [9, 5], [4, 11], [2, 10], [6, 7], [8, 1],
];

const OCTA_VERTS = [
  [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1],
].map(([x, y, z]) => [x * 0.56, y * 0.56, z * 0.56]);

const OCTA_EDGES = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

const createOrbitalRing = (radius, count = 48, tiltX = 0.5, tiltZ = 0.3) => {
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
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return [x1, y2, z2];
};

const project3D = ([x, y, z], cx, cy, scale, fov = 3.2) => {
  const factor = fov / (fov - z);
  return { x: cx + x * scale * factor, y: cy + y * scale * factor, z, factor };
};

export { ICO_VERTS, ICO_EDGES, OCTA_VERTS, OCTA_EDGES, createOrbitalRing, rotate3D, project3D };
