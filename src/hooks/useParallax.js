import { useEffect, useRef, useState } from 'react';

export const useParallax = (speed = 0.5) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      
      const element = ref.current;
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top;
      const windowHeight = window.innerHeight;
      
      // Only calculate parallax when element is in view
      if (elementTop < windowHeight && elementTop + rect.height > 0) {
        const scrolled = window.scrollY;
        const elementScrolled = scrolled + elementTop - windowHeight;
        // Clamp the offset to prevent excessive shifts
        const maxOffset = rect.height * 0.15;
        const calculatedOffset = elementScrolled * speed;
        setOffset(Math.max(-maxOffset, Math.min(maxOffset, calculatedOffset)));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return { ref, offset };
};
