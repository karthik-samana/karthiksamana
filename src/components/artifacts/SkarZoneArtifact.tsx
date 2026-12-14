"use client";

import { motion, useReducedMotion } from "motion/react";

const steps = [
  "Video goes live on YouTube",
  "WebSub hub pings the site",
  "Bearer-authenticated ingest",
  "Written to LibSQL",
  "Live on Skar Zone",
];

export function SkarZoneArtifact() {
  const reduce = useReducedMotion();
  const transition = { duration: reduce ? 0 : 1.6, ease: [0.65, 0, 0.35, 1] as const };

  return (
    <figure className="flex h-full flex-col justify-between gap-8">
      <div className="relative">
        {/* Track: vertical on small screens, horizontal from sm up */}
        <span aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px bg-rule sm:hidden" />
        <motion.span
          aria-hidden="true"
          className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-amber sm:hidden"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={transition}
        />
        <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-[7px] hidden h-px bg-rule sm:block" />
        <motion.span
          aria-hidden="true"
          className="absolute left-[10%] right-[10%] top-[7px] hidden h-px origin-left bg-amber sm:block"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={transition}
        />

        <ol className="relative grid gap-5 sm:grid-cols-5 sm:gap-2">
          {steps.map((step, i) => (
            <li key={step} className="flex items-start gap-4 sm:flex-col sm:items-center sm:text-center">
              <motion.span
                aria-hidden="true"
                className="mt-0.5 h-[15px] w-[15px] shrink-0 rounded-full border border-amber bg-night sm:mt-0"
                initial={{ backgroundColor: "#0a1628" }}
                animate={{ backgroundColor: "#f5b83d" }}
                transition={{ delay: reduce ? 0 : (i / (steps.length - 1)) * 1.6, duration: 0.2 }}
              />
              <span className="text-sm leading-snug text-ticket sm:mt-4">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <figcaption className="flex flex-wrap items-end justify-between gap-4">
        <span className="font-display text-5xl font-bold leading-none text-ticket">Under 10 s</span>
        <span className="max-w-[28ch] text-sm text-fog">
          From upload to the live site, with no polling and no manual publish.
        </span>
      </figcaption>
    </figure>
  );
}
