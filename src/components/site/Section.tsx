import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "white" | "light" | "dark";

const toneClass: Record<Tone, string> = {
  white: "bg-white text-brand-ink",
  light: "bg-brand-bg text-brand-ink",
  dark: "bg-brand-ink text-white",
};

export function Section({
  id,
  tone = "white",
  children,
  className,
}: {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("px-5 py-12 md:px-20 md:py-24", toneClass[tone], className)}
    >
      <div className="mx-auto w-full max-w-[1120px]">{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "white",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={cn(
        "text-[13px] font-semibold uppercase tracking-[0.08em]",
        tone === "dark" ? "text-brand-green" : "text-brand-deep"
      )}
    >
      {children}
    </span>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-[30px] font-bold leading-[1.15] md:text-[38px]",
        className
      )}
    >
      {children}
    </h2>
  );
}
