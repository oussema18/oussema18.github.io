import { skills } from '../../data/skills'

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="grid scroll-mt-8 gap-6 border-t border-[#d7dce2] py-16 md:grid-cols-[15rem_1fr] md:gap-12 md:py-24"
    >
      <h2 id="about-title" className="text-[2.6rem] font-extrabold leading-none tracking-[-0.035em]">
        About
      </h2>
      <div className="max-w-[60ch] space-y-5 text-[17px] leading-[1.6] text-[#55606b]">
        <p className="text-[1.45rem] leading-[1.4] tracking-[-0.01em] text-[#16202a]">
          I like building technology that feels simple to use, even when the problem underneath
          isn’t.
        </p>
        <p>
          I studied Artificial Intelligence and Machine Learning at TU Darmstadt, and I bring that
          research mindset into everyday software work. I’m most interested in machine learning,
          explainable AI and dependable applications that people actually use.
        </p>
        <p>
          My master’s thesis at Fraunhofer LBF became my first paper as first author:{' '}
          <a
            href="https://www.kgk-rubberpoint.de/heftarchiv/epaper/6ab4d70b05a83/"
            target="_blank"
            rel="noreferrer"
            className="text-[#16202a] underline decoration-[#b9c1ca] decoration-2 underline-offset-4 hover:text-[#2a47d4] hover:decoration-[#2a47d4]"
          >
            Explainable AI for Damage Classification of Elastomers Using Sealing Rings as an Example
          </a>
          , published in KGK Kautschuk Gummi Kunststoffe in May 2026.
        </p>
        <p>
          <span className="text-[#16202a]">Tools I use most:</span> {skills.join(', ')}.
        </p>
      </div>
    </section>
  )
}
