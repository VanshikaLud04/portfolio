import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "../../content/data";
import { lockScroll, unlockScroll } from "../../lib/scroll";
import Icon from "../ui/Icon";
import Diagram from "./Diagrams";

type Props = {
  project: Project | null;
  onClose: () => void;
};

const ease = [0.16, 1, 0.3, 1] as const;

const ProjectCaseStudy: React.FC<Props> = ({ project, onClose }) => {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    restoreRef.current = document.activeElement as HTMLElement | null;
    lockScroll();

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 120);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      unlockScroll();
      restoreRef.current?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[110] flex justify-end"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-pointer bg-espresso/70 backdrop-blur-sm"
            tabIndex={-1}
          />

          <motion.div
            ref={panelRef}
            className="surface-espresso relative flex h-full w-full max-w-[820px] flex-col overflow-y-auto overscroll-contain text-crema"
            data-lenis-prevent
            initial={reduce ? { x: 0 } : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? { x: 0 } : { x: "100%" }}
            transition={{ duration: 0.55, ease }}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-crema/15 bg-espresso/95 px-5 py-3.5 backdrop-blur sm:px-8">
              <span className="eyebrow text-crema/70">
                Case study <span className="px-1.5 opacity-50">/</span> {project.index}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="group flex items-center gap-2 rounded-full border border-crema/25 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-crema/80 transition-colors hover:border-caramel hover:bg-ember hover:text-espresso"
              >
                Close
                <Icon name="close" size={12} />
              </button>
            </div>

            <div className="px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="eyebrow text-ember">{project.kicker}</span>
                <span className="rounded-full border border-ember/40 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-ember">
                  Order ready
                </span>
              </div>
              <h3 id="case-study-title" className="mt-3 font-display text-[clamp(2.4rem,7vw,4.2rem)] leading-[0.94] tracking-tight">
                {project.name}
              </h3>
              <p className="mt-4 max-w-xl font-display text-[clamp(1.15rem,2.4vw,1.6rem)] italic leading-snug text-crema/80">
                {project.tagline}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-crema/15 pt-8 sm:grid-cols-2">
                <div>
                  <h4 className="eyebrow text-crema/70">The problem</h4>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-crema/70">{project.problem}</p>
                </div>
                <div>
                  <h4 className="eyebrow text-crema/70">Stack</h4>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-crema/20 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-crema/65"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10">
                <h4 className="eyebrow text-crema/70">What I implemented</h4>
                <ol className="mt-4 flex flex-col gap-3.5">
                  {project.approach.map((item, index) => (
                    <li key={item} className="flex gap-4 border-b border-crema/10 pb-3.5 last:border-0">
                      <span className="mt-1 shrink-0 font-mono text-[9px] tracking-[0.16em] text-ember">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[13.5px] leading-relaxed text-crema/80">{item}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-10">
                <Diagram kind={project.diagram} />
              </div>

              {project.metrics.length > 0 && (
                <div className="mt-10">
                  <h4 className="eyebrow text-crema/70">Measured</h4>
                  <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="border-t border-crema/20 pt-3">
                        <dt className="sr-only">{metric.label}</dt>
                        <dd>
                          <span className="block font-display text-[1.75rem] leading-none text-crema">
                            {metric.value}
                          </span>
                          <span className="mt-1.5 block font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.14em] text-crema/70">
                            {metric.label}
                          </span>
                          {metric.note && (
                            <span className="mt-2 block text-[11px] leading-snug text-crema/70">
                              {metric.note}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {project.evidence && project.evidence.length > 0 && (
                <div className="mt-8">
                  <h4 className="eyebrow text-crema/70">How it was checked</h4>
                  <ul className="mt-3 flex flex-col gap-2">
                    {project.evidence.map((item) => (
                      <li key={item} className="flex gap-3 text-[12.5px] leading-relaxed text-crema/70">
                        <Icon name="bean" size={11} className="mt-1 shrink-0 text-ember" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-10 flex flex-wrap gap-3 border-t border-crema/15 pt-6">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-full bg-crema px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-espresso transition-colors hover:bg-ember hover:text-porcelain"
                >
                  <Icon name="github" size={14} />
                  Source code
                  <Icon name="arrow-up-right" size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-crema/25 px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-crema/75 transition-colors hover:border-crema hover:text-crema"
                >
                  Back to selected work
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectCaseStudy;
