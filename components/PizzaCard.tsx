"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pizza, SizeId, sizes, priceFor } from "@/lib/menu";
import { useCart } from "./CartProvider";
import SizePicker from "./SizePicker";
import RollText from "./RollText";
import { IconCheck, IconPlus } from "./Icons";

export default function PizzaCard({ pizza, index = 0 }: { pizza: Pizza; index?: number }) {
  const [size, setSize] = useState<SizeId>("m");
  const price = priceFor(pizza, size);

  return (
    <article className="group/card flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-bg-soft">
        <Image
          src={pizza.image}
          alt={pizza.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
          className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover/card:scale-[1.08] group-hover/card:rotate-[2deg]"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="rounded-full bg-bg/85 px-3 py-1 font-mono text-[11px] text-ink backdrop-blur">
            {String(index + 1).padStart(2, "0")}
          </span>
          {pizza.tag && (
            <span className="rounded-full bg-primary px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-white">
              {pizza.tag}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-3xl leading-none tracking-tight">{pizza.name}</h3>
          <AnimatedPrice value={price} />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pizza.description}</p>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <SizePicker id={pizza.id} value={size} onChange={setSize} />
          <AddButton pizza={pizza} size={size} />
        </div>
      </div>
    </article>
  );
}

export function AnimatedPrice({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span className={`relative inline-flex overflow-hidden font-display text-2xl tabular-nums ${className}`}>
      <span>$</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function AddButton({ pizza, size, compact }: { pizza: Pizza; size: SizeId; compact?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  const sizeLabel = sizes.find((s) => s.id === size)?.label;

  return (
    <button
      onClick={() => {
        add(pizza.id, size);
        setAdded(true);
      }}
      aria-label={`Add ${sizeLabel} ${pizza.name} to basket`}
      className={`group relative flex h-10 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full text-sm font-medium transition-colors duration-500 ${
        added ? "bg-basil text-white" : "bg-ink text-bg hover:bg-primary hover:text-white"
      } ${compact ? "w-24 flex-none" : ""}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span
            key="added"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-1.5"
          >
            <IconCheck className="h-4 w-4" /> Added
          </motion.span>
        ) : (
          <motion.span
            key="add"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-1.5"
          >
            <IconPlus className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-90" />
            <RollText text="Add" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
