const PHI = (1 + Math.sqrt(5)) / 2;

const normalize = ([x, y, z]) => {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
};

const BASE_VERTS = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map(normalize);

const BASE_FACES = [
  [0, 11, 5],
  [0, 5, 1],
  [0, 1, 7],
  [0, 7, 10],
  [0, 10, 11],
  [1, 5, 9],
  [5, 11, 4],
  [11, 10, 2],
  [10, 7, 6],
  [7, 1, 8],
  [3, 9, 4],
  [3, 4, 2],
  [3, 2, 6],
  [3, 6, 8],
  [3, 8, 9],
  [4, 9, 5],
  [2, 4, 11],
  [6, 2, 10],
  [8, 6, 7],
  [9, 8, 1],
];

const buildGeodesicSphere = () => {
  const verts = [...BASE_VERTS];
  const midCache = new Map();
  const getMid = (i1, i2) => {
    const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
    if (midCache.has(key)) return midCache.get(key);
    const v1 = verts[i1],
      v2 = verts[i2];
    const idx = verts.length;
    verts.push(
      normalize([
        (v1[0] + v2[0]) / 2,
        (v1[1] + v2[1]) / 2,
        (v1[2] + v2[2]) / 2,
      ]),
    );
    midCache.set(key, idx);
    return idx;
  };
  const faces = [];
  BASE_FACES.forEach(([a, b, c]) => {
    const ab = getMid(a, b),
      bc = getMid(b, c),
      ca = getMid(c, a);
    faces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
  });
  return { verts, faces };
};

const createOrbitalRing = (radius, count = 96, tiltX = 0.5, tiltZ = 0.3) => {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x = Math.cos(a) * radius,
      y0 = Math.sin(a) * radius;
    const y = y0 * Math.cos(tiltX),
      z = y0 * Math.sin(tiltX);
    pts.push([
      x * Math.cos(tiltZ) - y * Math.sin(tiltZ),
      x * Math.sin(tiltZ) + y * Math.cos(tiltZ),
      z,
    ]);
  }
  return pts;
};

const rotate3D = ([x, y, z], ax, ay) => {
  const cosY = Math.cos(ay),
    sinY = Math.sin(ay);
  const x1 = x * cosY - z * sinY,
    z1 = x * sinY + z * cosY;
  const cosX = Math.cos(ax),
    sinX = Math.sin(ax);
  return [x1, y * cosX - z1 * sinX, y * sinX + z1 * cosX];
};

const project3D = ([x, y, z], cx, cy, scale, fov = 3.5) => {
  const factor = fov / (fov - z);
  return { x: cx + x * scale * factor, y: cy + y * scale * factor, z };
};

export { buildGeodesicSphere, createOrbitalRing, rotate3D, project3D };
