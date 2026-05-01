 import Container from "../components/Container";

function Contact() {
  return (
    <section className="py-32 border-t border-white/10">
      <Container>

        <h2 className="text-5xl font-bold">Contact</h2>

        <div className="mt-10 max-w-xl space-y-4">

          <input className="w-full p-3 bg-[#111] border border-white/10 rounded" placeholder="Name" />
          <input className="w-full p-3 bg-[#111] border border-white/10 rounded" placeholder="Email" />
          <textarea className="w-full p-3 bg-[#111] border border-white/10 rounded" rows="5" placeholder="Message" />

          <button className="bg-red-600 px-6 py-3 rounded">
            Send Message
          </button>

        </div>

      </Container>
    </section>
  );
}

export default Contact;