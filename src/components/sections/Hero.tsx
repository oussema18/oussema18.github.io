import { useState } from 'react'

type Portrait = 'default' | 'smile' | 'point'

const portraitSources: Record<Portrait, string> = {
  default: `${import.meta.env.BASE_URL}images/profile.png`,
  smile: `${import.meta.env.BASE_URL}images/profile-smile.png`,
  point: `${import.meta.env.BASE_URL}images/profile-down.png`,
}

export function Hero() {
  const [isPortraitHovered, setIsPortraitHovered] = useState(false)
  const [isExploreHovered, setIsExploreHovered] = useState(false)

  // Button hover takes priority: the portrait points down at the work.
  const activePortrait: Portrait = isExploreHovered ? 'point' : isPortraitHovered ? 'smile' : 'default'

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="grid items-end gap-10 pb-12 pt-10 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-14 md:pb-16 md:pt-16"
    >
      <div>
        <h1
          id="hero-title"
          className="text-[clamp(3.6rem,10vw,8.5rem)] font-extrabold leading-[0.88] tracking-[-0.045em]"
        >
          Oussama
          <br />
          Masmoudi
        </h1>

        <p className="mt-10 max-w-[34rem] text-xl leading-[1.5] text-[#55606b]">
          AI engineer. I’ve built conversational agents and data-quality tools at Merck, Jira
          integrations at PROSTEP, and research prototypes at TU Darmstadt, from deepfake
          localization to reinforcement learning.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="#work"
            onMouseEnter={() => setIsExploreHovered(true)}
            onMouseLeave={() => setIsExploreHovered(false)}
            onFocus={() => setIsExploreHovered(true)}
            onBlur={() => setIsExploreHovered(false)}
            className="rounded-full bg-[#16202a] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#2a47d4]"
          >
            See my work
          </a>
          <a
            href={`${import.meta.env.BASE_URL}cv/Oussama_Masmoudi_CV.pdf`}
            download="Oussama_Masmoudi_CV.pdf"
            className="text-[15px] font-semibold underline decoration-[#b9c1ca] decoration-2 underline-offset-[6px] hover:decoration-[#2a47d4]"
          >
            Download CV
          </a>
          <a
            href="https://www.linkedin.com/in/oussama-masmoudi-a671441a6"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-semibold underline decoration-[#b9c1ca] decoration-2 underline-offset-[6px] hover:decoration-[#2a47d4]"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/oussema18"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-semibold underline decoration-[#b9c1ca] decoration-2 underline-offset-[6px] hover:decoration-[#2a47d4]"
          >
            GitHub
          </a>
        </div>
      </div>

      <div
        className="relative w-full max-w-[22rem] overflow-hidden rounded-[1.75rem] bg-[#e6e9ee]"
        onMouseEnter={() => setIsPortraitHovered(true)}
        onMouseLeave={() => setIsPortraitHovered(false)}
      >
        {/* All poses are rendered so the swap is instant. */}
        <img
          src={portraitSources.default}
          alt="Portrait of Oussama Masmoudi"
          className="aspect-[4/5] w-full object-cover object-top"
        />
        {(['smile', 'point'] as const).map((pose) => (
          <img
            key={pose}
            src={portraitSources[pose]}
            alt=""
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-200 motion-reduce:transition-none ${
              activePortrait === pose ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
