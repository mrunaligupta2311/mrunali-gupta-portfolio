 import projects from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-14">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          Portfolio
        </p>

        <h2 className="text-4xl font-bold text-white md:text-5xl">
          Featured Projects
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-blue-500"
          >
            <h3 className="mb-4 text-2xl font-bold text-white">
              {project.name}
            </h3>

            <div className="mb-6">
              <h4 className="mb-2 font-semibold text-blue-400">
                Purpose
              </h4>

              <ul className="space-y-2 text-slate-300">
                {project.purpose.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="mb-2 font-semibold text-blue-400">
                Technologies
              </h4>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-500"
            >
              Live Demo →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;