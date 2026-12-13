import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { sections } from "../../content/navigation";
import { useActiveSection } from "../../hooks/useActiveSection";

const ScrollRail: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const active = useActiveSection();
  const current = sections.find((section) => section.id === active) ?? sections[0];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 text-porcelain mix-blend-difference xl:flex"
    >
      <span className="font-mono text-[9px] tracking-[0.22em]">{current.index}</span>
      <div className="relative h-40 w-px bg-porcelain/25">
        <motion.div
          className="absolute inset-x-0 top-0 origin-top bg-porcelain"
          style={{ scaleY: progress, height: "100%" }}
        />
        {sections.map((section, index) => (
          <span
            key={section.id}
            className="absolute -left-[3px] h-[7px] w-[7px] rounded-full border border-porcelain/40 transition-colors duration-500"
            style={{
              top: `${(index / (sections.length - 1)) * 100}%`,
              backgroundColor: section.id === active ? "#F2E9DB" : "transparent",
              transform: "translateY(-50%)",
            }}
          />
        ))}
      </div>
      <span className="font-mono text-[9px] uppercase tracking-[0.22em]">{current.short}</span>
    </div>
  );
};

export default ScrollRail;
