import { motion } from "motion/react";
import { useState } from "react";
import { Code2, MemoryStick, Network } from "lucide-react";
import { skillGroups, skillIconsMap } from "../../data/skills";

const TechStack = () => {
  const [isOrbitPaused, setIsOrbitPaused] = useState(false);

  return (
    <section id="stack" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h2 className="font-space text-4xl md:text-6xl text-white font-black leading-tight tracking-tighter">
            Tech Stack <br />
            <span className="text-primary-container">Orbit</span>
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            A curated ecosystem of technologies chosen for their speed,
            scalability, and ability to handle complex computational tasks. Each
            tool is a node in the larger architecture of digital innovation.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 flex items-center justify-center glass-card rounded-xl group-hover:border-primary-container transition-colors">
                <MemoryStick className="text-primary-container" />
              </div>
              <div>
                <h4 className="font-space text-xl font-bold text-white">
                  Neural Architecture
                </h4>
                <p className="text-zinc-500">
                  LLM APIs with basic conceptual exposure.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 flex items-center justify-center glass-card rounded-xl group-hover:border-secondary transition-colors">
                <Code2 className="text-secondary" />
              </div>
              <div>
                <h4 className="font-space text-xl font-bold text-white">
                  Type-Safe Logic
                </h4>
                <p className="text-zinc-500">
                  Robust TypeScript & Python foundations.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-32 h-32 rounded-full glass-card flex items-center justify-center relative z-20 border-primary-container/50 bg-primary-container/10 shadow-[0_0_40px_rgba(0,242,255,0.2)]"
          >
            <Network className="text-4xl text-primary-container" size={48} />
          </motion.div>

          {skillGroups.map((group, gIndex) => (
            <motion.div
              key={gIndex}
              className={`absolute w-full h-full pointer-events-none ${
                gIndex === 0
                  ? "z-30"
                  : gIndex === 1
                  ? "z-20"
                  : "z-10 blur-[1px] opacity-70"
              }`}
              animate={{
                rotate: isOrbitPaused ? undefined : gIndex % 2 === 0 ? 360 : -360,
              }}
              transition={{
                duration: group.speed,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {group.skills.map((skill, index) => {
                const Icon = skillIconsMap[skill] || Code2;
                const angle = (index / group.skills.length) * 2 * Math.PI;
                const baseX = Math.cos(angle) * group.radius;
                const baseY = Math.sin(angle) * group.radius;

                return (
                  <motion.div
                    key={skill}
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      x: baseX,
                      y: baseY,
                    }}
                    onHoverStart={() => setIsOrbitPaused(true)}
                    onHoverEnd={() => setIsOrbitPaused(false)}
                  >
                    <motion.div
                      whileHover={{ scale: 1.4 }}
                      className="pointer-events-auto relative z-40 group glass-card cursor-pointer w-14 h-14 rounded-full flex items-center justify-center"
                    >
                      <Icon size={22} className="text-primary-container" />
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-bold font-space bg-zinc-900 border border-white/10 rounded-lg text-primary-container whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
                        {skill}
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          ))}

          <div className="absolute w-[350px] h-[350px] border border-white/5 rounded-full" />
          <div className="absolute w-[500px] h-[500px] border border-white/5 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default TechStack;
