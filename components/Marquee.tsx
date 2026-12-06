"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";

/**
 * Oversized scrolling type. Drifts on its own and speeds up / reverses with
 * the visitor's scroll velocity.
 */
export default function Marquee({
  words = ["Keep slicing", "Fresh from the fire", "Made in Galle"],
  baseVelocity = -2.2,
}: {
  words?: string[];
  baseVelocity?: number;
}) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = (
    <>
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className={i % 2 ? "italic text-primary" : ""}>{w}</span>
          <Star />
        </span>
      ))}
    </>
  );

  return (
    <section aria-label={words.join(", ")} className="overflow-hidden border-y border-line py-8 md:py-12">
      <motion.div
        aria-hidden
        style={{ x }}
        className="flex w-max whitespace-nowrap font-display text-[clamp(3.5rem,11vw,10rem)] leading-none tracking-tight"
      >
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </section>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 40 40" className="mx-[0.35em] h-[0.4em] w-[0.4em] text-accent" aria-hidden>
      <path
        fill="currentColor"
        d="M20 0c1.6 10.6 8.8 17.8 20 20-11.2 2.2-18.4 9.4-20 20-1.6-10.6-8.8-17.8-20-20C11.2 17.8 18.4 10.6 20 0Z"
      />
    </svg>
  );
}
