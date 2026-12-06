import type { ProjectEvidenceItem } from '../../types/project'

export function ProjectEvidence({ items = [] }: { items?: ProjectEvidenceItem[] }) {
  if (items.length === 0) return null

  return (
    <section aria-labelledby="project-evidence" className="mt-10">
      <h2 id="project-evidence" className="text-xl font-semibold tracking-tight">Publication</h2>
      <ul className="mt-3 space-y-2">
        {items.map(({ label, url }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noreferrer" className="text-[#2a47d4] underline underline-offset-4">{label}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
