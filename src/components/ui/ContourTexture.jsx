import { useMemo } from 'react'
import './ContourTexture.css'

/**
 * Topographic contour texture for dark surfaces. Purely decorative —
 * nested rings generated from a fixed seed so it renders identically
 * every time.
 */

function ring(cx, cy, rx, ry, wobble, seed) {
  const steps = 44
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2
    // deterministic pseudo-noise
    const n =
      Math.sin(t * 3 + seed) * 0.5 +
      Math.sin(t * 5 + seed * 1.7) * 0.3 +
      Math.sin(t * 8 + seed * 2.3) * 0.2
    const r = 1 + n * wobble
    const x = cx + Math.cos(t) * rx * r
    const y = cy + Math.sin(t) * ry * r
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d}Z`
}

export default function ContourTexture({
  className = '',
  count = 11,
  cx = 620,
  cy = 340,
  opacity = 0.5,
  color = 'currentColor',
}) {
  const paths = useMemo(() => {
    const out = []
    for (let i = 0; i < count; i++) {
      const scale = 0.16 + i * 0.088
      out.push(ring(cx, cy, 520 * scale, 300 * scale, 0.075, i * 1.31))
    }
    return out
  }, [count, cx, cy])

  return (
    <svg
      className={`contour ${className}`.trim()}
      viewBox="0 0 1240 680"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      style={{ opacity }}
    >
      <g fill="none" stroke={color} strokeWidth="1">
        {paths.map((d, i) => (
          <path key={i} d={d} strokeOpacity={0.16 + (i / count) * 0.2} />
        ))}
      </g>
    </svg>
  )
}
