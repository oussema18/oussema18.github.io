type ContactLink = { label: string; value: string; href: string; external?: boolean; download?: boolean }

const contactLinks: ContactLink[] = [
  { label: 'Email', value: 'gib.masmoudi@gmail.com', href: 'mailto:gib.masmoudi@gmail.com' },
  { label: 'Phone', value: '+49 178 9689044', href: 'tel:+491789689044' },
  {
    label: 'LinkedIn',
    value: 'Oussama Masmoudi',
    href: 'https://www.linkedin.com/in/oussama-masmoudi-a671441a6',
    external: true,
  },
  { label: 'GitHub', value: 'github.com/oussema18', href: 'https://github.com/oussema18', external: true },
  { label: 'CV', value: 'Download CV (PDF)', href: `${import.meta.env.BASE_URL}cv/Oussama_Masmoudi_CV.pdf`, download: true },
]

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
          Want to talk about a role, a project or AI in general? Email or call me.
        </p>
        <dl className="mt-8 grid max-w-[34rem] grid-cols-[5.5rem_1fr] gap-x-6 gap-y-4 text-[17px]">
          {contactLinks.map((c) => (
            <div key={c.label} className="contents">
              <dt className="text-[#55606b]">{c.label}</dt>
              <dd className="min-w-0">
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(c.download ? { download: 'Oussama_Masmoudi_CV.pdf' } : {})}
                  className="break-words font-semibold underline decoration-[#b9c1ca] decoration-2 underline-offset-[6px] hover:text-[#2a47d4] hover:decoration-[#2a47d4]"
                >
                  {c.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
