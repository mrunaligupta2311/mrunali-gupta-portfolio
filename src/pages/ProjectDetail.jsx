 import Container from "../components/Container";

function ProjectDetail() {
  return (
    <section className="py-32">
      <Container>

        <h1 className="text-5xl font-bold">Project Title</h1>

        <p className="text-gray-400 mt-4 max-w-2xl">
          Full case study description goes here.
        </p>

        <div className="h-[400px] bg-[#111] border border-white/10 rounded-xl mt-10"></div>

      </Container>
    </section>
  );
}

export default ProjectDetail;