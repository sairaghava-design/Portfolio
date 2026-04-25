import { motion, useScroll, useTransform } from "motion/react";

/**
 * ScrollBackground — a fixed-position overlay that subtly shifts the page
 * background color as the visitor scrolls. Sits behind everything (z-0,
 * pointer-events-none) so it's purely ambient.
 *
 * The approach: page is already cream. This adds a tinted overlay that
 * fades through several colors at different scroll positions. End result
 * is a slow, almost-imperceptible color breathing effect that ties the
 * sections together.
 *
 * Subtlety is critical here. If you can clearly *see* it changing,
 * it's too strong — a senior reviewer would call it gimmicky. The goal
 * is "this site feels alive" without anyone being able to point at why.
 */
const ScrollBackground = () => {
  const { scrollYProgress } = useScroll();

  // Background tint shifts through cream → warmer cream → cooler cream → cream
  // Using rgba so the fade is smooth across the whole spectrum.
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 1],
    [
      "rgba(245, 243, 237, 0)",       // cream baseline (transparent overlay)
      "rgba(255, 92, 31, 0.04)",      // hint of orange warmth (Experience zone)
      "rgba(36, 84, 214, 0.03)",      // cool blue tint (Projects zone)
      "rgba(245, 243, 237, 0)",       // back to cream (Contact zone)
    ]
  );

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-0"
      style={{ backgroundColor }}
      aria-hidden="true"
    />
  );
};

export default ScrollBackground;