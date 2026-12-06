import { useState } from 'react'
import type { DragEvent } from 'react'

type Status = 'To Do' | 'In Progress' | 'Done'

type Pbi = {
  key: string
  summary: string
  epic: string
  status: Status
  points: number
  description: string
}

type ListId = 'backlog' | 'sprint-5' | 'sprint-6' | 'sprint-7'

const lists: { id: ListId; title: string; badge?: string }[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'sprint-5', title: 'Sprint n', badge: 'ACTIVE' },
  { id: 'sprint-6', title: 'Sprint n+1' },
  { id: 'sprint-7', title: 'Sprint n+2' },
]

const pbis: Record<string, Pbi> = {
  'CANVAS-8': { key: 'CANVAS-8', summary: 'Split view', epic: 'Core features', status: 'To Do', points: 5, description: 'Show two views, such as backlog and story map, side by side.' },
  'CANVAS-10': { key: 'CANVAS-10', summary: 'Hill chart', epic: 'Additional features', status: 'To Do', points: 8, description: 'Visualize the progress of epics as a hill chart.' },
  'CANVAS-21': { key: 'CANVAS-21', summary: 'Epic view', epic: 'Core features', status: 'To Do', points: 5, description: 'List epics with their child issues and progress.' },
  'CANVAS-33': { key: 'CANVAS-33', summary: 'Search issues by summary', epic: 'Core features', status: 'In Progress', points: 2, description: 'Filter the backlog by issue summary.' },
  'CANVAS-47': { key: 'CANVAS-47', summary: 'Dark mode', epic: 'Additional features', status: 'Done', points: 3, description: 'Switch between light and dark theme.' },
  'CANVAS-52': { key: 'CANVAS-52', summary: 'Story map zoom', epic: 'Story map', status: 'To Do', points: 3, description: 'Zoom in and out of large story maps.' },
  'CANVAS-61': { key: 'CANVAS-61', summary: 'Jira Cloud login', epic: 'Providers', status: 'Done', points: 5, description: 'Sign in to a Jira Cloud site.' },
}

const initialOrder: Record<ListId, string[]> = {
  backlog: ['CANVAS-8', 'CANVAS-10', 'CANVAS-21'],
  'sprint-5': ['CANVAS-61', 'CANVAS-47', 'CANVAS-33'],
  'sprint-6': ['CANVAS-52'],
  'sprint-7': [],
}

const statusStyle: Record<Status, string> = {
  'To Do': 'bg-[#eceff3] text-[#55606b]',
  'In Progress': 'bg-[#dfe8ff] text-[#2a47d4]',
  Done: 'bg-[#dcf3e3] text-[#2f7f4f]',
}

function findList(order: Record<ListId, string[]>, key: string) {
  return (Object.keys(order) as ListId[]).find((id) => order[id].includes(key))!
}

