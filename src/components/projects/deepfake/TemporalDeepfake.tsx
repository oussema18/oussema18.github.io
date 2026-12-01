import type { ReactNode } from 'react'
import { IdentityConsistency } from './IdentityConsistency'

const PAPER_URL = 'https://arxiv.org/abs/2311.17088'

const challenges: string[] = [
  'Deepfake classification only says whether a whole video is fake, even when just a few seconds were manipulated.',
  'Temporal localization is harder: find the exact segment that was changed, such as a swapped face or an altered sentence.',
  'The chosen baseline, an unsupervised audio-visual detector trained only on real videos, was published without code, so a large part of the project was reimplementing it from the paper.',
]

const pipeline: { title: string; text: string; tone: string }[] = [
  { title: 'Video frames', text: 'Faces cropped to 112 × 112, RGB → BGR, normalized as AdaFace expects', tone: 'border-[#c9d4f3] bg-[#f3f6ff]' },
  { title: 'AdaFace + Transformer', text: 'Per-frame 512-d identity features, aggregated over time', tone: 'border-[#c9d4f3] bg-[#f3f6ff]' },
  { title: 'Audio track', text: 'Mono, resampled to 16 kHz, log-mel spectrogram', tone: 'border-[#c7e3e5] bg-[#f1f9f9]' },
  { title: 'Whisper encoder', text: '1280-d audio features, decoder removed', tone: 'border-[#c7e3e5] bg-[#f1f9f9]' },
]

const facts = [
  { label: 'Task', value: 'Deepfake temporal localization' },
  { label: 'Datasets', value: 'VoxCeleb2 (real videos), LAV-DF and AV-Deepfake1M (segment labels)' },
  { label: 'Context', value: 'Project Lab Multimodal AI 2024, TU Darmstadt' },
]

const contributions: { title: string; summary: string; points: string[] }[] = [
  {
    title: 'Intra-modal consistency loss',
    summary: 'Translated the paper’s identity loss into PyTorch.',
    points: [
      'Builds the T × T × N × N tensor of similarities between all identity vectors ⟨µi(t), µj(q)⟩ with a single einsum.',
      'Contrastive objective: the same person across time windows is the positive pair, all other identities are negatives.',
      'Wrote the first version as explicit loops that mirror the formula term by term, then fixed the normalization to average over identities and time-window pairs.',
    ],
  },
  {
    title: 'Testing on VoxCeleb2',
    summary: 'Ran AdaFace on real face videos to produce inputs for the loss.',
    points: [
      'Added a small set of VoxCeleb2 sample clips to the repository for quick experiments.',
      'Wrote a script that extracts frames at a target frame rate, runs AdaFace on every frame and builds the identity feature tensor per speaker and video.',
    ],
  },
  {
    title: 'AdaFace fine-tuning loop',
    summary: 'Replaced the random-data placeholder with real identity-based training.',
    points: [
      'Each batch samples N identities and one video per identity, so every batch contains positives and negatives.',
      'Frames go through AdaFace to form the (N, T, 512) identity tensor the loss expects.',
      'Fine-tunes the pre-trained ir_50 model with a small learning rate (3e-6) and saves the weights.',
    ],
  },
]

const technologies = ['Python', 'PyTorch', 'AdaFace', 'Whisper', 'Transformers', 'Contrastive learning', 'VoxCeleb2', 'PyTorch Lightning']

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

function Box({ title, text, tone }: { title: string; text: string; tone: string }) {
  return (
    <div className={`rounded-xl border p-3 ${tone}`}>
      <p className="text-sm font-semibold text-[#3a3f3b]">{title}</p>
      <p className="mt-0.5 text-xs leading-relaxed text-[#6b706c]">{text}</p>
    </div>
  )
}

function Arrow() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center text-[#a3a7a2]">
      <span className="hidden sm:inline">→</span>
      <span className="sm:hidden">↓</span>
    </span>
  )
}

