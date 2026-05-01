 import Container from "../components/Container";

function Hero() {
  return (
   
    <section className="relative h-screen flex items-center bg-black">
      {/* Base */}
      <div className="absolute inset-0 bg-[#050505]"></div>

      <Container>

        <div className="relative z-10 max-w-3xl">

          <p className="text-sm text-[color:var(--muted)] uppercase tracking-widest">
            Portfolio
          </p>

          <h1 className="text-7xl md:text-8xl font-bold mt-2">
            Mrunali Gupta
          </h1>

          <p className="mt-6 text-[color:var(--muted)] text-lg">
            I build modern, scalable and visually clean web experiences.
          </p>

          <div className="mt-8 flex gap-6">

            <a
              href="#projects"
              className="bg-[color:var(--accent)] px-6 py-3 rounded-md hover:opacity-90 transition"
            >
              View Work
            </a>

            <a
              href="#contact"
              className="text-[color:var(--muted)] hover:text-[color:var(--accent)]"
            >
              Contact →
            </a>

          </div>

        </div>

      </Container>

    </section>
  );
}

export default Hero;