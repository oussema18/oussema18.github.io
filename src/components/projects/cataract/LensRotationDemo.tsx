import { useEffect, useMemo, useRef, useState } from 'react'

type Case = 'regular' | 'irregular'

const STEPS = 120
const TARGET = 0 // target axis offset in degrees

/** Illustrative lens-axis offset (degrees from the planned axis) over the course of a surgery. */
function angleAt(t: number, kind: Case) {
  const settle = 28 * Math.exp(-t / 16) * Math.cos(t / 5)
  const jitter = 1.2 * Math.sin(t * 1.7) + 0.8 * Math.sin(t * 0.9 + 1)
  if (kind === 'regular') return TARGET + settle + jitter
  const drift = t > 60 ? Math.min(22, (t - 60) * 0.45) : 0
  return TARGET + settle + jitter + drift
}

/** Envelope of regular behaviour the model would learn from normal surgeries. */
function band(t: number) {
  const centre = TARGET + 28 * Math.exp(-t / 16) * Math.cos(t / 5)
  const width = 5 + 10 * Math.exp(-t / 25)
  return [centre - width, centre + width] as const
}

const PW = 400
const PH = 150
const PAD = 10
const px = (t: number) => PAD + (t / (STEPS - 1)) * (PW - 2 * PAD)
const py = (deg: number) => PH / 2 - deg * 2

export function LensRotationDemo() {
  const [kind, setKind] = useState<Case>('regular')
  const [t, setT] = useState(STEPS - 1)
  const [playing, setPlaying] = useState(false)
  const tRef = useRef(t)

  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      tRef.current = Math.min(STEPS - 1, tRef.current + ((now - last) / 1000) * 30)
      last = now
      setT(Math.floor(tRef.current))
      if (tRef.current >= STEPS - 1) {
        setPlaying(false)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  function play(next: Case = kind) {
    setKind(next)
    tRef.current = 0
    setT(0)
    setPlaying(true)
  }

  const series = useMemo(() => Array.from({ length: STEPS }, (_, i) => angleAt(i, kind)), [kind])
  const scores = useMemo(
    () =>
      series.map((a, i) => {
        const [lo, hi] = band(i)
        return a > hi ? a - hi : a < lo ? lo - a : 0
      }),
    [series],
  )

  const angle = series[t]
  const score = scores[t]
  const flagged = scores.slice(0, t + 1).some((s) => s > 3)

  const upper = Array.from({ length: STEPS }, (_, i) => `${px(i)},${py(band(i)[1])}`)
  const lower = Array.from({ length: STEPS }, (_, i) => `${px(STEPS - 1 - i)},${py(band(STEPS - 1 - i)[0])}`)
  const line = series
    .slice(0, t + 1)
    .map((a, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)} ${py(a).toFixed(1)}`)
    .join(' ')

  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        {(['regular', 'irregular'] as Case[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => play(k)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              kind === k
                ? k === 'regular'
                  ? 'bg-[#2f7f86] text-white'
                  : 'bg-[#b4572e] text-white'
                : 'border border-[#deded8] text-[#585d59] hover:bg-[#f4f3ef]'
            }`}
          >
            {k === 'regular' ? 'Play regular surgery' : 'Play irregular surgery'}
          </button>
        ))}
      </div>

      <div className="mt-4 grid items-center gap-4 sm:grid-cols-[9rem_1fr]">
        <svg viewBox="-60 -60 120 120" className="mx-auto w-36" role="img" aria-label={`Schematic lens rotated ${angle.toFixed(0)} degrees from the planned axis`}>
          <circle r={56} fill="#f6efe6" stroke="#e3d5c3" />
          <circle r={34} fill="#e9f1f4" stroke="#b9ccd3" />
          <line x1={-52} x2={52} y1={0} y2={0} stroke="#2f7f86" strokeDasharray="3 3" strokeWidth={1.2} />
          <g transform={`rotate(${-angle})`}>
            <circle r={26} fill="rgba(255,255,255,0.75)" stroke="#8aa3ad" strokeWidth={1.2} />
            <path d="M-26 0 C-34 -10 -40 -14 -46 -16" stroke="#8aa3ad" strokeWidth={1.4} fill="none" />
            <path d="M26 0 C34 10 40 14 46 16" stroke="#8aa3ad" strokeWidth={1.4} fill="none" />
            {[-20, -15, 15, 20].map((x) => (
              <circle key={x} cx={x} cy={0} r={1.8} fill={flagged ? '#b4572e' : '#3a3f3b'} />
            ))}
          </g>
          <text y={52} textAnchor="middle" fontSize={8} fill="#2f7f86">planned axis</text>
        </svg>

        <div>
          <svg viewBox={`0 0 ${PW} ${PH}`} className="w-full rounded-xl border border-[#deded8] bg-[#fbfbf8]" role="img" aria-label="Lens axis offset over time with the learned regular band">
            <polygon points={[...upper, ...lower].join(' ')} fill="#2f7f86" opacity={0.12} />
            <line x1={PAD} x2={PW - PAD} y1={py(0)} y2={py(0)} stroke="#2f7f86" strokeDasharray="3 3" opacity={0.6} />
            <path d={line} fill="none" stroke={kind === 'regular' ? '#2f7f86' : '#b4572e'} strokeWidth={1.8} />
            <circle cx={px(t)} cy={py(angle)} r={3} fill={score > 3 ? '#b4572e' : '#3a3f3b'} />
            <text x={PAD + 2} y={14} fontSize={9} fill="#6b706c">lens axis offset</text>
            <text x={PW - PAD - 2} y={PH - 6} fontSize={9} fill="#6b706c" textAnchor="end">time →</text>
          </svg>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-[#deded8] bg-white p-2">
              <p className="text-[10px] uppercase tracking-[0.12em] text-[#8a8f8a]">Offset</p>
              <p className="text-sm font-semibold tabular-nums text-[#3a3f3b]">{angle.toFixed(1)}°</p>
            </div>
            <div className="rounded-lg border border-[#deded8] bg-white p-2">
              <p className="text-[10px] uppercase tracking-[0.12em] text-[#8a8f8a]">Anomaly score</p>
              <p className={`text-sm font-semibold tabular-nums ${score > 3 ? 'text-[#b4572e]' : 'text-[#3a3f3b]'}`}>{score.toFixed(1)}</p>
            </div>
            <div className={`rounded-lg border p-2 ${flagged ? 'border-[#f0c8b5] bg-[#fdf1ea]' : 'border-[#cfe5e6] bg-[#f1f9f9]'}`}>
              <p className="text-[10px] uppercase tracking-[0.12em] text-[#8a8f8a]">Verdict</p>
              <p className={`text-sm font-semibold ${flagged ? 'text-[#b4572e]' : 'text-[#2f7f86]'}`}>{flagged ? 'Irregular' : 'Regular'}</p>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[#6b706c]">
        The shaded band is what the model learns from regular surgeries alone. A lens that keeps
        rotating after it should have settled leaves the band, and the distance from it becomes the
        anomaly score. Schematic and values are illustrative.
      </p>
    </div>
  )
}
