import type { ReactNode } from 'react'
import { OptionsInAction } from './OptionsInAction'

const challenges: string[] = [
  'Logic-based RL agents (such as NUDGE) are interpretable: their policy is a set of readable rules over game objects.',
  'On longer, more complex tasks the rule set grows so large that it stops being understandable.',
  'Games like Atari Kangaroo add sparse rewards: the agent has to climb several platforms before the game rewards it at all.',
]

const hierarchy: { title: string; text: string; tone: string }[] = [
  {
    title: 'Object-centric input',
    text: 'SCoBots / OCAtari extract objects (player, ladders, fruit, enemies) and their positions, optionally through an interpretable concept bottleneck.',
    tone: 'border-[#deded8] bg-[#f8f8f5]',
  },
  {
    title: 'Meta-policy',
    text: 'Logic or neural policy that picks which option to run next.',
    tone: 'border-[#c9d4f3] bg-[#f3f6ff]',
  },
  {
    title: 'Options',
    text: 'Each option is its own PPO policy (Stable-Baselines3) with a learned termination, following the Option-Critic framework.',
    tone: 'border-[#d9cff0] bg-[#f6f3fc]',
  },
  {
    title: 'Primitive actions',
    text: 'Joystick actions sent to the Atari environment until the option terminates.',
    tone: 'border-[#deded8] bg-[#f8f8f5]',
  },
]

const features = [
  { title: 'Configurable hierarchy', text: 'Number of levels and options per level set in YAML, e.g. [2, 4, 8].' },
  { title: 'Regularized options', text: 'Option length and entropy are regularized so skills stay meaningful.' },
  { title: 'Game modifications', text: 'HackAtari variants and custom reward functions to pre-train single skills.' },
]

const rewardPoints: string[] = [
  'Positive reward for collecting fruit, so the agent learns to pick up bonuses on its way.',
  'Positive reward for completing a stage, the long-term goal of the game.',
  'Negative reward for dying, so the agent learns to avoid hazards instead of trading lives for progress.',
  'Trained on HackAtari game variants without enemies (monkeys and thrown coconuts disabled), so the agent could learn to climb and collect before dealing with hazards.',
  'Trained the Kangaroo agent with PPO on this reward.',
]

const technologies = ['Python', 'PyTorch', 'Stable-Baselines3', 'PPO', 'Option-Critic', 'NUDGE', 'SCoBots / OCAtari', 'HackAtari', 'Gymnasium']

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-semibold tracking-tight text-[#585d59]">
      {children}
    </h2>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5">
      {items.map((point) => (
        <li key={point} className="flex gap-2 text-sm leading-relaxed text-[#6b706c]">
          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9a9f9b]" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  )
}

export function SymbolicOptions() {
  return (
    <>
      <section aria-labelledby="so-challenge" className="mt-12">
        <SectionTitle id="so-challenge">The Challenge</SectionTitle>
        <Bullets items={challenges} />
      </section>

      <section aria-labelledby="so-goal" className="mt-12">
        <SectionTitle id="so-goal">The Goal</SectionTitle>
        <p className="mt-4 text-sm leading-relaxed text-[#6b706c]">
          Keep logic agents interpretable on complex tasks through{' '}
          <span className="font-semibold text-[#6d4fb3]">temporal abstraction</span>. Instead of one
          huge policy, the agent learns a few reusable{' '}
          <span className="font-semibold text-[#3458c6]">options</span>, skills such as “climb” or
          “collect fruit” that run over many steps. Reading the agent then means reading which skill
          it chose and why, not thousands of single moves. The work builds on the logic-options
          framework from the master thesis “Eyeing the Big Play, Not Just the Moves”.
        </p>
      </section>

      <section aria-labelledby="so-arch" className="mt-12">
        <SectionTitle id="so-arch">Option hierarchy</SectionTitle>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white p-4 sm:p-5">
          <ol className="space-y-2">
            {hierarchy.map((h, i) => (
              <li key={h.title}>
                <div className={`rounded-xl border p-3 ${h.tone}`}>
                  <p className="text-sm font-semibold text-[#3a3f3b]">{h.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6b706c]">{h.text}</p>
                </div>
                {i < hierarchy.length - 1 && (
                  <div aria-hidden="true" className="py-1 text-center text-[#a3a7a2]">↓</div>
                )}
              </li>
            ))}
          </ol>
        </figure>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="rounded-xl border border-[#deded8] bg-white p-4">
              <h3 className="text-sm font-semibold text-[#585d59]">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#6b706c]">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="so-demo" className="mt-12">
        <SectionTitle id="so-demo">Options in action</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#6b706c]">
          The meta-policy switches between a few skills to climb the level. Play the episode to see
          which option is active and when the reward function pays out; press “Get hit” to see the
          penalty for losing a life.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white">
          <OptionsInAction />
        </figure>
      </section>

      <section aria-labelledby="so-contributions" className="mt-12">
        <SectionTitle id="so-contributions">My Contribution</SectionTitle>
        <div className="mt-6 rounded-2xl border border-[#deded8] bg-[#f4f3ef] p-5 sm:p-6">
          <h3 className="text-base font-semibold tracking-tight text-[#585d59]">Reward model for Kangaroo</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#6b706c]">
            Designed the reward function used to train the agent on Atari Kangaroo, turning the
            game’s goals into a signal the agent can learn from.
          </p>
          <Bullets items={rewardPoints} />
        </div>
      </section>

      <section aria-labelledby="so-tech" className="mt-12">
        <h2 id="so-tech" className="text-sm font-semibold tracking-tight text-[#585d59]">
          Technologies
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {technologies.map((t) => (
            <li key={t} className="rounded-full border border-[#deded8] bg-[#f4f3ef] px-3 py-1 text-xs text-[#585d59]">
              {t}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
