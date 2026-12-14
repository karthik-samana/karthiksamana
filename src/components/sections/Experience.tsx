"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { experience, type Highlight } from "@/content/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function HighlightRow({ item, defaultOpen }: { item: Highlight; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <li className="relative border-b border-rule">
      <span
        aria-hidden="true"
        className={`absolute -left-[calc(var(--rail)+3.5px)] top-8 h-2 w-2 rounded-full border transition-colors duration-300 ${
          open ? "border-amber bg-amber" : "border-fog bg-night"
        }`}
      />
      <h4>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-start gap-x-6 gap-y-1 py-6 text-left"
        >
          <span className="text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug text-ticket transition-colors group-hover:text-amber">
            {item.title}
          </span>
          <span
            aria-hidden="true"
            className="relative mt-1.5 block h-4 w-4 shrink-0 text-fog transition-colors group-hover:text-amber"
          >
            <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
            <span
              className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 ${
                open ? "scale-y-0" : "scale-y-100"
              }`}
            />
          </span>
          <span className="tabular font-display text-lg font-semibold tracking-wide text-amber">{item.figure}</span>
        </button>
      </h4>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-7">
              <p className="max-w-[62ch] text-fog">{item.detail}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools and topics">
                {item.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-rule px-3 py-1 text-sm text-ticket">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Experience() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-route]").forEach((route) => {
          const line = route.querySelector("[data-route-line]");
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: { trigger: route, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
            },
          );
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-route-line]", { scaleY: 1 });
      });
    },
    { scope },
  );

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-rule">
      <div ref={scope} className="shell py-[clamp(5rem,12vw,10rem)]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="experience-title" className="section-title lg:col-span-7">
            Experience
          </h2>
          <p className="max-w-[42ch] text-fog lg:col-span-4 lg:col-start-9">
            Amadeus Labs since February 2024, from intern to owning production cutovers. Open a line to read the
            details.
          </p>
        </div>

        <ol className="mt-16 space-y-20 md:mt-24">
          {experience.map((role) => (
            <li key={role.id} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="tabular text-sm text-fog">
                    <time>{role.start}</time> to <time>{role.end}</time>
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-bold leading-[0.95] text-ticket md:text-5xl">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-ticket">
                    {role.company}, {role.location}
                  </p>
                  <p className="mt-4 max-w-[36ch] text-fog">{role.summary}</p>
                </div>
              </div>

              <div data-route className="relative [--rail:1.5rem] md:[--rail:2.5rem] lg:col-span-8">
                <span aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-rule" />
                <span
                  aria-hidden="true"
                  data-route-line
                  className="absolute left-0 top-0 h-full w-px origin-top bg-amber"
                />
                <ul className="pl-[var(--rail)]">
                  {role.highlights.map((h, i) => (
                    <HighlightRow key={h.title} item={h} defaultOpen={i === 0} />
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
