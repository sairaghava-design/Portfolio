import Navbar from "./components/layout/Navbar";
import ScrollBackground from "./components/effects/ScrollBackground";
import Hero from "./components/sections/Hero";
import Experience from "./components/sections/Experience";
import Process from "./components/sections/Process";
import SkillsMarquee from "./components/sections/SkillsMarquee";
import Projects from "./components/sections/Projects";
import Volunteering from "./components/sections/Volunteering";
import Stats from "./components/sections/Stats";
import Contact from "./components/sections/Contact";

// Final section order:
// Hero → Experience → Process → [marquee] → Projects → Volunteering → Stats → Contact
//
// ScrollBackground is a fixed ambient layer behind everything — provides the
// scroll-linked background color shift.

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream text-ink overflow-x-hidden">
      <ScrollBackground />
      <div className="relative z-10 overflow-x-hidden">
        <Navbar />
        <main className="overflow-x-hidden">
          <Hero />
          <Experience />
          <Process />
          <SkillsMarquee />
          <Projects />
          <Volunteering />
          <Stats />
          <Contact />
        </main>
      </div>
    </div>
  );
}