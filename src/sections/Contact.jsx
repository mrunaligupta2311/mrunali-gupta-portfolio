 function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md md:p-12">

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          Contact
        </p>

        <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
          Let's Build Something Amazing Together.
        </h2>

        <p className="mb-10 max-w-2xl text-lg leading-8 text-slate-300">
          Whether you have a project idea, a freelance opportunity, or just want
          to connect, I'd love to hear from you. Let's create something
          impactful together.
        </p>

        <div className="flex flex-wrap gap-4">

          <a
            href="mailto:mrunaligupta2311@gmail.com"
            className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            Email Me
          </a>


          <a
            href="https://wa.me/918160434268"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 px-6 py-3 font-semibold text-slate-300 transition hover:border-green-500 hover:text-green-400"
          >
            WhatsApp
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;