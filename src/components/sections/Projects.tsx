import React, { useState } from "react";
import { projects } from "../../content/data";
import type { Project } from "../../content/data";
import Reveal from "../ui/Reveal";
import SectionMarker from "../ui/SectionMarker";
import Icon from "../ui/Icon";
import Magnetic from "../ui/Magnetic";
import { CoffeeRing } from "../ui/Texture";
import ProjectCaseStudy from "../projects/ProjectCaseStudy";
import Parallax from "../ui/Parallax";

const ProjectBlock: React.FC<{
  project: Project;
  flipped: boolean;
  onOpen: (project: Project) => void;
}> = ({ project, flipped, onOpen }) => {
  const stages = project.diagram === "cost-guard"
    ? ["Request", "Reserve", "Provider", "Persist"]
    : project.diagram === "ragbench"
      ? ["Config", "Search", "Evaluate", "Pareto"]
      : project.diagram === "focus-lock"
        ? ["Capture", "Gate", "Detect", "Respond"]
        : ["Input 64", "ReLU 16", "Softmax 10", "SGD"];

  return (
    <article
      className="group/p relative border-t border-espresso/12 pt-10 first:border-t-0 first:pt-0 sm:pt-14"
      aria-labelledby={`${project.slug}-title`}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* ——— Editorial column ——— */}
        <div className={`lg:col-span-6 xl:col-span-5 ${flipped ? "lg:order-2 lg:col-start-7" : ""}`}>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.24em] text-ink-accent">{project.index}</span>
            <span className="h-px w-6 bg-caramel/50" aria-hidden="true" />
            <span className="eyebrow text-coffee/85">{project.kicker}</span>
          </div>

          <h3
            id={`${project.slug}-title`}
            className="mt-4 origin-left font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-[0.92] tracking-[-0.02em] text-espresso transition-transform duration-500 motion-safe:group-hover/p:scale-[1.02]"
          >
            {project.name}
          </h3>

          <p className="mt-3 max-w-md font-display text-[clamp(1.15rem,2vw,1.5rem)] italic leading-snug text-coffee">
            {project.tagline}
          </p>

          <p className="mt-5 max-w-md text-[14px] leading-relaxed text-espresso/70">{project.problem}</p>

          <dl className="mt-7 flex flex-col gap-2.5 border-y border-espresso/12 py-4 sm:grid sm:grid-cols-3 sm:gap-3">
            {project.metrics.slice(0, 3).map((metric) => (
              <div key={metric.label} className="flex items-baseline justify-between gap-4 sm:block">
                <dt className="font-mono text-[8px] uppercase leading-tight tracking-[0.14em] text-espresso/70">
                  {metric.label}
                </dt>
                <dd className="shrink-0 font-display text-[clamp(1rem,1.9vw,1.4rem)] leading-none text-espresso sm:mt-1.5">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-espresso/15 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-espresso/70"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Magnetic>
              <button
                type="button"
                onClick={() => onOpen(project)}
                data-cursor="Open case study"
                aria-haspopup="dialog"
                className="group flex items-center gap-3 rounded-full bg-espresso px-5 py-3 font-mono text-[9.5px] uppercase tracking-[0.18em] text-porcelain transition-[transform,background-color] duration-300 hover:bg-coffee motion-safe:group-hover/p:translate-x-1"
              >
                Read case study
                <Icon
                  name="arrow-up-right"
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </Magnetic>
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-espresso/70 transition-colors hover:text-espresso"
            >
              <Icon name="github" size={13} />
              <span className="link-u">Source</span>
            </a>
          </div>
        </div>

        {/* ——— The system in four stages, drawn as a signal path ——— */}
        <div className={`lg:col-span-6 xl:col-span-7 ${flipped ? "lg:order-1 lg:col-start-1" : ""}`}>
          <div className="relative overflow-hidden rounded-sm bg-espresso p-5 text-crema shadow-[0_30px_60px_-45px_rgba(33,22,18,0.9)] sm:p-7">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border border-crema/10"
            />

            <div className="flex items-center justify-between gap-4">
              <span className="eyebrow text-crema/70">System flow</span>
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-crema/70">
                {project.stack[0]}
              </span>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-start">
              {stages.map((stage, index) => (
                <React.Fragment key={stage}>
                  <div className="flex flex-1 items-center gap-3 sm:flex-col sm:gap-2 sm:text-center">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-crema/30 font-mono text-[9px] text-ember">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-crema/85">
                      {stage}
                    </span>
                  </div>
                  {index < stages.length - 1 && (
                    <span aria-hidden="true" className="relative ml-4 h-6 w-px bg-crema/20 sm:hidden">
                      <span className="animate-flow-y absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-caramel motion-safe:group-hover/p:[animation-duration:1.3s]" />
                    </span>
                  )}
                  {index < stages.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="relative mt-4 hidden h-px flex-1 bg-crema/20 sm:block"
                    >
                      <span className="animate-flow absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-caramel motion-safe:group-hover/p:[animation-duration:1.3s]" />
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-crema/15 pt-4">
              <span className="font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-crema/70">
                {project.stack.join(" · ")}
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ember">
                {project.metrics[0]?.value} {project.metrics[0]?.label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects: React.FC = () => {
  const [open, setOpen] = useState<Project | null>(null);
  const featured = projects.filter((project) => project.featured);
  const note = projects.find((project) => !project.featured);

  return (
    <section id="projects" className="relative pb-10 pt-20 sm:pb-12 sm:pt-28 lg:pb-14 lg:pt-32">
      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionMarker index="02" label="Selected work" />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <Parallax distance={20}>
              <h2 className="font-display text-[clamp(2.6rem,6.4vw,5.2rem)] leading-[0.9] tracking-[-0.025em] text-espresso">
                Systems built to
                <br />
                <em className="text-coffee">survive the load.</em>
              </h2>
            </Parallax>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-sm text-[14px] leading-relaxed text-espresso/65">
              Each project below is presented with the problem it answers, the part I actually
              built and the measurement that justified it. Open a case study for the full system
              flow.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14 flex flex-col gap-14 sm:mt-20 sm:gap-20">
          {featured.map((project, index) => (
            <ProjectBlock
              key={project.slug}
              project={project}
              flipped={index % 2 === 1}
              onOpen={setOpen}
            />
          ))}
        </div>

        {/* ——— Field note: the smallest project, treated as a notebook entry ——— */}
        {note && (
          <Reveal className="mt-16 sm:mt-24">
            <div className="relative overflow-hidden rounded-sm bg-espresso px-5 py-9 text-crema sm:px-9 sm:py-11">
              <CoffeeRing
                className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 text-caramel"
                opacity={0.3}
                rotate={-8}
              />
              <div className="relative grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-ember">{note.index}</span>
                    <span className="h-px w-6 bg-caramel/50" aria-hidden="true" />
                    <span className="eyebrow text-crema/70">{note.kicker}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[clamp(1.9rem,4vw,2.9rem)] leading-tight text-crema">
                    {note.name}
                  </h3>
                  <p className="mt-2 max-w-lg font-display text-[1.05rem] italic leading-snug text-crema/70">
                    {note.tagline}
                  </p>
                  <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-crema/70">{note.problem}</p>
                </div>
                <div className="lg:col-span-5">
                  <dl className="grid grid-cols-2 gap-4 border-l border-crema/20 pl-5">
                    {note.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="font-mono text-[8px] uppercase leading-tight tracking-[0.14em] text-crema/70">
                          {metric.label}
                        </dt>
                        <dd className="mt-1.5 font-display text-[1.35rem] leading-none text-crema">{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap items-center gap-4 pl-5">
                    <button
                      type="button"
                      onClick={() => setOpen(note)}
                      aria-haspopup="dialog"
                      className="group flex items-center gap-2.5 rounded-full border border-crema/30 px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-crema transition-colors hover:border-ember hover:bg-ember hover:text-espresso"
                    >
                      Read the note
                      <Icon name="arrow-up-right" size={12} />
                    </button>
                    <a
                      href={note.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-crema/70 transition-colors hover:text-crema"
                    >
                      <Icon name="github" size={12} />
                      <span className="link-u">Source</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

      </div>

      <ProjectCaseStudy project={open} onClose={() => setOpen(null)} />
    </section>
  );
};

export default Projects;
