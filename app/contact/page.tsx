import type { Metadata } from "next";
import ContactHero from "@/components/ContactHero";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import OpenStatus from "@/components/OpenStatus";
import Reveal from "@/components/Reveal";
import RollText from "@/components/RollText";
import { shop } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Visit — Orca Pizza",
  description: "Find Orca Pizza on Cross Road, Galle. Opening hours, phone, email and a message form.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section className="px-5 pb-24 md:px-8 md:pb-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <div className="space-y-0 lg:col-span-5">
            <Block n="01" label="Address" delay={0}>
              <p className="font-display text-3xl leading-tight md:text-4xl">
                {shop.street}
                <br />
                {shop.area}
              </p>
              <a
                href={shop.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="group mt-4 inline-block text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                <RollText text="Get directions ↗" />
              </a>
            </Block>

            <Block n="02" label="Hours" delay={100}>
              <OpenStatus />
              <dl className="mt-5 space-y-2">
                {shop.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-6 border-b border-line pb-2 text-lg">
                    <dt>{h.days}</dt>
                    <dd className="text-ink-muted">{h.label}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            <Block n="03" label="Talk to us" delay={200}>
              <a href={shop.phoneHref} className="group block w-fit font-display text-3xl md:text-4xl">
                <RollText text={shop.phone} />
              </a>
              <CopyEmail className="mt-4 text-lg" />
            </Block>
          </div>

          <Reveal delay={150} className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[2rem] border border-line bg-surface p-7 md:p-10">
              <p className="text-[11px] uppercase tracking-[0.35em] text-ink-muted">Send a note</p>
              <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
                Parties, catering, <span className="italic">or just hello.</span>
              </h2>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Block({
  n,
  label,
  children,
  delay,
}: {
  n: string;
  label: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="border-t border-line py-10">
      <p className="mb-5 flex gap-4 text-[11px] uppercase tracking-[0.35em] text-ink-muted">
        <span className="font-mono">{n}</span>
        {label}
      </p>
      {children}
    </Reveal>
  );
}
