const buildCuboid = (hw = 0.72, hh = 1.08, hd = 0.72) => ({
  verts: [
    [-hw, -hh, -hd], [hw, -hh, -hd], [hw, hh, -hd], [-hw, hh, -hd],
    [-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd],
  ],
  faces: [
    [0, 3, 2, 1], // back
    [4, 5, 6, 7], // front
    [0, 1, 5, 4], // top
    [2, 3, 7, 6], // bottom
    [0, 4, 7, 3], // left
    [1, 2, 6, 5], // right
  ],
});

const rotate3D = ([x, y, z], ax, ay, az = 0) => {
  const cosZ = Math.cos(az), sinZ = Math.sin(az);
  const xz = x * cosZ - y * sinZ, yz = x * sinZ + y * cosZ;
  const cosY = Math.cos(ay), sinY = Math.sin(ay);
  const x1 = xz * cosY - z * sinY, z1 = xz * sinY + z * cosY;
  const cosX = Math.cos(ax), sinX = Math.sin(ax);
  return [x1, yz * cosX - z1 * sinX, yz * sinX + z1 * cosX];
};

const project3D = ([x, y, z], cx, cy, scale, fov = 3.8) => {
  const factor = fov / (fov - z);
  return { x: cx + x * scale * factor, y: cy + y * scale * factor, z };
};

export { buildCuboid, rotate3D, project3D };
