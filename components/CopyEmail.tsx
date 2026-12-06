"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconCheck, IconCopy } from "./Icons";
import { shop } from "@/lib/menu";

/** Click to copy the shop email, with a small confirmation swap. */
export default function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(shop.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${shop.email}`;
    }
  }

  return (
    <button
      onClick={copy}
      className={`group inline-flex items-center gap-3 text-left ${className}`}
      aria-label={`Copy email address ${shop.email}`}
    >
      <span className="underline decoration-[color:color-mix(in_srgb,currentColor_30%,transparent)] underline-offset-[6px] transition-[text-decoration-color] group-hover:decoration-[color:currentColor]">
        {shop.email}
      </span>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[color:color-mix(in_srgb,currentColor_25%,transparent)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "y" : "n"}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {copied ? <IconCheck className="h-4 w-4" /> : <IconCopy className="h-3.5 w-3.5" />}
          </motion.span>
        </AnimatePresence>
      </span>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs uppercase tracking-[0.2em] opacity-60"
            role="status"
          >
            Copied!
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
