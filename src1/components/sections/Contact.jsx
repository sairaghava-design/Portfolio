import { motion } from "motion/react";
import { MapPin, PlaneTakeoff, AtSign } from "lucide-react";

const Contact = () => (
  <motion.section
    id="contact"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative overflow-hidden py-32 rounded-3xl mb-32"
  >
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900" />
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(0,242,255,0.5)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="absolute top-0 left-0 w-40 h-px bg-gradient-to-r from-primary-container/60 to-transparent" />
      <div className="absolute top-0 left-0 w-px h-40 bg-gradient-to-b from-primary-container/60 to-transparent" />
      <div className="absolute bottom-0 right-0 w-40 h-px bg-gradient-to-l from-secondary/60 to-transparent" />
      <div className="absolute bottom-0 right-0 w-px h-40 bg-gradient-to-t from-secondary/60 to-transparent" />
    </div>

    <motion.div
      animate={{ rotate: 360, scale: [1, 1.1, 1] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-40 -right-40 w-80 h-80 bg-primary-container/10 rounded-full blur-3xl -z-10"
    />
    <motion.div
      animate={{ rotate: -360, scale: [1, 0.9, 1] }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -z-10"
    />

    <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="font-space text-sm text-primary-container mb-6 block uppercase tracking-[0.4em] font-bold"
      >
        Ready for Launch
      </motion.span>
      <h2 className="font-space text-6xl md:text-9xl text-white font-black mb-12 tracking-tighter leading-[0.8]">
        Let's build <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-secondary">
          the future.
        </span>
      </h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-20">
        <motion.div whileHover={{ y: -4 }} className="flex items-center space-x-6">
          <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-zinc-900 shadow-2xl">
            <MapPin size={24} className="text-primary-container" fill="currentColor" />
          </div>
          <div className="text-left">
            <p className="font-space text-xs text-zinc-500 uppercase tracking-widest font-bold">
              Current Orbit
            </p>
            <p className="font-space text-xl font-bold text-white">Denton, Texas</p>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="flex items-center space-x-6">
          <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-zinc-900 shadow-2xl">
            <PlaneTakeoff size={24} className="text-secondary" fill="currentColor" />
          </div>
          <div className="text-left">
            <p className="font-space text-xs text-zinc-500 uppercase tracking-widest font-bold">
              Mobility
            </p>
            <p className="font-space text-xl font-bold text-white">
              Open to Relocation
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div className="relative group inline-block" whileHover="hover">
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -inset-2 bg-gradient-to-r from-primary-container to-secondary rounded-full blur-xl"
        />
        <motion.button
          whileHover={{ scale: 1.08, rotateZ: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => (window.location.href = "mailto:paulanand620@gmail.com")}
          className="relative bg-zinc-950 text-white border border-white/10 px-16 py-8 rounded-full font-space text-2xl md:text-3xl font-black hover:text-primary-container hover:border-primary-container/50 transition-all flex items-center space-x-6 overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12"
            initial={{ x: "-100%" }}
            whileHover={{ x: "200%" }}
            transition={{ duration: 0.6 }}
          />
          <span>Initiate Protocol</span>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <AtSign size={32} />
          </motion.div>
        </motion.button>
      </motion.div>
    </div>
  </motion.section>
);

export default Contact;
