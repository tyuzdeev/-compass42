// Условная схема расположения участка: границы, поворотные точки, размеры, соседние участки.
const vertices = [
  { n: 1, x: 210, y: 70, dx: -14, dy: -10 },
  { n: 2, x: 400, y: 48, dx: 8, dy: -10 },
  { n: 3, x: 452, y: 196, dx: 12, dy: 6 },
  { n: 4, x: 418, y: 330, dx: 10, dy: 22 },
  { n: 5, x: 226, y: 340, dx: -18, dy: 22 },
]

const sides = [
  { text: '24,8 м', x: 305, y: 52, anchor: 'middle' },
  { text: '19,6 м', x: 450, y: 118, anchor: 'start' },
  { text: '13,9 м', x: 448, y: 268, anchor: 'start' },
  { text: '19,2 м', x: 322, y: 354, anchor: 'middle' },
  { text: '27,1 м', x: 198, y: 208, anchor: 'end' },
]

const ParcelPlan = () => (
  <svg
    className="plan__svg"
    viewBox="0 0 560 440"
    role="img"
    aria-label="Условная схема земельного участка: границы, поворотные точки и размеры сторон"
  >
    <rect width="560" height="440" className="plan__bg" />

    <polygon className="plan__lot" points="24,22 524,30 536,62 400,48 210,70 24,84" />
    <polygon className="plan__lot" points="24,84 210,70 226,340 30,350" />
    <polygon className="plan__lot" points="400,48 536,62 530,318 418,330 452,196" />
    <polygon className="plan__lot" points="30,350 226,340 418,330 530,318 534,372 24,372" />

    <rect className="plan__road" y="372" width="560" height="68" />
    <line className="plan__roadline" x1="0" y1="406" x2="560" y2="406" />
    <text className="plan__street" x="300" y="430" textAnchor="middle">ул. Садовая</text>

    <polygon
      className="plan__parcel"
      points={vertices.map((v) => v.x + ',' + v.y).join(' ')}
    />
    <rect className="plan__house" x="268" y="128" width="96" height="84" />
    <text className="plan__note" x="316" y="176" textAnchor="middle">дом</text>
    <text className="plan__note" x="322" y="264" textAnchor="middle">42:25:0101001:45</text>
    <text className="plan__area" x="322" y="292" textAnchor="middle">1 200 м²</text>

    {sides.map((s) => (
      <text key={s.text} className="plan__dim" x={s.x} y={s.y} textAnchor={s.anchor}>
        {s.text}
      </text>
    ))}

    {vertices.map((v) => (
      <g key={v.n}>
        <circle className="plan__point" cx={v.x} cy={v.y} r="5.5" />
        <text className="plan__num" x={v.x + v.dx} y={v.y + v.dy}>{v.n}</text>
      </g>
    ))}

    <g transform="translate(502 404)">
      <circle className="plan__north-ring" r="16" />
      <path className="plan__north" d="M0 -12 L5 8 L0 4 L-5 8 Z" />
      <text className="plan__note" y="-22" textAnchor="middle">С</text>
    </g>
  </svg>
)

export default ParcelPlan
