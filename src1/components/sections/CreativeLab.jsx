import { motion } from "motion/react";
import { Bolt, Database, Link as LinkIcon } from "lucide-react";
import ModuleCard from "./creative-lab/ModuleCard";

const CreativeLab = () => (
  <section className="mb-32">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex flex-col mb-12"
    >
      <span className="font-space text-sm text-primary-container mb-4 uppercase tracking-[0.2em] font-bold">
        Neural Research
      </span>
      <h2 className="font-space text-4xl md:text-7xl text-white font-black mb-6 tracking-tighter">
        Creative Lab
      </h2>
      <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
        Where silicon meets imagination. Exploring the frontiers of Generative
        AI, Retrieval Augmented Generation, and autonomous agent orchestration.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="lg:col-span-8 glass-card rounded-xl overflow-hidden flex flex-col min-h-[500px]"
      >
        <div className="terminal-header">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-400/40" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
            <div className="w-3 h-3 rounded-full bg-green-400/40" />
          </div>
          <span className="font-space text-xs text-zinc-500">
            root@anand:~ dev/portfolio
          </span>
        </div>

        <div className="p-8 flex-grow relative bg-zinc-950/40 overflow-hidden">
          <div className="scanline" />

          <div className="space-y-6 font-mono text-primary-container/80 text-sm md:text-base">
            <p className="flex items-start">
              <span className="mr-4 opacity-30 shrink-0 select-none">01</span>
              <span className="text-white">Loading AI learning workspace...</span>
            </p>
            <p className="flex items-start">
              <span className="mr-4 opacity-30 shrink-0 select-none">02</span>
              <span className="text-secondary mr-2 font-bold">SYSTEM:</span>
              <span>Reviewing prompt structure and context...</span>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="ml-12 py-4 border-l-2 border-primary-container/20 space-y-4"
            >
              <div className="bg-primary-container/5 p-6 rounded-lg border border-primary-container/10">
                <p className="text-primary-container text-xs mb-2 font-bold uppercase tracking-wider font-space">
                  Prompt Engineering
                </p>
                <p className="text-on-background/70 italic font-sans leading-relaxed">
                  "Experimenting with prompts, API-based LLM workflows, and
                  retrieval concepts while building practical frontend
                  experience."
                </p>
              </div>
              <div className="flex items-center space-x-3 text-sm text-primary-container">
                <Bolt size={16} fill="currentColor" />
                <span className="font-space font-bold italic">
                  Learning in progress
                </span>
              </div>
            </motion.div>

            <p className="flex items-start">
              <span className="mr-4 opacity-30 shrink-0 select-none">03</span>
              <span className="text-white cursor-blink italic font-bold">
                _ Waiting for input...
              </span>
            </p>
          </div>

          <div className="absolute bottom-4 right-4 w-48 h-48 md:w-64 md:h-64 opacity-20 pointer-events-none select-none">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDckWwuhAWu1k7MVGV8gudrch-S8XSj1hvM9ckoXhHmPnnh-pHTqpqUTU4ZjfHxMw82DcEZfPS-MSqKlaakUVVr4aY9WdnJcm4ZbortBkcSgB495WauYUGi5wAqW8R0LQ2k01tQY50-bbOkQtHgWJLddiN_R-oAOa6bIqcMKkPxZuErkv3Z4slmYzFOdnznb4e1Mcr4LmS9Omn_hMlW3OHsZKK3ldJSgblViegcVjjIO_L63fv8ELeYlRD1wgsPyDRkt7L41M1FEek"
              alt="Neural Brain"
              className="w-full h-full object-contain filter hue-rotate-180 brightness-150"
            />
          </div>
        </div>
      </motion.div>

      <div className="lg:col-span-4 flex flex-col gap-6">
        <ModuleCard
          title="RAG Architectures"
          desc="Implementing vector databases and semantic retrieval layers for context-aware intelligence."
          module="MODULE-01"
          icon={Database}
          progress="75%"
          color="secondary"
        />
        <ModuleCard
          title="Agentic Chains"
          desc="Orchestrating LangChain and AutoGPT flows to build autonomous problem-solving agents."
          module="MODULE-02"
          icon={LinkIcon}
          progress="50%"
          color="primary"
        />
      </div>
    </div>
  </section>
);

export default CreativeLab;
