"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type CopyState = "idle" | "copied" | "failed";

export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const reset = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (reset.current !== null) window.clearTimeout(reset.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    if (reset.current !== null) window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setState("idle"), 2400);
  };

  const label =
    state === "copied" ? "Email copied" : state === "failed" ? "Copy failed, select the address instead" : "Copy email";

  return (
    <button
      type="button"
      onClick={copy}
      className={`relative inline-flex min-h-11 items-center gap-2 rounded-full border border-rule px-5 text-sm text-ticket transition-colors hover:border-amber hover:text-amber cursor-pointer ${className}`}
    >
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
        {state === "copied" ? (
          <path
            d="M3 8.5l3 3 7-7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <rect x="5" y="5" width="8.5" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
            <path
              d="M10.5 3.5v-.25A.75.75 0 009.75 2.5h-6.5a.75.75 0 00-.75.75v6.5c0 .41.34.75.75.75H3.5"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </>
        )}
      </svg>
      <span aria-live="polite" className="relative block overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={state}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            {label}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
