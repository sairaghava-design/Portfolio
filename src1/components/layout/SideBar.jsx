import { motion } from "motion/react";
import { Code2, Share2, Terminal, MessageSquare, AtSign } from "lucide-react";

const SOCIAL_LINKS = [
  { icon: Code2, href: "https://github.com/paulanand620", label: "GitHub" },
  { icon: Share2, href: "https://linkedin.com/in/anandpaulnayak", label: "LinkedIn" },
  { icon: Terminal, href: "https://twitter.com", label: "Twitter" },
  { icon: MessageSquare, href: "mailto:paulanand620@gmail.com", label: "Email" },
];

const SideBar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 hidden lg:flex"
    >
      <div className="flex items-center gap-1 px-4 py-3 rounded-2xl border border-white/10 bg-zinc-950/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        {SOCIAL_LINKS.map((item, idx) => (
          <motion.a
            key={idx}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            title={item.label}
            whileHover={{ y: -4, scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="relative group flex items-center justify-center w-10 h-10 rounded-xl text-zinc-500 hover:text-primary-container hover:bg-primary-container/10 transition-colors duration-200"
          >
            <item.icon size={18} />
            <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-zinc-900 border border-white/10 rounded-lg text-primary-container text-[10px] font-space font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none">
              {item.label}
            </span>
          </motion.a>
        ))}
        <div className="w-px h-5 bg-white/10 mx-1" />
        <motion.a
          href="mailto:paulanand620@gmail.com"
          whileHover={{ y: -4, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-container/15 border border-primary-container/30 text-primary-container text-xs font-space font-bold hover:bg-primary-container/25 transition-colors duration-200"
        >
          <AtSign size={14} />
          Hire Me
        </motion.a>
      </div>
    </motion.div>
  );
};

export default SideBar;
