import { useMemo, useRef, useState, type PointerEvent } from 'react'

const VIEW_W = 620
const VIEW_H = 470
const PLOT = { x: 72, y: 36, w: 506, h: 360 }
const X_MIN = -6
const X_MAX = 6
const Y_MIN = -6
const Y_MAX = 6

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function round1(value: number) {
  return Math.round(value * 10) / 10
}

function formatCoeff(value: number) {
  const rounded = round1(value)
  const text = Number.isInteger(rounded) ? String(Math.abs(rounded)) : Math.abs(rounded).toFixed(1)
  return rounded < 0 ? `−${text}` : text
}

function formatEquation(m: number, c: number) {
  const mAbs = Math.abs(m)
  const cAbs = Math.abs(c)
  const mPart =
    m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '−x' : `${m < 0 ? '−' : ''}${formatCoeff(mAbs)}x`
  const cPart =
    c === 0
      ? ''
      : `${c < 0 ? ' − ' : m === 0 ? '' : ' + '}${formatCoeff(cAbs)}`

  if (!mPart && !cPart) return 'y = 0'
  if (!mPart) return `y = ${c < 0 ? '−' : ''}${formatCoeff(cAbs)}`
  return `y = ${mPart}${cPart}`
}

function toSvgX(x: number) {
  return PLOT.x + ((x - X_MIN) / (X_MAX - X_MIN)) * PLOT.w
}

function toSvgY(y: number) {
  return PLOT.y + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * PLOT.h
}

function fromSvg(svgX: number, svgY: number) {
  const x = X_MIN + ((svgX - PLOT.x) / PLOT.w) * (X_MAX - X_MIN)
  const y = Y_MAX - ((svgY - PLOT.y) / PLOT.h) * (Y_MAX - Y_MIN)
  return { x, y }
}

function riseRun(m: number, c: number) {
  const margin = 5.3
  const starts = [1, 0, -1, 2, -2, -3, 3, -4, 4]
  for (const run of [2, 1]) {
    for (const x0 of starts) {
      const x1 = x0 + run
      if (x0 < -5.2 || x1 > 5.2) continue
      const y0 = m * x0 + c
      const y1 = m * x1 + c
      if (y0 >= -margin && y0 <= margin && y1 >= -margin && y1 <= margin) {
        return { x0, x1, y0, y1, run, rise: y1 - y0 }
      }
    }
  }
  return null
}

function visibleSlopeHandle(m: number, c: number) {
  for (const x of [3, 2, 1, -2, -3, 4, -4, 1.5, -1.5]) {
    const y = m * x + c
    if (y >= -5.4 && y <= 5.4) return { x, y }
  }
  return { x: 1, y: clamp(m + c, -5.4, 5.4) }
}

function lineSegment(m: number, c: number) {
  const points: Array<{ x: number; y: number }> = []
  const candidates = [
    { x: X_MIN, y: m * X_MIN + c },
    { x: X_MAX, y: m * X_MAX + c },
  ]

  if (m !== 0) {
    candidates.push({ x: (Y_MIN - c) / m, y: Y_MIN }, { x: (Y_MAX - c) / m, y: Y_MAX })
  }

  for (const point of candidates) {
    if (point.x >= X_MIN - 0.001 && point.x <= X_MAX + 0.001 && point.y >= Y_MIN - 0.001 && point.y <= Y_MAX + 0.001) {
      points.push(point)
    }
  }

  points.sort((a, b) => a.x - b.x)
  if (points.length < 2) return null
  return { a: points[0], b: points[points.length - 1] }
}

