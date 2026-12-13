import React from "react";
import { profile } from "../../content/data";
import Reveal from "../ui/Reveal";
import SectionMarker from "../ui/SectionMarker";
import Icon from "../ui/Icon";
import Magnetic from "../ui/Magnetic";
import { CoffeeRing } from "../ui/Texture";

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="surface-espresso relative overflow-hidden pt-28 text-crema sm:pt-36 lg:pt-44"
    >
      {/* the paper canvas sinks into the dark close of the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-porcelain to-transparent sm:h-32"
      />
      <CoffeeRing
        className="pointer-events-none absolute -left-24 top-10 h-[340px] w-[340px] text-ember"
        opacity={0.22}
        rotate={-16}
      />

      <div className="relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionMarker index="06" label="Contact" tone="dark" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.35rem,7vw,5.8rem)] leading-[0.9] tracking-[-0.03em]">
              Let's build something
              <br />
              that holds
              <br />
              <em className="text-ember">under load.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col justify-end lg:col-span-4">
            <p className="max-w-sm text-[13.5px] leading-relaxed text-crema/70">
              I'm open to backend, infrastructure and LLM-systems internships or roles where the
              problem is still a diagram on paper. Tell me what you're building.
            </p>
            <p className="mt-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-crema/70">
              Based in {profile.location} · Currently B.Tech EE, NIT Jamshedpur
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <div className="mt-12 flex flex-col gap-6 border-t border-crema/15 pt-8 sm:mt-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-crema/70">Email</span>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="Write to me"
                className="group mt-2 flex items-center gap-3 font-display text-[clamp(1.6rem,4vw,2.9rem)] leading-tight text-crema transition-colors hover:text-ember"
              >
                <span className="link-u">Write to me</span>
                <Icon
                  name="arrow-up-right"
                  size={22}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            <Magnetic>
              <a
                href={`mailto:${profile.email}?subject=Hello%20Vanshika`}
                className="group flex w-full items-center justify-between gap-8 rounded-full bg-crema px-6 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-espresso transition-colors duration-300 hover:bg-ember hover:text-porcelain sm:w-auto"
              >
                Start a conversation
                <Icon
                  name="arrow-up-right"
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 grid grid-cols-1 gap-px border-t border-crema/15 sm:grid-cols-3">
            <a
              href={profile.resume}
              download
              className="group flex items-center justify-between border-b border-crema/15 py-5 pr-4 transition-colors hover:text-crema sm:border-b-0"
            >
              <span className="flex flex-col gap-1">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-crema/70">Document</span>
                <span className="text-[13px] text-crema/80">Résumé · PDF</span>
              </span>
              <Icon
                name="download"
                size={15}
                className="text-crema/70 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-ember"
              />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-b border-crema/15 py-5 pr-4 transition-colors hover:text-crema sm:border-b-0 sm:border-l sm:pl-5"
            >
              <span className="flex flex-col gap-1">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-crema/70">Code</span>
                <span className="text-[13px] text-crema/80">github.com/VanshikaLud04</span>
              </span>
              <Icon
                name="github"
                size={14}
                className="text-crema/70 transition-colors duration-300 group-hover:text-ember"
              />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between py-5 sm:border-l sm:border-crema/15 sm:pl-5"
            >
              <span className="flex flex-col gap-1">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-crema/70">Network</span>
                <span className="text-[13px] text-crema/80">LinkedIn</span>
              </span>
              <Icon
                name="linkedin"
                size={13}
                className="text-crema/70 transition-colors duration-300 group-hover:text-ember"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
