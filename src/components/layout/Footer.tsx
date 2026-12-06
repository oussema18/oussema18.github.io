export function Footer() {
  return (
    <footer className="mt-8 flex items-center justify-between border-t border-[#d7dce2] py-8 text-sm text-[#55606b]">
      <span>© {new Date().getFullYear()} Oussama Masmoudi</span>
      <a href="#top" className="underline-offset-4 hover:text-[#16202a] hover:underline">
        Back to top
      </a>
    </footer>
  )
}
