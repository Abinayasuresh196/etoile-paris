import { Component } from 'react'

// Shown while the 3D chunk loads, and as the permanent fallback if WebGL is unavailable.
export function TowerSilhouette({ pulse = true }) {
  return (
    <div className="absolute inset-0 flex items-end justify-center" aria-hidden>
      <svg viewBox="0 0 200 400" className={`h-[88%] w-auto ${pulse ? 'glowpulse' : ''}`} fill="none" stroke="#f6f2e9" strokeWidth="0.9" strokeOpacity="0.7">
        <path d="M100 6 L96 70 L92 120 L84 200 L72 262 L56 330 L40 394 M100 6 L104 70 L108 120 L116 200 L128 262 L144 330 L160 394" />
        <path d="M92 120 L108 120 M86 168 L114 168 M80 214 L120 214 M64 292 L136 292 M48 360 L152 360" />
        <path d="M92 120 L108 168 M108 120 L92 168 M86 168 L114 214 M114 168 L86 214 M80 214 L128 262 M120 214 L72 262" />
        <path d="M72 262 L128 262 M56 330 L144 330 M50 360 C 70 300, 130 300, 150 360" stroke="#ff5b5f" strokeOpacity="0.85" />
      </svg>
    </div>
  )
}

export class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err) { console.warn('3D scene unavailable:', err?.message) }
  render() { return this.state.failed ? <TowerSilhouette pulse={false} /> : this.props.children }
}

export const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}
