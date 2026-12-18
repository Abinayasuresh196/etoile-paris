import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Twinkling lights on the tower, and drifting dust in the air: both are GPU-animated
// point clouds (one draw call each) so they stay cheap on phones.

const sparkVert = /* glsl */ `
  attribute float aPhase; attribute float aSize; attribute float aMix;
  uniform float uTime; uniform float uPixel;
  varying float vA; varying float vMix;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = pow(0.5 + 0.5 * sin(uTime * (1.3 + aPhase * 1.7) + aPhase * 40.0), 5.0);
    vA = 0.18 + 0.82 * tw; vMix = aMix;
    gl_PointSize = aSize * uPixel * (0.7 + 1.5 * tw) * (15.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`
const sparkFrag = /* glsl */ `
  varying float vA; varying float vMix;
  void main(){
    vec2 c = gl_PointCoord - 0.5; float d = length(c);
    float a = pow(smoothstep(0.5, 0.0, d), 2.2);
    float cross = smoothstep(0.035, 0.0, abs(c.x)) * smoothstep(0.5, 0.0, abs(c.y))
                + smoothstep(0.035, 0.0, abs(c.y)) * smoothstep(0.5, 0.0, abs(c.x));
    vec3 col = mix(vec3(0.965, 0.949, 0.914), vec3(1.0, 0.357, 0.373), vMix);
    float k = (a + cross * 0.55) * vA;
    gl_FragColor = vec4(col * k, k);
  }`

const dustVert = /* glsl */ `
  attribute vec4 aSeed; uniform float uTime; uniform float uPixel;
  varying float vA; varying float vMix;
  void main(){
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.10 + aSeed.x * 0.22), 13.0) - 1.0;
    p.x += sin(uTime * 0.2 + aSeed.y * 20.0) * 0.6;
    p.z += cos(uTime * 0.17 + aSeed.z * 20.0) * 0.6;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float fade = smoothstep(-1.0, 1.5, p.y) * smoothstep(12.0, 8.0, p.y);
    vA = fade * (0.22 + 0.5 * aSeed.w); vMix = step(0.92, aSeed.y);
    gl_PointSize = (1.4 + aSeed.x * 3.0) * uPixel * (17.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`
const dustFrag = /* glsl */ `
  varying float vA; varying float vMix;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.05, d) * vA;
    vec3 col = mix(vec3(0.965, 0.949, 0.914), vec3(1.0, 0.357, 0.373), vMix);
    gl_FragColor = vec4(col * a, a);
  }`

const common = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }

export function Sparkles({ nodes }) {
  const mat = useRef()
  const dpr = useThree((s) => s.viewport.dpr)
  const geo = useMemo(() => {
    const n = nodes.length / 3
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(nodes, 3))
    const phase = new Float32Array(n), size = new Float32Array(n), mix = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      phase[i] = Math.random(); size[i] = 5 + Math.random() * 9; mix[i] = Math.random() < 0.12 ? 1 : 0
    }
    g.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1))
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    g.setAttribute('aMix', new THREE.BufferAttribute(mix, 1))
    return g
  }, [nodes])
  useFrame((s) => { if (mat.current) mat.current.uniforms.uTime.value = s.clock.elapsedTime })
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={sparkVert} fragmentShader={sparkFrag} uniforms={{ uTime: { value: 0 }, uPixel: { value: dpr } }} {...common} />
    </points>
  )
}

export function Dust({ count = 600 }) {
  const mat = useRef()
  const dpr = useThree((s) => s.viewport.dpr)
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const p = new Float32Array(count * 3), seed = new Float32Array(count * 4)
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 18
      p[i * 3 + 1] = Math.random() * 13
      p[i * 3 + 2] = (Math.random() - 0.5) * 12
      for (let k = 0; k < 4; k++) seed[i * 4 + k] = Math.random()
    }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4))
    return g
  }, [count])
  useFrame((s) => { if (mat.current) mat.current.uniforms.uTime.value = s.clock.elapsedTime })
  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial ref={mat} vertexShader={dustVert} fragmentShader={dustFrag} uniforms={{ uTime: { value: 0 }, uPixel: { value: dpr } }} {...common} />
    </points>
  )
}
