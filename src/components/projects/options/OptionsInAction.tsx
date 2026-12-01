import { useEffect, useRef, useState } from 'react'

type Event = 'fruit' | 'level' | 'death'
type Segment = { to: [number, number]; option: string; event?: Event }

const START: [number, number] = [60, 200]
const FLOORS = [200, 150, 100, 50]

const path: Segment[] = [
  { to: [170, 200], option: 'Collect fruit', event: 'fruit' },
  { to: [280, 200], option: 'Go to ladder' },
  { to: [280, 150], option: 'Climb' },
  { to: [40, 150], option: 'Go to ladder' },
  { to: [40, 100], option: 'Climb' },
  { to: [150, 100], option: 'Collect fruit', event: 'fruit' },
  { to: [280, 100], option: 'Go to ladder' },
  { to: [280, 50], option: 'Climb' },
  { to: [160, 50], option: 'Reach the goal', event: 'level' },
]

const fruits: [number, number][] = [
  [170, 200],
  [150, 100],
]
const ladders: { x: number; from: number; to: number }[] = [
  { x: 280, from: 200, to: 150 },
  { x: 40, from: 150, to: 100 },
  { x: 280, from: 100, to: 50 },
]

const eventInfo: Record<Event, { label: string; sign: string; cls: string }> = {
  fruit: { label: 'Fruit collected', sign: '+', cls: 'text-[#2f7f4f] bg-[#dcf3e3]' },
  level: { label: 'Stage completed', sign: '+', cls: 'text-[#2f7f4f] bg-[#dcf3e3]' },
  death: { label: 'Life lost', sign: '−', cls: 'text-[#b4572e] bg-[#fbe5da]' },
}

const optionColors: Record<string, string> = {
  'Collect fruit': '#2f7f4f',
  'Go to ladder': '#3458c6',
  Climb: '#6d4fb3',
  'Reach the goal': '#b4572e',
}

const SPEED = 90 // px per second

