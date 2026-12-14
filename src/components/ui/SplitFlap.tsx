"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const TICK_MS = 55;

type SplitFlapProps = {
  text: string;
  /** Delay before the first cell starts settling, in ms. */
  delay?: number;
  /** Extra settle time per cell, in ms. */
  stagger?: number;
  /** Random flips each cell shows before settling. */
  flips?: number;
  replayOnHover?: boolean;
  className?: string;
  cellClassName?: string;
};

/**
 * Decorative split-flap display. It is aria-hidden; the parent must expose the text accessibly.
 */
export function SplitFlap({
  text,
  delay = 0,
  stagger = 60,
  flips = 6,
  replayOnHover = false,
  className = "",
  cellClassName = "",
}: SplitFlapProps) {
  const target = text.toUpperCase();
  const [chars, setChars] = useState(() => target.split(""));
  const timer = useRef<number | null>(null);
  const reduce = useReducedMotion();

  const run = useCallback(
    (startDelay: number) => {
      if (reduce || timer.current !== null) return;
      const started = performance.now();
      const step = () => {
        const elapsed = performance.now() - started;
        let settled = true;
        const next = target.split("").map((c, i) => {
          if (c === " ") return c;
          const settleAt = startDelay + i * stagger + flips * TICK_MS;
          if (elapsed >= settleAt) return c;
          settled = false;
          return CHARSET[Math.floor(Math.random() * CHARSET.length)];
        });
        setChars(next);
        if (settled && timer.current !== null) {
          window.clearInterval(timer.current);
          timer.current = null;
        }
      };
      timer.current = window.setInterval(step, TICK_MS);
      step();
    },
    [reduce, target, stagger, flips],
  );

  useEffect(() => {
    run(delay);
    return () => {
      if (timer.current !== null) window.clearInterval(timer.current);
      timer.current = null;
    };
  }, [run, delay]);

  return (
    <span
      aria-hidden="true"
      className={`inline-flex gap-[0.06em] ${className}`}
      onPointerEnter={replayOnHover ? () => run(0) : undefined}
    >
      {chars.map((c, i) =>
        target[i] === " " ? (
          <span key={i} className="inline-block w-[0.32em]" />
        ) : (
          <span key={i} className={`flap h-[1.08em] w-[0.7em] ${cellClassName}`}>
            <span key={`${i}-${c}`} className="flap-char" data-flipping="true">
              {c}
            </span>
          </span>
        ),
      )}
    </span>
  );
}
