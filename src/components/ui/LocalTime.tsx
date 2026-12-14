"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: profile.timeZone,
});

export function LocalTime({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`tabular ${className}`}>
      Bengaluru{" "}
      <time dateTime={now?.toISOString()} className="text-ticket">
        {now ? formatter.format(now) : "--:--"}
      </time>{" "}
      <abbr title="India Standard Time" className="no-underline">
        IST
      </abbr>
    </span>
  );
}
