

function NavBar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10  text-[#A1A1AA]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className=" text-lg font-bold  transition hover:text-emerald-400">
          DS
        </a>

        <ul className="flex items-center gap-6 text-sm font-medium">
          <li>
            <a href="#sobre" className="transition hover:text-emerald-400">
              Sobre
            </a>
          </li>
          <li>
            <a href="#projetos" className="transition hover:text-emerald-400">
              Projetos
            </a>
          </li>
          <li>
            <a href="#skills" className="transition hover:text-emerald-400">
              Skills
            </a>
          </li>
          <li>
            <a href="#contato" className="transition hover:text-emerald-400">
              Contato
            </a>
          </li>
        </ul>

        <ul>
          <li>
            
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" />
          
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default NavBar
