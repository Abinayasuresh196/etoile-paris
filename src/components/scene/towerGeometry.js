// Procedural Eiffel Tower: a wire lattice built from the real profile of the tower
// (four splayed legs, two platforms, one slender shaft). No model file is needed,
// which keeps the first load tiny and the line work crisp at any pixel ratio.
import * as THREE from 'three'

export const H = 10 // tower height in scene units

// Half-width of the square cross-section at height t (0..1), in scene units.
const half = (t) => {
  let w = 0.165 * Math.exp(-4.4 * t) + 0.0225
  if (t > 0.82) {
    const k = Math.pow((t - 0.82) / 0.18, 1.4)
    w = w * (1 - k) + 0.004 * k
  }
  return w * H
}

const seg = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / n)
const T = [...seg(0, 0.17, 9), ...seg(0.17, 0.34, 7), ...seg(0.34, 0.82, 13), ...seg(0.82, 1, 9), 1]
const CORNERS = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
const PEARL = [0.965, 0.949, 0.914]
const CORAL = [1, 0.357, 0.373]

export function buildTower() {
  const pos = []
  const col = []
  const accent = []
  const nodes = []

  // brightness rises with height so the base dissolves into the mist
  const shade = (y) => 0.32 + 0.68 * Math.pow(y / H, 0.7)
  const line = (a, b) => {
    pos.push(a[0], a[1], a[2], b[0], b[1], b[2])
    const sa = shade(a[1])
    const sb = shade(b[1])
    col.push(PEARL[0] * sa, PEARL[1] * sa, PEARL[2] * sa, PEARL[0] * sb, PEARL[1] * sb, PEARL[2] * sb)
  }
  const acc = (a, b) => accent.push(a[0], a[1], a[2], b[0], b[1], b[2])

  for (let i = 0; i < T.length - 1; i++) {
    const ta = T[i]
    const tb = T[i + 1]
    const wa = half(ta)
    const wb = half(tb)
    const ya = ta * H
    const yb = tb * H
    const sa = 0.2 * wa
    const sb = 0.2 * wb

    // legs / corner columns
    for (const [sx, sz] of CORNERS) {
      const A = (ox, oz) => [sx * (wa - ox * 2 * sa), ya, sz * (wa - oz * 2 * sa)]
      const B = (ox, oz) => [sx * (wb - ox * 2 * sb), yb, sz * (wb - oz * 2 * sb)]
      for (const [ox, oz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) line(A(ox, oz), B(ox, oz))
      const ring = [B(0, 0), B(1, 0), B(1, 1), B(0, 1)]
      for (let k = 0; k < 4; k++) line(ring[k], ring[(k + 1) % 4])
      // X-bracing on the two outer faces of the leg
      line(A(0, 0), B(1, 0)); line(A(1, 0), B(0, 0))
      line(A(0, 0), B(0, 1)); line(A(0, 1), B(0, 0))
    }

    // lattice faces between the legs (open arch below ~11% of the height)
    if (ta >= 0.113) {
      for (let f = 0; f < 4; f++) {
        const [cx, cz] = CORNERS[f]
        const [dx, dz] = CORNERS[(f + 1) % 4]
        const dir = new THREE.Vector3(dx - cx, 0, dz - cz).normalize()
        const P = (w, s, y, c, sign) => [c[0] * w + dir.x * 2 * s * sign, y, c[1] * w + dir.z * 2 * s * sign]
        const a1 = P(wa, sa, ya, [cx, cz], 1)
        const a2 = P(wa, sa, ya, [dx, dz], -1)
        const b1 = P(wb, sb, yb, [cx, cz], 1)
        const b2 = P(wb, sb, yb, [dx, dz], -1)
        line(a1, b2); line(a2, b1); line(b1, b2)
      }
    }
  }

  // the great arches between the legs
  const archSteps = 40
  for (let f = 0; f < 4; f++) {
    const [cx, cz] = CORNERS[f]
    const [dx, dz] = CORNERS[(f + 1) % 4]
    const mid = new THREE.Vector3((cx + dx) / 2, 0, (cz + dz) / 2).multiplyScalar(half(0))
    const dir = new THREE.Vector3(dx - cx, 0, dz - cz).normalize()
    const span = half(0) * 0.62
    const rise = 1.18
    for (const off of [0, 0.12]) {
      let prev = null
      for (let k = 0; k <= archSteps; k++) {
        const a = (Math.PI * k) / archSteps
        const p = [
          mid.x + dir.x * Math.cos(a) * (span - off * 1.2),
          Math.sin(a) * (rise - off),
          mid.z + dir.z * Math.cos(a) * (span - off * 1.2),
        ]
        if (prev) acc(prev, p)
        prev = p
      }
    }
  }

  // platforms (edge boxes + railings), and the antenna
  for (const t of [0.17, 0.34, 0.82]) {
    const w = half(t) + 0.12
    const y = t * H
    const edge = (y0, w0) => {
      const r = CORNERS.map(([sx, sz]) => [sx * w0, y0, sz * w0])
      for (let k = 0; k < 4; k++) acc(r[k], r[(k + 1) % 4])
    }
    edge(y, w); edge(y - 0.07, w); edge(y + 0.14, w * 0.96)
    CORNERS.forEach(([sx, sz]) => acc([sx * w, y - 0.07, sz * w], [sx * w, y, sz * w]))
  }
  acc([0, H * 0.985, 0], [0, H + 0.9, 0])

  // sparkle nodes scattered along the legs and platforms
  const rnd = mulberry(7)
  for (let k = 0; k < 420; k++) {
    const t = Math.pow(rnd(), 0.8)
    const [sx, sz] = CORNERS[Math.floor(rnd() * 4)]
    const w = half(t)
    const j = (rnd() - 0.5) * 0.4 * w
    nodes.push(sx * w + j, t * H, sz * w - j)
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  const accGeo = new THREE.BufferGeometry()
  accGeo.setAttribute('position', new THREE.Float32BufferAttribute(accent, 3))

  // translucent shaft for body and depth
  const profile = []
  for (let k = 0; k <= 60; k++) {
    const t = k / 60
    profile.push(new THREE.Vector2(half(t) * Math.SQRT2, t * H))
  }
  const body = new THREE.LatheGeometry(profile, 4)
  body.rotateY(Math.PI / 4)

  return { geo, accGeo, body, nodes: new Float32Array(nodes), coral: CORAL }
}

// deterministic random so the sparkles are identical on every load
function mulberry(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
