import Container from "../components/Container";

function Services() {
  return (
    <section className="py-32 border-t border-white/10">
      <Container>

        <h2 className="text-5xl font-bold">Services</h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          <div className="p-6 bg-[#111] border border-white/10 rounded-xl">UI Design</div>
          <div className="p-6 bg-[#111] border border-white/10 rounded-xl">Frontend Dev</div>
          <div className="p-6 bg-[#111] border border-white/10 rounded-xl">Web Apps</div>

        </div>

      </Container>
    </section>
  );
}

export default Services;