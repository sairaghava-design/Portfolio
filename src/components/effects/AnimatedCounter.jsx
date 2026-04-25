import { motion } from "motion/react";
import { useState, useRef } from "react";

/**
 * AnimatedCounter — counts from 0 up to `value` over ~1 second when the
 * element scrolls into view. Re-fires every time it re-enters the viewport.
 *
 * Supports decimals: pass value={3.8} and it'll animate through fractional
 * values. Uses requestAnimationFrame for smooth motion (not setInterval —
 * that produces jittery counts on slower devices).
 */
const AnimatedCounter = ({ value, suffix = "", duration = 1200 }) => {
  const [display, setDisplay] = useState(0);
  const animationRef = useRef(null);

  const animate = () => {
    // Cancel any in-flight animation so we restart cleanly
    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    const start = performance.now();
    const isDecimal = !Number.isInteger(value);

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic — fast at first, settles at the end
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * value;

      // Decimals show one place; integers stay clean
      setDisplay(isDecimal ? Number(current.toFixed(1)) : Math.floor(current));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    animationRef.current = requestAnimationFrame(step);
  };

  return (
    <motion.span
      onViewportEnter={animate}
      onViewportLeave={() => setDisplay(0)}
      viewport={{ margin: "-80px" }}
    >
      {display}
      {suffix}
    </motion.span>
  );
};

export default AnimatedCounter;