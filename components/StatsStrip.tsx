import Odometer from "./Odometer";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";

const stats = [
  { value: 48, unit: "hrs", label: "Cold proof on every dough ball" },
  { value: 900, unit: "°F", label: "Heat at the oven floor" },
  { value: 90, unit: "sec", label: "From peel to plate" },
  { value: 2014, unit: "", label: "The year the first fire was lit" },
];

export default function StatsStrip() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="text-[11px] uppercase tracking-[0.35em] text-ink-muted md:col-span-3">(01) The numbers</p>
          <SplitReveal
            className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-tight md:col-span-9"
            lines={[
              <>The real source</>,
              <>
                of every <span className="italic text-primary">slice.</span>
              </>,
            ]}
          />
        </div>

        <div className="mt-16 grid grid-cols-2 border-t border-line md:mt-24 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 90}
              className={`border-b border-line py-8 pr-4 lg:border-b-0 lg:py-10 ${i % 2 === 1 ? "pl-4 sm:pl-8" : ""} ${
                i > 0 ? "lg:border-l lg:pl-8" : ""
              } ${i % 2 === 1 ? "border-l lg:border-l" : ""}`}
            >
              <p className="flex items-baseline gap-1 font-display text-[clamp(3rem,6vw,5.5rem)] leading-none tracking-tight">
                <Odometer value={s.value} />
                <span className="text-[0.35em] italic text-primary">{s.unit}</span>
              </p>
              <p className="mt-4 max-w-[14rem] text-sm text-ink-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
