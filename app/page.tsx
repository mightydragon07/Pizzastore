import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import StoryScroll from "@/components/StoryScroll";
import PizzaCard from "@/components/PizzaCard";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import Marquee from "@/components/Marquee";
import Provenance from "@/components/Provenance";
import Gallery from "@/components/Gallery";
import ClosingCTA from "@/components/ClosingCTA";
import { ButtonLink } from "@/components/Button";
import { pizzas } from "@/lib/menu";

export default function HomePage() {
  const featured = pizzas.filter((p) => p.featured);

  return (
    <>
      <Hero />
      <Marquee words={["Wood-fired", "Hand-stretched", "48-hour dough", "Galle"]} baseVelocity={-1.6} />
      <StatsStrip />
      <StoryScroll />

      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <p className="text-[11px] uppercase tracking-[0.35em] text-ink-muted md:col-span-3">(03) The menu</p>
            <SplitReveal
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-tight md:col-span-6"
              lines={[<>Pick a pie,</>, <span key="s" className="italic">pick a size.</span>]}
            />
            <Reveal className="md:col-span-3 md:justify-self-end">
              <ButtonLink href="/menu" label="Full menu" variant="ghost" />
            </Reveal>
          </div>

          <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((pizza, i) => (
              <Reveal key={pizza.id} delay={i * 110}>
                <PizzaCard pizza={pizza} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee />
      <Provenance />
      <Gallery />
      <ClosingCTA />
    </>
  );
}
