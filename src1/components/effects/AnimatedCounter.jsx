import { motion } from "motion/react";
import { useState } from "react";

const AnimatedCounter = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  return (
    <motion.span
      onViewportEnter={() => {
        if (!started) {
          setStarted(true);
          let start = 0;
          const step = Math.ceil(value / 40);
          const timer = setInterval(() => {
            start += step;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else setCount(start);
          }, 30);
        }
      }}
    >
      {count}
      {suffix}
    </motion.span>
  );
};

export default AnimatedCounter;
