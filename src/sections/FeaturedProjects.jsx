 import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import projects from "../data/projects";

function FeaturedProjects() {
  const featured = projects.filter(p => p.featured);

  return (
    <section className="py-24 border-t border-white/10">
      <Container>

        <h2 className="text-4xl font-semibold mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {featured.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-[#111] border border-white/10 rounded-xl p-6"
            >

              <h3 className="text-2xl font-semibold">
                {p.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {p.description}
              </p>

              <div className="flex gap-3 mt-4 flex-wrap">
                {p.tech.map((t, idx) => (
                  <span key={idx} className="text-xs px-3 py-1 bg-black border border-white/10 rounded-full">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-6 text-sm">

                <a href={p.live} target="_blank" className="text-red-500">
                  Live →
                </a>

                <a href={p.github} target="_blank" className="text-gray-400">
                  Code
                </a>

              </div>

            </motion.div>
          ))}

        </div>

      </Container>
    </section>
  );
}

export default FeaturedProjects;