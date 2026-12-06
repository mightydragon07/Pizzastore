"use client";

import { useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IconCheck } from "./Icons";
import { Button } from "./Button";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="py-10"
        >
          <motion.span
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 16 }}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-basil text-white"
          >
            <IconCheck className="h-7 w-7" />
          </motion.span>
          <h3 className="mt-6 font-display text-4xl">Message received.</h3>
          <p className="mt-2 text-ink-muted">Thanks for reaching out — we&apos;ll get back to you shortly.</p>
          <button
            onClick={() => setStatus("idle")}
            className="mt-6 text-sm underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Send another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          className="space-y-8"
        >
          <Field id="name" label="Your name" />
          <Field id="email" label="Email address" type="email" />
          <Field id="message" label="What's on your mind?" textarea />

          {status === "error" && (
            <p className="text-sm text-primary" role="alert">
              {errorMsg}
            </p>
          )}

          <Button
            type="submit"
            disabled={status === "submitting"}
            label={status === "submitting" ? "Sending…" : "Send message"}
          />
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({
  id,
  label,
  type = "text",
  textarea,
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
}) {
  const shared =
    "peer block w-full resize-none border-0 border-b border-line bg-transparent px-0 pb-3 pt-6 text-lg text-ink placeholder-transparent focus:border-ink focus:outline-none focus:ring-0 focus-visible:outline-none";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={id} rows={4} required placeholder={label} className={shared} />
      ) : (
        <input id={id} name={id} type={type} required placeholder={label} className={shared} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-0 origin-left text-xs uppercase tracking-[0.2em] text-ink-muted transition-all duration-300 ease-out-expo peer-placeholder-shown:top-6 peer-placeholder-shown:text-lg peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-0 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-ink"
      >
        {label}
      </label>
      <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out-expo peer-focus:scale-x-100" />
    </div>
  );
}
