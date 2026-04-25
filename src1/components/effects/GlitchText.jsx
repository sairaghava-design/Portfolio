import { useEffect, useState } from "react";

const GlitchText = ({ text, className }) => {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 300);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className={`relative inline-block ${className}`}>
      {text}
      {glitching && (
        <>
          <span
            className="absolute inset-0 text-primary-container"
            style={{
              clipPath: "inset(20% 0 60% 0)",
              transform: "translate(-3px, 2px)",
              opacity: 0.8,
            }}
          >
            {text}
          </span>
          <span
            className="absolute inset-0 text-secondary"
            style={{
              clipPath: "inset(60% 0 10% 0)",
              transform: "translate(3px, -2px)",
              opacity: 0.8,
            }}
          >
            {text}
          </span>
        </>
      )}
    </span>
  );
};

export default GlitchText;
