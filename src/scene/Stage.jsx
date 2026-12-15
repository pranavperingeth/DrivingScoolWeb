import { useMemo, useEffect, useRef, useLayoutEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei/core/AdaptiveDpr.js'
import { PCFShadowMap } from 'three'
import { car, scooter } from './models.js'
import { ground } from './ground.js'
import { dispose } from './parts.js'
import { route, animate } from './drive.js'
import { acts, settings } from '../content.js'

function World({ index, failed, paused, stamp, mobile }) {
  const { gl, camera, size, invalidate } = useThree()
  const ready = useRef(false),
    time = useRef(0)
  const scenes = useMemo(
    () =>
      [false, true].map((bike) => {
        const model = bike ? scooter() : car(),
          root = ground(bike)
        root.add(model.frame)
        return { model, root, path: route(bike) }
      }),
    [],
  )
  useEffect(() => {
    const lost = (e) => {
      e.preventDefault()
      failed()
    }
    gl.domElement.addEventListener('webglcontextlost', lost)
    return () => {
      gl.domElement.removeEventListener('webglcontextlost', lost)
      scenes.forEach((s) => dispose(s.root))
    }
  }, [gl, failed, scenes])
  useLayoutEffect(() => {
    const w = size.width,
      h = size.height
    const left = acts[index].side === 'left'
    camera.zoom = mobile
      ? Math.min((w * 0.97) / 20, (h * (h < 721 ? 0.325 : 0.375)) / 16.5)
      : Math.min((w * 0.555) / 20, (h * 0.789) / 16.5)
    camera.updateProjectionMatrix()
    camera.userData.shiftX = ((0.5 - (mobile ? 0.5 : left ? 0.706 : 0.294)) * w) / camera.zoom
    camera.userData.shiftY = (((mobile ? (h < 721 ? 0.266 : 0.276) : 0.498) - 0.5) * h) / camera.zoom
    scenes.forEach((s, i) => (s.root.visible = index === i))
    invalidate()
  }, [size, index, mobile, camera, scenes, invalidate])
  useFrame((_, delta) => {
    const dt = paused ? 0 : Math.min(0.05, delta)
    time.current += dt
    const t = time.current,
      drift = Math.sin(t * 0.238)
    camera.position.set(13 + drift * 1.35, 28 + Math.sin(t * 0.34) * 0.75, 27)
    camera.lookAt(0, 0, 0)
    camera.translateX(camera.userData.shiftX)
    camera.translateY(camera.userData.shiftY)
    const { model, path } = scenes[index]
    const passed = animate(
      model,
      path,
      !!index,
      (index ? 0.018 : 0.079) + t / (index ? settings.scooterSeconds : settings.carSeconds),
      dt,
    )
    stamp.current?.classList.toggle('passed', passed)
    if (!ready.current) {
      ready.current = true
      requestAnimationFrame(() => window.loadedPart('frame'))
    }
  })
  return (
    <>
      <hemisphereLight args={[0xfff9f2, 0xb5c9ed, 1.97]} />
      <directionalLight
        position={[-8, 16, 8]}
        intensity={2.35}
        castShadow={!mobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0006}
        shadow-normalBias={0.04}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
      />
      {scenes.map((s, i) => (
        <primitive key={i} object={s.root} dispose={null} />
      ))}
      <AdaptiveDpr />
    </>
  )
}
export default function Stage(props) {
  const { visible, paused, mobile } = props
  return (
    <Canvas
      orthographic
      camera={{ position: [13, 28, 27], near: 0.1, far: 100 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      shadows={mobile ? false : { type: PCFShadowMap }}
      dpr={[1, mobile ? settings.mobileDpr : settings.dpr]}
      frameloop={visible && !paused ? 'always' : 'demand'}
    >
      <World {...props} />
    </Canvas>
  )
}
