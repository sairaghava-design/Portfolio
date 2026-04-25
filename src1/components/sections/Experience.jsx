import { motion } from "motion/react";
import { jobs } from "../../data/jobs";

const Experience = () => (
  <section id="experience" className="py-24 px-6 max-w-7xl mx-auto">
    <div className="flex items-center gap-4 mb-24">
      <h2 className="font-space text-3xl md:text-5xl text-primary glow-text font-black uppercase tracking-tight">
        Experience
      </h2>
      <div className="h-px flex-grow bg-gradient-to-r from-primary-container/50 to-transparent" />
    </div>

    <div className="relative">
      <div className="absolute left-1/2 top-0 bottom-0 w-px timeline-gradient hidden md:block" />

      <div className="space-y-32">
        {jobs.map((job, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className={`relative flex flex-col md:flex-row items-center justify-between group ${
              idx % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <div className="w-full md:w-[45%] order-2 md:order-1">
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="glass-card p-8 rounded-xl border-primary-container/5 hover:border-primary-container/20"
              >
                <span
                  className={`font-space text-sm mb-2 block font-bold ${
                    idx % 2 === 0 ? "text-primary-container" : "text-secondary"
                  }`}
                >
                  {job.period}
                </span>
                <h3 className="font-space text-2xl text-white font-bold mb-1">
                  {job.company}
                </h3>
                <p className="text-zinc-500 mb-4 font-space text-sm">{job.role}</p>
                <p className="text-on-surface-variant leading-relaxed">{job.desc}</p>
              </motion.div>
            </div>

            <div className="absolute left-1/2 -translate-x-1/2 z-10 hidden md:flex items-center justify-center">
              <div
                className={`w-4 h-4 rounded-full ${
                  idx % 2 === 0
                    ? "bg-primary-container shadow-[0_0_15px_#00dbe7]"
                    : "bg-secondary shadow-[0_0_15px_#d0bcff]"
                }`}
              />
              <motion.div
                animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: idx * 0.4 }}
                className={`absolute w-4 h-4 rounded-full ${
                  idx % 2 === 0 ? "bg-primary-container" : "bg-secondary"
                }`}
              />
            </div>

            <div className="w-full md:w-[45%] order-1 md:order-2 mb-8 md:mb-0 overflow-hidden rounded-xl">
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                src={job.image}
                alt={job.company}
                className="w-full h-64 object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
