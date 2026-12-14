"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects, type ProjectId } from "@/content/site";
import { TiltCard } from "@/components/ui/TiltCard";
import { Operation90Artifact } from "@/components/artifacts/Operation90Artifact";
import { SkarZoneArtifact } from "@/components/artifacts/SkarZoneArtifact";
import { TanglishArtifact } from "@/components/artifacts/TanglishArtifact";

const artifacts: Record<ProjectId, () => React.JSX.Element> = {
  operation90: Operation90Artifact,
  skarzone: SkarZoneArtifact,
  tanglish: TanglishArtifact,
};

export function Projects() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const project = projects[index];
  const Artifact = artifacts[project.id];

  const select = (next: number, focus = false) => {
    const i = (next + projects.length) % projects.length;
    setIndex(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => select(index + 1, true),
      ArrowRight: () => select(index + 1, true),
      ArrowUp: () => select(index - 1, true),
      ArrowLeft: () => select(index - 1, true),
      Home: () => select(0, true),
      End: () => select(projects.length - 1, true),
    };
    const action = keys[e.key];
    if (action) {
      e.preventDefault();
      action();
    }
  };

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-rule">
      <div className="shell py-[clamp(5rem,12vw,10rem)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="projects-title" className="section-title lg:col-span-7">
            Projects
          </h2>
          <p className="max-w-[42ch] text-fog lg:col-span-4 lg:col-start-9">
            Three things I built outside work. Choose one to see what it does and how it is put together.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <div
            role="tablist"
            aria-label="Projects"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex flex-col lg:col-span-5"
          >
            {projects.map((p, i) => {
              const selected = i === index;
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${p.id}`}
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${p.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className="group relative cursor-pointer border-t border-rule py-5 text-left last:border-b md:py-7"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-px bg-amber transition-[width] duration-500 ease-out ${
                      selected ? "w-full" : "w-0"
                    }`}
                  />
                  <span
                    className={`block font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[0.9] transition-colors duration-300 ${
                      selected ? "text-ticket" : "text-fog/60 group-hover:text-fog"
                    }`}
                  >
                    {p.name}
                  </span>
                  <span className={`mt-2 block text-sm ${selected ? "text-amber" : "text-fog"}`}>{p.kind}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.id}
                role="tabpanel"
                id={`panel-${project.id}`}
                aria-labelledby={`tab-${project.id}`}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="rounded-lg">
                  <div className="grid min-h-[21rem] rounded-lg border border-rule bg-deck p-6 sm:p-8">
                    <Artifact />
                  </div>
                </TiltCard>

                <div className="mt-8 grid gap-8 md:grid-cols-7">
                  <div className="md:col-span-4">
                    <p className="text-sm text-fog">
                      {project.period}, <span className="text-ticket">{project.status}</span>
                    </p>
                    <p className="mt-3 text-lg leading-relaxed text-ticket">{project.summary}</p>
                    <ul className="mt-5 space-y-2 text-fog">
                      {project.highlights.map((h) => (
                        <li key={h} className="grid grid-cols-[1rem_1fr] gap-2">
                          <span aria-hidden="true" className="mt-[0.7em] h-px w-2.5 bg-amber" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="text-sm text-fog">Built with</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <li key={s} className="rounded-full border border-rule px-3 py-1 text-sm text-ticket">
                          {s}
                        </li>
                      ))}
                    </ul>
                    {project.link ? (
                      <a
                        href={project.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-6 inline-flex min-h-11 items-center gap-2 text-ticket underline decoration-rule underline-offset-4 transition-colors hover:decoration-amber"
                      >
                        {project.link.label}
                        <span className="sr-only"> for {project.name} (opens in a new tab)</span>
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M3.5 2.5h6v6M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.3" />
                        </svg>
                      </a>
                    ) : (
                      <p className="mt-6 text-sm text-fog">Not public yet. Happy to walk through it on a call.</p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
