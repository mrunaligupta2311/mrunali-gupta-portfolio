 import Container from "../components/Container";

function Skills() {
  const skills = ["React", "Tailwind", "JS", "Git", "UI Design"];

  return (
    <section className="py-24">
      <Container>

        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="flex flex-wrap gap-4">

          {skills.map((s, i) => (
            <span key={i} className="px-4 py-2 bg-[#111] border border-white/10 rounded-full text-sm">
              {s}
            </span>
          ))}

        </div>

      </Container>
    </section>
  );
}

export default Skills;