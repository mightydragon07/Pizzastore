"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { unsplash } from "@/lib/menu";

const shots = [
  { id: "1541745537411-b8046dc6d66c", alt: "A slice lifted from a pepperoni pizza with stretching cheese", caption: "The pull", speed: -60, cls: "md:mt-24" },
  { id: "1571407970349-bc81e7e96d47", alt: "Friends reaching for slices of pizza on a wooden board", caption: "The table", speed: 40, cls: "" },
  { id: "1590947132387-155cc02f3212", alt: "Slices of pizza with cherry tomato and mushroom", caption: "The slice", speed: -110, cls: "md:mt-40" },
];

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Staggered parallax only when the shots sit side by side
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <section ref={ref} className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3 md:gap-8">
        {shots.map((s) => (
          <Shot key={s.id} shot={s} progress={scrollYProgress} wide={wide} />
        ))}
      </div>
    </section>
  );
}

function Shot({
  shot,
  progress,
  wide,
}: {
  shot: (typeof shots)[number];
  progress: MotionValue<number>;
  wide: boolean;
}) {
  const k = wide ? shot.speed : 0;
  const y = useTransform(progress, [0, 1], [-k, k]);
  const imgScale = useTransform(progress, [0, 1], [1.25, 1]);

  return (
    <motion.figure style={{ y }} className={shot.cls}>
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, margin: "-80px 0px" }}
        transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
        className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem]"
      >
        <motion.div style={{ scale: imgScale }} className="absolute inset-0">
          <Image src={unsplash(shot.id, 900)} alt={shot.alt} fill sizes="(max-width: 768px) 90vw, 30vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <figcaption className="mt-3 flex justify-between text-xs uppercase tracking-[0.3em] text-ink-muted">
        <span>{shot.caption}</span>
        <span>Orca</span>
      </figcaption>
    </motion.figure>
  );
}
