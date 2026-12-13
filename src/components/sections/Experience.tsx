import React from "react";
import { experience } from "../../content/data";
import Reveal from "../ui/Reveal";
import SectionMarker from "../ui/SectionMarker";
import Icon from "../ui/Icon";
import { Cassette } from "../ui/Illustrations";

const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-12 lg:pb-32 lg:pt-14">

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionMarker index="03" label="Experience" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Reveal>
                <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.9] tracking-[-0.025em] text-espresso">
                  The
                  <br />
                  <em className="text-coffee">log.</em>
                </h2>
                <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-espresso/70">
                  Open-source policy infrastructure and simulation work for research teams —
                  each entry links to the artifact that proves it.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="relative mt-10 hidden max-w-[290px] lg:block">
                  <Cassette
                    className="w-full text-coffee/40"
                    label="Shipped"
                    sublabel="2025 / 2026"
                    animate={false}
                  />
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="flex flex-col">
              {experience.map((entry, index) => (
                <Reveal key={`${entry.org}-${entry.role}`} delay={index * 0.08}>
                  <li className="group relative border-t border-espresso/15 py-8 first:border-t-0 first:pt-0 sm:py-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink-accent">
                        {String(index + 1).padStart(2, "0")} / {entry.date}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-espresso/70">
                        {entry.org}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(1.6rem,3.2vw,2.4rem)] leading-tight tracking-[-0.01em] text-espresso">
                      {entry.role}
                      <span className="hidden text-coffee/85 sm:inline"> · </span>
                      <span className="block italic text-coffee sm:inline">{entry.org}</span>
                    </h3>

                    <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-espresso/65">
                      {entry.summary}
                    </p>

                    <ul className="mt-5 flex flex-col gap-2.5">
                      {entry.points.map((point) => (
                        <li key={point} className="flex gap-3 text-[13.5px] leading-relaxed text-espresso/75">
                          <Icon name="bean" size={11} className="mt-1 shrink-0 text-ink-accent/90" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/10 pt-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-[1.6rem] leading-none text-espresso">
                          {entry.proof.value}
                        </span>
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-espresso/70">
                          {entry.proof.label}
                        </span>
                      </div>
                      <a
                        href={entry.link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-coffee transition-colors hover:text-espresso"
                      >
                        <span className="link-u">{entry.link.label}</span>
                        <Icon
                          name="arrow-up-right"
                          size={12}
                          className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </a>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
