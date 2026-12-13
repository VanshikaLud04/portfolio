import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { sections } from "../../content/navigation";
import { profile } from "../../content/data";
import { lockScroll, scrollToSection, scrollToTop, unlockScroll } from "../../lib/scroll";
import { useActiveSection } from "../../hooks/useActiveSection";
import Icon from "../ui/Icon";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const active = useActiveSection();
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 48);
  });

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // Let the overlay start closing before the scroll takes over.
    window.setTimeout(() => scrollToSection(id), 60);
  };

  // The header has no panel. It borrows the tone of whatever sits under it, so
  // it never reads as a light bar on a dark page.
  const [overDark, setOverDark] = useState(true);

  useEffect(() => {
    const check = () => {
      const probe = 36;
      const hero = document.getElementById("hero")?.getBoundingClientRect();
      const contact = document.getElementById("contact")?.getBoundingClientRect();
      const onHero = Boolean(hero && hero.top <= probe && hero.bottom >= probe);
      const onContact = Boolean(contact && contact.top <= -40);
      setOverDark(onHero || onContact);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const dark = open || !scrolled || overDark;

  return (
    <>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-porcelain focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-espresso"
      >
        Skip to selected work
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-[80]">
        {/* No panel: the header floats on the page and only gains a soft wash
            once the hero is behind you. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-45% via-70% to-transparent transition-opacity duration-700 ${
            dark ? "from-espresso via-espresso/65" : "from-porcelain via-porcelain/70"
          } ${scrolled && !open ? "opacity-100" : "opacity-0"}`}
        />
        <div className="relative flex h-[72px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
            className={`pointer-events-auto group flex items-center gap-3 ${dark ? "text-crema" : "text-espresso"}`}
            aria-label="Vanshika Ludhani — back to top"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-current/30">
              <Icon name="bean" size={15} className="transition-transform duration-500 group-hover:rotate-12" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[19px] tracking-tight">Vanshika Ludhani</span>
              <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.24em] opacity-60">
                Backend · Systems · LLM
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="pointer-events-auto hidden items-center gap-7 lg:flex">
            {sections.slice(1).map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(section.id);
                }}
                aria-current={active === section.id ? "true" : undefined}
                className={`group relative font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  dark ? "text-crema/65 hover:text-crema" : "text-espresso/80 hover:text-espresso"
                } ${active === section.id ? (dark ? "text-crema" : "text-espresso") : ""}`}
              >
                <span className="mr-1.5 text-ember">{section.index}</span>
                {section.short}
                <span
                  className={`absolute -bottom-2 left-0 h-px bg-caramel transition-all duration-500 ${
                    active === section.id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
            <a
              href={profile.resume}
              download
              className={`hidden items-center gap-2 border-b px-0.5 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 sm:flex ${
                dark
                  ? "border-crema/40 text-crema hover:border-ember hover:text-ember"
                  : "border-espresso/30 text-espresso hover:border-espresso"
              }`}
            >
              <Icon name="download" size={12} />
              Résumé
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
                open
                  ? "border-crema/30 text-crema"
                  : dark
                    ? "border-crema/30 text-crema"
                    : "border-espresso/25 text-espresso"
              }`}
            >
              <Icon name={open ? "close" : "menu"} size={17} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="surface-espresso fixed inset-0 z-[75] flex flex-col justify-between overflow-y-auto px-6 pb-10 pt-28 text-crema lg:hidden"
          >
            <nav aria-label="Mobile primary" className="flex flex-col">
              {sections.slice(1).map((section, index) => (
                <motion.a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    go(section.id);
                  }}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index + 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-baseline justify-between gap-4 border-b border-crema/12 py-4"
                >
                  <span className="font-display text-[2rem] leading-none tracking-tight">{section.label}</span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-crema/70">{section.index}</span>
                </motion.a>
              ))}
            </nav>

            <div className="mt-10 flex flex-col gap-6">
              <a
                href={profile.resume}
                download
                className="flex items-center justify-between rounded-full border border-crema/25 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-crema"
              >
                Download résumé
                <Icon name="download" size={14} />
              </a>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="link-u font-mono text-[11px] uppercase tracking-[0.16em] text-crema/70"
                  >
                    Email me
                  </a>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-crema/70">
                    {profile.location}
                  </span>
                </div>
                <div className="flex gap-3">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-crema/25 text-crema"
                  >
                    <Icon name="github" size={16} />
                  </a>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-crema/25 text-crema"
                  >
                    <Icon name="linkedin" size={15} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
