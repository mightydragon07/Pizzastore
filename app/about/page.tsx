import type { Metadata } from "next";
import AboutHero from "@/components/AboutHero";
import WordFill from "@/components/WordFill";
import Timeline from "@/components/Timeline";
import Reveal from "@/components/Reveal";
import SplitReveal from "@/components/SplitReveal";
import ClosingCTA from "@/components/ClosingCTA";

export const metadata: Metadata = {
  title: "Our Story — Orca Pizza",
  description:
    "Since 2014: one wood oven, a family recipe and ingredients sourced from Italy. The story of Orca Pizza in Galle.",
};

const values = [
  {
    n: "01",
    title: "Imported where it matters",
    text: "Flour, tomatoes and cheese come straight from Italian producers we know by name.",
  },
  {
    n: "02",
    title: "A real wood fire",
    text: "A 900°F oven gives every base its leopard-spotted char in about ninety seconds.",
  },
  {
    n: "03",
    title: "Family-run",
    text: "One family, one recipe, passed on at every shift since the first fire was lit.",
  },
];

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      <section className="px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12">
          <p className="text-[11px] uppercase tracking-[0.35em] text-ink-muted md:col-span-3">(01) Why we do it</p>
          <WordFill
            className="font-display text-[clamp(2rem,4.2vw,3.8rem)] leading-[1.08] tracking-tight md:col-span-9"
            text="We believe a great pizza needs very little: honest flour, ripe tomatoes, good cheese and a fire hot enough to bring them together in a minute and a half. Everything else is patience."
          />
        </div>
      </section>

      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-12">
            <p className="text-[11px] uppercase tracking-[0.35em] text-ink-muted md:col-span-3">(02) Timeline</p>
            <SplitReveal
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-tight md:col-span-9"
              lines={[<>A decade at the</>, <span key="m" className="italic">mouth of the oven.</span>]}
            />
          </div>
          <div className="mt-20">
            <Timeline />
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-[11px] uppercase tracking-[0.35em] text-ink-muted">(03) What we hold to</p>
          <div className="mt-12 grid border-t border-line md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal
                key={v.n}
                delay={i * 120}
                className={`group border-b border-line py-10 md:border-b-0 md:px-8 md:py-12 ${
                  i > 0 ? "md:border-l" : "md:pl-0"
                }`}
              >
                <span className="font-mono text-xs text-ink-muted">{v.n}</span>
                <h3 className="mt-10 font-display text-4xl leading-tight transition-colors duration-500 group-hover:text-primary">
                  {v.title}
                </h3>
                <p className="mt-4 max-w-xs text-ink-muted">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
