import { motion } from "motion/react";
import { allSkills } from "../../data/skills";

const SkillsMarquee = () => {
  return (
    <section className="relative h-[250px] overflow-hidden flex items-center justify-center mb-10">
      <div className="absolute inset-0 pointer-events-none z-10" />

      <motion.div
        animate={{ x: ["-50%", "50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -rotate-12 flex gap-10 whitespace-nowrap blur-[5px]"
      >
        <div className="absolute inset-0 backdrop-blur-[2px]" />
        {allSkills.concat(allSkills).map((skill, i) => (
          <span key={i} className="text-primary-container font-space text-4xl">
            {skill}
          </span>
        ))}
      </motion.div>

      <motion.div
        animate={{ x: ["50%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute rotate-10 flex gap-10 whitespace-nowrap"
      >
        {allSkills.concat(allSkills).map((skill, i) => (
          <span key={i} className="text-white/70 font-space text-5xl font-bold">
            {skill}
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default SkillsMarquee;
