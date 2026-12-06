"use client";

import { motion } from "framer-motion";
import { SizeId, sizes } from "@/lib/menu";

/** S / M / L segmented control with a sliding indicator. */
export default function SizePicker({
  id,
  value,
  onChange,
}: {
  id: string;
  value: SizeId;
  onChange: (s: SizeId) => void;
}) {
  return (
    <div role="radiogroup" aria-label="Size" className="flex h-10 shrink-0 items-center rounded-full border border-line p-1">
      {sizes.map((s) => {
        const on = value === s.id;
        return (
          <button
            key={s.id}
            role="radio"
            aria-checked={on}
            aria-label={`${s.label} ${s.inches}`}
            title={`${s.label} ${s.inches}`}
            onClick={() => onChange(s.id)}
            className={`relative h-8 w-9 rounded-full text-xs font-medium uppercase transition-colors duration-300 ${
              on ? "text-bg" : "text-ink-muted hover:text-ink"
            }`}
          >
            {on && (
              <motion.span
                layoutId={`size-${id}`}
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative">{s.id}</span>
          </button>
        );
      })}
    </div>
  );
}
