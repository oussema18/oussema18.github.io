import { Link } from 'react-router-dom'
import { organizationLabel, organizationLogos } from '../../data/organizations'
import { projects } from '../../data/projects'
import type { Project } from '../../types/project'

const visible = [...projects].filter((p) => !p.draft).sort((a, b) => Number(a.number) - Number(b.number))

// Group by organization, keeping the order of each group's highest-ranked project.
const groups = visible.reduce<{ organization: string; projects: Project[] }[]>((acc, project) => {
  const group = acc.find((g) => g.organization === project.organization)
  if (group) group.projects.push(project)
  else acc.push({ organization: project.organization, projects: [project] })
  return acc
}, [])

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <h4 className="text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">
        <Link
          to={`/projects/${project.slug}`}
          className="decoration-[#2a47d4] decoration-2 underline-offset-[5px] after:absolute after:inset-[-0.5rem] after:rounded-lg group-hover:text-[#2a47d4] group-hover:underline focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-[#2a47d4]"
        >
          {project.title}
        </Link>
      </h4>
      <p className="mt-2 max-w-[62ch] text-[17px] leading-[1.55] text-[#55606b]">{project.description}</p>
      <p className="mt-2 text-sm text-[#7b8591]">{project.tags.join(', ')}</p>
    </article>
  )
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-8 py-16 md:py-24">
      <div className="grid gap-6 md:grid-cols-[15rem_1fr] md:gap-12">
        <h2 id="work-title" className="text-[2.6rem] font-extrabold leading-none tracking-[-0.035em]">
          Work
        </h2>
        <p className="max-w-[48ch] text-[17px] leading-[1.55] text-[#55606b] md:pt-2">
          Grouped by where I did it. Each project has its own page, most with an interactive demo
          you can try.
        </p>
      </div>

      <div className="mt-14">
        {groups.map((group) => {
          const logos = organizationLogos(group.organization)
          return (
            <section
              key={group.organization}
              aria-label={organizationLabel(group.organization)}
              className="grid gap-6 border-t border-[#d7dce2] py-10 md:grid-cols-[15rem_1fr] md:gap-12 md:py-12"
            >
              <div className="md:sticky md:top-8 md:self-start">
                {logos.length > 0 && (
                  <div className="mb-3 flex items-center gap-3">
                    {logos.map((logo) => (
                      <img key={logo.name} src={logo.src} alt="" loading="lazy" className={`${logo.className} w-auto max-w-[8rem] object-contain`} />
                    ))}
                  </div>
                )}
                <h3 className="text-[15px] font-semibold text-[#16202a]">{organizationLabel(group.organization)}</h3>
              </div>
              <div className="space-y-10">
                {group.projects.map((project) => (
                  <ProjectEntry key={project.slug} project={project} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
      <p className="mt-2 text-sm text-[#7b8591] md:ml-[calc(15rem+3rem)]">
        Company projects are described at a high level, with fictional example data. No confidential
        material is shared.
      </p>
    </section>
  )
}
