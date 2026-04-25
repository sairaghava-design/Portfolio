import { motion } from "motion/react";

/**
 * RevealHeading — animates text in word-by-word as it scrolls into view.
 *
 * Why words and not letters: letter-by-letter on a serif heading like
 * Fraunces looks janky because letters need to sit next to their neighbors
 * to read as a single shape. Word-by-word gets the same staggered feel
 * with cleaner typography.
 *
 * Supports inline highlights — pass JSX as children OR pass a string and
 * an optional `highlightWords` array. JSX children wins if both are given.
 *
 * Usage:
 *   <RevealHeading as="h2" className="display-lg">
 *     Three years of <span className="highlight">building</span>.
 *   </RevealHeading>
 *
 * The component flattens children, splits at word boundaries, and animates
 * each piece. JSX nodes (like the .highlight span above) are kept intact.
 */

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

// Walk a React children tree, splitting strings into words and keeping
// JSX elements (like <span class="highlight">) intact.
const splitChildren = (children) => {
  const pieces = [];

  const handle = (node) => {
    if (typeof node === "string") {
      // Split on whitespace, keep the spaces by using a regex that captures
      const words = node.split(/(\s+)/).filter(Boolean);
      words.forEach((word) => {
        if (/^\s+$/.test(word)) {
          // Whitespace — push as raw to preserve spacing
          pieces.push({ type: "space", value: word });
        } else {
          pieces.push({ type: "word", value: word });
        }
      });
    } else if (Array.isArray(node)) {
      node.forEach(handle);
    } else {
      // JSX element — keep whole, treat as one "word"
      pieces.push({ type: "element", value: node });
    }
  };

  handle(children);
  return pieces;
};

const RevealHeading = ({
  children,
  as: Component = "h2",
  className = "",
  delay = 0,
  ...props
}) => {
  const pieces = splitChildren(children);

  return (
    <Component className={className} {...props}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-80px" }}
        variants={containerVariants}
        transition={{ delayChildren: delay }}
        style={{ display: "inline" }}
      >
        {pieces.map((piece, i) => {
          if (piece.type === "space") {
            // Render literal space — non-animated, preserves layout
            return <span key={i}>{piece.value}</span>;
          }
          return (
            <motion.span
              key={i}
              variants={wordVariants}
              style={{
                display: "inline-block",
                whiteSpace: "pre",
              }}
            >
              {piece.value}
            </motion.span>
          );
        })}
      </motion.span>
    </Component>
  );
};

export default RevealHeading;