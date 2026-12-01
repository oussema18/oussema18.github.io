import type { ComponentType } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ComplaintsAgent } from '../components/projects/complaints/ComplaintsAgent'
import { DataQualityCockpit } from '../components/projects/DataQualityCockpit'
import { ManGoAgent } from '../components/projects/mango/ManGoAgent'
import { ProjectCanvas } from '../components/projects/canvas/ProjectCanvas'
import { TemporalDeepfake } from '../components/projects/deepfake/TemporalDeepfake'
import { SymbolicOptions } from '../components/projects/options/SymbolicOptions'
import { CataractAnomaly } from '../components/projects/cataract/CataractAnomaly'
import { ProjectEvidence } from '../components/projects/ProjectEvidence'
import { ScoreDonut } from '../components/projects/ScoreDonut'
import { projectDetails } from '../data/projectDetails'
import { projects } from '../data/projects'

const projectIllustrations: Partial<Record<string, ComponentType>> = {
  'data-quality-cockpit': DataQualityCockpit,
  'mango-ai-agent': ManGoAgent,
  'complaints-ai-agent': ComplaintsAgent,
  'project-canvas': ProjectCanvas,
  'deepfake-detection': TemporalDeepfake,
  'reinforcement-learning': SymbolicOptions,
  'cataract-anomaly-detection': CataractAnomaly,
}

const projectHeaderVisuals: Partial<Record<string, ComponentType>> = {
  'data-quality-cockpit': () => <ScoreDonut score={88.70} />,
}

function BackToWork() {
  return (
    <Link to="/#work" className="text-sm font-semibold text-[#3458c6] underline-offset-4 hover:underline">
      ← Back to selected work
    </Link>
  )
}

export function PageNotFound() {
  return (
    <section id="top" className="py-20">
      <h1 className="section-title mb-6">Page not found</h1>
      <BackToWork />
    </section>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((entry) => entry.slug === slug)

  if (!project) return <PageNotFound />

  const details = projectDetails[project.slug]
  const Illustration = projectIllustrations[project.slug]
  const HeaderVisual = projectHeaderVisuals[project.slug]

  return (
    <article id="top" className="max-w-3xl py-16 md:py-24">
      <BackToWork />
      <header className="relative">
        <p className="mb-3 mt-10 text-xs font-semibold tracking-[0.14em] text-[#3458c6]">{project.category}</p>
        <h1 className="text-4xl font-semibold leading-tight tracking-[-0.055em] md:text-6xl">{project.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#585d59]">{project.description}</p>
        <ul aria-label="Topics" className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-[#e1e3db] px-3 py-1 text-xs text-[#666b65]">{tag}</li>
          ))}
        </ul>
        {project.repository && (
          <a
            href={project.repository}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#d4d6ce] bg-white px-4 py-2 text-sm font-semibold text-[#3a3f3b] transition-colors hover:border-[#3458c6] hover:text-[#3458c6]"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 fill-current">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            View on GitHub
          </a>
        )}
        {HeaderVisual && (
          <div className="mt-10 flex justify-center xl:absolute xl:left-[calc(100%+2.5rem)] xl:top-1/2 xl:mt-0 xl:-translate-y-1/2">
            <HeaderVisual />
          </div>
        )}
      </header>
      {Illustration && <Illustration />}
      {details && (
        <section aria-labelledby="project-focus" className="mt-10 border-t border-[#deded8] pt-8">
          <h2 id="project-focus" className="text-xl font-semibold tracking-tight">Project focus</h2>
          <p className="mt-3 leading-relaxed text-[#585d59]">{details.focus}</p>
        </section>
      )}
      <ProjectEvidence items={details?.evidence} />
    </article>
  )
}
