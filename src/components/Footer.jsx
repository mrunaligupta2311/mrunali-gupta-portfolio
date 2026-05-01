 function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 bg-[#050505]">

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

        <p className="text-sm text-[color:var(--muted)]">
          © 2026 Mrunali Gupta. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm text-[color:var(--muted)]">

          <a href="/projects" className="hover:text-[color:var(--accent)]">
            Projects
          </a>

          <a href="#about" className="hover:text-[color:var(--accent)]">
            About
          </a>

          <a href="#contact" className="hover:text-[color:var(--accent)]">
            Contact
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;