function Pipeline() {
  return (
    <div className="p-4 sm:p-5">
      <div className="space-y-3">
        {[pipeline.slice(0, 2), pipeline.slice(2, 4)].map((row) => (
          <div key={row[0].title} className="grid gap-2 sm:grid-cols-[1fr_auto_1fr]">
            <Box {...row[0]} />
            <Arrow />
            <Box {...row[1]} />
          </div>
        ))}
      </div>
      <div className="my-2 text-center text-[#a3a7a2]" aria-hidden="true">↓</div>
      <Box
        title="Temporal alignment"
        text="Each video frame is matched with the audio feature closest in time (or linearly interpolated), giving one audio-visual vector per frame."
        tone="border-[#deded8] bg-[#f8f8f5]"
      />
      <div className="my-2 text-center text-[#a3a7a2]" aria-hidden="true">↓</div>
      <div className="grid gap-2 sm:grid-cols-2">
        <Box
          title="Intra-modal loss"
          text="Identity vectors of one person stay similar over time; different people stay apart."
          tone="border-[#c9d4f3] bg-white"
        />
        <Box
          title="Cross-modal loss"
          text="Audio and video features from the same moment agree, in both directions."
          tone="border-[#c7e3e5] bg-white"
        />
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[#8a8f8a]">
        Trained only on real videos. At test time, low identity consistency or audio-visual
        disagreement points to a manipulated video.
      </p>
    </div>
  )
}

export function TemporalDeepfake() {
  return (
    <>
      <section aria-labelledby="df-challenge" className="mt-12">
        <SectionTitle id="df-challenge">The Challenge</SectionTitle>
        <Bullets items={challenges} />
        <figure className="mt-5 overflow-hidden rounded-2xl border border-[#deded8] bg-white p-3 sm:p-5">
          <img
            src={`${import.meta.env.BASE_URL}images/deepfake/localization-example.jpg`}
            alt="Real video saying “Vaccinations are safe!” next to a fake version where only the frames for the changed word are manipulated, saying “Vaccinations are dangerous!”, which flips the sentiment score from 0.44 to −0.48"
            loading="lazy"
            className="mx-auto block w-full max-w-2xl"
          />
          <figcaption className="mt-3 text-center text-xs leading-relaxed text-[#8a8f8a]">
            Changing one word flips the meaning of the whole video, while most frames stay real. Figure
            from the{' '}
            <a href="https://arxiv.org/abs/2204.06228" target="_blank" rel="noreferrer" className="underline underline-offset-2">
              LAV-DF paper
            </a>{' '}
            (Cai et al., 2022).
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="df-goal" className="mt-12">
        <SectionTitle id="df-goal">The Goal</SectionTitle>
        <p className="mt-4 text-sm leading-relaxed text-[#6b706c]">
          Reimplement{' '}
          <a href={PAPER_URL} target="_blank" rel="noreferrer" className="text-[#3458c6] underline underline-offset-4">
            Unsupervised Multimodal Deepfake Detection Using Intra- and Cross-Modal Inconsistencies
          </a>{' '}
          (Tian et al., 2023) and explore whether it can be used for temporal localization. The idea:
          in a real video, a person’s <span className="font-semibold text-[#3458c6]">face identity</span>{' '}
          stays the same over time and matches their{' '}
          <span className="font-semibold text-[#2f7f86]">voice</span>. Because the method scores
          consistency per time window, the windows where it breaks point to the manipulated segment.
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

      <section aria-labelledby="df-pipeline" className="mt-12">
        <SectionTitle id="df-pipeline">Architecture</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#6b706c]">
          Two pre-trained encoders, one per modality, aligned in time and trained with two
          contrastive losses.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white">
          <Pipeline />
        </figure>
      </section>

      <section aria-labelledby="df-demo" className="mt-12">
        <SectionTitle id="df-demo">Identity consistency over time</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#6b706c]">
          Four videos, four time windows each. Move the slider to train, then swap a face to see
          how the inconsistency shows up. The loss uses the same formula as the implementation.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white">
          <IdentityConsistency />
        </figure>
      </section>

      <section aria-labelledby="df-contributions" className="mt-12">
        <SectionTitle id="df-contributions">My Contributions</SectionTitle>
        <ol className="mt-6 space-y-4">
          {contributions.map((item, index) => (
            <li key={item.title} className="rounded-2xl border border-[#deded8] bg-[#f4f3ef] p-5 sm:p-6">
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#deded8] bg-white text-sm font-semibold text-[#585d59]"
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold tracking-tight text-[#585d59]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6b706c]">{item.summary}</p>
                  <Bullets items={item.points} />
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-[#6b706c]">
          Teammates built the VoxCeleb2 data loader, the Whisper integration, temporal alignment and
          the cross-modal loss.
        </p>
      </section>

      <section aria-labelledby="df-tech" className="mt-12">
        <h2 id="df-tech" className="text-sm font-semibold tracking-tight text-[#585d59]">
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
