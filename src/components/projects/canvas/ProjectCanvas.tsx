import type { ReactNode } from 'react'
import { BacklogBoard } from './BacklogBoard'

const img = (file: string) => `${import.meta.env.BASE_URL}images/project-canvas/${file}`

const challenges: string[] = [
  'Jira is powerful, but its native views make it hard to see the big picture of a project at a glance.',
  'Agile practices such as story mapping and visual sprint planning are not built into Jira.',
  'Teams switch between Jira, whiteboards and sticky notes to plan their work, so the plan and the tickets drift apart.',
]

const features: { title: string; text: string; image?: { file: string; alt: string } }[] = [
  {
    title: 'Jira Server & Jira Cloud',
    text: 'Users choose their provider and sign in. All data is read from and written back to Jira, so Jira stays the single source of truth.',
    image: { file: 'provider-selection.webp', alt: 'Project Canvas provider selection screen with Jira Server and Jira Cloud buttons' },
  },
  {
    title: 'Backlog & sprint planning',
    text: 'The backlog in Jira order next to the current and future sprints. Issues are reordered and planned into sprints via drag & drop, with issue counts and status totals per sprint.',
    image: { file: 'backlog-view.webp', alt: 'Project Canvas backlog view in dark mode with backlog issues on the left and the active sprint on the right' },
  },
  {
    title: 'Story map',
    text: 'User journeys laid out as cases, actions and sub-actions, so teams can plan releases along the user’s flow instead of a flat list.',
    image: { file: 'story-map.webp', alt: 'Project Canvas story map with cases, actions and sub-actions' },
  },
]

const moreFeatures = [
  { title: 'Epic view', text: 'Epics with their child issues and progress.' },
  { title: 'Detail overlay', text: 'Click any issue to see its details.' },
  { title: 'Search', text: 'Filter the backlog by issue summary.' },
  { title: 'Light & dark mode', text: 'Theme switch and language selection.' },
]

const process = [
  { title: 'Requirements', text: 'Requirements and mock-ups agreed with MaibornWolff as the client.' },
  { title: 'Scrum', text: 'Sprints and reviews, with the project itself planned in Jira.' },
  { title: 'Final review', text: 'Delivered a working desktop app, documentation and a final presentation.' },
]

const contributions: { title: string; summary: string; points: string[] }[] = [
  {
    title: 'Login & logout',
    summary: 'Made signing in and out reliable for both Jira providers.',
    points: [
      'Error handling for Jira Server login, such as a wrong username or a wrong server URL.',
      'Logout feature and logout button in the app header, for Jira Server and Jira Cloud.',
      'Reworked the login code and the provider connection layer after code reviews.',
    ],
  },
  {
    title: 'Backlog issue cards',
    summary: 'Designed the issue cards that make up the backlog and sprint lists.',
    points: [
      'Styled the issue cards and replaced the original placeholder items.',
      'Added the scrollbar and the “Drop here” area for drag & drop between columns.',
      'Showed epic, Jira labels and assignee on each card, from the UI down to the Jira Server and Jira Cloud data layer.',
    ],
  },
  {
    title: 'Backlog search',
    summary: 'Built the “Search by issue summary” bar.',
    points: ['Filters issues across the backlog and every sprint at the same time, while keeping the sprint grouping.'],
  },
  {
    title: 'Issue detail view',
    summary: 'Built the first version of the detail view that opens when clicking an issue.',
    points: [
      'Shows title, description, epic, child issues and comments with avatars.',
      'Added issue-type icons and the extra Jira Cloud data the view needs.',
      'Follow-up fixes for scrolling, Jira Cloud responses and the delete-issue alert.',
    ],
  },
  {
    title: 'Testing & CI',
    summary: 'Set up automated quality checks for the project.',
    points: [
      'Set up Jest with the first unit tests for Jira Cloud login and the login component.',
      'Added GitHub Actions checks for ESLint, Prettier, type-checking and tests on every pull request.',
    ],
  },
]

