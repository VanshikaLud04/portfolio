import React, { useRef } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";
import { usePointerFine } from "../../hooks/usePointerFine";

type MagneticProps = {
  children: React.ReactNode;
  className?: string;
};

const STRENGTH = 14;

/**
 * Magnetic wrapper for CTAs. Only moves for precise pointers, never for touch,
 * and stays completely still when reduced motion is requested.
 */
const Magnetic: React.FC<MagneticProps> = ({ children, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = usePointerFine();
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 20, mass: 0.25 });
  const y = useSpring(0, { stiffness: 260, damping: 20, mass: 0.25 });

  const enabled = fine && !reduce;

  const handleMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    x.set(relX * STRENGTH * 2);
    y.set(relY * STRENGTH * 2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </motion.span>
  );
};

export default Magnetic;