export function OptionsInAction() {
  const [seg, setSeg] = useState(0)
  const [pos, setPos] = useState<[number, number]>(START)
  const [playing, setPlaying] = useState(false)
  const [log, setLog] = useState<Event[]>([])
  const [eaten, setEaten] = useState<number[]>([])
  const state = useRef({ seg: 0, pos: START as [number, number] })

  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      const s = state.current
      const target = path[s.seg].to
      const dx = target[0] - s.pos[0]
      const dy = target[1] - s.pos[1]
      const dist = Math.hypot(dx, dy)
      const step = SPEED * dt
      if (dist <= step) {
        s.pos = target
        const ev = path[s.seg].event
        if (ev) setLog((l) => [...l, ev])
        if (ev === 'fruit') setEaten((e) => [...e, fruits.findIndex((f) => f[0] === target[0] && f[1] === target[1])])
        if (s.seg === path.length - 1) {
          setPos(s.pos)
          setPlaying(false)
          return
        }
        s.seg += 1
        setSeg(s.seg)
      } else {
        s.pos = [s.pos[0] + (dx / dist) * step, s.pos[1] + (dy / dist) * step]
      }
      setPos(s.pos)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  function reset(keepLog = false) {
    state.current = { seg: 0, pos: START }
    setSeg(0)
    setPos(START)
    setEaten([])
    if (!keepLog) setLog([])
  }

  function die() {
    setLog((l) => [...l, 'death'])
    reset(true)
    setPlaying(false)
  }

  const done = seg === path.length - 1 && pos[0] === path[seg].to[0] && pos[1] === path[seg].to[1]
  const option = path[seg].option

  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (done) reset()
            setPlaying((p) => !p)
          }}
          className="rounded-full bg-[#3458c6] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2b4aa8]"
        >
          {playing ? 'Pause' : done ? 'Replay' : 'Play episode'}
        </button>
        <button
          type="button"
          onClick={die}
          className="rounded-full border border-[#e7c2b0] px-4 py-1.5 text-xs font-semibold text-[#b4572e] hover:bg-[#fbe5da]"
        >
          Get hit
        </button>
        <button
          type="button"
          onClick={() => {
            setPlaying(false)
            reset()
          }}
          className="rounded-full border border-[#deded8] px-4 py-1.5 text-xs text-[#585d59] hover:bg-[#f4f3ef]"
        >
          Reset
        </button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_14rem]">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[#6b706c]">
            <span className="rounded bg-[#f4f3ef] px-2 py-0.5 font-semibold text-[#585d59]">Meta-policy</span>
            <span aria-hidden="true">→</span>
            <span>active option:</span>
            <span
              className="rounded px-2 py-0.5 font-semibold text-white transition-colors"
              style={{ background: optionColors[option] }}
            >
              {option}
            </span>
          </div>
          <svg viewBox="0 0 320 230" className="w-full rounded-xl border border-[#deded8] bg-[#fbfbf8]" role="img" aria-label="Schematic level with four platforms, ladders, fruit and a goal at the top">
            {FLOORS.map((y) => (
              <rect key={y} x={14} y={y + 6} width={292} height={5} rx={2} fill="#c9c6b8" />
            ))}
            {ladders.map((l) => (
              <g key={`${l.x}-${l.from}`} stroke="#b19a6e" strokeWidth={2}>
                <line x1={l.x - 7} y1={l.to + 6} x2={l.x - 7} y2={l.from + 6} />
                <line x1={l.x + 7} y1={l.to + 6} x2={l.x + 7} y2={l.from + 6} />
                {[0.2, 0.4, 0.6, 0.8].map((f) => (
                  <line key={f} x1={l.x - 7} x2={l.x + 7} y1={l.to + 6 + (l.from - l.to) * f} y2={l.to + 6 + (l.from - l.to) * f} />
                ))}
              </g>
            ))}
            {fruits.map(([x, y], i) =>
              eaten.includes(i) ? null : (
                <g key={i}>
                  <circle cx={x} cy={y - 4} r={6} fill="#e0624a" />
                  <path d={`M${x} ${y - 10} q3 -5 6 -4`} stroke="#3f8f4f" strokeWidth={2} fill="none" />
                </g>
              ),
            )}
            <g>
              <rect x={150} y={30} width={20} height={20} rx={4} fill="#f2c94c" />
              <text x={160} y={24} textAnchor="middle" fontSize={9} fill="#8a6d1a" fontWeight={600}>
                GOAL
              </text>
            </g>
            <g transform={`translate(${pos[0]} ${pos[1]})`}>
              <circle cy={-6} r={8} fill={optionColors[option]} />
              <circle cx={-2.5} cy={-8} r={1.4} fill="#fff" />
              <circle cx={2.5} cy={-8} r={1.4} fill="#fff" />
            </g>
          </svg>
          <p className="mt-2 text-[11px] text-[#8a8f8a]">Schematic level for illustration; option names describe the kind of skills the hierarchy learns.</p>
        </div>

        <div className="rounded-xl border border-[#deded8] bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a8f8a]">Reward signal</p>
          <ul className="mt-2 space-y-1 text-xs">
            {(Object.keys(eventInfo) as Event[]).map((e) => (
              <li key={e} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <span className={`flex h-5 w-5 items-center justify-center rounded font-bold ${eventInfo[e].cls}`}>{eventInfo[e].sign}</span>
                  <span className="text-[#585d59]">{eventInfo[e].label}</span>
                </span>
                <span className="tabular-nums text-[#3a3f3b]">{log.filter((x) => x === e).length}×</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a8f8a]">Episode log</p>
          <ol className="mt-2 max-h-32 space-y-1 overflow-y-auto text-xs" aria-live="polite">
            {log.length === 0 && <li className="text-[#a3a7a2]">No rewards yet</li>}
            {log.map((e, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className={`rounded px-1.5 font-bold ${eventInfo[e].cls}`}>{eventInfo[e].sign}</span>
                <span className="text-[#585d59]">{eventInfo[e].label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
