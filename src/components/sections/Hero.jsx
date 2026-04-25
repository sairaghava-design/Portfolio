import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { useParallax } from "../../hooks/useParallax";

// Single staggered entrance — children inherit timing from parent.
// This is the ONLY animation in the Hero. Confidence through restraint.
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  const scrollToWork = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  
  // Parallax hooks for different layers
  const { ref: headingRef, offset: headingOffset } = useParallax(0.3);
  const { ref: bioRef, offset: bioOffset } = useParallax(0.5);
  const { ref: ctaRef, offset: ctaOffset } = useParallax(0.4);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-40 pb-24 overflow-hidden"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        <div>
        {/* Top eyebrow — small, restrained, sits above the giant name */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3 mb-12"
        >
          <span className="w-2 h-2 rounded-full bg-accent-orange" />
          <span className="text-xs uppercase tracking-[0.2em] font-medium text-ink-soft">
            Available for full-time roles · Spring 2026
          </span>
        </motion.div>

        {/* The hero typography — parallax effect on heading */}
        <div ref={headingRef}>
          <motion.h1 
            variants={itemVariants} 
            className="display-xl mb-2"
            style={{ y: headingOffset * 1.5 }}
          >
            Hi, I'm
          </motion.h1>
          <motion.h1
            variants={itemVariants}
            className="display-xl text-accent-orange mb-12"
            style={{ y: headingOffset * 1.5 }}
          >
            Anand.
          </motion.h1>
        </div>

        {/* Bio with parallax effect */}
        <div ref={bioRef}>
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-xl md:text-2xl text-ink-soft leading-snug mb-12"
            style={{ y: bioOffset * 1.2 }}
          >
            I <span className="highlight">design</span> and{" "}
            <span className="highlight">build</span> interfaces. Currently
            studying Information Systems at UNT, with three years of frontend and
            design work — from Figma wireframes to production React.
          </motion.p>
        </div>

        {/* CTAs with parallax */}
        <div ref={ctaRef}>
          <motion.div 
            variants={itemVariants} 
            className="flex flex-wrap gap-4"
            style={{ y: ctaOffset }}
          >
            <button onClick={scrollToWork} className="btn-solid group">
              See my work
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
            <a href="mailto:paulanand620@gmail.com" className="btn-outline">
              <Mail size={16} />
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Bottom row — location + role, understated, like a business card footer */}
        <motion.div
          variants={itemVariants}
          className="mt-24 pt-8 border-t border-ink/10 flex flex-wrap gap-x-12 gap-y-4 text-sm"
        >
          <div>
            <p className="text-ink-muted uppercase tracking-wider text-xs mb-1">
              Based in
            </p>
            <p className="font-medium">Denton, Texas</p>
          </div>
          <div>
            <p className="text-ink-muted uppercase tracking-wider text-xs mb-1">
              Open to
            </p>
            <p className="font-medium">Relocation · Remote</p>
          </div>
          <div>
            <p className="text-ink-muted uppercase tracking-wider text-xs mb-1">
              Focus
            </p>
            <p className="font-medium">Frontend · UI/UX · AI integration</p>
          </div>
        </motion.div>
        </div>

        {/* Profile image section — right side on desktop */}
        <motion.div
          variants={itemVariants}
          className="hidden md:flex items-center justify-center"
        >
          <div className="relative w-full aspect-square max-w-md">
            {/* Accent background shape */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/20 to-accent-orange/5 rounded-3xl blur-3xl" />
            
            {/* Image container with border */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-ink/10 bg-cream-dark/30 shadow-xl">
              <img
                src="../../assets/Grad.jpeg"
                alt="Anand - UI/UX Designer & Frontend Developer"
                className="w-full h-full object-cover"
              />
              {/* Subtle overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;