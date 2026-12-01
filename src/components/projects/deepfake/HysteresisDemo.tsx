import { useMemo, useState } from 'react'

const W = 64 // windows
const FAKE: [number, number] = [22, 37] // ground-truth fake windows (inclusive)

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

const rand = rng(11)
const scores = Array.from({ length: W }, (_, i) => {
  const fake = i >= FAKE[0] && i <= FAKE[1]
  const base = fake ? 0.58 + rand() * 0.34 : 0.08 + rand() * 0.3
  // a few uncertain dips inside the fake segment and spikes outside
  if (fake && (i === 26 || i === 31 || i === 32)) return 0.38 + rand() * 0.08
  if (!fake && (i === 9 || i === 50)) return 0.52 + rand() * 0.1
  return Math.min(0.98, base)
})

/** Same algorithm as hysteresis_threshold_1d in the project. */
function hysteresis(s: number[], low: number, high: number) {
  const labels = s.map((v) => (v >= high ? 1 : v >= low ? -1 : 0))
  let changed = true
  while (changed) {
    changed = false
    for (let i = 0; i < labels.length; i++) {
      if (labels[i] !== 1) continue
      if (i > 0 && labels[i - 1] === -1) {
        labels[i - 1] = 1
        changed = true
      }
      if (i < labels.length - 1 && labels[i + 1] === -1) {
        labels[i + 1] = 1
        changed = true
      }
    }
  }
  return labels.map((l) => (l === 1 ? 1 : 0))
}

function segments(labels: number[]) {
  const out: [number, number][] = []
  let start = -1
  labels.forEach((l, i) => {
    if (l && start < 0) start = i
    if ((!l || i === labels.length - 1) && start >= 0) {
      out.push([start, l ? i : i - 1])
      start = -1
    }
  })
  return out
}

function iou(labels: number[]) {
  let inter = 0
  let union = 0
  labels.forEach((l, i) => {
    const t = i >= FAKE[0] && i <= FAKE[1] ? 1 : 0
    if (l && t) inter++
    if (l || t) union++
  })
  return union ? inter / union : 1
}

const H = 120
const PAD = 8
const x = (i: number) => PAD + (i / (W - 1)) * (400 - 2 * PAD)
const y = (v: number) => PAD + (1 - v) * (H - 2 * PAD)

function Track({ label, labels, color }: { label: string; labels: number[]; color: string }) {
  const segs = segments(labels)
  return (
    <div className="flex items-center gap-3">
      <span className="w-28 shrink-0 text-[11px] text-[#6b706c]">{label}</span>
      <svg viewBox="0 0 400 10" className="h-3 w-full" preserveAspectRatio="none" aria-hidden="true">
        <rect x={0} y={0} width={400} height={10} rx={3} fill="#ecece7" />
        {segs.map(([a, b]) => (
          <rect key={a} x={x(a) - 2} y={0} width={Math.max(4, x(b) - x(a) + 4)} height={10} rx={3} fill={color} />
        ))}
      </svg>
      <span className="w-20 shrink-0 text-right text-[11px] tabular-nums text-[#585d59]">
        {segs.length} seg{segs.length === 1 ? '' : 's'}
      </span>
    </div>
  )
}

export function HysteresisDemo() {
  const [low, setLow] = useState(0.3)
  const [high, setHigh] = useState(0.7)

  const plain = useMemo(() => scores.map((v) => (v >= 0.5 ? 1 : 0)), [])
  const hyst = useMemo(() => hysteresis(scores, low, high), [low, high])
  const truth = scores.map((_, i) => (i >= FAKE[0] && i <= FAKE[1] ? 1 : 0))

  const line = scores.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')

  return (
    <div className="p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex items-center gap-3 text-xs text-[#585d59]">
          <span className="w-24 shrink-0 font-semibold">Low · {low.toFixed(2)}</span>
          <input type="range" min={0.05} max={0.6} step={0.01} value={low} onChange={(e) => setLow(Math.min(Number(e.target.value), high - 0.05))} className="w-full accent-[#b4572e]" />
        </label>
        <label className="flex items-center gap-3 text-xs text-[#585d59]">
          <span className="w-24 shrink-0 font-semibold">High · {high.toFixed(2)}</span>
          <input type="range" min={0.4} max={0.95} step={0.01} value={high} onChange={(e) => setHigh(Math.max(Number(e.target.value), low + 0.05))} className="w-full accent-[#3458c6]" />
        </label>
      </div>

      <svg viewBox={`0 0 400 ${H}`} className="mt-4 w-full rounded-xl border border-[#deded8] bg-[#fbfbf8]" role="img" aria-label="LipFD fake score per window with low and high hysteresis thresholds">
        <rect x={x(FAKE[0]) - 3} y={PAD} width={x(FAKE[1]) - x(FAKE[0]) + 6} height={H - 2 * PAD} fill="#fbe5da" opacity={0.7} />
        <line x1={PAD} x2={400 - PAD} y1={y(high)} y2={y(high)} stroke="#3458c6" strokeDasharray="4 3" />
        <line x1={PAD} x2={400 - PAD} y1={y(low)} y2={y(low)} stroke="#b4572e" strokeDasharray="4 3" />
        <path d={line} fill="none" stroke="#3a3f3b" strokeWidth={1.4} />
        {scores.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r={1.8} fill={hyst[i] ? '#b4572e' : '#8a8f8a'} />
        ))}
        <text x={x(FAKE[0]) + 2} y={H - PAD - 4} fontSize={9} fill="#b4572e" fontWeight={600}>manipulated segment</text>
      </svg>
      <p className="mt-1 text-[11px] text-[#8a8f8a]">Fake score from the window-level detector, one point per 5-frame window.</p>

      <div className="mt-4 space-y-2">
        <Track label="Ground truth" labels={truth} color="#d98b6a" />
        <Track label="Fixed threshold 0.5" labels={plain} color="#9a9f9b" />
        <Track label="Hysteresis" labels={hyst} color="#b4572e" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-[#deded8] bg-[#f8f8f5] p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a8f8a]">IoU · fixed 0.5</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-[#3a3f3b]">{iou(plain).toFixed(2)}</p>
        </div>
        <div className="rounded-xl border border-[#deded8] bg-[#f8f8f5] p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a8f8a]">IoU · hysteresis</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-[#3a3f3b]">{iou(hyst).toFixed(2)}</p>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[#6b706c]">
        Windows above the high threshold are fake for sure. Uncertain windows between the two
        thresholds become fake only if they connect to a confident one, so one long segment survives
        while isolated spikes and short dips are smoothed away. Scores here are illustrative.
      </p>
    </div>
  )
}
