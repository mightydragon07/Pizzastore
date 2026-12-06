"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { IconMoon, IconSun } from "./Icons";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isNight = theme === "night";

  return (
    <button
      onClick={toggleTheme}
      aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
      title={isNight ? "Day mode" : "Night mode"}
      className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-line text-ink transition-colors duration-500 hover:border-ink ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isNight ? "moon" : "sun"}
          initial={{ y: 18, opacity: 0, rotate: -60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -18, opacity: 0, rotate: 60 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex"
        >
          {isNight ? <IconMoon className="h-4 w-4" /> : <IconSun className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
