import type { ReactNode } from 'react'
import { HysteresisDemo } from './HysteresisDemo'
import { IdentityConsistency } from './IdentityConsistency'

const PAPER_URL = 'https://arxiv.org/abs/2311.17088'
const LIPFD_URL = 'https://arxiv.org/abs/2401.15668'

const challenges: string[] = [
  'Deepfake classification only says whether a whole video is fake, even when just a few seconds were manipulated.',
  'Temporal localization is harder: find the exact segment that was changed, such as a swapped face or an altered sentence.',
  'The suggested baseline, an unsupervised audio-visual detector trained only on real videos, was published without code, so the project started by reimplementing it from the paper.',
  'Segment-level labels are expensive, so the pipeline should localize fakes from a detector that scores short windows (weak supervision).',
]

const pipeline: { title: string; text: string; tone: string }[] = [
  { title: 'Video frames', text: 'Faces cropped to 112 × 112, RGB → BGR, normalized as AdaFace expects', tone: 'border-[#c9d4f3] bg-[#f3f6ff]' },
  { title: 'AdaFace + Transformer', text: 'Per-frame 512-d identity features, aggregated over time', tone: 'border-[#c9d4f3] bg-[#f3f6ff]' },
  { title: 'Audio track', text: 'Mono, resampled to 16 kHz, log-mel spectrogram', tone: 'border-[#c7e3e5] bg-[#f1f9f9]' },
  { title: 'Whisper encoder', text: '1280-d audio features, decoder removed', tone: 'border-[#c7e3e5] bg-[#f1f9f9]' },
]

const facts = [
  { label: 'Task', value: 'Deepfake temporal localization' },
  { label: 'Datasets', value: 'VoxCeleb2 (phase 1), LAV-DF with segment labels (phase 2)' },
  { label: 'Context', value: 'Project Lab Multimodal AI 2024/25, TU Darmstadt, team of four' },
]

const lipfdPipeline: { title: string; text: string; tone: string }[] = [
  { title: 'LAV-DF video', text: 'Real and manipulated videos with labelled fake periods', tone: 'border-[#deded8] bg-[#f8f8f5]' },
  { title: '5-frame windows', text: 'Sliding windows of frames, with the matching mel-spectrogram slice stacked on top', tone: 'border-[#c7e3e5] bg-[#f1f9f9]' },
  { title: 'LipFD', text: 'CLIP ViT-L/14 features + region awareness, one fake score per window', tone: 'border-[#c9d4f3] bg-[#f3f6ff]' },
  { title: 'Localization', text: 'Hysteresis thresholding, drift detection or time-series clustering turn scores into segments', tone: 'border-[#f0d3c4] bg-[#fdf4ef]' },
]

type Contribution = { title: string; summary: string; points: string[] }

const contributions: { phase: string; items: Contribution[] }[] = [
  {
    phase: 'Phase 1 · Paper reimplementation',
    items: [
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
    ],
  },
  {
    phase: 'Phase 2 · Localization pipeline with LipFD',
    items: [
      {
        title: 'LipFD on LAV-DF & hysteresis thresholding',
        summary: 'First to run LipFD on LAV-DF and turn its window scores into fake segments.',
        points: [
          'Ran the pre-trained LipFD model (CLIP ViT-L/14) window by window over LAV-DF to get a fake-score time series per video.',
          'Implemented hysteresis thresholding: confident windows (≥ 0.7) are fake, uncertain ones (0.3–0.7) join only if connected to a fake region.',
          'Evaluated with average precision, accuracy, false-positive and false-negative rate on the university GPU cluster (Slurm).',
        ],
      },
      {
        title: 'LAV-DF preprocessing for LipFD',
        summary: 'Converted LAV-DF into the image format LipFD expects.',
        points: [
          'Cuts every video into sliding 5-frame windows and stacks the colored mel-spectrogram slice of the same time span above the frames.',
          'Derives frame-level fake labels from the annotated fake periods and sorts samples into real and fake (audio, video or both modified).',
          'Stores window metadata in SQLite with batched inserts and processes the dataset in multithreaded chunks with FFmpeg and OpenCV.',
        ],
      },
      {
        title: 'Evaluation & score analysis',
        summary: 'Measured how well the pre-trained detector separates real from fake windows.',
        points: [
          'Wrote the evaluation script for the pre-trained LipFD model on LAV-DF.',
          'Plotted score distributions of real and fake windows and searched the accuracy-optimal threshold.',
        ],
      },
    ],
  },
]

