import SplitReveal from "./SplitReveal";

const items = [
  { name: "San Marzano DOP tomatoes", from: "Campania, Italy", note: "Sweet, low-acid, crushed by hand" },
  { name: "Fior di latte", from: "Agerola, Italy", note: "Cow's-milk mozzarella, delivered weekly" },
  { name: "Tipo 00 flour", from: "Naples, Italy", note: "Finely milled for a soft, open crumb" },
  { name: "Extra-virgin olive oil", from: "Puglia, Italy", note: "Cold-pressed, finished on every pie" },
  { name: "Fresh basil", from: "Southern Province", note: "Picked the morning it's used" },
  { name: "Nduja", from: "Calabria, Italy", note: "Spreadable, fiery pork salumi" },
  { name: "Seasoned hardwood", from: "Local", note: "Burns hot and clean for the oven" },
];

/** Two counter-scrolling rows of ingredient cards. Pauses on hover. */
export default function Provenance() {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half + 1), items.slice(half - 1)];

  return (
    <section className="py-24 md:py-32">
      <div className="px-5 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12">
          <p className="text-[11px] uppercase tracking-[0.35em] text-ink-muted md:col-span-3">(04) The larder</p>
          <SplitReveal
            className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] tracking-tight md:col-span-9"
            lines={[<>Good pizza is mostly</>, <span key="s" className="italic">good shopping.</span>]}
          />
        </div>
      </div>

      <div className="mt-16 space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="group/row flex overflow-hidden">
            <ul
              className={`flex w-max shrink-0 gap-4 pr-4 group-hover/row:[animation-play-state:paused] motion-reduce:animate-none ${
                r === 0 ? "animate-marquee" : "animate-marquee-reverse"
              }`}
            >
              {[...row, ...row].map((it, i) => (
                <li
                  key={i}
                  aria-hidden={i >= row.length}
                  className="w-[300px] shrink-0 rounded-3xl border border-line bg-surface p-6 transition-colors duration-500 hover:border-ink md:w-[360px]"
                >
                  <p className="text-[11px] uppercase tracking-[0.3em] text-primary">{it.from}</p>
                  <p className="mt-6 font-display text-3xl leading-tight">{it.name}</p>
                  <p className="mt-2 text-sm text-ink-muted">{it.note}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
