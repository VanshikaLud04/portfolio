import React from "react";
import { skillGroups } from "../../content/data";
import Reveal from "../ui/Reveal";
import SectionMarker from "../ui/SectionMarker";
import Parallax from "../ui/Parallax";

const marqueeItems = [
  "Python",
  "FastAPI",
  "Redis",
  "PostgreSQL",
  "Celery",
  "RabbitMQ",
  "Docker",
  "Kubernetes",
  "AsyncIO",
  "ChromaDB",
  "pgvector",
  "OpenTelemetry",
  "C++",
  "SQL",
  "GitHub Actions",
  "Linux",
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionMarker index="05" label="Technical toolkit" />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Parallax distance={18}>
              <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[0.9] tracking-[-0.025em] text-espresso">
                The toolkit,
                <br />
                <em className="text-coffee">in order of use.</em>
              </h2>
            </Parallax>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-sm text-[13.5px] leading-relaxed text-espresso/70">
              Grouped by the question each layer answers — what the code is written in, where the
              load lands, how it ships, and what holds state.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border-t border-espresso/15 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.05}>
              <div className="group relative h-full border-b border-espresso/15 px-1 py-7 sm:px-5 sm:py-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-caramel transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[1.3rem] leading-tight text-espresso">{group.title}</h3>
                  <span className="font-mono text-[8px] tracking-[0.16em] text-espresso/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink-accent/90">
                  {group.note}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-[10.5px] tracking-[0.02em] text-espresso/70 transition-colors duration-300 group-hover:text-espresso"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ——— Slow marquee, the only place the toolkit repeats ——— */}
      <div
        aria-hidden="true"
        className="mt-14 flex overflow-hidden border-y border-espresso/12 py-3"
      >
        <div className="marquee-track flex shrink-0 items-center gap-8 pr-8">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex shrink-0 items-center gap-8 font-mono text-[9px] uppercase tracking-[0.22em] text-espresso/70"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-caramel/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
