import { useMemo, useState } from 'react'

const N = 4 // identities (videos)
const T = 4 // time windows per video
const D = 16 // embedding size
const TAU = 0.1
const names = ['A', 'B', 'C', 'D']
const colors = ['#3458c6', '#2f7f86', '#b4572e', '#6d4fb3']

function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296 - 0.5
  }
}

function normalize(v: number[]) {
  const n = Math.hypot(...v) || 1
  return v.map((x) => x / n)
}

const dot = (a: number[], b: number[]) => a.reduce((s, x, k) => s + x * b[k], 0)

const rand = rng(7)
const prototypes = Array.from({ length: N }, () => normalize(Array.from({ length: D }, rand)))
const noise = Array.from({ length: N }, () => Array.from({ length: T }, () => normalize(Array.from({ length: D }, rand))))
const intruder = normalize(Array.from({ length: D }, rand))

function embeddings(training: number, fake: boolean) {
  const a = 0.15 + 0.8 * training
  return prototypes.map((p, i) =>
    Array.from({ length: T }, (_, t) => {
      const base = fake && i === 2 && t >= 2 ? intruder : p
      return normalize(base.map((x, k) => a * x + (1 - a) * noise[i][t][k]))
    }),
  )
}

/** Same formula as intra_modal_consistency_loss in the repository. */
function intraLoss(e: number[][][]) {
  let sum = 0
  for (let t = 0; t < T; t++)
    for (let q = 0; q < T; q++)
      for (let i = 0; i < N; i++) {
        let denom = 0
        for (let j = 0; j < N; j++) denom += Math.exp(dot(e[i][t], e[j][q]) / TAU)
        sum += Math.log(Math.exp(dot(e[i][t], e[i][q]) / TAU) / denom)
      }
  return -sum / (N * T * T)
}

/** Lowest similarity between two time windows of the same video. */
function consistency(e: number[][][], i: number) {
  let min = 1
  for (let t = 0; t < T; t++) for (let q = t + 1; q < T; q++) min = Math.min(min, dot(e[i][t], e[i][q]))
  return min
}

function cellColor(s: number) {
  const v = Math.max(0, Math.min(1, (s + 0.2) / 1.2))
  const l = 97 - v * 55
  return `hsl(224 60% ${l}%)`
}

export function IdentityConsistency() {
  const [training, setTraining] = useState(0.2)
  const [fake, setFake] = useState(false)

  const e = useMemo(() => embeddings(training, fake), [training, fake])
  const loss = useMemo(() => intraLoss(e), [e])
  const rows = e.flatMap((vecs, i) => vecs.map((v, t) => ({ v, i, t })))

  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <label className="flex min-w-[14rem] flex-1 items-center gap-3 text-xs text-[#585d59]">
          <span className="shrink-0 font-semibold">Training</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={training}
            onChange={(ev) => setTraining(Number(ev.target.value))}
            className="w-full accent-[#3458c6]"
          />
        </label>
        <label className="flex items-center gap-2 text-xs text-[#585d59]">
          <input type="checkbox" checked={fake} onChange={(ev) => setFake(ev.target.checked)} className="accent-[#b4572e]" />
          Swap the face in video C from window 3
        </label>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[auto_1fr]">
        <div className="overflow-x-auto">
          <table className="border-separate border-spacing-[2px] text-[9px] text-[#8a8f8a]" aria-label="Similarity between identity vectors">
            <thead>
              <tr>
                <th />
                {rows.map(({ i, t }) => (
                  <th key={`h${i}${t}`} className="w-4 font-medium sm:w-5" style={{ color: colors[i] }}>
                    {names[i]}
                    <span className="text-[#a3a7a2]">{t + 1}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={`r${r.i}${r.t}`}>
                  <th className="pr-1 text-right font-medium" style={{ color: colors[r.i] }}>
                    {names[r.i]}
                    <span className="text-[#a3a7a2]">{r.t + 1}</span>
                  </th>
                  {rows.map((c) => {
                    const s = dot(r.v, c.v)
                    const same = r.i === c.i
                    return (
                      <td
                        key={`c${c.i}${c.t}`}
                        title={`⟨${names[r.i]}${r.t + 1}, ${names[c.i]}${c.t + 1}⟩ = ${s.toFixed(2)}`}
                        className="h-4 w-4 rounded-[2px] sm:h-5 sm:w-5"
                        style={{ background: cellColor(s), outline: same ? '1px solid rgba(52,88,198,0.35)' : undefined }}
                      />
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[11px] text-[#8a8f8a]">
            Each row and column is one identity vector µ<sub>i</sub>(t). Outlined blocks are pairs from the same video.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[#deded8] bg-[#f8f8f5] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a8f8a]">Intra-modal loss</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-[#3a3f3b]">{loss.toFixed(3)}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#6b706c]">
              Contrastive loss over the T × T × N × N similarity tensor, τ = {TAU}. Training pulls a
              person’s vectors together over time and pushes other people away.
            </p>
          </div>
          <div className="rounded-xl border border-[#deded8] bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a8f8a]">Identity consistency per video</p>
            <ul className="mt-2 space-y-1.5">
              {names.map((n, i) => {
                const c = consistency(e, i)
                const flagged = training > 0.5 && c < 0.5
                return (
                  <li key={n} className="flex items-center gap-2 text-xs">
                    <span className="w-14 font-semibold" style={{ color: colors[i] }}>Video {n}</span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ecece7]">
                      <span
                        className="block h-full rounded-full"
                        style={{ width: `${Math.max(0, c) * 100}%`, background: flagged ? '#b4572e' : colors[i] }}
                      />
                    </span>
                    <span className="w-9 text-right tabular-nums text-[#585d59]">{c.toFixed(2)}</span>
                    <span className={`w-12 text-[10px] font-semibold ${flagged ? 'text-[#b4572e]' : 'text-transparent'}`}>
                      FAKE?
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="mt-2 text-xs leading-relaxed text-[#6b706c]">
              Lowest similarity between two windows of the same video. A real person stays consistent;
              a swapped face breaks the identity over time.
            </p>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-[#8a8f8a]">Toy 16-dimensional vectors for illustration; the real model uses 512-dimensional AdaFace features.</p>
    </div>
  )
}
