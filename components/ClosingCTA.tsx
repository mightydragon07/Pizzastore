"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { unsplash } from "@/lib/menu";
import SplitReveal from "./SplitReveal";
import { ButtonLink } from "./Button";

/** Dark full-bleed closer: the card grows to the edges as it scrolls in. */
export default function ClosingCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const clipPath = useTransform(scrollYProgress, (p) => {
    const k = 1 - Math.min(1, Math.max(0, p));
    return `inset(0 ${(4 * k).toFixed(2)}% round ${(48 * k).toFixed(1)}px)`;
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  return (
    <section ref={ref} className="py-16 md:py-24">
      <motion.div style={{ clipPath }} className="relative overflow-hidden bg-ink-solid text-on-ink">
        <motion.div style={{ y: imgY }} className="absolute inset-0 -top-[12%] h-[124%] opacity-40">
          <Image src={unsplash("1579751626657-72bc17010498", 1800)} alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-solid via-ink-solid/70 to-ink-solid/30" />

        <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-end px-8 py-20 md:px-12 md:py-28">
          <p className="text-[11px] uppercase tracking-[0.35em] text-on-ink/60">(05) Order</p>
          <SplitReveal
            className="mt-6 font-display text-[clamp(3.4rem,10vw,9rem)] leading-[0.92] tracking-tight"
            lines={[<>The box of</>, <span key="h" className="italic text-primary">happiness.</span>]}
          />
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-lg text-on-ink/70">
              Pick up in under twenty minutes, or have it delivered hot across Galle. Free delivery on
              orders over $40.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/menu" label="Start an order" />
              <ButtonLink href="/contact" label="Visit us" variant="light" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
