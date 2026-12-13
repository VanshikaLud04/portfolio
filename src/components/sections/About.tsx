import React, { useEffect, useRef, useState } from "react";
import { about, profile } from "../../content/data";
import Reveal from "../ui/Reveal";
import SectionMarker from "../ui/SectionMarker";
import Icon from "../ui/Icon";
import { CoffeeRing, Steam } from "../ui/Texture";
import { EspressoMachine } from "../ui/Illustrations";
import { playGrind } from "../../lib/audio";

const About: React.FC = () => {
  const [grinding, setGrinding] = useState(false);
  const [note, setNote] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const grind = () => {
    if (grinding) return;
    playGrind();
    setGrinding(true);
    timer.current = window.setTimeout(() => setGrinding(false), 1900);
  };

  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <CoffeeRing
        className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 text-coffee lg:h-[420px] lg:w-[420px]"
        opacity={0.16}
        rotate={-24}
      />

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionMarker index="01" label="Profile" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[0.92] tracking-[-0.025em] text-espresso">
                I read systems the way
                <br />
                I was taught to read
                <br />
                <em className="text-coffee">circuits.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-7 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                {/* A cup made of a portrait: circle for the coffee, saucer line, steam */}
                <figure className="relative w-fit shrink-0">
                  <Steam className="pointer-events-none absolute -top-8 left-1/2 h-7 w-7 -translate-x-1/2 text-coffee/40" />
                  <button
                    type="button"
                    onClick={() => setNote((value) => !value)}
                    aria-pressed={note}
                    aria-label={note ? "Hide the note on the back of the photo" : "Read the note on the back of the photo"}
                    title={note ? "Turn the photo back" : "Turn the photo over"}
                    data-cursor={note ? "Turn it back" : "Turn it over"}
                    className="relative block h-[68px] w-[68px] sm:h-[78px] sm:w-[78px]"
                  >
                    <CoffeeRing
                      className="pointer-events-none absolute -inset-4 text-coffee"
                      opacity={0.3}
                      rotate={-18}
                    />
                    <img
                      src="/photos/portrait.jpg"
                      alt="Portrait of Vanshika Ludhani"
                      width={480}
                      height={480}
                      className="relative h-full w-full rounded-full object-cover ring-1 ring-espresso/25"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2.5 left-1/2 h-4 w-[140%] -translate-x-1/2 rounded-[50%] border-t border-espresso/25"
                    />
                  </button>
                </figure>

                <p className="max-w-xl font-display text-[clamp(1.15rem,2.1vw,1.55rem)] leading-snug text-espresso/85">
                  {about.lede}
                </p>
              </div>
            </Reveal>

            <div
              className={`grid transition-all duration-500 ease-out ${
                note ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-xl pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-ink-accent">
                  Brewing in progress — mid-debug, third cup of the day.
                </p>
              </div>
            </div>

            <div className="mt-8 flex max-w-xl flex-col gap-4">
              {about.body.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.14 + index * 0.06}>
                  <p className="text-[14px] leading-relaxed text-espresso/70">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.3}>
              <dl className="mt-9 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-espresso/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
                {about.notes.map((note) => (
                  <div key={note.label}>
                    <dt className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-accent">
                      {note.label}
                    </dt>
                    <dd className="mt-1.5 text-[12.5px] leading-snug text-espresso/70">{note.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.36}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-espresso/70 transition-colors hover:text-espresso"
                >
                  <Icon name="github" size={13} />
                  <span className="link-u">GitHub</span>
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-espresso/70 transition-colors hover:text-espresso"
                >
                  <Icon name="linkedin" size={12} />
                  <span className="link-u">LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-espresso/70 transition-colors hover:text-espresso"
                >
                  <span className="link-u">Email me</span>
                  <Icon name="arrow-up-right" size={11} className="opacity-60" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* ——— The machine, drawn rather than photographed ——— */}
          <div className="relative lg:col-span-5 lg:flex lg:items-center lg:justify-end">
            <Reveal delay={0.16}>
              <button
                type="button"
                onClick={grind}
                aria-label="Grind a shot of coffee"
                data-cursor="Grind a shot"
                title="Grind a shot"
                className="relative mx-auto block w-[80%] max-w-[340px] text-left lg:mx-0 lg:mr-2"
              >
                <CoffeeRing
                  className="pointer-events-none absolute -inset-8 text-coffee"
                  opacity={0.14}
                  rotate={-12}
                />
                <Steam
                  className={`pointer-events-none absolute -top-10 left-[44%] h-16 w-12 -translate-x-1/2 transition-opacity duration-500 ${
                    grinding ? "text-coffee/70" : "text-coffee/40"
                  }`}
                />
                <EspressoMachine className="relative w-full text-espresso/70" grinding={grinding} />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
