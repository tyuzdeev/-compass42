// Круглая плашка с вращающимся текстом (чисто декоративная).
const Badge = () => (
  <div className="badge" aria-hidden="true">
    <svg className="badge__ring" viewBox="0 0 120 120" focusable="false">
      <circle cx="60" cy="60" r="60" className="badge__bg" />
      <defs>
        <path id="badge-path" d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
      </defs>
      <text className="badge__text">
        <textPath href="#badge-path" textLength="252" lengthAdjust="spacing">
          бесплатная консультация •
        </textPath>
      </text>
    </svg>
    <svg className="badge__star" viewBox="-12 -12 24 24" focusable="false">
      <path d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z" />
    </svg>
  </div>
)

export default Badge
