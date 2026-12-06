import { Link } from 'react-router-dom'

const links = [
  { to: '/#work', label: 'Work' },
  { to: '/#about', label: 'About' },
  { to: '/#contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="flex h-20 items-center justify-between">
      <Link to="/#top" className="text-[15px] font-bold tracking-[-0.02em] sm:text-[17px]">
        Oussama Masmoudi
      </Link>
      <nav aria-label="Main navigation" className="flex items-center gap-4 text-sm sm:gap-8 sm:text-[15px]">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="text-[#55606b] underline-offset-[6px] hover:text-[#16202a] hover:underline">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
