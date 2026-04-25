import { motion, useScroll, useSpring } from "motion/react";

import FloatingParticles from "./components/effects/FloatingParticles";
import Navbar from "./components/layout/Navbar";
import SideBar from "./components/layout/SideBar";

import Hero from "./components/sections/Hero";
import Experience from "./components/sections/Experience";
import Process from "./components/sections/Process";
import TechStack from "./components/sections/TechStack";
import SkillsMarquee from "./components/sections/SkillsMarquee";
import CreativeLab from "./components/sections/CreativeLab";
import Projects from "./components/sections/Projects";
import Testimonials from "./components/sections/Testimonials";
import Contact from "./components/sections/Contact";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-zinc-950 overflow-x-hidden">
      <FloatingParticles />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary-container z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      <SideBar />

      <main className="pb-24 overflow-x-hidden">
        <Hero />

        <div className="max-w-7xl mx-auto px-6">
          <Experience />
          <Process />
          <TechStack />
          <SkillsMarquee />
          <CreativeLab />
          <Projects />
          <Testimonials />
          <Contact />
        </div>
      </main>
    </div>
  );
}
