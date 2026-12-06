"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import RollText from "./RollText";
import CopyEmail from "./CopyEmail";
import { IconArrowUp } from "./Icons";
import { shop } from "@/lib/menu";

const nav = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Story" },
  { href: "/contact", label: "Visit" },
];

const WORD = "Orca Pizza";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-solid text-on-ink">
      <div className="px-5 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-4xl leading-tight md:text-5xl">
              Hungry? <span className="italic text-primary">Say hello.</span>
            </p>
            <CopyEmail className="mt-6 text-lg text-on-ink/80" />
            <a
              href={shop.phoneHref}
              className="group mt-3 block w-fit text-lg text-on-ink/80 transition-colors hover:text-on-ink"
            >
              <RollText text={shop.phone} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm md:col-span-7 md:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-on-ink/40">Explore</p>
              <ul className="mt-4 space-y-2">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="group text-on-ink/70 transition-colors hover:text-on-ink">
                      <RollText text={n.label} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-on-ink/40">Hours</p>
              <ul className="mt-4 space-y-2 text-on-ink/70">
                {shop.hours.map((h) => (
                  <li key={h.days}>
                    <span className="block text-on-ink">{h.days}</span>
                    {h.label}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-on-ink/40">Find us</p>
              <address className="mt-4 not-italic text-on-ink/70">
                {shop.street}
                <br />
                {shop.area}
              </address>
              <a
                href={shop.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="group mt-3 inline-block text-on-ink underline decoration-on-ink/30 underline-offset-4"
              >
                <RollText text="Get directions" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 flex items-center justify-between border-t border-on-ink/10 py-6 text-xs text-on-ink/50">
          <span>© {new Date().getFullYear()} Orca Pizza. Made with fire in Galle.</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 uppercase tracking-[0.2em] transition-colors hover:text-on-ink"
          >
            <RollText text="Back to top" />
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-on-ink/20 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
              <IconArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
      </div>

      {/* Oversized wordmark, letters rise in on scroll */}
      <p
        aria-hidden
        className="flex select-none justify-center whitespace-nowrap px-2 pb-2 font-display text-[18.5vw] leading-[0.78] tracking-[-0.03em] text-on-ink/[0.09]"
      >
        {Array.from(WORD).map((ch, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
            >
              {ch === " " ? " " : ch}
            </motion.span>
          </span>
        ))}
      </p>
    </footer>
  );
}
