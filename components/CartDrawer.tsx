"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "./CartProvider";
import { ButtonLink, Button } from "./Button";
import { IconClose, IconMinus, IconPlus } from "./Icons";
import { FREE_DELIVERY_AT, shop, sizes } from "@/lib/menu";

const EASE = [0.76, 0, 0.24, 1] as const;

export default function CartDrawer() {
  const { isOpen, close, lines, subtotal, delivery, total, setQty, clear, count } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setPlaced(false);
      return;
    }
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const remaining = Math.max(0, FREE_DELIVERY_AT - subtotal);
  const progress = Math.min(1, subtotal / FREE_DELIVERY_AT);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            className="absolute inset-0 bg-ink-solid/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={close}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your basket"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-bg shadow-float sm:inset-y-3 sm:right-3 sm:rounded-3xl"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-ink-muted">Your order</p>
                <h2 className="font-display text-3xl leading-tight">
                  Basket <span className="text-ink-muted">({count})</span>
                </h2>
              </div>
              <button
                ref={closeRef}
                onClick={close}
                aria-label="Close basket"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-transform duration-500 ease-out-expo hover:rotate-90 hover:border-ink"
              >
                <IconClose className="h-4 w-4" />
              </button>
            </header>

            {lines.length > 0 && (
              <div className="border-b border-line px-6 py-4">
                <p className="text-sm text-ink-muted">
                  {remaining > 0 ? (
                    <>
                      You&apos;re <span className="font-medium text-ink">${remaining}</span> away from free delivery
                    </>
                  ) : (
                    <span className="font-medium text-basil">Free delivery unlocked</span>
                  )}
                </p>
                <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-bg-soft">
                  <motion.div
                    className="h-full origin-left rounded-full bg-primary"
                    initial={false}
                    animate={{ scaleX: progress }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full flex-col items-center justify-center py-16 text-center"
                >
                  <p className="font-display text-4xl italic">Nothing in the oven yet.</p>
                  <p className="mt-3 max-w-xs text-sm text-ink-muted">
                    Pick a pie, choose a size, and it&apos;ll wait for you here.
                  </p>
                  <ButtonLink href="/menu" label="Browse the menu" className="mt-8" onClick={close} />
                </motion.div>
              ) : (
                <ul className="divide-y divide-line">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.key}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0, paddingTop: 0, paddingBottom: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="flex gap-4 overflow-hidden py-5"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-bg-soft">
                          <Image src={l.pizza.image} alt="" fill sizes="80px" className="object-cover" />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-display text-xl leading-tight">{l.pizza.name}</p>
                              <p className="text-xs text-ink-muted">
                                {sizes.find((s) => s.id === l.size)?.label} · {sizes.find((s) => s.id === l.size)?.inches}
                              </p>
                            </div>
                            <p className="tabular-nums">${l.total}</p>
                          </div>
                          <div className="mt-auto flex items-center gap-1 pt-2">
                            <QtyButton label="Remove one" onClick={() => setQty(l.id, l.size, l.qty - 1)}>
                              <IconMinus className="h-3.5 w-3.5" />
                            </QtyButton>
                            <span className="w-7 text-center text-sm tabular-nums">{l.qty}</span>
                            <QtyButton label="Add one" onClick={() => setQty(l.id, l.size, l.qty + 1)}>
                              <IconPlus className="h-3.5 w-3.5" />
                            </QtyButton>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <footer className="border-t border-line px-6 py-5">
                <dl className="space-y-1.5 text-sm">
                  <Row label="Subtotal" value={`$${subtotal}`} />
                  <Row label="Delivery" value={delivery === 0 ? "Free" : `$${delivery}`} />
                  <div className="flex items-baseline justify-between pt-2">
                    <dt className="font-display text-2xl">Total</dt>
                    <dd className="font-display text-2xl tabular-nums">${total}</dd>
                  </div>
                </dl>

                <AnimatePresence mode="wait" initial={false}>
                  {placed ? (
                    <motion.p
                      key="placed"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-4 rounded-2xl bg-bg-soft p-4 text-sm text-ink-muted"
                    >
                      Online checkout opens soon. To place this order now, call us on{" "}
                      <a href={shop.phoneHref} className="font-medium text-ink underline underline-offset-4">
                        {shop.phone}
                      </a>
                      .
                    </motion.p>
                  ) : (
                    <motion.div key="cta" exit={{ opacity: 0 }} className="mt-4">
                      <Button label="Checkout" className="w-full justify-between" onClick={() => setPlaced(true)} />
                    </motion.div>
                  )}
                </AnimatePresence>
                <button
                  onClick={clear}
                  className="mt-3 w-full text-center text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-primary"
                >
                  Empty the basket
                </button>
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-ink-muted">
      <dt>{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}

function QtyButton({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-bg"
    >
      {children}
    </button>
  );
}
