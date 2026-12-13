import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { usePointerFine } from "../../hooks/usePointerFine";

/**
 * Refined two-part cursor: an exact dot and a lagging ring that reacts to
 * interactive elements. Desktop only; the native cursor is preserved on touch.
 */
const CustomCursor: React.FC = () => {
  const fine = usePointerFine();
  const reduce = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!fine) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;
    const chip = labelRef.current;
    if (!dot || !ring) {
      root.classList.remove("has-custom-cursor");
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;

    const onMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      if (chip) chip.style.transform = `translate3d(${targetX + 22}px, ${targetY + 18}px, 0)`;
    };

    const loop = () => {
      const ease = reduce ? 1 : 0.2;
      ringX += (targetX - ringX) * ease;
      ringY += (targetY - ringY) * ease;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const interactive = target?.closest?.("a, button, [data-cursor]");
      setActive(Boolean(interactive));
      const nextLabel = interactive?.getAttribute("data-cursor");
      setLabel(nextLabel && nextLabel.length > 0 ? nextLabel : null);
    };

    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };
    const onEnter = () => {
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
      root.classList.remove("has-custom-cursor");
    };
  }, [fine, reduce]);

  if (!fine) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] hidden md:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border border-porcelain/70 opacity-0 transition-[width,height,margin,border-color,background-color] duration-300 ease-out"
        style={{
          width: active ? 56 : 32,
          height: active ? 56 : 32,
          marginLeft: active ? -28 : -16,
          marginTop: active ? -28 : -16,
          borderColor: active ? "rgba(33,22,18,0.75)" : "rgba(33,22,18,0.5)",
          backgroundColor: active ? "rgba(33,22,18,0.06)" : "transparent",
          boxShadow: "0 0 0 1px rgba(242,233,219,0.4)",
        }}
      />
      {/* the pointer itself is a coffee bean */}
      <div ref={dotRef} className="fixed left-0 top-0 -ml-[9px] -mt-[9px] opacity-0">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <ellipse
            cx="12"
            cy="12"
            rx="6.2"
            ry="9.4"
            transform="rotate(30 12 12)"
            fill="#211612"
            stroke="#F2E9DB"
            strokeWidth="1.6"
          />
          <path
            d="M8.4 5.2c2.8 3.6 2.8 10 0 13.6"
            transform="rotate(30 12 12)"
            fill="none"
            stroke="#F2E9DB"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div
        ref={labelRef}
        className="fixed left-0 top-0 rounded-full bg-espresso px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-crema opacity-0 transition-opacity duration-200"
        style={{ opacity: label ? 1 : 0 }}
      >
        {label ?? ""}
      </div>
    </div>
  );
};

export default CustomCursor;
