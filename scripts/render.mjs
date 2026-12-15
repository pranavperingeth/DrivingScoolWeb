// Offline orthographic rasteriser for the model posters and loader sprites.
// Uses the exact scene meshes and vertex colours. No browser or GPU required.
import * as T from 'three'
import { deflateSync, crc32 } from 'node:zlib'
import { writeFileSync } from 'node:fs'
import { car, scooter } from '../src/scene/models.js'
import { ground } from '../src/scene/ground.js'
import { animate, route } from '../src/scene/drive.js'

const int = (n) => {
  const b = Buffer.alloc(4)
  b.writeUInt32BE(n)
  return b
}
function chunk(name, data) {
  const body = Buffer.concat([Buffer.from(name), data])
  return Buffer.concat([int(data.length), body, int(crc32(body))])
}
function render(root, name, view, w, h, units, target = [0, 0, 0]) {
  const cam = new T.OrthographicCamera()
  cam.position.fromArray(view).add(new T.Vector3(...target))
  cam.lookAt(...target)
  cam.updateMatrixWorld()
  root.updateMatrixWorld()
  const W = w * 2,
    H = h * 2,
    k = W / units,
    zbuf = new Float32Array(W * H).fill(-Infinity),
    pixels = new Uint8ClampedArray(W * H * 4)
  const sun = new T.Vector3(-0.42, 0.86, 0.44).normalize()
  function draw(obj, shadow) {
    const geo = obj.geometry,
      { position, normal, color } = geo.attributes
    const matrix = obj.matrixWorld,
      rot = new T.Matrix3().getNormalMatrix(matrix)
    const v = new T.Vector3(),
      n = new T.Vector3(),
      rgb = new T.Color()
    const pts = []
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(matrix)
      const height = v.y
      if (shadow) {
        v.x += v.y * 0.49
        v.z -= v.y * 0.5
        v.y = 0.027
      }
      v.applyMatrix4(cam.matrixWorldInverse)
      n.fromBufferAttribute(normal, i).applyNormalMatrix(rot)
      rgb.fromBufferAttribute(color, i)
      const l = 0.46 + 0.14 * n.y + 0.69 * Math.max(0, n.dot(sun))
      rgb.multiplyScalar(l).convertLinearToSRGB()
      pts.push([W / 2 + v.x * k, H / 2 - v.y * k, v.z, 255 * rgb.r, 255 * rgb.g, 255 * rgb.b, height])
    }
    for (let i = 0; i < (geo.index?.count ?? pts.length); i += 3) {
      const at = (j) => pts[geo.index ? geo.index.getX(j) : j]
      const a = at(i),
        b = at(i + 1),
        c = at(i + 2)
      if (shadow && Math.max(a[6], b[6], c[6]) < 0.17) continue
      const u = b[0] - a[0],
        v = b[1] - a[1],
        s = c[0] - a[0],
        t = c[1] - a[1],
        det = u * t - v * s
      if (Math.abs(det) < 1e-8) continue
      const x0 = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0]))),
        x1 = Math.min(W - 1, Math.max(a[0], b[0], c[0]))
      const y0 = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]))),
        y1 = Math.min(H - 1, Math.max(a[1], b[1], c[1]))
      for (let y = y0; y <= y1; y++)
        for (let x = x0; x <= x1; x++) {
          const A = ((x - a[0]) * t - (y - a[1]) * s) / det,
            B = ((y - a[1]) * u - (x - a[0]) * v) / det,
            C = 1 - A - B
          if (A < 0 || B < 0 || C < 0) continue
          const idx = y * W + x,
            z = C * a[2] + A * b[2] + B * c[2]
          if (z <= zbuf[idx] || (shadow && z - zbuf[idx] > 0.12)) continue
          zbuf[idx] = shadow ? Infinity : z
          for (let j = 0; j < 3; j++)
            pixels[idx * 4 + j] = shadow
              ? pixels[idx * 4 + j] * 0.68
              : C * a[3 + j] + A * b[3 + j] + B * c[3 + j]
          pixels[idx * 4 + 3] = 255
        }
    }
  }
  for (const shadow of [false, true]) {
    if (shadow && w < 500) continue
    root.traverseVisible((m) => {
      if (m.isMesh && m.geometry.attributes.color?.itemSize === 3) draw(m, shadow)
    })
  }
  const out = Buffer.alloc(h * (w * 4 + 1))
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const d = y * (w * 4 + 1) + x * 4 + 1,
        j = (y * W + x) * 2
      for (const i of [j, j + 1, j + W, j + W + 1])
        for (let f = 0; f < 4; f++) out[d + f] += pixels[i * 4 + f] >> 2
      if (out[d + 3]) {
        for (let f = 0; f < 3; f++) out[d + f] = Math.min(255, (255 * out[d + f]) / out[d + 3])
        out[d + 3] = Math.round((out[d + 3] / 252) * 255)
      }
    }
  writeFileSync(
    'public/' + name + '.png',
    Buffer.concat([
      Buffer.from('89504e470d0a1a0a', 'hex'),
      chunk('IHDR', Buffer.concat([int(w), int(h), Buffer.from([8, 6, 0, 0, 0])])),
      chunk('IDAT', deflateSync(out)),
      chunk('IEND', Buffer.alloc(0)),
    ]),
  )
}
for (const bike of [false, true]) {
  const model = bike ? scooter() : car(),
    root = ground(bike)
  root.add(model.frame)
  animate(model, route(bike), bike, bike ? 0.065 : 0.16, 1)
  render(root, bike ? 'rider' : 'drive', [0.48, 1.04, 1], 1080, 960, 21)
}
const loader = car()
render(loader.body, 'body', [-1, 0, 0], 380, 260, 3.8, [0, 1.3, 1])
render(loader.wheels[0].joint, 'wheel', [-1, 0, 0], 88, 88, 0.88, [0, 0.412, 0])
