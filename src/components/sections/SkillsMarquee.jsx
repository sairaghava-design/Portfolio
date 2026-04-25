import { motion } from "motion/react";

// Single diagonal marquee — dark band on cream, slow scroll, accent dots
// between skills as visual punctuation.
//
// Animation runs via motion (not CSS keyframes) so we don't depend on
// Tailwind v4 picking up @keyframes from the global stylesheet.

const SKILLS = [
  "React",
  "TypeScript",
  "UI/UX Design",
  "Figma",
  "Frontend Development",
  "Accessibility",
  "Responsive Design",
  "REST APIs",
  "Python",
  "Design Systems",
  "Prompt Engineering",
  "User Research",
];

const ACCENT_DOTS = [
  "bg-accent-orange",
  "bg-accent-green",
  "bg-accent-blue",
  "bg-accent-purple",
];

const SkillsMarquee = () => {
  // Duplicate the array so the loop is seamless.
  // motion animates from x=0 to x=-50% and repeats — at that exact point,
  // the second copy is in the same position the first was, so it's invisible.
  const doubled = [...SKILLS, ...SKILLS];

  return (
    <section
      aria-label="Skills"
      className="relative overflow-hidden bg-ink py-8 md:py-10 -rotate-2 my-24 md:my-32"
      style={{
        width: "110%",
        marginLeft: "-5%",
      }}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 40,
          ease: "linear",
          repeat: Infinity,
        }}
        style={{ width: "max-content" }}
      >
        {doubled.map((skill, i) => (
          <div
            key={i}
            className="flex items-center gap-6 md:gap-10 px-6 md:px-10"
          >
            <span className="font-display text-3xl md:text-5xl font-bold text-cream tracking-tight">
              {skill}
            </span>
            <span
              className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full shrink-0 ${ACCENT_DOTS[i % ACCENT_DOTS.length]}`}
              aria-hidden="true"
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default SkillsMarquee;