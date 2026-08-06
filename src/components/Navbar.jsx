 function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#04152D]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a
          href="#home"
          className="text-2xl font-bold tracking-wide text-white"
        >
          Mrunali Gupta
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          <li>
            <a
              href="#home"
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#tools"
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              Tools
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="rounded-full border border-blue-500 bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;