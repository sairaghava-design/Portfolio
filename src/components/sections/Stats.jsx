import { motion } from "motion/react";
import AnimatedCounter from "../effects/AnimatedCounter";

// Small numerical summary strip — the only stats line on the site, sized
// modestly so it informs without dominating. All values pulled from real
// resume facts (no inflation).

const STATS = [
  { value: 3, suffix: "", label: "Years of professional work" },
  { value: 3, suffix: "", label: "Real-world projects shipped" },
  { value: 4, suffix: "", label: "Communities served" },
  { value: 3.8, suffix: "/4.0", label: "GPA, MS at UNT" },
];

const Stats = () => (
  <section className="px-6 md:px-12 py-20 md:py-28">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 border-t border-ink/10 pt-12"
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col">
            <p className="font-display text-5xl md:text-6xl font-black tracking-tight mb-3">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="text-xs uppercase tracking-wider text-ink-soft">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Stats;