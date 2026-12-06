"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { AnimatePresence, motion, animate } from "framer-motion";

const ReadyContext = createContext(false);

/** True once the preloader has lifted — entrance animations wait on this. */
export function useSiteReady() {
  return useContext(ReadyContext);
}

const EASE = [0.76, 0, 0.24, 1] as const;

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(100);
      setDone(true);
      return;
    }
    const controls = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(() => setDone(true), 180),
    });
    return () => controls.stop();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = done ? "" : "hidden";
  }, [done]);

  return (
    <ReadyContext.Provider value={done}>
      {children}
      <AnimatePresence>
        {!done && (
          <motion.div
            key="preloader"
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink-solid px-6 py-8 text-on-ink md:px-12 md:py-10"
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            initial={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <noscript>
              <style>{`[role=status]{display:none!important}`}</style>
            </noscript>
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-on-ink/60">
              <span>Orca Pizza</span>
              <span>Galle · Since 2014</span>
            </div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[14vw] leading-[0.9] tracking-tight md:text-[9vw]"
              >
                Firing the <span className="italic text-primary">oven</span>
              </motion.p>
            </div>

            <div className="flex items-end justify-between gap-6">
              <div className="h-px flex-1 bg-on-ink/15">
                <div
                  className="h-px origin-left bg-primary"
                  style={{ transform: `scaleX(${count / 100})` }}
                />
              </div>
              <span className="font-display text-6xl tabular-nums leading-none md:text-8xl">
                {count}
                <span className="text-2xl text-on-ink/50 md:text-3xl">%</span>
              </span>
              <span className="sr-only">{count} percent loaded</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ReadyContext.Provider>
  );
}
