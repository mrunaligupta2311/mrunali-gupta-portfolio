 import { Link } from "react-router-dom";
import Container from "./Container";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur border-b border-white/10 z-50">

      <Container>

        <div className="flex justify-between items-center h-16">

          <Link to="/" className="text-lg font-semibold">
            Mrunali Gupta
          </Link>

          <div className="flex gap-8 text-sm text-[color:var(--muted)]">

            <Link to="/projects" className="hover:text-[color:var(--accent)]">
              Projects
            </Link>

            <a href="#about" className="hover:text-[color:var(--accent)]">
              About
            </a>

            <a href="#contact" className="hover:text-[color:var(--accent)]">
              Contact
            </a>

          </div>

        </div>

      </Container>

    </nav>
  );
}

export default Navbar;