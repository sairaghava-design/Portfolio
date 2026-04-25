import { motion } from "motion/react";
import { processSteps } from "../../data/projects";

const Process = () => (
  <section className="mb-32">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 mb-16"
    >
      <span className="font-space text-sm text-primary-container uppercase tracking-[0.4em] font-bold">
        How I Work
      </span>
      <div className="h-px flex-grow bg-gradient-to-r from-primary-container/30 to-transparent" />
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {processSteps.map((step, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1, duration: 0.5 }}
          whileHover={{ y: -8 }}
          className="glass-card p-8 rounded-2xl group relative overflow-hidden"
        >
          <span
            className={`absolute -top-4 -right-2 font-space text-8xl font-black opacity-5 ${
              step.color === "secondary" ? "text-secondary" : "text-primary-container"
            }`}
          >
            {step.number}
          </span>
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 font-space font-black text-sm ${
              step.color === "secondary"
                ? "bg-secondary/20 text-secondary"
                : "bg-primary-container/20 text-primary-container"
            }`}
          >
            {step.number}
          </div>
          <h3 className="font-space text-xl text-white font-bold mb-3">
            {step.title}
          </h3>
          <p className="text-zinc-500 text-sm leading-relaxed">{step.desc}</p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "30%" }}
            transition={{ delay: idx * 0.15 + 0.4, duration: 0.6 }}
            className={`absolute bottom-0 left-0 h-[2px] ${
              step.color === "secondary" ? "bg-secondary" : "bg-primary-container"
            }`}
          />
        </motion.div>
      ))}
    </div>
  </section>
);

export default Process;
