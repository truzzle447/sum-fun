const POINTS = [
  { term: 'Term 1', mark: 34 },
  { term: 'Term 2', mark: 46 },
  { term: 'Term 3', mark: 61 },
  { term: 'Term 4', mark: 73 },
]

const WIDTH = 520
const HEIGHT = 280
const PAD = { l: 48, r: 24, t: 24, b: 48 }

function xFor(index: number) {
  const inner = WIDTH - PAD.l - PAD.r
  return PAD.l + (index / (POINTS.length - 1)) * inner
}

function yFor(mark: number) {
  const inner = HEIGHT - PAD.t - PAD.b
  return PAD.t + ((100 - mark) / 100) * inner
}

export function ProgressChart() {
  const line = POINTS.map((point, index) => `${xFor(index)},${yFor(point.mark)}`).join(' ')
  const area = `${PAD.l},${HEIGHT - PAD.b} ${line} ${xFor(POINTS.length - 1)},${HEIGHT - PAD.b}`

  return (
    <figure className="progress-chart">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-labelledby="progress-title progress-desc">
        <title id="progress-title">Term 1 to Term 4 progress curve</title>
        <desc id="progress-desc">
          An illustrative learner curve rising from the 30 percent range in Term 1 to the 70 percent range in Term 4.
        </desc>
        {[30, 50, 70, 90].map((mark) => (
          <g key={mark}>
            <line
              x1={PAD.l}
              x2={WIDTH - PAD.r}
              y1={yFor(mark)}
              y2={yFor(mark)}
              stroke="#ffffff22"
            />
            <text x={PAD.l - 10} y={yFor(mark) + 4} textAnchor="end" fill="#ffffff8c" fontSize="12">
              {mark}%
            </text>
          </g>
        ))}
        <polygon points={area} fill="#21c45a22" />
        <polyline points={line} fill="none" stroke="#21c45a" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        {POINTS.map((point, index) => (
          <g key={point.term}>
            <circle cx={xFor(index)} cy={yFor(point.mark)} r="7" fill="#21c45a" stroke="#111512" strokeWidth="3" />
            <text x={xFor(index)} y={HEIGHT - 18} textAnchor="middle" fill="#ffffffcc" fontSize="13">
              {point.term}
            </text>
            <text
              x={index === 0 ? xFor(index) + 18 : xFor(index)}
              y={yFor(point.mark) - 14}
              textAnchor={index === 0 ? 'start' : 'middle'}
              fill="#ffffff"
              fontSize="13"
              fontWeight="800"
            >
              {point.mark}%
            </text>
          </g>
        ))}
      </svg>
      <figcaption>Illustrative Term 1 → Term 4 curve with consistent weekly tutoring.</figcaption>
    </figure>
  )
}
