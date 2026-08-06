 function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#04152D]"
    >
      {/* Background Effects */}
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[140px]" />
      <div className="absolute bottom-0 -left-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[140px]" />

      <div className="relative mx-auto flex min-h-screen w-[92%] max-w-[1320px] items-center">

        <div className="grid w-full items-center gap-16 lg:grid-cols-2">

          {/* Content */}
          <div>

            <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-400/10 px-5 py-2 text-sm font-medium tracking-wide text-blue-300">
              Frontend Developer · AI-Assisted
            </span>


            <h1 className="mt-8 text-6xl font-extrabold leading-[1.05] tracking-[-3px] text-white md:text-8xl">

              Building

              <br />

              Modern Frontend

              <br />

              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                Experiences.
              </span>

            </h1>


            <h2 className="mt-8 text-2xl font-semibold text-white">
              Mrunali Gupta
            </h2>


            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">

              I create responsive, scalable and high-performance web
              applications using modern frontend technologies and
              AI-powered development workflows.

            </p>


            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="#projects"
                className="rounded-2xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-[0_20px_50px_rgba(37,99,235,0.35)] transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
              >
                View Projects
              </a>


              <a
                href="#contact"
                className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-blue-400"
              >
                Contact Me
              </a>

            </div>


            {/* Stats */}
            <div className="mt-16 flex flex-wrap gap-12">

              <div>
                <h3 className="text-4xl font-bold text-white">
                  3+
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Projects Built
                </p>
              </div>


              <div>
                <h3 className="text-4xl font-bold text-white">
                  15+
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Technologies
                </p>
              </div>


              <div>
                <h3 className="text-4xl font-bold text-white">
                  AI
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Assisted Workflow
                </p>
              </div>

            </div>

          </div>



          {/* Right Side Visual */}
          <div className="hidden lg:flex justify-center">

            <div className="relative h-[420px] w-[420px] rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-xl" />


              <div className="relative flex h-full flex-col justify-between rounded-[32px] border border-white/10 bg-[#0A2348]/80 p-8">

                <div>
                  <p className="text-sm text-blue-300">
                    Current Focus
                  </p>

                  <h3 className="mt-4 text-3xl font-bold text-white">
                    AI + Frontend
                  </h3>
                </div>


                <div className="space-y-3 text-slate-300">

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    React
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    Modern UI Systems
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    AI Assisted Development
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;