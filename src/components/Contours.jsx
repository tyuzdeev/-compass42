// Топографические линии: вложенные «изолинии» холма. Цвет и прозрачность задаются в CSS.
const buildRing = (cx, cy, radius, phase) => {
  const steps = 90
  const points = []
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const wobble =
      1 +
      0.08 * Math.sin(3 * t + phase) +
      0.05 * Math.sin(5 * t - phase * 1.7) +
      0.03 * Math.sin(8 * t + phase * 0.6)
    const x = cx + radius * wobble * Math.cos(t)
    const y = cy + radius * wobble * Math.sin(t) * 0.82
    points.push(x.toFixed(1) + ',' + y.toFixed(1))
  }
  return 'M' + points.join('L') + 'Z'
}

const Contours = ({ className, cx = 700, cy = 340, rings = 22 }) => {
  const paths = Array.from({ length: rings }, (_, i) => buildRing(cx, cy, 36 + i * 34, i * 0.1))

  return (
    <svg
      className={className}
      viewBox="0 0 1000 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        {paths.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  )
}

export default Contours