const technologies = ['TypeScript', 'React', 'Electron', 'Mantine UI', 'Vite', 'TanStack Query', 'Jira REST API', 'Jest', 'GitHub Actions', 'Scrum']

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-semibold tracking-tight text-[#16202a]">
      {children}
    </h2>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5">
      {items.map((point) => (
        <li key={point} className="flex gap-2 text-sm leading-relaxed text-[#55606b]">
          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7b8591]" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}

function AppWindow({ file, alt }: { file: string; alt: string }) {
  return (
    <img
      src={img(file)}
      alt={alt}
      loading="lazy"
      className="block w-full rounded-xl border border-[#d7dce2] bg-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)]"
    />
  )
}

export function ProjectCanvas() {
  return (
    <>
      <section aria-labelledby="pc-challenge" className="mt-12">
        <SectionTitle id="pc-challenge">The Challenge</SectionTitle>
        <Bullets items={challenges} />
      </section>

      <section aria-labelledby="pc-goal" className="mt-12">
        <SectionTitle id="pc-goal">The Goal</SectionTitle>
        <p className="mt-4 text-sm leading-relaxed text-[#55606b]">
          A cross-platform desktop application that sits on top of Jira and gives teams better views
          of their work: a <span className="font-semibold text-[#2a47d4]">backlog</span> for sprint
          planning, a <span className="font-semibold text-[#2f7f4f]">story map</span> for user
          journeys and an <span className="font-semibold text-[#6d4fb3]">epic view</span> for the big
          picture. Built as a university team project at TU Darmstadt, with MaibornWolff as the
          client.
        </p>
      </section>

      <section aria-labelledby="pc-demo" className="mt-12">
        <SectionTitle id="pc-demo">Try the backlog</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#55606b]">
          A simplified version of the backlog view. Issues are fictional examples.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#d7dce2] bg-white">
          <BacklogBoard />
        </figure>
      </section>

      <section aria-labelledby="pc-mockup" className="mt-12">
        <SectionTitle id="pc-mockup">From mock-up to app</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#55606b]">
          Each view started as a requirement with a mock-up. For the backlog: issues appear in Jira
          order, can be reordered and assigned to sprints via drag & drop, and open a detail overlay
          on click.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#d7dce2] bg-white p-3 sm:p-5">
          <img
            src={img('backlog-mockup.webp')}
            alt="Requirements document page showing the backlog view mock-up with backlog, sprints and drag & drop annotations"
            loading="lazy"
            className="mx-auto block w-full max-w-xl"
          />
          <figcaption className="mt-3 text-center text-xs text-[#7b8591]">Backlog view mock-up from the requirements document</figcaption>
        </figure>
      </section>

      <section aria-labelledby="pc-features" className="mt-12">
        <SectionTitle id="pc-features">Key features</SectionTitle>
        <ol className="mt-6 space-y-4">
          {features.map((item, index) => (
            <li key={item.title} className="rounded-2xl border border-[#d7dce2] bg-[#eceff3] p-5 sm:p-6">
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d7dce2] bg-white text-sm font-semibold text-[#55606b]"
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold tracking-tight text-[#16202a]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#55606b]">{item.text}</p>
                  {item.image && (
                    <figure className="mt-4">
                      <AppWindow file={item.image.file} alt={item.image.alt} />
                    </figure>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {moreFeatures.map((f) => (
            <li key={f.title} className="rounded-xl border border-[#d7dce2] bg-white p-4">
              <h3 className="text-sm font-semibold text-[#55606b]">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#55606b]">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pc-contributions" className="mt-12">
        <SectionTitle id="pc-contributions">My Contributions</SectionTitle>
        <ol className="mt-6 space-y-4">
          {contributions.map((item, index) => (
            <li key={item.title} className="rounded-2xl border border-[#d7dce2] bg-[#eceff3] p-5 sm:p-6">
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d7dce2] bg-white text-sm font-semibold text-[#55606b]"
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold tracking-tight text-[#16202a]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#55606b]">{item.summary}</p>
                  <Bullets items={item.points} />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="pc-team" className="mt-12">
        <SectionTitle id="pc-team">Team & process</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#55606b]">
          A five-person team working in Scrum sprints, partly on site at the MaibornWolff office.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {process.map((p) => (
            <li key={p.title} className="rounded-xl border border-[#d7dce2] bg-white p-4">
              <h3 className="text-sm font-semibold text-[#55606b]">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#55606b]">{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-[#d7dce2]">
            <img src={img('team.webp')} alt="Team Canvas holding a tablet with the Project Canvas logo" loading="lazy" className="block aspect-[4/3] w-full object-cover" />
          </figure>
          <figure className="overflow-hidden rounded-2xl border border-[#d7dce2]">
            <img src={img('team-at-work.webp')} alt="Team members working on laptops in front of whiteboards with sticky notes" loading="lazy" className="block aspect-[4/3] w-full object-cover" />
          </figure>
        </div>
      </section>

      <section aria-labelledby="pc-tech" className="mt-12">
        <h2 id="pc-tech" className="text-sm font-semibold tracking-tight text-[#16202a]">
          Technologies
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {technologies.map((t) => (
            <li key={t} className="rounded-full border border-[#d7dce2] bg-[#eceff3] px-3 py-1 text-xs text-[#55606b]">
              {t}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
