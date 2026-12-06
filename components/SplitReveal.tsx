"use client";

import { motion } from "framer-motion";
import { ElementType, ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Each line slides up out of its own mask. Pass lines as an array; a line can
 * be a string or JSX (for italic/coloured words). Plays on scroll into view,
 * or immediately when `play` is controlled.
 */
export default function SplitReveal({
  lines,
  as: Tag = "h2",
  className = "",
  lineClassName = "",
  delay = 0,
  stagger = 0.09,
  play,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** When provided, animation is driven by this flag instead of viewport. */
  play?: boolean;
}) {
  const controlled = play !== undefined;
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block will-change-transform ${lineClassName}`}
            initial={{ y: "110%", rotate: 2 }}
            {...(controlled
              ? { animate: play ? { y: "0%", rotate: 0 } : { y: "110%", rotate: 2 } }
              : { whileInView: { y: "0%", rotate: 0 }, viewport: { once: true, margin: "-60px 0px" } })}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
