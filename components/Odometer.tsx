"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Rolling-digit counter: each digit is a 0–9 strip that spins into place
 * when scrolled into view, right-most digits settling last.
 */
export default function Odometer({ value, className = "" }: { value: number | string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const chars = String(value).split("");

  return (
    <span ref={ref} className={`inline-flex tabular-nums ${className}`} aria-label={String(value)} role="text">
      {chars.map((ch, i) => {
        const d = DIGITS.indexOf(ch);
        if (d === -1) {
          return (
            <span key={i} aria-hidden>
              {ch}
            </span>
          );
        }
        return (
          <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden leading-none">
            {/* Invisible final digit sizes the column, so a "1" isn't as wide as an "8" */}
            <span className="invisible block h-[1em] leading-none">{ch}</span>
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col items-center"
              initial={{ y: "0%" }}
              animate={{ y: inView ? `-${(d + 10) * 5}%` : "0%" }}
              transition={{ duration: 1.8 + i * 0.25, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            >
              {/* Two full strips so even a 0 gets a full spin */}
              {[...DIGITS, ...DIGITS].map((n, j) => (
                <span key={j} className="block h-[1em] leading-none">
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