export function BacklogBoard() {
  const [order, setOrder] = useState(initialOrder)
  const [dragged, setDragged] = useState<string | null>(null)
  const [over, setOver] = useState<{ list: ListId; index: number } | null>(null)
  const [open, setOpen] = useState<string | null>(null)

  function move(key: string, target: ListId, index: number) {
    setOrder((prev) => {
      const source = findList(prev, key)
      const next = { ...prev, [source]: prev[source].filter((k) => k !== key) }
      let at = index
      if (source === target && prev[source].indexOf(key) < index) at -= 1
      const items = [...next[target]]
      items.splice(Math.max(0, Math.min(at, items.length)), 0, key)
      return { ...next, [target]: items }
    })
  }

  function onDragOver(e: DragEvent, list: ListId, index: number) {
    e.preventDefault()
    e.stopPropagation()
    if (over?.list !== list || over.index !== index) setOver({ list, index })
  }

  function onDrop(e: DragEvent) {
    e.preventDefault()
    if (dragged && over) move(dragged, over.list, over.index)
    setDragged(null)
    setOver(null)
  }

  function points(list: ListId) {
    return order[list].reduce((sum, k) => sum + pbis[k].points, 0)
  }

  const selected = open ? pbis[open] : null
  const selectedList = open ? findList(order, open) : null

  function renderList(list: (typeof lists)[number], compact: boolean) {
    const items = order[list.id]
    return (
      <div
        key={list.id}
        onDragOver={(e) => onDragOver(e, list.id, items.length)}
        onDrop={onDrop}
        className={`rounded-xl border p-3 transition-colors ${
          over?.list === list.id ? 'border-[#2a47d4] bg-[#f3f6ff]' : 'border-[#d7dce2] bg-[#f9fafb]'
        }`}
      >
        <div className="mb-2 flex items-center gap-2">
          <h4 className="text-sm font-semibold text-[#16202a]">{list.title}</h4>
          {list.badge && (
            <span className="rounded bg-[#dcf3e3] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[#2f7f4f]">{list.badge}</span>
          )}
          <span className="ml-auto text-[11px] text-[#7b8591]">
            {items.length} {items.length === 1 ? 'issue' : 'issues'}{list.id !== 'backlog' && ` · ${points(list.id)} pts`}
          </span>
        </div>
        <ul className={`space-y-1.5 ${compact ? 'min-h-[2.5rem]' : 'min-h-[6rem]'}`}>
          {items.map((key, index) => {
            const pbi = pbis[key]
            return (
              <li key={key} onDragOver={(e) => onDragOver(e, list.id, index)}>
                {over?.list === list.id && over.index === index && dragged !== key && (
                  <div aria-hidden="true" className="mb-1.5 h-0.5 rounded bg-[#2a47d4]" />
                )}
                <button
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = 'move'
                    e.dataTransfer.setData('text/plain', key)
                    setDragged(key)
                  }}
                  onDragEnd={() => {
                    setDragged(null)
                    setOver(null)
                  }}
                  onClick={() => setOpen(key)}
                  className={`flex w-full cursor-grab items-center gap-2 rounded-lg border border-[#d7dce2] bg-white px-2.5 py-2 text-left shadow-[0_1px_0_rgba(0,0,0,0.03)] transition hover:border-[#aeb5c9] active:cursor-grabbing ${
                    dragged === key ? 'opacity-40' : ''
                  }`}
                >
                  <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-sm bg-[#4bad5f]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-medium text-[#2a47d4]">{pbi.key}</span>
                    <span className="block truncate text-xs text-[#16202a]">{pbi.summary}</span>
                  </span>
                  <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] ${statusStyle[pbi.status]}`}>{pbi.status}</span>
                </button>
              </li>
            )
          })}
          {over?.list === list.id && over.index === items.length && (
            <li aria-hidden="true" className="h-0.5 rounded bg-[#2a47d4]" />
          )}
        </ul>
      </div>
    )
  }

  return (
    <div className="relative p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs text-[#55606b]">Drag issues to reorder or plan them into a sprint. Click one for details.</p>
        <button
          type="button"
          onClick={() => {
            setOrder(initialOrder)
            setOpen(null)
          }}
          className="shrink-0 rounded-full border border-[#d7dce2] px-3 py-1 text-xs text-[#55606b] hover:bg-[#eceff3]"
        >
          Reset
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {renderList(lists[0], false)}
        <div className="space-y-3">{lists.slice(1).map((l) => renderList(l, true))}</div>
      </div>

      {selected && selectedList && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center bg-[#1f2320]/30 p-4"
          onClick={() => setOpen(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pbi-title"
            className="w-full max-w-sm rounded-xl border border-[#d7dce2] bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#2a47d4]">{selected.key}</p>
                <h4 id="pbi-title" className="mt-0.5 text-base font-semibold text-[#16202a]">{selected.summary}</h4>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="rounded p-1 text-[#7b8591] hover:bg-[#eceff3]"
              >
                ✕
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#55606b]">{selected.description}</p>
            <dl className="mt-4 grid grid-cols-2 gap-y-2 text-xs">
              <dt className="text-[#7b8591]">Status</dt>
              <dd><span className={`rounded px-1.5 py-0.5 ${statusStyle[selected.status]}`}>{selected.status}</span></dd>
              <dt className="text-[#7b8591]">Epic</dt>
              <dd className="text-[#16202a]">{selected.epic}</dd>
              <dt className="text-[#7b8591]">Story points</dt>
              <dd className="text-[#16202a]">{selected.points}</dd>
              <dt className="text-[#7b8591]">
                <label htmlFor="pbi-move">Sprint</label>
              </dt>
              <dd>
                <select
                  id="pbi-move"
                  value={selectedList}
                  onChange={(e) => move(selected.key, e.target.value as ListId, Infinity)}
                  className="w-full rounded border border-[#d7dce2] bg-white px-1.5 py-1 text-xs text-[#16202a]"
                >
                  {lists.map((l) => (
                    <option key={l.id} value={l.id}>{l.title}</option>
                  ))}
                </select>
              </dd>
            </dl>
          </div>
        </div>
      )}
    </div>
  )
}
