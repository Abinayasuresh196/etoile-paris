import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { buildTower, H } from './towerGeometry'
import { Sparkles, Dust } from './Points'
import { heroState } from '../../lib/scroll'

const PEARL = '#f6f2e9'
const CORAL = '#ff5b5f'

// A soft radial gradient used for halos and light beams
function glowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  gr.addColorStop(0, inner)
  gr.addColorStop(1, outer)
  g.fillStyle = gr
  g.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function Tower({ reduced }) {
  const group = useRef()
  const beam = useRef()
  const t = useMemo(() => buildTower(), [])
  const halo = useMemo(() => glowTexture(), [])
  const beamTex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 256; c.height = 32
    const g = c.getContext('2d')
    const gr = g.createLinearGradient(0, 0, 256, 0)
    gr.addColorStop(0, 'rgba(255,91,95,0.95)')
    gr.addColorStop(1, 'rgba(255,91,95,0)')
    g.fillStyle = gr
    g.fillRect(0, 0, 256, 32)
    const tx = new THREE.CanvasTexture(c)
    tx.colorSpace = THREE.SRGBColorSpace
    return tx
  }, [])

  useFrame((s, dt) => {
    const el = s.clock.elapsedTime
    if (beam.current) beam.current.rotation.y = el * 0.9
    if (group.current && !reduced) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, el * 0.07 + s.pointer.x * 0.5 + 0.35, 3, dt)
    }
  })

  const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }

  return (
    <group ref={group} rotation={[0, 0.35, 0]}>
      {/* body: faint translucent shaft */}
      <mesh geometry={t.body}>
        <meshBasicMaterial color={PEARL} opacity={0.045} side={THREE.DoubleSide} {...additive} />
      </mesh>
      {/* lattice */}
      <lineSegments geometry={t.geo}>
        <lineBasicMaterial vertexColors opacity={0.78} {...additive} />
      </lineSegments>
      {/* platforms, arches and antenna in coral */}
      <lineSegments geometry={t.accGeo}>
        <lineBasicMaterial color={CORAL} opacity={0.9} {...additive} />
      </lineSegments>
      <Sparkles nodes={t.nodes} />

      {/* rotating beacon */}
      <group position={[0, H + 0.9, 0]}>
        <sprite scale={[1.8, 1.8, 1]}>
          <spriteMaterial map={halo} color={CORAL} opacity={0.9} {...additive} />
        </sprite>
        <group ref={beam}>
          {[0, Math.PI].map((r) => (
            <mesh key={r} rotation={[-Math.PI / 2, 0, r]} position={[Math.cos(r) * 2.3, 0, -Math.sin(r) * 2.3]}>
              <planeGeometry args={[4.6, 0.34]} />
              <meshBasicMaterial map={beamTex} side={THREE.DoubleSide} opacity={0.75} {...additive} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

// Reflection on the "wet" ground plane
function Reflection({ reduced }) {
  const t = useMemo(() => buildTower(), [])
  const group = useRef()
  useFrame((s) => {
    if (group.current && !reduced) group.current.rotation.y = s.clock.elapsedTime * 0.07 + s.pointer.x * 0.5 + 0.35
  })
  return (
    <group ref={group} scale={[1, -1, 1]} rotation={[0, 0.35, 0]}>
      <lineSegments geometry={t.geo}>
        <lineBasicMaterial vertexColors opacity={0.16} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  )
}

function Ground() {
  const halo = useMemo(() => glowTexture('rgba(255,255,255,0.55)', 'rgba(255,255,255,0)'), [])
  const rings = useMemo(() => {
    return [3.4, 5.2, 7.4, 10].map((r) => {
      const pts = []
      for (let i = 0; i <= 96; i++) pts.push(new THREE.Vector3(Math.cos((i / 96) * Math.PI * 2) * r, 0, Math.sin((i / 96) * Math.PI * 2) * r))
      return new THREE.BufferGeometry().setFromPoints(pts)
    })
  }, [])
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[22, 22]} />
        <meshBasicMaterial map={halo} color={CORAL} opacity={0.3} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {rings.map((g, i) => (
        <line key={i} geometry={g}>
          <lineBasicMaterial color={PEARL} opacity={0.14 - i * 0.025} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </line>
      ))}
    </group>
  )
}

// Cinematic dolly-in on load, then gentle pointer parallax and scroll pull-back.
function CameraRig({ reduced, mobile }) {
  const start = useRef(null)
  useFrame((s, dt) => {
    if (start.current === null) start.current = s.clock.elapsedTime
    const e = Math.min(1, (s.clock.elapsedTime - start.current) / (reduced ? 0.01 : 3.4))
    const ease = 1 - Math.pow(1 - e, 4)
    const sp = heroState.progress
    const baseZ = mobile ? 35 : 27.5
    const z = THREE.MathUtils.lerp(baseZ + 9, baseZ, ease) - sp * 5
    const y = THREE.MathUtils.lerp(0.4, mobile ? 4.2 : 4.0, ease) + sp * 3.4 + (reduced ? 0 : s.pointer.y * 0.5)
    const x = reduced ? 0 : s.pointer.x * 1.6
    const cam = s.camera
    cam.position.x = THREE.MathUtils.damp(cam.position.x, x, 3, dt)
    cam.position.y = THREE.MathUtils.damp(cam.position.y, y, 4, dt)
    cam.position.z = THREE.MathUtils.damp(cam.position.z, z, 4, dt)
    cam.lookAt(0, (mobile ? 3.4 : 5.3) + sp * 1.2, 0)
  })
  return null
}

export default function EiffelScene({ active = true, reduced = false, mobile = false }) {
  return (
    <div className="absolute inset-0">
      <Canvas
        frameloop={reduced ? 'demand' : active ? 'always' : 'never'}
        dpr={[1, mobile ? 1.5 : 2]}
        camera={{ position: [0, 4.2, 32], fov: 30, near: 0.1, far: 120 }}
        gl={{ alpha: true, antialias: !mobile, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <CameraRig reduced={reduced} mobile={mobile} />
        <Tower reduced={reduced} />
        <Reflection reduced={reduced} />
        <Ground />
        <Dust count={mobile ? 220 : 560} />
      </Canvas>
    </div>
  )
}
