 import tools from "../data/tools";

function ToolsTech() {
  return (
    <section
      id="tools"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="mb-14">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
          Tech Stack
        </p>

        <h2 className="text-4xl font-bold text-white md:text-5xl">
          Tools & Technologies Used
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(tools).map(([category, items]) => (
          <div
            key={category}
            className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md"
          >
            <h3 className="mb-6 text-xl font-bold capitalize text-white">
              {category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {items.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full bg-blue-600/20 px-4 py-2 text-sm font-medium text-blue-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ToolsTech;