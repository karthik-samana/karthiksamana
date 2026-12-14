"use client";

import { motion, useReducedMotion } from "motion/react";

const BARS = 72;
const bars = Array.from({ length: BARS }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.47) * 0.6 + Math.sin(i * 1.31) * 0.3 + Math.sin(i * 0.11) * 0.25);
  return Math.round(Math.min(1, 0.12 + v) * 100) / 100;
});

type Cue = { start: number; width: number; text: string };

const lanes: { name: string; cues: Cue[] }[] = [
  {
    name: "Tanglish",
    cues: [
      { start: 3, width: 29, text: "Ee build super ga undi" },
      { start: 35, width: 31, text: "Ee feature chudandi" },
      { start: 70, width: 26, text: "Randi, chuddam" },
    ],
  },
  {
    name: "English",
    cues: [
      { start: 3, width: 29, text: "This build is great" },
      { start: 35, width: 31, text: "Look at this feature" },
      { start: 70, width: 26, text: "Come, let's see" },
    ],
  },
];

export function TanglishArtifact() {
  const reduce = useReducedMotion();

  return (
    <figure className="flex h-full flex-col justify-between gap-8">
      <div
        role="img"
        aria-label="Editor timeline with an audio waveform and two subtitle tracks, Tanglish and English, aligned to the same cues."
        className="relative"
      >
        <div aria-hidden="true" className="tabular flex justify-between text-xs text-fog">
          <span>00:00</span>
          <span>00:05</span>
          <span>00:10</span>
          <span>00:15</span>
        </div>
        <div aria-hidden="true" className="mt-3 flex h-16 items-center gap-[2px]">
          {bars.map((h, i) => (
            <span key={i} className="flex-1 rounded-full bg-fog/50" style={{ height: `${h * 100}%` }} />
          ))}
        </div>
        <div aria-hidden="true" className="mt-4 space-y-2">
          {lanes.map((lane) => (
            <div key={lane.name} className="relative h-9 rounded-sm bg-rule/40">
              {lane.cues.map((cue) => (
                <span
                  key={cue.text}
                  className={`absolute inset-y-1 truncate rounded-[3px] px-2 text-xs leading-7 ${
                    lane.name === "Tanglish" ? "bg-amber text-night" : "bg-sky/20 text-sky"
                  }`}
                  style={{ left: `${cue.start}%`, width: `${cue.width}%` }}
                >
                  {cue.text}
                </span>
              ))}
            </div>
          ))}
        </div>
        <motion.span
          aria-hidden="true"
          className="absolute top-6 bottom-0 w-px bg-ticket"
          initial={{ left: reduce ? "62%" : "0%" }}
          animate={{ left: "62%" }}
          transition={{ duration: reduce ? 0 : 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <figcaption className="flex flex-wrap items-end justify-between gap-4">
        <span className="font-display text-5xl font-bold leading-none text-ticket">
          2 h <span className="text-fog">to</span> 60 s
        </span>
        <span className="max-w-[28ch] text-sm text-fog">Time to caption a dual-language video, before and after.</span>
      </figcaption>
    </figure>
  );
}
