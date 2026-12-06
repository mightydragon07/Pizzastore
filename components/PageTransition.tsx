"use client";

import { motion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";

// The preloader covers the very first paint, so the curtain only runs on
// client-side navigations after that.
let firstMount = true;

const EASE = [0.76, 0, 0.24, 1] as const;

export default function PageTransition({ children }: { children: ReactNode }) {
  // Server renders and the hydrating first client render agree on "first".
  const [isFirst] = useState(() => typeof window === "undefined" || firstMount);
  useEffect(() => {
    firstMount = false;
  }, []);

  return (
    <>
      {!isFirst && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-ink-solid"
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
        >
          <motion.span
            className="font-display text-5xl italic text-on-ink md:text-7xl"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            Orca
          </motion.span>
        </motion.div>
      )}
      <motion.div
        initial={isFirst ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
      >
        {children}
      </motion.div>
    </>
  );
}
