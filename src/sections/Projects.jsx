import Container from "../components/Container";
import projects from "../data/projects";

function Projects() {
  return (
    <section className="py-32">

      <Container>

        <h2 className="text-5xl font-bold mb-16">
          Projects
        </h2>

        <div className="space-y-20">

          {projects.map((p, i) => (
            <div
              key={p.id}
              className="grid md:grid-cols-2 gap-10 items-center"
            >

              <div>
                <p className="text-gray-500">0{i + 1}</p>

                <h3 className="text-3xl font-semibold mt-2">
                  {p.title}
                </h3>

                <p className="text-gray-400 mt-3">
                  {p.description}
                </p>

                <div className="flex gap-3 mt-4 flex-wrap">
                  {p.tech.map((t, idx) => (
                    <span key={idx} className="text-xs px-3 py-1 bg-[#111] border border-white/10 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-6 text-sm">

                  <a href={p.live} target="_blank" className="text-red-500">
                    Live
                  </a>

                  <a href={p.github} target="_blank" className="text-gray-400">
                    GitHub
                  </a>

                </div>

              </div>

              <div className="h-56 bg-[#111] border border-white/10 rounded-xl flex items-center justify-center text-gray-500">
                Preview
              </div>

            </div>
          ))}

        </div>

      </Container>

    </section>
  );
}

export default Projects;