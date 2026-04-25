import { motion } from "motion/react";
import { volunteering } from "../../data/volunteering";
import RevealHeading from "../effects/RevealHeading";

const accentBg = {
  orange: "bg-accent-orange",
  green: "bg-accent-green",
  blue: "bg-accent-blue",
  purple: "bg-accent-purple",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const Volunteering = () => (
  <section className="px-6 md:px-12 py-32 md:py-40 scroll-mt-20">
    <div className="max-w-7xl mx-auto">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-20 md:mb-24"
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-accent-orange" />
          <span className="text-xs uppercase tracking-[0.2em] font-medium text-ink-soft">
            Beyond work
          </span>
        </div>
        <RevealHeading as="h2" className="display-lg max-w-3xl">
          Volunteering &{" "}
          <span className="highlight">leadership</span>.
        </RevealHeading>
        <p className="mt-6 text-lg text-ink-soft max-w-2xl leading-relaxed">
          A few communities I've been lucky to serve in — supporting media,
          design, events, and operations alongside the people doing the work.
        </p>
      </motion.div>

      {/* 2x2 grid of organizations */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {volunteering.map((item) => (
          <motion.div
            key={item.org}
            variants={itemVariants}
            className="group p-8 md:p-10 rounded-2xl border border-ink/10 hover:border-ink/30 hover:bg-cream-dark/40 transition-all duration-300"
          >
            <div className="flex items-start gap-4 mb-6">
              <span
                className={`w-2 h-2 rounded-full ${accentBg[item.accent]} mt-3 shrink-0`}
              />
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                  {item.org}
                </h3>
                <p className="text-sm text-ink-soft mt-1">{item.location}</p>
              </div>
            </div>
            <p className="text-xs uppercase tracking-wider text-ink-muted mb-3">
              {item.role}
            </p>
            <p className="text-ink-soft leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Volunteering;