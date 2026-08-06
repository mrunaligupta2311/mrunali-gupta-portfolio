 import React from "react";

const projects = [
  {
    title: "PNM",
    description:
      "A full-stack SaaS platform for real-time mechanic assistance with role-based architecture, scalable backend, and production-ready system design.",
    image: "/pnm-image-1.png",
    tech: "React • Node • Prisma • PostgreSQL",
  },
  {
    title: "Bookify",
    description:
      "Modern booking system with clean UX flow, component-driven architecture, and responsive UI optimized for mobile-first experience.",
    image: "/bookify-1.png",
    tech: "React • Tailwind",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-[#04060D] text-white overflow-x-hidden">

      {/* ===== AMBIENT LAYERS ===== */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-[40%] w-[800px] h-[800px] bg-blue-600 blur-[220px] opacity-[0.06]" />
        <div className="absolute bottom-[-200px] right-[20%] w-[600px] h-[600px] bg-indigo-500 blur-[220px] opacity-[0.05]" />
      </div>

      <div className="relative z-10">

        {/* ================= HERO ================= */}
        <section className="min-h-screen flex items-center px-6 md:px-24">

          <div className="grid md:grid-cols-2 gap-20 w-full items-center">

            {/* LEFT */}
            <div>

              <p className="text-blue-400 tracking-[0.6em] text-xs mb-6">
                FULL STACK ENGINEER
              </p>

              <h1 className="text-6xl md:text-7xl font-semibold leading-[1.05] tracking-tight">
                Mrunali Gupta
              </h1>

              <p className="text-gray-400 mt-7 max-w-xl leading-relaxed text-[16px]">
                I build production-grade SaaS platforms and scalable full-stack systems
                with strong architecture, performance focus, and real-world usability.
              </p>

              <div className="mt-12 flex gap-4">

                {/* PRIMARY BUTTON */}
                <button className="relative px-8 py-3 rounded-full bg-white text-black font-medium overflow-hidden group">
                  <span className="relative z-10">View Work</span>
                  <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 transition" />
                </button>

                {/* SECONDARY BUTTON */}
                <button className="px-8 py-3 rounded-full border border-white/15 text-white hover:border-blue-400/40 hover:bg-white/5 transition">
                  Contact
                </button>

              </div>

            </div>

            {/* RIGHT */}
            <div className="space-y-5">

              {[
                {
                  label: "Focus",
                  value: "Full-stack SaaS & System Design",
                },
                {
                  label: "Stack",
                  value: "React • Node • PostgreSQL • Prisma",
                },
                {
                  label: "Approach",
                  value: "AI-assisted rapid production development",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group bg-[#0A0F1A]/80 backdrop-blur border border-[#141B2D] rounded-2xl p-6 hover:border-blue-500/30 hover:translate-x-1 transition"
                >
                  <p className="text-sm text-gray-500">{item.label}</p>
                  <p className="text-white mt-1">{item.value}</p>
                </div>
              ))}

            </div>

          </div>

        </section>

        {/* ================= ABOUT ================= */}
        <section className="px-6 md:px-24 py-24 border-t border-[#141B2D]">

          <h2 className="text-xs tracking-[0.6em] text-gray-500 mb-10">
            ABOUT
          </h2>

          <p className="text-gray-400 max-w-3xl leading-relaxed text-[15.5px]">
            I am a B.Tech engineering student focused on building real-world scalable applications.
            My core strength lies in transforming ideas into production-grade SaaS systems using modern full-stack architecture and AI-assisted workflows.
          </p>

        </section>

        {/* ================= PROJECTS ================= */}
        <section className="px-6 md:px-24 py-24 border-t border-[#141B2D]">

          <h2 className="text-xs tracking-[0.6em] text-gray-500 mb-16">
            FEATURED WORK
          </h2>

          <div className="space-y-12">

            {projects.map((p, i) => (
              <div
                key={i}
                className="group grid md:grid-cols-2 gap-10 items-center bg-[#070B14] border border-[#141B2D] rounded-2xl p-6 hover:border-blue-500/30 transition"
              >

                {/* IMAGE */}
                <div className="bg-black/40 border border-[#141B2D] rounded-xl p-4 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-[260px] object-contain group-hover:scale-105 transition duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div>

                  <h3 className="text-3xl font-semibold">
                    {p.title}
                  </h3>

                  <p className="text-gray-400 mt-4 leading-relaxed">
                    {p.description}
                  </p>

                  <p className="text-xs text-gray-500 mt-5">
                    {p.tech}
                  </p>

                  <button className="mt-6 text-blue-400 hover:text-white transition text-sm">
                    View Case Study →
                  </button>

                </div>

              </div>
            ))}

          </div>

        </section>

        {/* ================= CONTACT ================= */}
        <section className="px-6 md:px-24 py-28 border-t border-[#141B2D] text-center">

          <h2 className="text-xs tracking-[0.6em] text-gray-500 mb-10">
            CONTACT
          </h2>

          <p className="text-gray-400 mb-10">
            Available for freelance SaaS development and full-stack engineering work.
          </p>

          <button className="relative px-10 py-3 rounded-full bg-white text-black font-medium overflow-hidden group">
            <span className="relative z-10">Start a Project</span>
            <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-10 transition" />
          </button>

        </section>

      </div>
    </div>
  );
};

export default Home;