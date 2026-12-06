import Link from "next/link";
import { ComponentProps, ReactNode } from "react";
import RollText from "./RollText";
import { IconArrowRight } from "./Icons";

type Variant = "primary" | "ink" | "ghost" | "light";

const base =
  "group relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full py-2 pl-6 pr-2 text-sm font-medium transition-[color,border-color,transform] duration-500 ease-out-expo active:scale-[0.97]";

const variants: Record<Variant, { root: string; fill: string; dot: string }> = {
  primary: {
    root: "bg-primary text-white hover:text-white",
    fill: "bg-primary-dark",
    dot: "bg-white text-primary",
  },
  ink: {
    root: "bg-ink text-bg hover:text-white",
    fill: "bg-primary",
    dot: "bg-bg text-ink",
  },
  ghost: {
    root: "border border-line text-ink hover:text-bg hover:border-ink",
    fill: "bg-ink",
    dot: "bg-ink text-bg group-hover:bg-bg group-hover:text-ink",
  },
  light: {
    root: "border border-on-ink/30 text-on-ink hover:text-ink-solid",
    fill: "bg-on-ink",
    dot: "bg-on-ink text-ink-solid group-hover:bg-ink-solid group-hover:text-on-ink",
  },
};

function Inner({ label, variant, icon }: { label: string; variant: Variant; icon?: ReactNode }) {
  const v = variants[variant];
  return (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-out-expo group-hover:translate-y-0 ${v.fill}`}
      />
      <RollText text={label} />
      <span
        className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full transition-colors duration-500 ${v.dot}`}
      >
        <span className="relative flex h-4 w-4">
          <span className="absolute inset-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-[180%]">
            {icon ?? <IconArrowRight className="h-4 w-4" />}
          </span>
          <span className="absolute inset-0 -translate-x-[180%] transition-transform duration-500 ease-out-expo group-hover:translate-x-0">
            {icon ?? <IconArrowRight className="h-4 w-4" />}
          </span>
        </span>
      </span>
    </>
  );
}

export function ButtonLink({
  href,
  label,
  variant = "primary",
  icon,
  className = "",
  ...rest
}: { href: string; label: string; variant?: Variant; icon?: ReactNode; className?: string } & Omit<
  ComponentProps<typeof Link>,
  "href" | "className"
>) {
  return (
    <Link href={href} className={`${base} ${variants[variant].root} ${className}`} {...rest}>
      <Inner label={label} variant={variant} icon={icon} />
    </Link>
  );
}

export function Button({
  label,
  variant = "primary",
  icon,
  className = "",
  ...rest
}: { label: string; variant?: Variant; icon?: ReactNode; className?: string } & Omit<
  ComponentProps<"button">,
  "className" | "children"
>) {
  return (
    <button className={`${base} ${variants[variant].root} disabled:opacity-60 ${className}`} {...rest}>
      <Inner label={label} variant={variant} icon={icon} />
    </button>
  );
}
