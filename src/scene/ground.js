import * as T from 'three'
import {
  group,
  part,
  box,
  bar,
  cylinder,
  ball,
  batch,
  ink,
  white,
  yellow,
  steel,
  orange,
  shade,
} from './parts.js'
import { plate } from './models.js'

const road = 0x505866,
  edge = 0x262f40,
  paint = 0xe9ebe3
function cone(g, x, z) {
  const p = group(g, x, 0, z)
  box(p, ink, 0, 0.055, 0, 0.56, 0.11, 0.56, 0.03)
  cylinder(p, orange, 0, 0.458, 0, 0.058, 0.232, 0.74)
  cylinder(p, white, 0, 0.49, 0, 0.118, 0.158, 0.148)
}
function pole(p, x, z) {
  cylinder(p, ink, x, 0.1, z, 0.19, 0.23, 0.2)
  cylinder(p, white, x, 0.76, z, 0.058, 0.063, 1.28)
  for (let i = 0; i < 3; i++) cylinder(p, orange, x, 0.52 + i * 0.396, z, 0.067, 0.067, 0.204)
}
function signal(p, x, z) {
  const g = group(p, x, 0, z)
  g.rotation.y = 0.22
  cylinder(g, edge, 0, 0.121, 0, 0.35, 0.417, 0.24)
  cylinder(g, steel, 0, 1.21, 0, 0.083, 0.083, 2.32)
  box(g, ink, 0, 2.76, 0, 0.79, 1.89, 0.52, 0.12)
  for (let i = 0; i < 3; i++) {
    cylinder(
      g,
      [0x923538, 0xa57023, 0x38fc84][i],
      0,
      3.32 - i * 0.56,
      0.27,
      0.203,
      0.203,
      0.135,
      16,
    ).rotation.x = Math.PI / 2
    box(g, ink, 0, 3.558 - i * 0.56, 0.309, 0.51, 0.057, 0.283, 0.025)
  }
}
function garden(p, x, z, r) {
  const g = group(p, x, 0, z)
  cylinder(g, edge, 0, -0.43, 0, r * 0.97, r * 0.82, 0.74, 9)
  cylinder(g, 0x4c915b, 0, -0.02, 0, r, r * 0.98, 0.235, 9)
  for (const [dx, dz, h] of [
    [-0.29, -0.12, 1.82],
    [0.38, 0.064, 1.31],
  ]) {
    const t = group(g, dx * r, 0.087, dz * r)
    cylinder(t, 0x704628, 0, 0.46, 0, 0.107, 0.16, 0.912)
    for (let i = 0; i < 3; i++)
      cylinder(
        t,
        [0x13705a, 0x219669, 0x56bb6a][i],
        0,
        (0.575 + i * 0.275) * h * r,
        0,
        0.025,
        (0.318 - 0.05 * i) * h * r,
        0.593 * h * r,
        7,
      )
  }
  for (let i = 0; i < 7; i++)
    ball(
      g,
      [0x72c95f, 0x318954, 0x9acd61, 0x92979a][i % 4],
      Math.cos(2 * i) * r * 0.7,
      0.164,
      Math.sin(2 * i) * r * 0.7,
      0.193 + (i % 3) * 0.069,
      0.82,
    )
}

