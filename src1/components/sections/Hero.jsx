import { motion } from "motion/react";
import GlitchText from "../effects/GlitchText";
import AnimatedCounter from "../effects/AnimatedCounter";

const STATS = [
  { value: 3, suffix: "+", label: "Years XP" },
  { value: 3, suffix: "", label: "Real Projects" },
  { value: 3.8, suffix: "/4.0", label: "GPA" },
];

const Hero = () => {
  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-20 scroll-mt-20"
    >
      <div className="absolute inset-0 z-0 opacity-40 neural-bg" />
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-10 w-72 h-72 bg-primary-container/10 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{ rotate: -360, scale: [1, 0.9, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-32 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10"
      />
      <div className="relative z-10 max-w-5xl text-center mt-12 mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block px-4 py-1 mb-8 border border-primary-container/30 rounded-full glass-card relative"
        >
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute inset-0 rounded-full border border-primary-container/40"
          />
          <span className="font-space text-[10px] text-primary-container uppercase tracking-[0.3em] font-bold">
            Available for Full-Time Roles & Internships
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
          className="font-space text-4xl sm:text-5xl md:text-7xl text-white font-black mb-8 leading-[1] tracking-tighter"
        >
          <GlitchText text="Anand" /> — Frontend Dev
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container via-primary to-secondary glow-text">
            & UI/UX Designer
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-base md:text-lg text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          MS Information Systems @ UNT. Building responsive interfaces with React,
          integrating LLM APIs, and crafting user-focused experiences from
          wireframe to deployment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,242,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToProjects}
            className="w-full sm:w-auto bg-primary-container text-black px-10 py-5 rounded-lg font-space font-bold text-lg transition-all relative overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%", skewX: -15 }}
              whileHover={{ x: "200%" }}
              transition={{ duration: 0.5 }}
            />
            INITIATE PROJECT
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, borderColor: "rgba(0,242,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToProjects}
            className="w-full sm:w-auto glass-card text-white px-10 py-5 rounded-lg font-space font-bold text-lg transition-all"
          >
            VIEW ARTIFACTS
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex gap-12 justify-center mt-16 border-t border-white/5 pt-10"
        >
          {STATS.map(({ value, suffix, label }) => (
            <div key={label} className="text-center">
              <p className="font-space text-3xl font-black text-primary-container">
                <AnimatedCounter value={value} suffix={suffix} />
              </p>
              <p className="font-space text-[10px] text-zinc-500 uppercase tracking-widest mt-1">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, height: [48] }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-auto mb-10 flex flex-col items-center"
      >
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="font-space text-[10px] text-primary-container uppercase tracking-widest mb-2 font-bold"
        >
          Initialize Scroll
        </motion.span>
        <motion.div
          animate={{ height: [0, 48, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px bg-gradient-to-b from-primary-container to-transparent"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="flex justify-center mt-12"
      >
        <div className="relative group w-56 h-56">
          <div className="absolute inset-0 rounded-full bg-primary-container blur-3xl opacity-30 group-hover:opacity-60 transition duration-500" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/20 via-purple-400/20 to-pink-400/20 mix-blend-screen animate-pulse" />
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="absolute w-full h-[2px] bg-primary-container/30 animate-[scan_4s_linear_infinite]" />
          </div>
          <div className="absolute inset-0 rounded-full border border-white/10 backdrop-blur-xl" />
          <motion.img
            src="../assets/Grad.jpeg"
            alt="profile"
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="w-full h-full object-cover rounded-full relative z-10"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
