import type { ReactNode } from 'react'
import { LensRotationDemo } from './LensRotationDemo'

const challenges: string[] = [
  'In cataract surgery, an artificial lens with astigmatism correction (a toric lens) must be aligned to a planned axis and stay there.',
  'Even slight rotation distorts the patient’s vision and can require a follow-up surgery with added cost and higher risk.',
  'Whether a lens will deviate can be predicted from its rotation pattern during surgery, but irregular patterns are extremely rare.',
  'With so few irregular examples, conventional classifiers that learn to discriminate between video classes struggle.',
]

const facts = [
  { label: 'Task', value: 'Unsupervised anomaly detection on surgical videos' },
  { label: 'Signal', value: 'Rotation pattern of the artificial lens over time' },
  { label: 'Context', value: 'Praktikum Visual Computing, WiSe 2024/25, GRIS · TU Darmstadt' },
]

const steps: { title: string; text: string; tone: string }[] = [
  { title: 'Regular surgeries only', text: 'Training uses videos where the lens behaves normally; no irregular labels are needed.', tone: 'border-[#cfe5e6] bg-[#f1f9f9]' },
  { title: 'Learn temporal regularity', text: 'A deep model learns how a regular surgery unfolds over time, including how the lens settles.', tone: 'border-[#c9d4f3] bg-[#f3f6ff]' },
  { title: 'Score new videos', text: 'At inference, the deviation from the learned regular behaviour becomes an anomaly score.', tone: 'border-[#deded8] bg-[#f8f8f5]' },
  { title: 'Flag irregular patterns', text: 'High scores point to rotation patterns that may lead to a misaligned lens.', tone: 'border-[#f0d3c4] bg-[#fdf4ef]' },
]

const technologies = ['Python', 'PyTorch', 'Deep learning', 'Unsupervised anomaly detection', 'Medical imaging', 'Video analysis']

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

export function CataractAnomaly() {
  return (
    <>
      <section aria-labelledby="ca-challenge" className="mt-12">
        <SectionTitle id="ca-challenge">The Challenge</SectionTitle>
        <Bullets items={challenges} />
      </section>

      <section aria-labelledby="ca-goal" className="mt-12">
        <SectionTitle id="ca-goal">The Goal</SectionTitle>
        <p className="mt-4 text-sm leading-relaxed text-[#6b706c]">
          Develop a method that trains <span className="font-semibold text-[#2f7f86]">exclusively on regular patterns</span>{' '}
          to learn temporal regularity, and then detects{' '}
          <span className="font-semibold text-[#b4572e]">irregular lens rotation</span> during
          inference. Because it never needs examples of the rare irregular cases, the problem is
          framed as unsupervised anomaly detection instead of classification.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {facts.map((f) => (
            <li key={f.label} className="rounded-xl border border-[#deded8] bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a8f8a]">{f.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#585d59]">{f.value}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ca-approach" className="mt-12">
        <SectionTitle id="ca-approach">Approach</SectionTitle>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white p-4 sm:p-5">
          <ol className="grid gap-2 sm:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <div className={`h-full rounded-xl border p-3 ${s.tone}`}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8a8f8a]">Step {i + 1}</p>
                  <p className="mt-1 text-sm font-semibold text-[#3a3f3b]">{s.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6b706c]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      <section aria-labelledby="ca-demo" className="mt-12">
        <SectionTitle id="ca-demo">Regular vs. irregular rotation</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#6b706c]">
          Play a regular and an irregular surgery to see how a model trained only on regular cases
          can still flag the irregular one.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white">
          <LensRotationDemo />
        </figure>
      </section>

      <section aria-labelledby="ca-tech" className="mt-12">
        <h2 id="ca-tech" className="text-sm font-semibold tracking-tight text-[#585d59]">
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