function outline(a, b = a) {
  return [
    [-4.5 - a, -8],
    [-4.5 + a, -8],
    [-4.5 + a, -b],
    [4.5 - a, -b],
    [4.5 - a, -8],
    [4.5 + a, -8],
    [4.5 + a, 8],
    [4.5 - a, 8],
    [4.5 - a, b],
    [-4.5 + a, b],
    [-4.5 + a, 8],
    [-4.5 - a, 8],
  ]
}
function slab(p, c, y, h, a) {
  const shape = new T.Shape(outline(a).map(([x, z]) => new T.Vector2(x, -z)))
  const geo = new T.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelThickness: 0.082,
    bevelSize: 0.09,
    bevelSegments: 2,
  })
  geo.rotateX(-Math.PI / 2)
  part(p, geo, c, 0, y - h - 0.082, 0)
}
function hTrack(p) {
  slab(p, edge, -0.18, 0.692, 2.31)
  slab(p, road, 0, 0.187, 2.33)
  const pts = outline(1.92)
  pts.forEach(([x, z], i) => {
    const [x2, z2] = pts[(i + 1) % pts.length]
    if (Math.abs(z) === 8 && z === z2) return
    const dx = x2 - x,
      dz = z2 - z,
      length = Math.hypot(dx, dz)
    box(p, paint, x + dx / 2, 0.007, z + dz / 2, Math.abs(dx) + 0.102, 0.014, Math.abs(dz) + 0.102)
    const count = Math.round(length / 0.88)
    for (let j = 0; j < count; j++) {
      const u = (j + 0.5) / count
      box(
        p,
        j % 2 ? ink : yellow,
        x + dx * u + (dz / length) * 0.347,
        0.037,
        z + dz * u - (dx / length) * 0.347,
        dx ? length / count - 0.019 : 0.24,
        0.152,
        dz ? length / count - 0.019 : 0.24,
      )
    }
  })
  for (const s of [-1, 1]) {
    const x = s * 4.5
    for (const t of [-1, 1]) {
      for (let j = 0; j < 4; j++) box(p, white, x, 0.009, t * (2.54 + j * 1.44), 0.112, 0.016, 0.74)
      for (const dx of [-1, 1]) {
        cone(p, x + dx * 1.512, t * 7.46)
        pole(p, x + dx * 1.94, t * 2.51)
        cone(p, x + dx * 1.87, t * 5.46)
      }
    }
    for (let j = -4; j <= 4; j++) box(p, yellow, j * 0.952, 0.009, s * 1.41, 0.571, 0.018, 0.073)
  }
  for (let row = 0; row < 3; row++)
    for (let j = 0; j < 12; j++)
      box(
        p,
        (row + j) % 2 ? ink : white,
        4.5 + (j - 5.5) * 0.293,
        0.023,
        6.4 + row * 0.293,
        0.295,
        0.021,
        0.295,
      )
  for (let j = 0; j < 2; j++)
    for (const s of [-1, 1])
      box(p, yellow, -4.5 + s * 0.364, 0.025, 5.72 + j * 0.71, 0.967, 0.022, 0.184).rotation.y =
        s * 0.625
  garden(p, -0.57, -5.46, 1.83)
  garden(p, 0.46, 6.024, 1.482)
  signal(p, 6.61, -6.58)
  const sign = group(p, -6.62, 0, -5.834)
  sign.rotation.y = 0.644
  cylinder(sign, steel, 0, 0.89, 0, 0.071, 0.071, 1.78)
  cylinder(sign, ink, 0, 0.12, 0, 0.27, 0.36, 0.24)
  const face = group(sign, 0, 2.41, 0)
  face.scale.set(2.15, 3.1, 1)
  plate(face, 0, 0, 0)
}
export function eightPoint(a) {
  return [7.14 * Math.sin(a), 3.56 * Math.sin(2 * a)]
}
function eightTrack(p) {
  // Two offset ribbons follow the same tangent field as the rider.
  function ribbon(offset, w, y, c) {
    const vertices = [],
      indices = []
    for (let i = 0; i <= 192; i++) {
      const a = (i * Math.PI) / 96,
        [x, z] = eightPoint(a)
      const angle = Math.atan2(7.12 * Math.cos(2 * a), 7.14 * Math.cos(a))
      for (const s of [-1, 1])
        vertices.push(x - (offset + w * s) * Math.sin(angle), y, z + (offset + w * s) * Math.cos(angle))
      const k = i * 2
      if (i) indices.push(k - 2, k - 1, k, k, k - 1, k + 1)
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    part(p, geo, c)
  }
  for (const s of [-1, 1]) {
    cylinder(p, edge, 4.43 * s, -0.49, 0, 5.09, 4.93, 0.94, 40)
    cylinder(p, road, 4.43 * s, -0.1, 0, 5.11, 5.11, 0.19, 40)
    garden(p, 4.47 * s, 0, 1.26)
  }
  ribbon(0, 1.34, 0, 0x3c4552)
  for (const s of [-1, 1]) ribbon(s * 1.29, 0.053, 0.009, paint)
  for (let i = 0; i < 48; i++) {
    const t = (i * Math.PI) / 24,
      [x, z] = eightPoint(t)
    if (Math.abs(x) < 1.9) continue
    const a = Math.atan2(7.12 * Math.cos(2 * t), 7.14 * Math.cos(t))
    if (i % 3 === 0) {
      const off = Math.sign(x) * (i % 6 === 0 ? 1.44 : -1.32)
      const cx = x - off * Math.sin(a),
        cz = z + off * Math.cos(a)
      if (Math.hypot(Math.abs(cx) - 4.43, cz) < 4.96) cone(p, cx, cz)
    }
    box(p, yellow, x, 0.017, z, 0.48, 0.018, 0.073).rotation.y = -a
  }
  signal(p, -7.61, -2.98)
}
export function ground(bike) {
  const root = group(),
    staticParts = group(root)
  if (bike) eightTrack(staticParts)
  else hTrack(staticParts)
  batch(staticParts)
  const shadow = group(root, 0, -1.17, 0)
  shade(shadow, 0, 0, 12, 11, 0.74)
  return root
}
