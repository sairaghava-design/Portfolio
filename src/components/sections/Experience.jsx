import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { jobs } from "../../data/jobs";
import RevealHeading from "../effects/RevealHeading";
import { useParallax } from "../../hooks/useParallax";

// Map accent name → CSS class. Keeps the data file aesthetic-agnostic
// (you could swap palettes without touching jobs.js).
const accentMap = {
  orange: "bg-accent-orange",
  green: "bg-accent-green",
  blue: "bg-accent-blue",
  purple: "bg-accent-purple",
};

const accentTextMap = {
  orange: "text-accent-orange",
  green: "text-accent-green",
  blue: "text-accent-blue",
  purple: "text-accent-purple",
};

// Stagger children — each row appears in sequence as the section enters view
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const Experience = () => {
  const { ref: containerRef, offset: containerOffset } = useParallax(0.2);

  return (
    <section
      id="experience"
      className="px-6 md:px-12 py-32 md:py-40 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto" ref={containerRef}>
        {/* Section header — small label + big serif heading. Matt pattern. */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 md:mb-24"
          style={{ y: containerOffset }}
        >
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2 h-2 rounded-full bg-accent-orange" />
          <span className="text-xs uppercase tracking-[0.2em] font-medium text-ink-soft">
            Experience
          </span>
        </div>
        <RevealHeading as="h2" className="display-lg max-w-3xl">
          Three years of <span className="highlight">building</span>,{" "}
          <span className="highlight">designing</span>, and shipping.
        </RevealHeading>
      </motion.div>

      {/* Job rows */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="divide-y divide-ink/10 border-t border-ink/10"
      >
        {jobs.map((job) => (
          <motion.article
            key={job.company}
            variants={rowVariants}
            className="group grid grid-cols-12 gap-6 md:gap-8 py-10 md:py-12 hover:bg-cream-dark/40 transition-colors duration-300 -mx-6 md:-mx-8 px-6 md:px-8 rounded-2xl"
          >
            {/* Year column — big, set in display serif, accent-colored dot */}
            <div className="col-span-12 md:col-span-2 flex items-baseline gap-3">
              <span
                className={`w-1.5 h-1.5 rounded-full ${accentMap[job.accent]} translate-y-[-4px]`}
              />
              <span className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                {job.year}
              </span>
            </div>

            {/* Main content — company, role, desc, skills */}
            <div className="col-span-12 md:col-span-8">
              <div className="flex items-baseline justify-between flex-wrap gap-2 mb-1">
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                  {job.company}
                </h3>
                <ArrowUpRight
                  size={20}
                  className="text-ink-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                />
              </div>
              <p className={`text-sm font-medium mb-1 ${accentTextMap[job.accent]}`}>
                {job.role}
              </p>
              <p className="text-xs uppercase tracking-wider text-ink-muted mb-5">
                {job.period} · {job.location}
              </p>
              <p className="text-base md:text-lg text-ink-soft leading-relaxed mb-5 max-w-2xl">
                {job.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-ink/5 text-ink-soft"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Right column reserved for visual rhythm — kept empty intentionally
                so the row breathes. Could hold a small thumbnail later. */}
            <div className="hidden md:block md:col-span-2" />
          </motion.article>
        ))}
      </motion.div>
      </div>
    </section>
  );
};

export default Experience;