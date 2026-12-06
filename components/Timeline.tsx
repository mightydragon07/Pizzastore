"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const timeline = [
  {
    year: "2014",
    title: "The first oven is lit",
    text: "A single wood oven, a family recipe and a corner kitchen — Orca Pizza opens its doors.",
  },
  {
    year: "2017",
    title: "Italian sourcing begins",
    text: "We start importing San Marzano tomatoes and fior di latte directly from Campania.",
  },
  {
    year: "2019",
    title: "The dough room",
    text: "We move to a 48-hour cold proof, giving every base its signature lightness and char.",
  },
  {
    year: "2026",
    title: "Day and night, fresh from the fire",
    text: "Now serving from late morning through the last embers, with the same care every time.",
  },
];

/** Vertical timeline; the line draws itself as you scroll down it. */
export default function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <ol ref={ref} className="relative ml-2 md:ml-0">
      <span className="absolute left-0 top-0 h-full w-px bg-line md:left-1/2" />
      <motion.span
        style={{ scaleY }}
        className="absolute left-0 top-0 h-full w-px origin-top bg-primary md:left-1/2"
      />
      {timeline.map((item, i) => (
        <li
          key={item.year}
          className={`relative pb-16 pl-10 last:pb-0 md:w-1/2 md:pl-0 ${
            i % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"
          }`}
        >
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className={`absolute top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-bg ${
              i % 2 ? "left-0" : "left-0 md:left-auto md:right-0 md:translate-x-1/2"
            }`}
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px 0px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-display text-6xl italic leading-none text-primary md:text-7xl">{item.year}</span>
            <h3 className="mt-3 font-display text-3xl leading-tight">{item.title}</h3>
            <p className={`mt-2 max-w-sm text-ink-muted ${i % 2 ? "" : "md:ml-auto"}`}>{item.text}</p>
          </motion.div>
        </li>
      ))}
    </ol>
  );
}
