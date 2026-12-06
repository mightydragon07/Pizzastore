"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSiteReady } from "./Preloader";
import SplitReveal from "./SplitReveal";
import { unsplash } from "@/lib/menu";

export default function AboutHero() {
  const ready = useSiteReady();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 1]);

  return (
    <section className="px-5 pt-36 md:px-8 md:pt-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <SplitReveal
            as="h1"
            play={ready}
            className="font-display text-[clamp(3.6rem,10vw,9.5rem)] leading-[0.88] tracking-[-0.03em] md:col-span-9"
            lines={[<>One oven,</>, <>one family,</>, <span key="r" className="italic text-primary">one recipe.</span>]}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="max-w-xs text-lg leading-relaxed text-ink-muted md:col-span-3"
          >
            Orca Pizza has been firing Neapolitan-style pies in Galle since 2014 — one pie, one fire at
            a time.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          initial={{ clipPath: "inset(20% 10% 0 10% round 32px)", opacity: 0 }}
          animate={ready ? { clipPath: "inset(0% 0% 0 0% round 32px)", opacity: 1 } : undefined}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
          className="relative mt-16 aspect-[16/10] overflow-hidden rounded-[2rem] md:aspect-[21/9]"
        >
          <motion.div style={{ y, scale }} className="absolute inset-0 -top-[15%] h-[130%]">
            <Image
              src={unsplash("1579751626657-72bc17010498", 2000)}
              alt="A pizza resting in front of the glowing wood-fired oven"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
