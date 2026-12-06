"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { unsplash } from "@/lib/menu";
import SplitReveal from "./SplitReveal";
import { ButtonLink } from "./Button";

const steps = [
  {
    n: "01",
    title: "The dough",
    kicker: "48 hours",
    text: "Tipo 00 flour, water, salt and a pinch of yeast — left to cold-proof for two full days until it's light, open and full of flavour.",
    image: unsplash("1594007654729-407eedc4be65", 1200),
    alt: "Hand-stretched pizza base topped with crushed tomato on a wooden board",
  },
  {
    n: "02",
    title: "The fire",
    kicker: "900°F",
    text: "Our oven burns seasoned hardwood. Ninety seconds on the stone gives the crust its puffed edge and leopard-spot char.",
    image: unsplash("1579751626657-72bc17010498", 1200),
    alt: "A pizza resting in front of a glowing wood-fired oven",
  },
  {
    n: "03",
    title: "The finish",
    kicker: "Basil & oil",
    text: "Torn basil, a ribbon of extra-virgin olive oil and straight to your table — never under a heat lamp.",
    image: unsplash("1520201163981-8cc95007dd2a", 1200),
    alt: "A slice being lifted with a long stretch of melted cheese",
  },
];

const EASE = [0.76, 0, 0.24, 1] as const;

export default function StoryScroll() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="text-[11px] uppercase tracking-[0.35em] text-ink-muted md:col-span-3">(02) The craft</p>
          <div className="md:col-span-9">
            <SplitReveal
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-tight"
              lines={[<>Three things,</>, <span key="d" className="italic">done properly.</span>]}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky image stack (desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[2rem] bg-bg-soft">
              {steps.map((s, i) => (
                <motion.div
                  key={s.n}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    clipPath: i <= active ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)",
                    scale: i === active ? 1 : 1.12,
                  }}
                  transition={{ duration: 1.1, ease: EASE }}
                  style={{ zIndex: i }}
                >
                  <Image src={s.image} alt={s.alt} fill sizes="45vw" className="object-cover" />
                </motion.div>
              ))}
              <div className="absolute bottom-5 left-5 z-10 flex gap-1.5">
                {steps.map((s, i) => (
                  <span
                    key={s.n}
                    className={`h-1 rounded-full bg-white transition-all duration-700 ease-out-expo ${
                      i === active ? "w-10 opacity-100" : "w-4 opacity-50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            {steps.map((s, i) => (
              <Step key={s.n} step={s} index={i} active={active === i} onActive={setActive} />
            ))}
            <div className="pt-4">
              <ButtonLink href="/about" label="Read our story" variant="ghost" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
  active,
  onActive,
}: {
  step: (typeof steps)[number];
  index: number;
  active: boolean;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref} className="border-t border-line py-10 lg:flex lg:min-h-[70vh] lg:flex-col lg:justify-center">
      <div className="relative mb-8 aspect-[4/3] overflow-hidden rounded-3xl lg:hidden">
        <Image src={step.image} alt={step.alt} fill sizes="100vw" className="object-cover" />
      </div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-xs text-ink-muted">{step.n}</span>
        <span className="text-[11px] uppercase tracking-[0.3em] text-primary">{step.kicker}</span>
      </div>
      <h3
        className={`mt-4 font-display text-5xl leading-none tracking-tight transition-colors duration-700 md:text-7xl ${
          active ? "text-ink" : "text-ink lg:text-ink/25"
        }`}
      >
        {step.title}
      </h3>
      <p
        className={`mt-6 max-w-md text-lg leading-relaxed transition-colors duration-700 ${
          active ? "text-ink-muted" : "text-ink-muted lg:text-ink-muted/40"
        }`}
      >
        {step.text}
      </p>
    </div>
  );
}