export function HeroGraph() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [m, setM] = useState(1)
  const [c, setC] = useState(1)
  const [drag, setDrag] = useState<'intercept' | 'slope' | null>(null)

  const intercept = { x: 0, y: c }
  const slopePoint = visibleSlopeHandle(m, c)
  const triangle = riseRun(m, c)
  const segment = useMemo(() => lineSegment(m, c), [m, c])
  const equation = formatEquation(m, c)
  const deltaX = triangle?.run ?? 2
  const deltaY = triangle?.rise ?? m * 2

  function clientToMath(event: PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current
    if (!svg) return null
    const rect = svg.getBoundingClientRect()
    const svgX = ((event.clientX - rect.left) / rect.width) * VIEW_W
    const svgY = ((event.clientY - rect.top) / rect.height) * VIEW_H
    return fromSvg(svgX, svgY)
  }

  function onPointerMove(event: PointerEvent<SVGSVGElement>) {
    if (!drag) return
    const point = clientToMath(event)
    if (!point) return

    if (drag === 'intercept') {
      setC(clamp(round1(point.y), -4, 4))
      return
    }

    if (Math.abs(slopePoint.x) < 0.2) return
    const nextM = (point.y - c) / slopePoint.x
    setM(clamp(round1(nextM), -3, 3))
  }

  function endDrag(event: PointerEvent<SVGSVGElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setDrag(null)
  }

  const ticks = [-6, -4, -2, 0, 2, 4, 6]

  return (
    <div className="slope-card">
      <div className="visual-topline">
        <span>INTERACTIVE COORDINATE PLANE</span>
        <span className="live-dot">DRAG OR SLIDE</span>
      </div>

      <svg
        ref={svgRef}
        className="slope-visual"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        role="img"
        aria-labelledby="hero-graph-title hero-graph-desc"
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <title id="hero-graph-title">Interactive graph of y = mx + c</title>
        <desc id="hero-graph-desc">
          A coordinate plane showing the straight line y = mx + c, with a rise and run triangle and live gradient readout.
        </desc>

        <defs>
          <clipPath id="hero-plot-clip">
            <rect x={PLOT.x} y={PLOT.y} width={PLOT.w} height={PLOT.h} rx="18" />
          </clipPath>
        </defs>
        <rect className="plot-bg" x={PLOT.x} y={PLOT.y} width={PLOT.w} height={PLOT.h} rx="18" />

        {ticks.map((tick) => (
          <g key={`grid-${tick}`}>
            <line className="grid-line" x1={toSvgX(tick)} y1={PLOT.y} x2={toSvgX(tick)} y2={PLOT.y + PLOT.h} />
            <line className="grid-line" x1={PLOT.x} y1={toSvgY(tick)} x2={PLOT.x + PLOT.w} y2={toSvgY(tick)} />
          </g>
        ))}

        <line className="axis-line" x1={PLOT.x} y1={toSvgY(0)} x2={PLOT.x + PLOT.w} y2={toSvgY(0)} />
        <line className="axis-line" x1={toSvgX(0)} y1={PLOT.y} x2={toSvgX(0)} y2={PLOT.y + PLOT.h} />

        {ticks
          .filter((tick) => tick !== 0)
          .map((tick) => (
            <g key={`label-${tick}`} className="tick-label">
              <text x={toSvgX(tick)} y={toSvgY(0) + 16} textAnchor="middle">
                {tick}
              </text>
              <text x={toSvgX(0) - 14} y={toSvgY(tick) + 4} textAnchor="end">
                {tick}
              </text>
            </g>
          ))}

        <text className="axis-name" x={PLOT.x + PLOT.w - 8} y={toSvgY(0) - 10}>
          x
        </text>
        <text className="axis-name" x={toSvgX(0) + 10} y={PLOT.y + 16}>
          y
        </text>

        <g clipPath="url(#hero-plot-clip)">
          {segment ? (
            <line
              className="main-line"
              x1={toSvgX(segment.a.x)}
              y1={toSvgY(segment.a.y)}
              x2={toSvgX(segment.b.x)}
              y2={toSvgY(segment.b.y)}
            />
          ) : null}

          {triangle ? (
            <polyline
              className="rise-run"
              fill="none"
              points={`${toSvgX(triangle.x0)},${toSvgY(triangle.y0)} ${toSvgX(triangle.x1)},${toSvgY(triangle.y0)} ${toSvgX(triangle.x1)},${toSvgY(triangle.y1)}`}
            />
          ) : null}
        </g>

        {triangle ? (
          <>
            <g className="delta-chip">
              <rect
                x={toSvgX((triangle.x0 + triangle.x1) / 2) - 28}
                y={toSvgY(triangle.y0) + (triangle.y0 > 4.2 || triangle.y0 < 0 ? -34 : 10)}
                width="56"
                height="24"
                rx="12"
              />
              <text
                x={toSvgX((triangle.x0 + triangle.x1) / 2)}
                y={toSvgY(triangle.y0) + (triangle.y0 > 4.2 || triangle.y0 < 0 ? -18 : 26)}
                textAnchor="middle"
              >
                Δx = {formatCoeff(triangle.run)}
              </text>
            </g>
            <g className="delta-chip">
              <rect
                x={
                  Math.abs(slopePoint.x - triangle.x1) < 0.8 || triangle.x1 > 3.6
                    ? toSvgX(triangle.x1) - 96
                    : toSvgX(triangle.x1) + 14
                }
                y={toSvgY((triangle.y0 + triangle.y1) / 2) - 12}
                width="66"
                height="24"
                rx="12"
              />
              <text
                x={
                  Math.abs(slopePoint.x - triangle.x1) < 0.8 || triangle.x1 > 3.6
                    ? toSvgX(triangle.x1) - 63
                    : toSvgX(triangle.x1) + 47
                }
                y={toSvgY((triangle.y0 + triangle.y1) / 2) + 4}
                textAnchor="middle"
              >
                Δy = {formatCoeff(triangle.rise)}
              </text>
            </g>
          </>
        ) : null}

        <g
          className="graph-handle"
          onPointerDown={(event) => {
            event.currentTarget.ownerSVGElement?.setPointerCapture(event.pointerId)
            setDrag('intercept')
          }}
        >
          <circle className="handle-hit" cx={toSvgX(intercept.x)} cy={toSvgY(intercept.y)} r="18" />
          <circle className="handle-dot" cx={toSvgX(intercept.x)} cy={toSvgY(intercept.y)} r="8" />
          <text x={toSvgX(intercept.x) - 22} y={toSvgY(intercept.y) - 12}>
            c
          </text>
        </g>

        <g
          className="graph-handle"
          onPointerDown={(event) => {
            event.currentTarget.ownerSVGElement?.setPointerCapture(event.pointerId)
            setDrag('slope')
          }}
        >
          <circle className="handle-hit" cx={toSvgX(slopePoint.x)} cy={toSvgY(slopePoint.y)} r="18" />
          <circle className="handle-dot handle-dot--ink" cx={toSvgX(slopePoint.x)} cy={toSvgY(slopePoint.y)} r="8" />
          <text
            x={toSvgX(slopePoint.x) + (slopePoint.x < 0 ? -14 : 12)}
            y={toSvgY(slopePoint.y) + (slopePoint.y > 0 ? -14 : -16)}
            textAnchor={slopePoint.x < 0 ? 'end' : 'start'}
          >
            slope
          </text>
        </g>
      </svg>

      <div className="graph-controls">
        <label>
          <span>
            Slope <i>m</i>
          </span>
          <input
            type="range"
            min="-3"
            max="3"
            step="0.1"
            value={m}
            onChange={(event) => setM(Number(event.target.value))}
          />
          <b>{formatCoeff(m)}</b>
        </label>
        <label>
          <span>
            Intercept <i>c</i>
          </span>
          <input
            type="range"
            min="-4"
            max="4"
            step="0.1"
            value={c}
            onChange={(event) => setC(Number(event.target.value))}
          />
          <b>{formatCoeff(c)}</b>
        </label>
      </div>

      <div className="equation-reveal equation-reveal--live">
        <span className="equation-kicker">LIVE EQUATION</span>
        <span className="equation-main">{equation}</span>
        <span className="equation-note">
          m = Δy / Δx = {formatCoeff(deltaY)} / {formatCoeff(deltaX)}
        </span>
      </div>

      <p className="visual-caption">
        <span>See it</span>
        <i>→</i>
        <span>understand it</span>
        <i>→</i>
        <strong>use it</strong>
      </p>
    </div>
  )
}
