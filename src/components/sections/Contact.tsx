export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grid scroll-mt-8 gap-6 border-t border-[#d7dce2] py-16 md:grid-cols-[15rem_1fr] md:gap-12 md:py-24"
    >
      <h2 id="contact-title" className="text-[2.6rem] font-extrabold leading-none tracking-[-0.035em]">
        Contact
      </h2>
      <div>
        <p className="max-w-[30ch] text-[1.45rem] leading-[1.4] tracking-[-0.01em]">
          Want to talk about a role, a project or AI in general? Reach me through GitHub.
        </p>
        <a
          href="https://github.com/oussema18"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block text-[17px] font-semibold underline decoration-[#b9c1ca] decoration-2 underline-offset-[6px] hover:text-[#2a47d4] hover:decoration-[#2a47d4]"
        >
          github.com/oussema18
        </a>
      </div>
    </section>
  )
}
