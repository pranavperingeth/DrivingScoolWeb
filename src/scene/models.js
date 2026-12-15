import {
  group,
  box,
  bar,
  cylinder,
  ball,
  batch,
  shade,
  ink,
  white,
  yellow,
  steel,
  orange,
} from './parts.js'

const glass = 0x26374b,
  light = 0x8fc4da
function wheel(frame, x, z, r, width) {
  const joint = group(frame, x, r, z),
    spin = group(joint)
  const disk = (c, offset, radius, w) => {
    cylinder(spin, c, offset, 0, 0, radius, radius, w, 24).rotation.z = Math.PI / 2
  }
  disk(0x101421, 0, r, width)
  disk(steel, 0, r * 0.69, width + 0.02)
  disk(ink, 0, r * 0.53, width + 0.035)
  disk(white, 0, r * 0.2, width + 0.07)
  for (let i = 0; i < 3; i++)
    box(spin, steel, 0, 0, 0, width + 0.05, r * 1.08, 0.055).rotation.x = (i * Math.PI) / 3
  batch(spin)
  return { joint, spin, r, x, front: z > 0 }
}
export function plate(p, x, y, z, sign = 1) {
  box(p, white, x, y, z, 0.73, 0.48, 0.09, 0.035)
  box(p, 0xf52024, x - 0.07 * sign, y, z + 0.05 * sign, 0.09, 0.33, 0.02)
  box(p, 0xf52024, x + 0.03 * sign, y - 0.12, z + 0.05 * sign, 0.23, 0.09, 0.02)
}
export function car() {
  const frame = group(),
    body = group(frame, 0, 0.65, 1),
    wheels = []
  box(body, ink, 0, -0.22, 0, 1.85, 0.39, 3.55, 0.15)
  box(body, yellow, 0, 0.13, 0, 1.97, 0.82, 3.64, 0.23)
  box(body, 0xffd022, 0, 0.45, 1.06, 1.89, 0.28, 1.36, 0.14)
  box(body, glass, 0, 0.74, -0.25, 1.79, 1, 2.48, 0.3)
  box(body, glass, 0, 0.83, 0.9, 1.62, 0.79, 0.19, 0.08).rotation.x = -0.61
  box(body, yellow, 0, 1.205, -0.33, 1.68, 0.18, 1.87, 0.09)
  box(body, ink, 0, 1.31, -0.41, 0.84, 0.065, 0.2)
  plate(body, 0, 1.55, -0.41)
  plate(body, 0, 1.55, -0.41, -1)
  for (const s of [-1, 1]) {
    wheels.push(wheel(frame, s * 0.938, 0, 0.412, 0.285), wheel(frame, s * 0.938, 2.08, 0.412, 0.285))
    box(body, yellow, 0.866 * s, 0.82, -0.28, 0.09, 0.77, 0.104, 0.036)
    box(body, yellow, 0.802 * s, 0.79, 0.906, 0.105, 0.93, 0.105, 0.04).rotation.x = -0.61
    box(body, yellow, 0.8 * s, 0.78, -1.354, 0.16, 0.88, 0.23, 0.07).rotation.x = 0.28
    box(body, ink, s * 0.983, 0.278, -0.02, 0.046, 0.072, 0.29, 0.02)
    box(body, ink, s * 0.983, 0.278, -1.04, 0.046, 0.072, 0.29, 0.02)
    box(body, ink, s * 0.943, 0.614, 0.72, 0.34, 0.084, 0.09)
    box(body, yellow, s * 1.095, 0.65, 0.72, 0.27, 0.19, 0.22, 0.07)
    box(body, light, s * 0.886, 0.89, 0.35, 0.024, 0.077, 0.47).rotation.x = 0.42
    box(body, ink, s * 0.612, 0.176, 1.79, 0.513, 0.29, 0.125, 0.06)
    box(body, white, s * 0.612, 0.19, 1.825, 0.409, 0.182, 0.1, 0.045)
    box(body, 0xe83427, s * 0.694, 0.255, -1.807, 0.37, 0.28, 0.11, 0.04)
    box(body, white, s * 0.7, 0.195, -1.865, 0.24, 0.062, 0.015)
    box(body, ink, s * 0.952, -0.146, 0, 0.08, 0.1, 1.32)
  }
  box(body, ink, 0, -0.13, 1.81, 1.41, 0.245, 0.109, 0.05)
  box(body, white, 0, -0.113, 1.873, 0.59, 0.155, 0.035, 0.015)
  box(body, ink, 0, 0.15, 1.809, 0.63, 0.105, 0.065)
  box(body, steel, 0, 0.19, 1.852, 0.12, 0.115, 0.032, 0.014)
  box(body, white, 0, 0.08, -1.838, 0.542, 0.16, 0.04)
  batch(body)
  shade(frame, 0, 1, 1.57, 2.78, 0.89)
  shade(frame, 0, 1, 1.34, 2.2, 0.65)
  return { frame, body, wheels }
}

