"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: site.location.timeZone,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums">
      {site.location.label} · <span suppressHydrationWarning>{time ?? "--:--"}</span> WAT
    </span>
  );
}
