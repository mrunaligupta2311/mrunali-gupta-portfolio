 function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          About Me
        </p>

        <h2 className="mb-8 text-4xl font-bold text-white md:text-5xl">
          Building modern, scalable and user-focused digital experiences.
        </h2>

        <div className="space-y-6 text-lg leading-8 text-slate-300">
          <p>
            Hi, I'm <span className="font-semibold text-white">Mrunali Gupta</span>, a
            Frontend Developer passionate about designing and developing
            modern web applications with clean architecture and exceptional user
            experiences.
          </p>

          <p>
            I enjoy building responsive websites, SaaS applications, and custom
            software using modern technologies while focusing on
            performance, scalability, and maintainable code.
          </p>

          <p>
            My goal is to create high-quality digital products that solve
            real-world problems and deliver value to both businesses and users.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;