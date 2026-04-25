import { motion, useScroll, useTransform } from "motion/react";

const ScrollBackground = () => {
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-0"
style={{
  background: `
    // radial-gradient(circle at 20% 30%, rgba(255,92,31,0.15), transparent 60%),
    radial-gradient(circle at 80% 70%, rgba(36,84,214,0.1), transparent 60%)
  `,
  // transform: `translateY(${offset}px)`
}}
    />
  );
};
export default ScrollBackground