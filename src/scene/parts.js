import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const ink = 0x151c28,
  yellow = 0xffc409,
  white = 0xfffcef,
  orange = 0xff491b,
  steel = 0x9facbd
export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  parent?.add(g)
  g.position.set(x, y, z)
  return g
}

// Parts are authored separately, then combined by rigid joint at load time.
export function part(parent, geometry, color, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geometry, new T.MeshLambertMaterial({ color }))
  m.position.set(x, y, z)
  parent.add(m)
  return m
}
export function box(p, c, x, y, z, w, h, d, r = 0) {
  return part(p, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), c, x, y, z)
}
export function cylinder(p, c, x, y, z, top, bottom, h, n = 12) {
  return part(p, new T.CylinderGeometry(top, bottom, h, n), c, x, y, z)
}
export function ball(p, c, x, y, z, r, s = 1) {
  const m = part(p, new T.DodecahedronGeometry(r), c, x, y, z)
  m.scale.y = s
  return m
}
export function bar(p, c, a, b, r) {
  const d = new T.Vector3(...b).sub(new T.Vector3(...a))
  const m = cylinder(p, c, 0, 0, 0, r, r, d.length(), 8)
  m.position.fromArray(a).addScaledVector(d, 0.5)
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize())
  return m
}
export function batch(root) {
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert(),
    shapes = []
  root.traverse((m) => {
    if (!m.isMesh) return
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()
    geo.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, m.matrixWorld))
    for (const key of Object.keys(geo.attributes))
      if (!['position', 'normal'].includes(key)) geo.deleteAttribute(key)
    const count = geo.attributes.position.count,
      colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) m.material.color.toArray(colors, i * 3)
    geo.setAttribute('color', new T.BufferAttribute(colors, 3))
    shapes.push(geo)
    m.geometry.dispose()
    m.material.dispose()
  })
  root.clear()
  const merged = new T.Mesh(mergeGeometries(shapes), new T.MeshLambertMaterial({ vertexColors: true }))
  shapes.forEach((g) => g.dispose())
  merged.castShadow = merged.receiveShadow = true
  root.add(merged)
  return root
}
export function shade(p, x, z, w, d, opacity = 0.48) {
  const geo = new T.CircleGeometry(1, 24)
  const a = new Float32Array(geo.attributes.position.count * 4)
  a[3] = opacity
  geo.setAttribute('color', new T.BufferAttribute(a, 4))
  const m = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }),
  )
  m.rotation.x = -Math.PI / 2
  m.scale.set(w, d, 1)
  m.position.set(x, 0.022, z)
  p.add(m)
}
export function dispose(root) {
  root.traverse((m) => {
    m.geometry?.dispose()
    m.material?.dispose()
  })
}
