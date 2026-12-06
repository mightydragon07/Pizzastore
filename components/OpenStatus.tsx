"use client";

import { useEffect, useState } from "react";
import { shop } from "@/lib/menu";

/** Live "Open now / Closed" pill, computed from the visitor's clock. */
export default function OpenStatus({ className = "" }: { className?: string }) {
  const [state, setState] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    const compute = () => {
      // Use the shop's local time, wherever the visitor happens to be
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: shop.timeZone,
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      const h = Number(get("hour")) + Number(get("minute")) / 60;
      const today = shop.hours.find((r) => r.dayIdx.includes(day));
      if (today && h >= today.open && h < today.close) {
        const close = today.close > 12 ? `${today.close - 12}pm` : `${today.close}am`;
        setState({ open: true, text: `Open now · until ${close}` });
      } else {
        setState({ open: false, text: "Closed · opens 11am" });
      }
    };
    compute();
    const t = setInterval(compute, 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-[11px] uppercase tracking-[0.25em] text-ink-muted ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          state === null ? "bg-line" : state.open ? "animate-pulseDot bg-basil" : "bg-primary"
        }`}
      />
      {state?.text ?? "Wood-fired · Galle"}
    </span>
  );
}
