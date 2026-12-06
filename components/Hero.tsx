"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useSiteReady } from "./Preloader";
import SplitReveal from "./SplitReveal";
import { ButtonLink } from "./Button";
import OpenStatus from "./OpenStatus";
import { unsplash } from "@/lib/menu";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ready = useSiteReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const rotate = useTransform(smooth, [0, 1], [0, 75]);
  const imgY = useTransform(smooth, [0, 1], [0, 140]);
  const textY = useTransform(smooth, [0, 1], [0, -90]);
  const fade = useTransform(smooth, [0, 0.7], [1, 0]);
  const chipY1 = useTransform(smooth, [0, 1], [0, -160]);
  const chipY2 = useTransform(smooth, [0, 1], [0, 80]);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={ref} className="relative overflow-hidden px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <motion.div style={{ y: textY, opacity: fade }} className="lg:col-span-7">
          <motion.div {...fadeUp(0.1)}>
            <OpenStatus />
          </motion.div>

          <SplitReveal
            as="h1"
            play={ready}
            delay={0.15}
            className="mt-6 font-display text-[clamp(3.4rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.02em] text-ink"
            lines={[
              "Fire, flour",
              <>& forty-eight</>,
              <span key="h" className="italic text-primary">
                hours.
              </span>,
            ]}
          />

          <motion.ul {...fadeUp(0.55)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
            {["48-hour cold-proofed dough", "900°F wood oven", "Italian-sourced ingredients"].map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </motion.ul>

          <motion.p {...fadeUp(0.65)} className="mt-6 max-w-md text-balance text-lg leading-relaxed text-ink-muted">
            Hand-stretched Neapolitan-style pizza, blistered in ninety seconds and served hot in the
            heart of Galle.
          </motion.p>

          <motion.div {...fadeUp(0.75)} className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="/menu" label="Explore the menu" />
            <ButtonLink href="/contact" label="Find the shop" variant="ghost" />
          </motion.div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5">
          <motion.div
            style={{ y: imgY }}
            initial={{ opacity: 0, scale: 0.7, rotate: -80 }}
            animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
            className="relative aspect-square"
          >
            <motion.div
              style={{ rotate }}
              className="absolute inset-0 overflow-hidden rounded-full shadow-float ring-1 ring-line"
            >
              <Image
                src={unsplash("1595854341625-f33ee10dbf94", 1100)}
                alt="A Margherita pizza with fresh basil, fior di latte and San Marzano tomato"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 520px"
                className="scale-[1.15] object-cover"
              />
            </motion.div>

            {/* Spinning stamp */}
            <div className="absolute -left-4 -top-4 h-28 w-28 md:-left-8 md:-top-6 md:h-36 md:w-36">
              <div className="absolute inset-3 rounded-full bg-primary shadow-warm" />
              <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slower text-white" aria-hidden>
                <defs>
                  <path id="stamp-circle" d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0" />
                </defs>
                <text className="fill-current text-[15px] uppercase">
                  <textPath href="#stamp-circle" textLength="432" lengthAdjust="spacing">
                    Wood-fired · Hand-stretched ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-display text-2xl italic text-white md:text-3xl">
                ’14
              </span>
            </div>
          </motion.div>

          <motion.div
            style={{ y: chipY1 }}
            initial={{ opacity: 0, x: 30 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            className="absolute -right-2 top-[18%] md:-right-6"
          >
            <Chip title="San Marzano DOP" sub="Campania, Italy" />
          </motion.div>
          <motion.div
            style={{ y: chipY2 }}
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: 1.05 }}
            className="absolute -left-2 bottom-[10%] md:-left-10"
          >
            <Chip title="90 seconds" sub="at 900°F" accent />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.3, duration: 1 }}
        className="mx-auto mt-16 hidden max-w-7xl items-center gap-4 text-[10px] uppercase tracking-[0.35em] text-ink-muted md:flex"
      >
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-0 animate-scrollLine bg-ink" />
        </span>
        Scroll to explore
      </motion.div>
    </section>
  );
}

function Chip({ title, sub, accent }: { title: string; sub: string; accent?: boolean }) {
  return (
    <div className="animate-floatSoft rounded-2xl border border-line bg-surface/85 px-4 py-3 shadow-card backdrop-blur-md">
      <p className="flex items-center gap-2 text-sm font-medium text-ink">
        <span className={`h-2 w-2 rounded-full ${accent ? "bg-accent" : "bg-basil"}`} />
        {title}
      </p>
      <p className="pl-4 text-xs text-ink-muted">{sub}</p>
    </div>
  );
}