export function scooter() {
  const frame = group(),
    body = group(frame),
    wheels = [wheel(frame, 0, 0, 0.32, 0.2), wheel(frame, 0, 1.54, 0.32, 0.2)]
  box(body, 0x05a69e, 0, 0.59, 0.15, 0.76, 0.57, 1.08, 0.21)
  box(body, ink, 0, 0.92, 0.16, 0.72, 0.19, 1.04, 0.09)
  box(body, ink, 0, 0.36, 0.86, 0.62, 0.135, 1)
  box(body, 0x21cbc3, 0, 0.82, 1.347, 0.72, 1.12, 0.27, 0.13).rotation.x = -0.35
  box(body, 0x21cbc3, 0, 0.68, 1.62, 0.42, 0.15, 0.58, 0.074)
  bar(body, steel, [0, 0.34, 1.54], [0, 1.51, 1.23], 0.081)
  box(body, ink, 0, 1.47, 1.235, 1.18, 0.09, 0.12)
  ball(body, 0x21cbc3, 0, 1.47, 1.28, 0.256)
  ball(body, white, 0, 1.47, 1.433, 0.158)
  box(body, orange, 0, 0.68, -0.402, 0.364, 0.15, 0.051)
  // Rider has fixed contact points on the seat, bars and footboards.
  for (const s of [-1, 1]) {
    bar(body, ink, [0.38 * s, 1.47, 1.23], [0.579 * s, 1.82, 1.27], 0.028)
    ball(body, steel, 0.58 * s, 1.82, 1.27, 0.105, 0.72)
    bar(body, 0x253459, [0.19 * s, 1.02, 0.32], [0.31 * s, 0.885, 0.875], 0.159)
    bar(body, 0x253459, [0.31 * s, 0.885, 0.875], [0.31 * s, 0.51, 0.73], 0.131)
    box(body, white, 0.31 * s, 0.505, 0.813, 0.257, 0.18, 0.456, 0.079)
    bar(body, yellow, [0.254 * s, 1.55, 0.415], [0.44 * s, 1.292, 0.764], 0.132)
    bar(body, yellow, [0.44 * s, 1.292, 0.764], [0.49 * s, 1.47, 1.22], 0.104)
    ball(body, ink, 0.49 * s, 1.47, 1.22, 0.125)
  }
  box(body, yellow, 0, 1.315, 0.352, 0.728, 0.829, 0.57, 0.21).rotation.x = 0.14
  ball(body, white, 0, 2.054, 0.445, 0.469, 1.055)
  box(body, glass, 0, 2.068, 0.686, 0.868, 0.409, 0.55, 0.188)
  box(body, light, 0, 2.162, 0.971, 0.47, 0.051, 0.021)
  batch(body)
  shade(frame, 0, 0.78, 0.94, 1.76, 0.86)
  return { frame, body, wheels }
}
