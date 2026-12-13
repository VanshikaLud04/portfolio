import React, { useEffect, useRef, useState } from "react";
import { profile } from "../../content/data";
import { sections } from "../../content/navigation";
import { scrollToSection, scrollToTop } from "../../lib/scroll";
import Icon from "../ui/Icon";
import { getCups, onCupChange } from "../../lib/cups";
import { playOrderReady } from "../../lib/audio";
import { Steam } from "../ui/Texture";
import { CoffeeCup } from "../ui/Illustrations";

const Footer: React.FC = () => {
  const [cups, setCups] = useState(0);
  const [brew, setBrew] = useState<"idle" | "brewing" | "ready">("idle");
  const [served, setServed] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const hideTimer = useRef(0);

  // At the very bottom of the page, hand over a cup for a few seconds.
  useEffect(() => {
    let handedOver = false;
    const onScroll = () => {
      if (handedOver) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max - window.scrollY > 24) return;
      handedOver = true;
      setServed(true);
      setBrew("ready");
      playOrderReady();
      hideTimer.current = window.setTimeout(() => setServed(false), 6000);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(hideTimer.current);
    };
  }, []);

  useEffect(() => {
    const element = footerRef.current;
    if (!element) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setBrew("brewing");
        timer = window.setTimeout(() => setBrew("ready"), 1900);
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!served) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [served]);

  useEffect(() => {
    setCups(getCups());
    return onCupChange(setCups);
  }, []);

  return (
    <>
    <footer ref={footerRef} className="surface-espresso relative overflow-hidden text-crema">
      <div className="relative mx-auto w-full max-w-[1360px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xs">
            <span className="font-display text-[1.15rem]">Vanshika Ludhani</span>
            <p className="mt-2 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.18em] text-crema/70">
              {profile.identity}
            </p>
            {cups > 0 && (
              <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.18em] text-ember/80">
                Cups poured here · {cups}
              </p>
            )}

            {brew !== "idle" && (
              <div
                aria-live="polite"
                className={`mt-4 inline-flex items-center gap-2.5 border px-3 py-2 font-mono text-[8px] uppercase tracking-[0.18em] transition-transform duration-500 ease-out ${
                  brew === "ready" ? "-rotate-1 border-ember/45" : "rotate-0 border-ember/30"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${brew === "ready" ? "bg-ember" : "animate-pulse bg-crema/60"}`}
                />
                {brew === "brewing" ? (
                  <span className="text-crema/70">Brewing your order</span>
                ) : (
                  <span className="text-ember">Order ready — thanks for reading</span>
                )}
              </div>
            )}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-8">
            {sections.slice(1).map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(section.id);
                }}
                className="font-mono text-[9px] uppercase tracking-[0.16em] text-crema/70 transition-colors hover:text-crema"
              >
                {section.short}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-crema/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="pr-20 font-mono text-[8.5px] uppercase tracking-[0.16em] text-crema/70 sm:pr-0">
            © {new Date().getFullYear()} {profile.name} · Built with React, Vite and too much espresso
            <span className="whitespace-nowrap">
              {" · "}
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                data-cursor="Back to top"
                className="inline-flex items-center gap-1.5 underline decoration-dotted underline-offset-4 transition-colors hover:text-crema"
              >
                <Icon name="bean" size={10} />
                {cups > 0 ? `${cups} cup${cups === 1 ? "" : "s"} poured` : "one more cup?"}
              </button>
            </span>
          </p>
          <div className="flex items-center gap-5">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-crema/70 transition-colors hover:text-crema"
            >
              <Icon name="github" size={15} />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-crema/70 transition-colors hover:text-crema"
            >
              <Icon name="linkedin" size={14} />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.18em] text-crema/70 transition-colors hover:text-crema"
            >
              Top
              <Icon name="arrow-down" size={11} className="rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </footer>

      {/* The cup is served once, at the true end of the page. */}
      {served && (
      <div className="fixed inset-0 z-[92] flex items-center justify-center px-4">
        <button
          type="button"
          aria-label="Close the cup"
          onClick={() => setServed(false)}
          className="absolute inset-0 h-full w-full animate-[fade-in_0.3s_ease-out] bg-espresso/55 backdrop-blur-[2px]"
        />

        <div
          role="dialog"
          aria-label="Order ready — one cup for the road"
          className="relative w-full max-w-[360px] animate-[cup-pop_0.5s_cubic-bezier(0.16,1,0.3,1)] border border-espresso/15 bg-porcelain px-7 pb-7 pt-8 text-center text-espresso shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]"
        >
          <button
            type="button"
            onClick={() => setServed(false)}
            aria-label="Dismiss the cup"
            className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full text-espresso/50 transition-colors hover:bg-espresso/8 hover:text-espresso"
          >
            <Icon name="close" size={13} />
          </button>

          <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-ink-accent">
            Order ready
          </p>

          <div className="relative mx-auto mt-4 w-24 sm:w-28">
            <Steam className="absolute -top-8 left-1/2 h-9 w-7 -translate-x-1/2 text-coffee/45" />
            <CoffeeCup className="w-full text-espresso/75" crema="var(--color-caramel)" />
          </div>

          <p className="mt-4 font-display text-[1.7rem] leading-tight text-espresso">
            One cup for the road.
          </p>
          <p className="mx-auto mt-2 max-w-[16rem] text-[12.5px] leading-relaxed text-espresso/65">
            You reached the end. Thanks for reading — the kettle's still on.
          </p>

          <button
            type="button"
            onClick={() => setServed(false)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-porcelain transition-colors hover:bg-coffee"
          >
            Take the cup
            <Icon name="arrow-up-right" size={12} />
          </button>
        </div>
      </div>
      )}
    </>
  );
};

export default Footer;
