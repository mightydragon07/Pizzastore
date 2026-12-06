"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import RollText from "./RollText";
import { useCart } from "./CartProvider";
import { useSiteReady } from "./Preloader";
import { shop } from "@/lib/menu";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Story" },
  { href: "/contact", label: "Visit" },
];

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Navbar() {
  const pathname = usePathname();
  const ready = useSiteReady();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 240 && y > prev && !open);
  });

  // Close the overlay on route change and lock scroll while it is open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: ready && !hidden ? 0 : -100 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: ready && !scrolled ? 0.5 : 0 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4"
      >
        <div
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full pl-5 pr-2 transition-[background-color,box-shadow,border-color] duration-500 ${
            scrolled || open
              ? "border border-line bg-bg/75 shadow-card backdrop-blur-xl"
              : "border border-transparent"
          }`}
        >
          <Link href="/" className="group flex items-baseline gap-2" aria-label="Orca Pizza — home">
            <span className="font-display text-2xl leading-none tracking-tight text-ink">
              <RollText text="Orca" />
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.3em] text-ink-muted sm:inline">
              Pizza · Galle
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${
                        active ? "text-ink" : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-dot"
                          className="h-1.5 w-1.5 rounded-full bg-primary"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <RollText text={link.label} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <BasketButton />
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-xs font-medium uppercase tracking-[0.2em] text-bg md:hidden"
            >
              <span className="relative block h-4 overflow-hidden">
                <motion.span
                  className="flex flex-col"
                  animate={{ y: open ? "-50%" : "0%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <span className="block h-4 leading-4">Menu</span>
                  <span className="block h-4 leading-4">Close</span>
                </motion.span>
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink-solid px-6 pb-8 pt-28 text-on-ink md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {links.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-1 font-display text-6xl leading-tight"
                    >
                      <span className="font-sans text-xs text-on-ink/40">0{i + 1}</span>
                      <span className={pathname === link.href ? "italic text-primary" : ""}>{link.label}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-2 gap-4 border-t border-on-ink/15 pt-6 text-sm text-on-ink/60"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-on-ink/40">Find us</p>
                <p className="mt-2">{shop.street}</p>
                <p>{shop.area}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-on-ink/40">Call</p>
                <a href={shop.phoneHref} className="mt-2 block">
                  {shop.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function BasketButton() {
  const { count, addedTick, open } = useCart();
  return (
    <button
      onClick={open}
      aria-label={`Open basket, ${count} item${count === 1 ? "" : "s"}`}
      className="group relative flex h-10 items-center gap-2 rounded-full border border-line pl-4 pr-1.5 text-sm text-ink transition-colors duration-500 hover:border-ink"
    >
      <span className="hidden sm:inline">
        <RollText text="Basket" />
      </span>
      <span className="sm:hidden">Bag</span>
      <motion.span
        key={addedTick}
        initial={addedTick ? { scale: 1.5 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 14 }}
        className={`flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-xs font-medium tabular-nums transition-colors ${
          count ? "bg-primary text-white" : "bg-bg-soft text-ink-muted"
        }`}
      >
        {count}
      </motion.span>
    </button>
  );
}
