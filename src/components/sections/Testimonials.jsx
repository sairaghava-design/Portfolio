import { motion } from "motion/react";
import { testimonials } from "../../data/testimonials";

const Testimonials = () => (
  <section className="mb-32">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 mb-16"
    >
      <h2 className="font-space text-3xl md:text-5xl text-primary glow-text font-black uppercase tracking-tight">
        Testimonials
      </h2>
      <div className="h-px flex-grow bg-gradient-to-r from-primary-container/50 to-transparent" />
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map((r, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.12 }}
          whileHover={{ y: -6 }}
          className="glass-card p-8 rounded-2xl flex flex-col justify-between"
        >
          <p className="text-zinc-300 leading-relaxed mb-8 italic text-sm">
            "{r.quote}"
          </p>
          <div className="flex items-center gap-4">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-space font-black text-sm ${
                r.color === "secondary"
                  ? "bg-secondary/20 text-secondary"
                  : "bg-primary-container/20 text-primary-container"
              }`}
            >
              {r.name[0]}
            </div>
            <div>
              <p className="font-space text-sm font-bold text-white">{r.name}</p>
              <p className="font-space text-xs text-zinc-500">{r.role}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Testimonials;
