import { motion } from "motion/react";
import { Menu, Palette } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

const NAV_ITEMS = [
  { label: "Work", id: "projects" },
  { label: "About", id: "experience" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-6 md:px-12 bg-cream">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Wordmark — set in display font for personality */}
        <button
          onClick={() => scrollTo("home")}
          className="font-display text-2xl font-black tracking-tight"
        >
          Anand<span className="text-accent-orange">.</span>
        </button>

        {/* Desktop nav — clean inline links, no fancy active-tab indicator */}
        <div className="hidden md:flex items-center gap-1 px-2 py-2 rounded-full bg-ink text-cream">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="px-4 py-2 rounded-full text-sm font-medium hover:bg-cream/10 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://anandpaul.space"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-4 py-2 rounded-full text-sm font-medium bg-accent-orange text-ink hover:bg-cream hover:text-ink transition-colors"
          >
            Resume ↗
          </a>
          <button
            onClick={toggleTheme}
            className="ml-2 px-4 py-2 rounded-full text-sm font-medium hover:bg-cream/10 transition-colors flex items-center gap-2"
            title={`Switch to ${theme === 'default' ? 'alternate' : 'default'} theme`}
          >
            <Palette size={16} />
            <span>{theme === 'default' ? 'V2' : 'V1'}</span>
          </button>
        </div>

        {/* Mobile — single hamburger pill, like Matt's site */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-cream"
        >
          <Menu size={16} />
          <span className="text-sm font-medium">Menu</span>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-4 max-w-7xl mx-auto bg-ink text-cream rounded-3xl p-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="px-4 py-3 rounded-2xl text-left font-medium hover:bg-cream/10 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://anandpaul.space"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-3 rounded-2xl bg-accent-orange text-ink font-medium"
          >
            Resume ↗
          </a>
          <button
            onClick={toggleTheme}
            className="px-4 py-3 rounded-2xl hover:bg-cream/10 transition-colors flex items-center gap-2 font-medium"
          >
            <Palette size={16} />
            <span>Theme: {theme === 'default' ? 'V1' : 'V2'}</span>
          </button>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;