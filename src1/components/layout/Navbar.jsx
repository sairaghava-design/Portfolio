import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Palette } from "lucide-react";
import { useTheme } from "@/src/context/ThemeContext";

const NAV_ITEMS = ["Experience", "Stack", "Projects", "Contact"];
const SECTIONS = ["home", "experience", "stack", "projects", "contact"];

const Navbar = () => {
  const [activeTab, setActiveTab] = useState("home");
  const { theme, toggleTheme } = useTheme();

  const scrollToSection = (id) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      let currentSection = "home";

      for (const section of SECTIONS) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            currentSection = section;
          }
        }
      }

      setActiveTab(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-zinc-950/30 backdrop-blur-xl">
      <nav className="flex justify-between items-center h-20 px-8 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-black text-primary-container tracking-tighter uppercase font-space cursor-pointer"
          onClick={() => scrollToSection("home")}
        >
          Anand
        </motion.div>
        <div className="hidden md:flex items-center space-x-12">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.toLowerCase();
            return (
              <motion.button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`font-space tracking-tight transition-all duration-300 relative py-1 px-2 ${
                  isActive
                    ? "text-primary-container scale-105"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item}
                {isActive && (
                  <>
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-container via-secondary to-primary-container rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: [0, 0.5, 0], scale: [1, 1.4, 1.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-r from-primary-container to-secondary rounded-lg -z-10"
                    />
                  </>
                )}
              </motion.button>
            );
          })}
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.open("https://resume.example.com", "_blank")}
          className="bg-primary-container text-black font-space font-bold px-6 py-2 rounded-lg text-sm transition-all"
        >
          Resume
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="ml-3 flex items-center gap-2 bg-primary-container/20 text-primary-container font-space font-bold px-4 py-2 rounded-lg text-sm transition-all hover:bg-primary-container/30"
          title={`Switch to ${theme === 'default' ? 'V2' : 'V1'}`}
        >
          <Palette size={16} />
          <span>{theme === 'default' ? 'V2' : 'V1'}</span>
        </motion.button>
      </nav>
    </header>
  );
};

export default Navbar;
