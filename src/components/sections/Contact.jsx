import { motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import RevealHeading from "../effects/RevealHeading";

const SOCIAL_LINKS = [
  { label: "anandpaul.space", href: "https://anandpaul.space" },
  { label: "LinkedIn", href: "https://linkedin.com/in/anandpaulnayak" },
  { label: "GitHub", href: "https://github.com/paulanand620" },
  { label: "Email", href: "mailto:paulanand620@gmail.com" },
];

const FOOTER_LINKS = [
  { label: "Home", id: "home" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "projects" },
  { label: "Contact", id: "contact" },
];

const Contact = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="contact"
      className="bg-ink text-cream px-6 md:px-12 pt-32 md:pt-40 pb-12 mx-4 md:mx-6 mb-6 rounded-3xl scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* The CTA — this is the section's whole job */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24 md:mb-32"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent-orange" />
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-cream/60">
              Get in touch
            </span>
          </div>

          <RevealHeading as="h2" className="display-xl mb-12 max-w-5xl">
            Let's build <br />
            something <span className="text-accent-orange">good.</span>
          </RevealHeading>

          <p className="text-xl md:text-2xl text-cream/70 max-w-2xl leading-snug mb-12">
            Open to full-time roles, internships, and freelance projects.
            Happy to chat about design, frontend, or anything in between.
          </p>

          {/* Single bold CTA — Matt has one big "Lets chat" button, that's it */}
          <a
            href="mailto:paulanand620@gmail.com"
            className="group inline-flex items-center gap-3 px-8 py-5 rounded-full bg-accent-orange text-ink font-medium text-lg hover:bg-cream transition-colors duration-200"
          >
            <Mail size={20} />
            paulanand620@gmail.com
            <ArrowUpRight
              size={20}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>

        {/* Quick info row — based in / available — kept understated */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 pb-12 border-b border-cream/10">
          <div>
            <div className="flex items-center gap-2 text-cream/50 text-xs uppercase tracking-wider mb-2">
              <MapPin size={12} />
              Based in
            </div>
            <p className="font-display text-2xl font-bold">Denton, Texas</p>
          </div>
          <div>
            <div className="text-cream/50 text-xs uppercase tracking-wider mb-2">
              Open to
            </div>
            <p className="font-display text-2xl font-bold">Relocation · Remote</p>
          </div>
          <div>
            <div className="text-cream/50 text-xs uppercase tracking-wider mb-2">
              Phone
            </div>
            <a
              href="tel:+19408088674"
              className="font-display text-2xl font-bold hover:text-accent-orange transition-colors"
            >
              940-808-8674
            </a>
          </div>
        </div>

        {/* Footer — wordmark, nav links, socials. Matt pattern. */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div>
            <button
              onClick={() => scrollTo("home")}
              className="font-display text-5xl md:text-6xl font-black tracking-tight"
            >
              Anand<span className="text-accent-orange">.</span>
            </button>
            <p className="text-cream/50 text-sm mt-4 max-w-xs">
              Designer & frontend developer. MS Information Systems, UNT 2025.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-12 md:gap-16">
            <div>
              <p className="text-cream/40 text-xs uppercase tracking-wider mb-4">
                Sitemap
              </p>
              <ul className="space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      className="text-cream/80 hover:text-accent-orange transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-cream/40 text-xs uppercase tracking-wider mb-4">
                Elsewhere
              </p>
              <ul className="space-y-2">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-cream/80 hover:text-accent-orange transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={14}
                        className="opacity-50 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright row — barely-there, just for completeness */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-cream/40">
          <p>© 2026 Anand Paul Nayak Banavath. All rights reserved.</p>
          <p>Designed and built in Denton, TX.</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;