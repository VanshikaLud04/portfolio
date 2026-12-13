import React, { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { profile } from "../../content/data";
import { usePointerFine } from "../../hooks/usePointerFine";
import { scrollToSection } from "../../lib/scroll";
import { isJazzPlaying, playPour, startJazz, stopJazz } from "../../lib/audio";
import { addCup } from "../../lib/cups";
import Icon from "../ui/Icon";
import Magnetic from "../ui/Magnetic";
import { CoffeeRing, Steam } from "../ui/Texture";
import { Cassette, CoffeeCup } from "../ui/Illustrations";

const ease = [0.16, 1, 0.3, 1] as const;

const Hero: React.FC = () => {
  const reduce = useReducedMotion();
  const fine = usePointerFine();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 55, damping: 22, mass: 0.5 });
  const springY = useSpring(my, { stiffness: 55, damping: 22, mass: 0.5 });

  const { scrollY } = useScroll();
  const slow = useTransform(scrollY, [0, 900], [0, -54]);
  const slower = useTransform(scrollY, [0, 900], [0, -96]);

  const tapeX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const tapeY = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const cupX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const cupY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  const [jazz, setJazz] = useState(false);

  useEffect(() => stopJazz, []);

  const toggleJazz = () => {
    if (isJazzPlaying()) {
      stopJazz();
      setJazz(false);
      return;
    }
    startJazz();
    setJazz(true);
  };

  const pourCoffee = () => {
    playPour();
    addCup();
  };

  const handlePointer = (event: React.PointerEvent<HTMLElement>) => {
    if (!fine || reduce) return;
    mx.set(event.clientX / window.innerWidth - 0.5);
    my.set(event.clientY / window.innerHeight - 0.5);
  };

  const line = {
    hidden: { y: "112%" },
    visible: (delay: number) => ({
      y: "0%",
      transition: { duration: 1.15, delay, ease },
    }),
  };

  return (
    <section
      id="hero"
      onPointerMove={handlePointer}
      className="surface-espresso relative isolate overflow-hidden text-crema"
      aria-labelledby="hero-title"
    >
      {/* Art direction: coffee stains and warm light behind the type */}
      <CoffeeRing
        className="pointer-events-none absolute -left-32 top-[18%] h-[420px] w-[420px] text-ember lg:left-[16%] lg:top-[54%] lg:h-[540px] lg:w-[540px]"
        opacity={0.2}
        rotate={18}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-coffee/40 blur-[110px]"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1560px] flex-col justify-between px-5 pb-24 pt-24 sm:px-8 sm:pb-28 sm:pt-28 lg:px-12 lg:pb-28">
        <div className="grid flex-1 grid-cols-1 items-center gap-10 pb-10 pt-6 sm:gap-14 lg:grid-cols-12 lg:gap-4 lg:pb-6 lg:pt-4">
          {/* ——— Editorial column ——— */}
          <div className="relative z-20 lg:col-span-7 xl:col-span-7">
            <motion.div
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
              className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mb-9"
            >
              <span className="eyebrow text-crema/70">Portfolio</span>
              <span className="h-px w-8 bg-caramel/60" aria-hidden="true" />
              <span className="eyebrow text-ember">Jamshedpur, IN</span>
            </motion.div>

            <h1 id="hero-title" className="relative">
              <span className="sr-only">{`${profile.name}. ${profile.headline}`}</span>
              <span aria-hidden="true" className="block">
                <span className="block overflow-hidden pb-[0.12em]">
                  <motion.span
                    custom={0.12}
                    variants={line}
                    initial={reduce ? "visible" : "hidden"}
                    animate="visible"
                    className="block font-display text-[clamp(3.9rem,12.4vw,10.5rem)] leading-[0.84] tracking-[-0.025em]"
                  >
                    Vanshika
                  </motion.span>
                </span>
                <span className="mt-1 flex flex-wrap items-end gap-x-4 overflow-hidden pb-[0.12em]">
                  <motion.span
                    custom={0.22}
                    variants={line}
                    initial={reduce ? "visible" : "hidden"}
                    animate="visible"
                    className="block font-display text-[clamp(3.9rem,12.4vw,10.5rem)] italic leading-[0.84] tracking-[-0.02em] text-crema"
                  >
                    Ludhani
                  </motion.span>
                  <motion.span
                    initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="mb-2 hidden font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-crema/70 sm:block lg:mb-4"
                  >
                    B.Tech
                    <br />
                    EE — 2028
                  </motion.span>
                </span>
              </span>
            </h1>

            <motion.div
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease }}
              className="mt-7 border-t border-crema/15 pt-5 sm:mt-9 sm:pt-6"
            >
              <p className="max-w-xl font-display text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.15] text-crema">
                I build the <em className="text-ember">systems</em> behind intelligent products.
              </p>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-crema/65 sm:text-[16px]">
                {profile.supporting}
              </p>
            </motion.div>

            <motion.div
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.66, ease }}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Magnetic>
                <a
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection("projects");
                  }}
                  data-cursor="Selected work"
                  className="group flex w-full items-center justify-between gap-6 rounded-full bg-crema px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-espresso transition-colors duration-300 hover:bg-ember hover:text-porcelain sm:w-auto"
                >
                  Explore selected work
                  <Icon
                    name="arrow-up-right"
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resume}
                  download
                  className="group flex w-full items-center justify-between gap-6 rounded-full border border-crema/30 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-crema transition-colors duration-300 hover:border-crema hover:bg-crema/10 sm:w-auto"
                >
                  Download résumé
                  <Icon name="download" size={14} className="opacity-70" />
                </a>
              </Magnetic>
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection("contact");
                }}
                className="group mt-1 inline-flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-crema/70 transition-colors hover:text-crema sm:ml-2 sm:mt-0"
              >
                <span className="link-u">Contact me</span>
                <Icon name="arrow-up-right" size={12} className="opacity-60" />
              </a>
            </motion.div>
          </div>

          {/* ——— Illustrated collage: a cassette and a cup, drawn in SVG ——— */}
          <div
            className="relative z-10 lg:col-span-5 xl:col-span-5"
            aria-label="Illustration of a cassette tape labelled Side B — coffee, and a cup of coffee"
          >
            {/* phone: a compact tape-and-cup strip, composed for a narrow screen */}
            <div className="relative mx-auto w-full max-w-[420px] lg:hidden">
              <CoffeeRing
                className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 text-ember"
                opacity={0.22}
                rotate={-12}
              />
              <div className="relative flex items-end gap-3">
                <motion.button
                  type="button"
                  onClick={toggleJazz}
                  aria-pressed={jazz}
                  aria-label={jazz ? "Stop the cassette" : "Play the cassette"}
                  data-cursor={jazz ? "Stop the tape" : "Play Side B"}
                  title={jazz ? "Stop the tape" : "Tap the tape for Side B"}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18, rotate: -8 }}
                  animate={{ opacity: 1, y: 0, rotate: -3 }}
                  transition={{ duration: 1, delay: 0.5, ease }}
                  className="block w-[66%] border border-crema/25 bg-roast/80 p-2 text-left shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)]"
                >
                  <Cassette className="w-full text-crema/85" label="Systems" sublabel="Side B — coffee" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={pourCoffee}
                  aria-label="Pour a cup of coffee"
                  data-cursor="Pour a cup"
                  title="Tap the cup for a pour"
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.65, ease }}
                  className="relative block w-[32%] pb-1"
                >
                  <Steam className="absolute -top-7 left-1/2 h-10 w-8 -translate-x-1/2 text-crema/70" />
                  <CoffeeCup className="w-full text-crema" crema="var(--color-caramel)" />
                </motion.button>
              </div>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-0 top-full mt-2 font-mono text-[8px] uppercase tracking-[0.18em] transition-colors duration-500 ${
                  jazz ? "text-ember" : "text-crema/45"
                }`}
              >
                {jazz ? "♪ Side B — playing" : "Tap the tape, or the cup"}
              </span>
            </div>

            {/* laptop: the layered composition */}
            <div className="relative mx-auto hidden h-[580px] w-full lg:block">
              <CoffeeRing
                className="pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 text-ember"
                opacity={0.24}
                rotate={-14}
              />

              {/* ground shadow */}
              <div
                aria-hidden="true"
                className="absolute bottom-10 left-1/2 h-16 w-[76%] -translate-x-1/2 rounded-[50%] bg-espresso/60 blur-2xl"
              />

              {/* the mixtape */}
              <motion.div
                style={reduce ? undefined : { y: slow }}
                className="absolute left-0 top-[9%] w-[94%]"
              >
                <motion.button
                  type="button"
                  onClick={toggleJazz}
                  aria-pressed={jazz}
                  aria-label={jazz ? "Stop the cassette" : "Play the cassette"}
                  data-cursor={jazz ? "Stop the tape" : "Play Side B"}
                  title={jazz ? "Stop the tape" : "Tap the tape for Side B"}
                  style={reduce ? undefined : { x: tapeX, y: tapeY }}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.04, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: -5 }}
                  transition={{ duration: 1.3, delay: 0.35, ease }}
                  className="relative block w-full border border-crema/25 bg-roast/85 p-3 text-left shadow-[0_40px_80px_-32px_rgba(0,0,0,0.85)] sm:p-4"
                >
                  <Cassette className="w-full text-crema/85" label="Systems" sublabel="Side B — coffee" />
                </motion.button>
              </motion.div>

              {/* the cup */}
              <motion.div
                style={reduce ? undefined : { y: slower }}
                className="absolute bottom-[1%] right-0 w-[46%] sm:w-[44%]"
              >
                <motion.button
                  type="button"
                  onClick={pourCoffee}
                  aria-label="Pour a cup of coffee"
                  data-cursor="Pour a cup"
                  title="Tap the cup for a pour"
                  style={reduce ? undefined : { x: cupX, y: cupY }}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 26, rotate: 10 }}
                  animate={{ opacity: 1, y: 0, rotate: 6 }}
                  transition={{ duration: 1.2, delay: 0.7, ease }}
                  className="relative block"
                >
                  <Steam className="absolute -top-14 left-1/2 h-20 w-14 -translate-x-1/2 text-crema/70" />
                  <CoffeeCup className="w-full text-crema" crema="var(--color-caramel)" />
                </motion.button>
              </motion.div>

              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-0 left-1 font-mono text-[8px] uppercase tracking-[0.18em] transition-colors duration-500 ${
                  jazz ? "text-ember" : "text-crema/40"
                }`}
              >
                {jazz ? "♪ Side B — playing" : "Tap the tape, or the cup"}
              </span>
            </div>
          </div>
        </div>

        {/* ——— Baseline ——— */}
        <motion.div
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="relative z-20 flex flex-wrap items-end justify-between gap-6 border-t border-crema/15 pt-5"
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-crema/70">Discipline</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-crema/75">{profile.identity}</span>
          </div>
          <div className="hidden flex-col gap-1.5 md:flex">
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-crema/70">Contact</span>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-crema/75 transition-colors hover:text-crema"
            >
              <span className="link-u">Email me</span>
              <Icon name="arrow-up-right" size={11} className="opacity-60" />
            </a>
          </div>
          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection("about");
            }}
            className="group flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-crema/70 transition-colors hover:text-crema"
            aria-label="Scroll to profile"
          >
            Scroll
            <span className="relative h-10 w-px overflow-hidden bg-crema/20" aria-hidden="true">
              <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-caramel" />
            </span>
            <Icon name="arrow-down" size={13} />
          </a>
        </motion.div>      </div>

      {/* the hero dissolves into the paper canvas instead of ending on a line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-porcelain/25 to-porcelain sm:h-32"
      />
    </section>
  );
};

export default Hero;
