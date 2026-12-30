import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionPreference } from "../../hooks/useReducedMotionPreference";
import { portfolio } from "../../data/portfolio";
export function WelcomeAnimation() {
  const reduced = useReducedMotionPreference();
  const [first] = useState(() => {
    try {
      const seen = sessionStorage.getItem("softsync-welcome");
      return !seen;
    } catch {
      return true;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.setItem("softsync-welcome", "seen");
    } catch {
      /* Storage is optional. */
    }
  }, []);
  const animate = first && !reduced;
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="text-xs tracking-[0.08em] text-text-secondary">Welcome to</span>
      <svg
        role="img"
        aria-label={portfolio.name}
        viewBox="0 0 180 60"
        className="h-12 w-36 overflow-visible"
      >
        <title>{portfolio.name}</title>
        <motion.text
          initial={animate ? { opacity: 0, y: 4 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          x="90"
          y="38"
          textAnchor="middle"
          fontFamily="'Segoe Script', 'Brush Script MT', cursive"
          fontSize="19"
          fontStyle="italic"
          fill="var(--color-dark-primary)"
        >
          {portfolio.name}
        </motion.text>
      </svg>
      <span className="h-px w-12 bg-tertiary" />
    </div>
  );
}
