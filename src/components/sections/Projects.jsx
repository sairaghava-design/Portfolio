import { motion } from "motion/react";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { projects } from "../../data/projects";
import RevealHeading from "../effects/RevealHeading";
import { useParallax } from "../../hooks/useParallax";

// Accent color mappings — backgrounds, text, borders.
// Tailwind needs explicit class names (no string interpolation) to include them in the build.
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

// Soft gradient placeholder — picks up the project's accent color so even
// without screenshots the cards feel intentional, not unfinished.
const Placeholder = ({ accent, title }) => {
  // RGB values matched to our accent vars (kept inline so the SVG self-contains)
  const colors = {
    orange: "255, 92, 31",
    green: "45, 134, 89",
    blue: "36, 84, 214",
    purple: "107, 78, 232",
  };
  const rgb = colors[accent] || colors.orange;

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Soft accent gradient field */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% 20%, rgba(${rgb}, 0.4), transparent 60%),
                       radial-gradient(circle at 70% 80%, rgba(${rgb}, 0.25), transparent 50%),
                       linear-gradient(135deg, #2a2a2a, #1a1a1a)`,
        }}
      />
      {/* Subtle grid texture for depth */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Centered placeholder marker */}
      <div className="relative z-10 flex flex-col items-center gap-3 text-cream/40">
        <ImageOff size={32} strokeWidth={1.5} />
        <span className="text-xs uppercase tracking-[0.2em] font-medium">
          Screenshot pending
        </span>
        <span className="font-display text-cream/60 text-sm">{title}</span>
      </div>
    </div>
  );
};

const ProjectCard = ({ project, index }) => {
  // Alternate alignment for rhythm — even rows lean left, odd rows lean right
  const isOdd = index % 2 === 1;
  const { ref: imageRef, offset: imageOffset } = useParallax(0.3);

  return (
    <motion.article
      // Slide in from the side this card sits on — left card slides from left,
      // right-offset card slides from right. Reinforces the layout direction.
      initial={{ opacity: 0, x: isOdd ? 80 : -80, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${isOdd ? "md:ml-16" : "md:mr-16"}`}
    >
      {/* Pill tag above the card — Matt pattern */}
      <div className="flex items-center gap-3 mb-4 ml-2">
        <div className={`w-2 h-2 rounded-full ${accentBg[project.accent]}`} />
        <span className="text-xs uppercase tracking-[0.2em] font-medium text-ink-soft">
          {project.type} · {project.year}
        </span>
      </div>

      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative bg-ink rounded-3xl overflow-hidden transition-transform duration-500 hover:-translate-y-1"
      >
        {/* Accent side-bar — the Matt signature */}
        <div
          className={`absolute left-0 top-0 bottom-0 w-2 ${accentBg[project.accent]}`}
        />

        <div className="grid md:grid-cols-2 gap-0">
          {/* Image / placeholder side */}
          <div 
            ref={imageRef}
            className="aspect-[4/3] md:aspect-auto md:min-h-[420px] order-2 md:order-1 overflow-hidden"
            style={{ y: imageOffset }}
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <Placeholder accent={project.accent} title={project.title} />
            )}
          </div>

          {/* Content side */}
          <div className="p-8 md:p-12 flex flex-col justify-between order-1 md:order-2 text-cream">
            <div>
              <div className="flex items-start justify-between mb-6">
                <h3 className="font-display text-3xl md:text-5xl font-black tracking-tight leading-none">
                  {project.title}
                </h3>
                <ArrowUpRight
                  size={28}
                  className={`shrink-0 ${accentText[project.accent]} transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1`}
                />
              </div>

              <p
                className={`text-sm uppercase tracking-wider font-medium mb-6 ${accentText[project.accent]}`}
              >
                {project.tagline}
              </p>

              <p className="text-base text-cream/70 leading-relaxed mb-8 max-w-md">
                {project.description}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-cream/40 mb-3">
                {project.role}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-cream/10 text-cream/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </a>
    </motion.article>
  );
};

const Projects = () => {
  const { ref: sectionRef, offset: sectionOffset } = useParallax(0.2);
  return(
  <section
    id="projects"
    className="px-6 md:px-12 py-32 md:py-40 scroll-mt-20"
    ref={sectionRef}
  >
    <div className="max-w-7xl mx-auto" style={{ transform: `translateY(${sectionOffset}px)` }}>
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-20 md:mb-28 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-accent-orange" />
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-ink-soft">
              Selected work
            </span>
          </div>
          <RevealHeading as="h2" className="display-lg max-w-3xl">
            A few projects I'm <span className="highlight">proud</span> of.
          </RevealHeading>
        </div>
        <a
          href="https://github.com/paulanand620"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-accent-orange transition-colors"
        >
          View all on GitHub
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </motion.div>

      {/* Project cards stacked vertically with alternating offset */}
      <div className="space-y-20 md:space-y-32">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </div>
  </section>
)};

export default Projects;