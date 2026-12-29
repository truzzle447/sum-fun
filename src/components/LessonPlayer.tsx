import { useEffect, useMemo, useRef, useState } from 'react'

const CHAPTERS = [
  { id: 'points', label: 'Plotting points', start: 0 },
  { id: 'slope', label: 'Constant slope', start: 0.25 },
  { id: 'shift', label: 'Shifting c', start: 0.52 },
  { id: 'equation', label: 'Reading the equation', start: 0.76 },
] as const

const DURATION_MS = 16000

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function ease(value: number) {
  const t = clamp01(value)
  return t * t * (3 - 2 * t)
}

function chapterProgress(time: number, start: number, end: number) {
  return ease((time - start) / (end - start))
}

export function LessonPlayer() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const frame = useRef<number>(0)
  const last = useRef<number>(0)
  const timeRef = useRef(0)
  const started = useRef(false)

  useEffect(() => {
    timeRef.current = time
  }, [time])

  useEffect(() => {
    const node = stageRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          setPlaying(true)
        }
      },
      { threshold: 0.45 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return

    last.current = performance.now()
    const tick = (now: number) => {
      const delta = now - last.current
      last.current = now
      const next = timeRef.current + delta / DURATION_MS
      if (next >= 1) {
        timeRef.current = 1
        setTime(1)
        setPlaying(false)
        return
      }
      timeRef.current = next
      setTime(next)
      frame.current = requestAnimationFrame(tick)
    }

    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [playing])

  const activeChapter = useMemo(() => {
    return [...CHAPTERS].reverse().find((chapter) => time >= chapter.start) ?? CHAPTERS[0]
  }, [time])

  const axes = Math.max(0.55, chapterProgress(time, 0, 0.1))
  const pointA = chapterProgress(time, 0.1, 0.18)
  const pointB = chapterProgress(time, 0.16, 0.24)
  const lineDraw = chapterProgress(time, 0.26, 0.4)
  const triangle = chapterProgress(time, 0.36, 0.5)
  const shift = chapterProgress(time, 0.54, 0.72)
  const equation = chapterProgress(time, 0.78, 0.92)

  const cValue = 1 + shift * 2
  const m = 1
  const originX = 150
  const originY = 430
  const scale = 34

  const toX = (x: number) => originX + x * scale
  const toY = (y: number) => originY - y * scale

  const y1 = m * 1 + 1
  const y2 = m * 4 + 1
  const shiftedY1 = m * 1 + cValue
  const shiftedY2 = m * 4 + cValue

  function seek(start: number) {
    started.current = true
    timeRef.current = start
    setTime(start)
    setPlaying(true)
  }

  function replay() {
    started.current = true
    timeRef.current = 0
    setTime(0)
    setPlaying(true)
  }

  return (
    <div className="lesson-player">
      <div className="video-window-bar">
        <span></span>
        <span></span>
        <span></span>
        <b>SUMFUN VISUAL LESSON 01</b>
      </div>

      <div className="lesson-stage" ref={stageRef}>
        <svg viewBox="0 0 960 540" role="img" aria-labelledby="lesson-title lesson-desc">
          <title id="lesson-title">Where does y = mx + c come from?</title>
          <desc id="lesson-desc">
            An animated lesson that plots points, shows constant slope, shifts the y-intercept, and reads the equation.
          </desc>
          <rect width="960" height="540" fill="#101816" />
          <defs>
            <pattern id="lesson-grid" width="42" height="42" patternUnits="userSpaceOnUse">
              <path d="M42 0H0V42" fill="none" stroke="#ffffff12" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="960" height="540" fill="url(#lesson-grid)" />

          <g opacity={axes}>
            <line x1="90" y1={originY} x2="860" y2={originY} stroke="#d7e3db" strokeWidth="2" />
            <line x1={originX} y1="70" x2={originX} y2="470" stroke="#d7e3db" strokeWidth="2" />
            <text x="868" y={originY + 6} fill="#d7e3db" fontSize="18">
              x
            </text>
            <text x={originX + 10} y="64" fill="#d7e3db" fontSize="18">
              y
            </text>
          </g>

          <g opacity={pointA}>
            <circle cx={toX(1)} cy={toY(y1)} r="8" fill="#21c45a" />
            <text x={toX(1) - 92} y={toY(y1) + 28} fill="#ffffff" fontSize="22" fontFamily="Georgia, serif">
              A(1, 2)
            </text>
          </g>
          <g opacity={pointB * (1 - shift)}>
            <circle cx={toX(4)} cy={toY(y2)} r="8" fill="#21c45a" />
            <text x={toX(4) - 8} y={toY(y2) - 22} fill="#ffffff" fontSize="22" fontFamily="Georgia, serif">
              B(4, 5)
            </text>
          </g>

          <line
            x1={toX(0)}
            y1={toY(1)}
            x2={toX(0 + 6 * lineDraw)}
            y2={toY(1 + 6 * lineDraw)}
            stroke="#21c45a"
            strokeWidth="4"
            strokeLinecap="round"
            opacity={lineDraw}
          />

          <g opacity={triangle}>
            <polyline
              fill="none"
              stroke="#f4f7f4"
              strokeWidth="2.5"
              strokeDasharray="7 7"
              points={`${toX(1)},${toY(y1)} ${toX(4)},${toY(y1)} ${toX(4)},${toY(y2)}`}
            />
            <text x={toX(2.5)} y={toY(y1) + 32} fill="#21c45a" fontSize="20" fontWeight="800">
              Δx = 3
            </text>
            <text x={toX(4) + 18} y={toY((y1 + y2) / 2) + 8} fill="#21c45a" fontSize="20" fontWeight="800">
              Δy = 3
            </text>
            <text x="620" y="128" fill="#ffffff" fontSize="22" fontFamily="Georgia, serif">
              m = Δy / Δx = 1
            </text>
          </g>

          <g opacity={shift}>
            <line
              x1={toX(0)}
              y1={toY(cValue)}
              x2={toX(6)}
              y2={toY(cValue + 6)}
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx={toX(0)} cy={toY(cValue)} r="7" fill="#ffffff" />
            <text x={toX(0) - 28} y={toY(cValue) - 12} fill="#ffffff" fontSize="22" fontFamily="Georgia, serif">
              c
            </text>
            <circle cx={toX(1)} cy={toY(shiftedY1)} r="6" fill="#21c45a" />
            <circle cx={toX(4)} cy={toY(shiftedY2)} r="6" fill="#21c45a" />
            <text x="620" y="190" fill="#d7e3db" fontSize="18">
              Same slope, new intercept
            </text>
          </g>

          <g opacity={equation}>
            <rect x="600" y="230" width="280" height="118" rx="18" fill="#0c7a35" />
            <text x="624" y="268" fill="#d9f5e3" fontSize="14" letterSpacing="2">
              READ THE EQUATION
            </text>
            <text x="624" y="312" fill="#ffffff" fontSize="32" fontFamily="Georgia, serif">
              y = mx + c
            </text>
            <text x="624" y="336" fill="#d9f5e3" fontSize="14">
              m is the slope, c is where it cuts y
            </text>
          </g>
        </svg>
      </div>

      <div className="lesson-controls">
        <div className="lesson-buttons">
          <button type="button" onClick={() => setPlaying((value) => !value)}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" className="ghost" onClick={replay}>
            Replay
          </button>
        </div>
        <div className="lesson-progress" aria-hidden="true">
          <span style={{ width: `${time * 100}%` }} />
        </div>
        <div className="lesson-chapters" role="tablist" aria-label="Lesson chapters">
          {CHAPTERS.map((chapter, index) => (
            <button
              key={chapter.id}
              type="button"
              role="tab"
              aria-selected={activeChapter.id === chapter.id}
              className={activeChapter.id === chapter.id ? 'is-active' : undefined}
              onClick={() => seek(chapter.start)}
            >
              <small>0{index + 1}</small>
              {chapter.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
