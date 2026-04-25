import { motion } from "motion/react";

const ModuleCard = ({ title, desc, module, icon: Icon, progress, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -6, rotateX: 3 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="glass-card p-8 rounded-xl flex flex-col group h-full"
    style={{ transformStyle: "preserve-3d" }}
  >
    <div className="mb-6 flex justify-between items-start">
      <div
        className={`w-12 h-12 rounded-lg ${
          color === "secondary"
            ? "bg-secondary/20 text-secondary"
            : "bg-primary-container/20 text-primary-container"
        } flex items-center justify-center`}
      >
        <Icon size={24} />
      </div>
      <span className="font-space text-xs text-zinc-500 tracking-widest font-bold">
        {module}
      </span>
    </div>
    <h3 className="font-space text-2xl text-white font-bold mb-3">{title}</h3>
    <p className="text-sm text-zinc-400 mb-6 flex-grow leading-relaxed">{desc}</p>
    <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: progress }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full ${
          color === "secondary" ? "bg-secondary" : "bg-primary-container"
        }`}
      />
    </div>
  </motion.div>
);

export default ModuleCard;
