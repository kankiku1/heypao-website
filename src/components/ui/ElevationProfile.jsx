import { useEffect, useRef, useState } from 'react'
import './ElevationProfile.css'

/**
 * Recurring visual device: an elevation line that draws itself once when it
 * enters view, then stays put.
 *
 * NOTE: the default path is a decorative ridgeline, not a plot of any real
 * course. Pass a `points` array to render actual course data.
 */

const DECORATIVE = [
  [0, 62], [4, 58], [8, 66], [12, 44], [16, 50], [20, 28], [24, 36], [28, 18],
  [32, 30], [36, 12], [40, 26], [44, 40], [48, 30], [52, 46], [56, 34], [60, 52],
  [64, 38], [68, 22], [72, 34], [76, 16], [80, 30], [84, 44], [88, 32], [92, 54],
  [96, 46], [100, 60],
]

function toPath(points, w, h) {
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${(x / 100) * w} ${(y / 100) * h}`)
    .join(' ')
}

export default function ElevationProfile({
  points = DECORATIVE,
  width = 1200,
  height = 200,
  stroke = 'var(--ember)',
  strokeWidth = 2,
  fill = true,
  showMarkers = false,
  className = '',
  duration = 1800,
}) {
  const ref = useRef(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setDrawn(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setDrawn(true)
            io.disconnect()
          }
        })
      },
      { threshold: 0.15 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  const line = toPath(points, width, height)
  const area = `${line} L ${width} ${height} L 0 ${height} Z`
  const gid = `elevFill-${Math.round(height)}-${points.length}`

  return (
    <svg
      ref={ref}
      className={`elev ${className}`.trim()}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.22" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>

      {fill && <path className={`elev__area ${drawn ? 'is-drawn' : ''}`} d={area} fill={`url(#${gid})`} />}

      <path
        className={`elev__path ${drawn ? 'is-drawn' : ''}`}
        d={line}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        style={{ transitionDuration: `${duration}ms` }}
      />

      {showMarkers &&
        points
          .filter((_, i) => i % 5 === 0)
          .map(([x, y], i) => (
            <circle
              key={i}
              className={`elev__dot ${drawn ? 'is-drawn' : ''}`}
              cx={(x / 100) * width}
              cy={(y / 100) * height}
              r="3"
              fill={stroke}
              style={{ transitionDelay: `${600 + i * 90}ms` }}
            />
          ))}
    </svg>
  )
}