const technologies = ['Python', 'PyTorch', 'AdaFace', 'Whisper', 'LipFD', 'CLIP', 'Contrastive learning', 'scikit-learn', 'OpenCV', 'FFmpeg', 'SQLite', 'Slurm', 'VoxCeleb2', 'LAV-DF']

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
          Build a weakly supervised pipeline that finds the manipulated segments of a video. The
          project ran in two phases: first we reimplemented{' '}
          <a href={PAPER_URL} target="_blank" rel="noreferrer" className="text-[#3458c6] underline underline-offset-4">
            Unsupervised Multimodal Deepfake Detection Using Intra- and Cross-Modal Inconsistencies
          </a>{' '}
          (Tian et al., 2023), which checks that a person’s{' '}
          <span className="font-semibold text-[#3458c6]">face identity</span> and{' '}
          <span className="font-semibold text-[#2f7f86]">voice</span> stay consistent over time. We
          then built the localization pipeline around{' '}
          <a href={LIPFD_URL} target="_blank" rel="noreferrer" className="text-[#3458c6] underline underline-offset-4">
            LipFD
          </a>
          , a detector for audio-visual lip-sync inconsistencies, and compared different ways of
          turning its window scores into fake segments.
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
        <SectionTitle id="df-pipeline">Phase 1 · Reimplementing the paper</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#6b706c]">
          Two pre-trained encoders, one per modality, aligned in time and trained with two
          contrastive losses on real videos only.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white">
          <Pipeline />
        </figure>
        <div className="mt-8" />
        <h3 className="text-lg font-semibold tracking-tight text-[#585d59]">Identity consistency over time</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#6b706c]">
          Four videos, four time windows each. Move the slider to train, then swap a face to see
          how the inconsistency shows up. The loss uses the same formula as the implementation.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white">
          <IdentityConsistency />
        </figure>
      </section>

      <section aria-labelledby="df-lipfd" className="mt-12">
        <SectionTitle id="df-lipfd">Phase 2 · Localization pipeline with LipFD</SectionTitle>
        <p className="mt-2 text-sm leading-relaxed text-[#6b706c]">
          LipFD scores short windows of video and audio for lip-sync inconsistencies. Localization
          then groups the window scores over time into fake segments.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white p-4 sm:p-5">
          <ol className="grid gap-2 sm:grid-cols-4">
            {lipfdPipeline.map((b, i) => (
              <li key={b.title} className="relative">
                <Box {...b} />
                {i < lipfdPipeline.length - 1 && (
                  <span aria-hidden="true" className="block py-1 text-center text-[#a3a7a2] sm:hidden">↓</span>
                )}
              </li>
            ))}
          </ol>
        </figure>
        <h3 className="mt-8 text-lg font-semibold tracking-tight text-[#585d59]">Hysteresis thresholding</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#6b706c]">
          A single threshold splits a fake segment wherever the score dips and flags isolated
          spikes. Drag the two thresholds to see how hysteresis keeps the segment in one piece.
        </p>
        <figure className="mt-4 overflow-hidden rounded-2xl border border-[#deded8] bg-white">
          <HysteresisDemo />
        </figure>
      </section>

      <section aria-labelledby="df-contributions" className="mt-12">
        <SectionTitle id="df-contributions">My Contributions</SectionTitle>
        {contributions.map((group) => (
          <div key={group.phase} className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3458c6]">{group.phase}</h3>
            <ol className="mt-3 space-y-4">
              {group.items.map((item) => (
                <li key={item.title} className="rounded-2xl border border-[#deded8] bg-[#f4f3ef] p-5 sm:p-6">
                  <h4 className="text-base font-semibold tracking-tight text-[#585d59]">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#6b706c]">{item.summary}</p>
                  <Bullets items={item.points} />
                </li>
              ))}
            </ol>
          </div>
        ))}
        <p className="mt-4 text-sm leading-relaxed text-[#6b706c]">
          Teammates built the VoxCeleb2 data loader, the Whisper integration, temporal alignment and
          the cross-modal loss in phase 1. In phase 2 they trained LipFD on the preprocessed data,
          added balanced sampling to the preprocessing, implemented drift detection and time-series
          clustering for localization, and evaluated a DDRCF baseline.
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
