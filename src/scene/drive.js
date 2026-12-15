import { settings } from '../content.js'
import { eightPoint } from './ground.js'

const pi = Math.PI,
  R = 3.5,
  arc = (pi * R) / 2,
  reverseLength = 2 * arc + 4.4
// Rear axle is the origin. A pair of tangent quarter circles connects the bays.
// Stop with the front bumper inside the painted end. Reverse starts at z=4.6.
function reverse(d) {
  if (d <= 1.1) return [-4.5, 4.6 - d, 0]
  d -= 1.1
  if (d < arc) return [-1 - R * Math.cos(d / R), R - R * Math.sin(d / R), -d / R]
  d -= arc
  if (d <= 2) return [d - 1, 0, -pi / 2]
  d -= 2
  if (d < arc) return [1 + R * Math.sin(d / R), -R + R * Math.cos(d / R), d / R - pi / 2]
  return [4.5, -R - (d - arc), 0]
}
function ramp(t) {
  // Constant cruise with short parabolic acceleration and braking.
  const k = 0.148
  t = Math.min(1, Math.max(0, t))
  return (t < k ? (t * t) / (2 * k) : t > 1 - k ? 1 - k - (1 - t) ** 2 / (2 * k) : t - k / 2) / (1 - k)
}
function pose(t) {
  if (t < 0.27) return [-4.5, -6.38 + 10.98 * ramp(t / 0.246), 0]
  if (t < 0.66) return reverse(reverseLength * ramp((t - 0.27) / 0.365))
  return [4.5, -4.8 + 9.4 * ramp((t - 0.66) / 0.24), 0]
}
// Build one distance and curvature table per vehicle. The hot loop interpolates scalars.
const count = 1800
export function route(bike) {
  const points = Array.from({ length: count + 1 }, (_, i) =>
    bike ? eightPoint((2 * pi * i) / count) : pose(i / count),
  )
  let travel = 0
  const path = points.map(([x, z, yaw], i) => {
    const [px, pz] = points[i ? i - 1 : bike ? count - 1 : 0],
      [nx, nz] = points[i === count ? (bike ? 1 : count) : i + 1]
    const dir = !bike && i / count > 0.27 && i / count < 0.66 ? -1 : 1
    if (i) travel += dir * Math.hypot(x - px, z - pz)
    return { x, z, yaw: yaw ?? Math.atan2(nx - px, nz - pz), travel }
  })
  const angle = (a) => Math.atan2(Math.sin(a), Math.cos(a))
  for (let i = 0; i <= count; i++) {
    const p = path[i],
      a = path[Math.max(0, i - 13)],
      b = path[Math.min(count, i + 13)]
    const ds = b.travel - a.travel
    p.curve = Math.abs(ds) > 0.0001 ? angle(b.yaw - a.yaw) / ds : 0
    p.speed = ds / (26 / count)
  }
  return path
}
export function animate(model, path, bike, lap, dt) {
  const phase = lap % 1,
    f = phase * count,
    i = Math.floor(f),
    a = path[i],
    b = path[i + 1],
    s = f - i
  const { frame, body, wheels } = model
  frame.position.set(a.x + (b.x - a.x) * s, 0.033, a.z + (b.z - a.z) * s)
  frame.rotation.y = a.yaw + Math.atan2(Math.sin(b.yaw - a.yaw), Math.cos(b.yaw - a.yaw)) * s
  const distance =
    a.travel + (b.travel - a.travel) * s + (bike ? Math.floor(lap) * path[count].travel : 0)
  const speed = a.speed / (bike ? settings.scooterSeconds : settings.carSeconds),
    ease = 1 - Math.exp(-dt * 13)
  const lean = Math.max(-0.43, Math.min(0.43, -a.curve * speed * speed * (bike ? 0.054 : 0.009)))
  const pitch = bike
    ? 0
    : Math.max(
        -0.045,
        Math.min(0.045, (((model.speed ?? speed) - speed) * 0.007) / Math.max(0.001, dt)),
      )
  model.speed = speed
  body.rotation.z += (lean - body.rotation.z) * ease
  body.rotation.x += (pitch - body.rotation.x) * ease
  for (const w of wheels) {
    const target = w.front ? Math.atan(((bike ? 1.54 : 2.08) * a.curve) / (1 - w.x * a.curve)) : 0
    w.joint.rotation.y += (target - w.joint.rotation.y) * ease
    w.joint.rotation.z = bike ? body.rotation.z : 0
    w.spin.rotation.x = distance / w.r
  }
  // Dip behind the finish stamp, then reappear at the entry gate.
  if (!bike) {
    const size = phase > 0.955 ? 1 - ramp((phase - 0.955) / 0.045) : ramp(phase / 0.038)
    frame.scale.setScalar(Math.max(0.001, size))
  }
  return bike ? lap >= 1 && phase < 0.087 : phase > 0.901
}
