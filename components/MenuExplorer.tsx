"use client";

import Image from "next/image";
import { useState, MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { pizzas, categories, Category, Pizza, SizeId, priceFor, sizes } from "@/lib/menu";
import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";
import SizePicker from "./SizePicker";
import { AddButton, AnimatedPrice } from "./PizzaCard";
import { useSiteReady } from "./Preloader";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function MenuExplorer() {
  const ready = useSiteReady();
  const [active, setActive] = useState<Category | "all">("all");
  const [hovered, setHovered] = useState<Pizza | null>(null);

  // Floating preview that trails the cursor (pointer devices only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.5 });
  const y = useSpring(my, { stiffness: 180, damping: 22, mass: 0.5 });

  const visible = active === "all" ? pizzas : pizzas.filter((p) => p.category === active);

  function onMove(e: MouseEvent) {
    mx.set(e.clientX);
    my.set(e.clientY);
  }

  return (
    <section className="px-5 pb-24 pt-36 md:px-8 md:pb-32 md:pt-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <SplitReveal
            as="h1"
            play={ready}
            className="font-display text-[clamp(4rem,13vw,12rem)] leading-[0.85] tracking-[-0.03em] md:col-span-8"
            lines={[<>The</>, <span key="m" className="italic text-primary">menu.</span>]}
          />
          <Reveal className="md:col-span-4" delay={300}>
            <p className="max-w-sm text-lg leading-relaxed text-ink-muted">
              Every pie starts with 48-hour proofed dough and finishes in our wood oven at 900°F —
              about ninety seconds a bake.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.25em] text-ink-muted">
              {sizes.map((s) => `${s.label} ${s.inches}`).join(" · ")}
            </p>
          </Reveal>
        </div>

        <Reveal delay={150} className="mt-16 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
          <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-1">
            {categories.map((cat) => {
              const on = active === cat.id;
              const n = cat.id === "all" ? pizzas.length : pizzas.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(cat.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm transition-colors duration-300 ${
                    on ? "text-bg" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="menu-filter"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {cat.label}
                    <sup className="ml-1 text-[10px] opacity-60">{n}</sup>
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs uppercase tracking-[0.25em] text-ink-muted">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={visible.length}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                className="inline-block"
              >
                {visible.length}
              </motion.span>
            </AnimatePresence>{" "}
            pies
          </p>
        </Reveal>

        <ul onMouseMove={onMove} onMouseLeave={() => setHovered(null)} className="relative">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((pizza, i) => (
              <motion.li
                key={pizza.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.25 } }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
                onMouseEnter={() => setHovered(pizza)}
              >
                <MenuRow pizza={pizza} index={pizzas.indexOf(pizza)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      {/* Cursor-follow preview */}
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 8 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative -ml-[140px] -mt-[180px] h-[260px] w-[220px] overflow-hidden rounded-3xl shadow-float"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={hovered.id}
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute inset-0"
                >
                  <Image src={hovered.image} alt="" fill sizes="220px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function MenuRow({ pizza, index }: { pizza: Pizza; index: number }) {
  const [size, setSize] = useState<SizeId>("m");

  return (
    <div className="group/row grid grid-cols-[4.5rem_1fr] items-center gap-x-5 gap-y-4 border-b border-line py-7 transition-colors duration-500 md:grid-cols-[3rem_1fr_auto] md:gap-x-8 md:py-9 lg:hover:bg-bg-soft/60">
      <div className="relative h-[4.5rem] w-[4.5rem] overflow-hidden rounded-2xl md:hidden">
        <Image src={pizza.image} alt="" fill sizes="72px" className="object-cover" />
      </div>
      <span className="hidden self-start pt-3 font-mono text-xs text-ink-muted md:block md:pl-2">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-4xl leading-none tracking-tight transition-transform duration-700 ease-out-expo md:text-6xl lg:group-hover/row:translate-x-3">
            {pizza.name}
          </h2>
          {pizza.tag && (
            <span className="rounded-full border border-primary/40 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-primary">
              {pizza.tag}
            </span>
          )}
        </div>
        <p className="mt-2 text-sm text-ink-muted transition-transform delay-75 duration-700 ease-out-expo md:text-base lg:group-hover/row:translate-x-3">
          {pizza.description}
        </p>
      </div>

      <div className="col-span-2 flex items-center gap-3 md:col-span-1 md:pr-2">
        <AnimatedPrice value={priceFor(pizza, size)} className="w-14 text-3xl" />
        <SizePicker id={`row-${pizza.id}`} value={size} onChange={setSize} />
        <AddButton pizza={pizza} size={size} compact />
      </div>
    </div>
  );
}
