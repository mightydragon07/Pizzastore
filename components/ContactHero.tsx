"use client";

import { useSiteReady } from "./Preloader";
import SplitReveal from "./SplitReveal";

export default function ContactHero() {
  const ready = useSiteReady();
  return (
    <section className="px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44">
      <div className="mx-auto max-w-7xl">
        <SplitReveal
          as="h1"
          play={ready}
          className="font-display text-[clamp(3.8rem,12vw,11rem)] leading-[0.86] tracking-[-0.03em]"
          lines={[<>Come say</>, <span key="h" className="italic text-primary">hello.</span>]}
        />
      </div>
    </section>
  );
}
