import React from "react";
import { achievements, education } from "../../content/data";
import Reveal from "../ui/Reveal";
import SectionMarker from "../ui/SectionMarker";
import { CoffeeRing } from "../ui/Texture";

const Record: React.FC = () => {
  return (
    <section id="record" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <CoffeeRing
        className="pointer-events-none absolute -right-20 top-1/3 h-[360px] w-[360px] text-coffee"
        opacity={0.14}
        rotate={32}
      />

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionMarker index="04" label="Education & recognition" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-[clamp(2.4rem,5vw,3.9rem)] leading-[0.9] tracking-[-0.025em] text-espresso">
                Coursework,
                <br />
                <em className="text-coffee">competitions</em>
                <br />
                and the receipts.
              </h2>
            </Reveal>

            <ol className="mt-9 flex flex-col gap-6">
              {education.map((item, index) => (
                <Reveal key={item.institution} delay={index * 0.08}>
                  <li className="border-t border-espresso/15 pt-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink-accent">
                        {item.date}
                      </span>
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-espresso/70">
                        {item.location}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[1.35rem] leading-tight text-espresso">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-espresso/70">
                      {item.degree} · {item.detail}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-col">
              {achievements.map((item, index) => (
                <Reveal key={item.event} delay={0.08 + index * 0.07}>
                  <article className="group grid grid-cols-1 gap-4 border-t border-espresso/15 py-7 transition-colors duration-500 first:border-t-0 first:pt-0 hover:border-coffee/40 sm:grid-cols-[140px_1fr] sm:gap-8">
                    <div className="flex flex-col justify-between gap-3">
                      <span className="eyebrow text-ink-accent">{item.label}</span>
                      <div>
                        <span className="block font-display text-[clamp(1.8rem,3vw,2.4rem)] leading-none text-espresso">
                          {item.figure}
                        </span>
                        <span className="mt-1.5 block font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-espresso/70">
                          {item.figureLabel}
                        </span>
                      </div>
                    </div>
                    <div className="sm:border-l sm:border-espresso/15 sm:pl-8">
                      <h3 className="font-display text-[1.3rem] leading-tight text-espresso">{item.event}</h3>
                      <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-espresso/70">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Record;
