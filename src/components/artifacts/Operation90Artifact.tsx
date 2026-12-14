"use client";

import { motion, useReducedMotion } from "motion/react";

const TOTAL = 90;
const COMPLETED = 41;
const TODAY = 42;
const MOCK_DAYS = new Set([14, 28, 42, 56, 70, 84]);

export function Operation90Artifact() {
  const reduce = useReducedMotion();

  return (
    <figure className="flex h-full flex-col justify-between gap-8">
      <div
        role="img"
        aria-label={`Study plan grid: day ${TODAY} of ${TOTAL}, ${COMPLETED} days completed, mock interviews every two weeks.`}
        className="grid grid-cols-15 gap-[3px] sm:gap-1"
      >
        {Array.from({ length: TOTAL }, (_, i) => {
          const day = i + 1;
          const isDone = day <= COMPLETED;
          const isMock = MOCK_DAYS.has(day);
          const isToday = day === TODAY;
          const intensity = 0.45 + ((day * 37) % 50) / 100;
          return (
            <motion.span
              key={day}
              initial={reduce ? false : { opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: reduce ? 0 : i * 0.007, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={`aspect-square rounded-[2px] ${
                isToday
                  ? "bg-ticket outline-1 outline-offset-1 outline-ticket"
                  : isMock
                    ? "border border-sky bg-sky/15"
                    : isDone
                      ? ""
                      : "bg-rule/60"
              }`}
              style={isDone && !isMock && !isToday ? { backgroundColor: `rgb(245 184 61 / ${intensity})` } : undefined}
            />
          );
        })}
      </div>
      <figcaption className="flex flex-wrap items-end justify-between gap-4">
        <span className="font-display text-5xl font-bold leading-none text-ticket">
          Day {TODAY}
          <span className="text-fog"> / {TOTAL}</span>
        </span>
        <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-fog">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-amber" /> Studied
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] border border-sky bg-sky/15" /> Mock interview
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-rule" /> Planned
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
