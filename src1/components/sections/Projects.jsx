import { motion } from "motion/react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { featuredProject, sideProjects } from "../../data/projects";

const Projects = () => (
  <section
    id="projects"
    className="py-24 px-6 max-w-7xl mx-auto scroll-mt-20 relative"
  >
    <motion.div
      animate={{ rotate: 360, scale: [1, 1.15, 1] }}
      transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      className="absolute -top-40 -left-40 w-96 h-96 bg-primary-container/5 rounded-full blur-3xl -z-10"
    />
    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
      <div>
        <span className="font-space text-sm text-primary-container uppercase tracking-widest font-bold">
          Active Archives
        </span>
        <h2 className="font-space text-4xl md:text-6xl text-white font-black mt-2 tracking-tighter">
          Latest <span className="text-zinc-600">Builds</span>
        </h2>
      </div>
      <motion.button
        whileHover={{ x: 5 }}
        onClick={() => window.open("https://github.com/paulanand620", "_blank")}
        className="font-space text-zinc-500 hover:text-primary-container transition-colors flex items-center gap-2 font-bold"
      >
        EXPLORE ALL <ArrowRight size={18} />
      </motion.button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 min-h-[800px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="md:col-span-8 group relative overflow-hidden rounded-2xl glass-card min-h-[500px]"
      >
        <img
          src={featuredProject.image}
          alt={featuredProject.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40 transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent p-12 flex flex-col justify-end">
          <div className="font-space text-sm text-primary-container mb-4 font-bold tracking-widest">
            {featuredProject.tag}
          </div>
          <h3 className="font-space text-4xl md:text-5xl text-white font-black mb-6">
            {featuredProject.title}
          </h3>
          <p className="text-zinc-400 max-w-lg mb-8 text-lg">
            {featuredProject.description}
          </p>
          <div className="flex gap-4">
            {featuredProject.tech.map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[10px] font-space font-bold text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute top-10 right-10"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => window.open(featuredProject.link, "_blank")}
              className="w-14 h-14 rounded-full bg-primary-container text-black flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.4)]"
            >
              <ExternalLink />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      <div className="md:col-span-4 flex flex-col gap-6">
        {sideProjects.map((proj, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex-grow group relative overflow-hidden rounded-2xl glass-card min-h-[300px]"
          >
            <img
              src={proj.image}
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-1000"
              alt={proj.title}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 -translate-x-full"
              whileHover={{ x: "300%" }}
              transition={{ duration: 0.7 }}
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span
                className={`font-space text-[10px] uppercase font-bold tracking-widest mb-2 ${
                  proj.color === "secondary"
                    ? "text-secondary"
                    : "text-primary-container"
                }`}
              >
                {proj.tag}
              </span>
              <h3 className="font-space text-2xl text-white font-bold mb-2">
                {proj.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{proj.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
