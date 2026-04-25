import { motion } from "motion/react";
import { processSteps } from "../../data/projects";
import RevealHeading from "../effects/RevealHeading";

// Default placeholder icons — clean line art, neutral enough to live in production
// but obvious enough that you'll want to replace them with custom Figma drawings.
//
// HOW TO REPLACE WITH YOUR OWN ICONS:
// 1. Draw a 64x64 line-art icon in Figma (1.5px stroke recommended)
// 2. Export as SVG
// 3. Paste the <path>, <circle>, <line>, etc. elements into the matching
//    component below, replacing whatever's there
// 4. Keep the outer <svg> tag — only swap what's inside it
//
// Each icon should feel hand-drawn, not geometric-perfect. Slight imperfection
// is what gives Matt's icons their character.

const PlaceholderResearch = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
    {/* Radar / magnifying glass — represents research */}
    <circle cx="26" cy="26" r="14" />
    <circle cx="26" cy="26" r="9" strokeDasharray="2 3" />
    <circle cx="26" cy="26" r="4" />
    <line x1="36" y1="36" x2="50" y2="50" strokeLinecap="round" />
  </svg>
);

const PlaceholderStrategize = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
    {/* Map / route — represents strategy */}
    <path d="M12 20 L24 14 L40 22 L52 16 L52 48 L40 54 L24 46 L12 52 Z" strokeLinejoin="round" />
    <line x1="24" y1="14" x2="24" y2="46" />
    <line x1="40" y1="22" x2="40" y2="54" />
  </svg>
);

const PlaceholderDesign = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
    {/* Pen on grid — represents design + development */}
    <rect x="10" y="10" width="44" height="44" rx="2" />
    <line x1="10" y1="24" x2="54" y2="24" />
    <line x1="24" y1="24" x2="24" y2="54" />
    <path d="M36 36 L46 46 L42 50 L38 46 Z" fill="currentColor" />
  </svg>
);

const PlaceholderTest = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
    {/* Bar chart with checkmark — represents test + optimize */}
    <line x1="12" y1="50" x2="52" y2="50" strokeLinecap="round" />
    <rect x="16" y="36" width="6" height="14" />
    <rect x="28" y="28" width="6" height="22" />
    <rect x="40" y="20" width="6" height="30" />
    <path d="M30 16 L34 20 L42 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ICONS = [
  PlaceholderResearch,
  PlaceholderStrategize,
  PlaceholderDesign,
  PlaceholderTest,
];

// One accent color per step — same pattern we use everywhere else
const ACCENTS = ["orange", "green", "blue", "purple"];
const accentBg = {
  orange: "bg-accent-orange",
  green: "bg-accent-green",
  blue: "bg-accent-blue",
  purple: "bg-accent-purple",
};
const accentText = {
  orange: "text-accent-orange",
  green: "text-accent-green",
  blue: "text-accent-blue",
  purple: "text-accent-purple",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const stepVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const Process = () => (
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
            How I work
          </span>
        </div>
        <RevealHeading as="h2" className="display-lg max-w-3xl">
          A simple <span className="highlight">process</span>, repeated until
          it's right.
        </RevealHeading>
      </motion.div>

      {/* Four-up grid of steps */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6"
      >
        {processSteps.map((step, i) => {
          const Icon = ICONS[i];
          const accent = ACCENTS[i];
          return (
            <motion.div
              key={step.number}
              variants={stepVariants}
              className="group"
            >
              {/* Icon — currently a placeholder, replace with your Figma SVG */}
              <div
                className={`w-20 h-20 mb-8 ${accentText[accent]} transition-transform duration-500 group-hover:scale-110`}
              >
                <Icon />
              </div>

              {/* Step number + title */}
              <div className="flex items-baseline gap-3 mb-4">
                <span
                  className={`font-display text-sm font-bold ${accentText[accent]}`}
                >
                  {step.number}
                </span>
                <span
                  className={`flex-1 h-px ${accentBg[accent]} opacity-30`}
                />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4 tracking-tight">
                {step.title}
              </h3>
              <p className="text-ink-soft leading-relaxed">{step.desc}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  </section>
);

export default Process;