import clsx from "clsx";
import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success";
}) {
  const toneClasses = {
    neutral: "bg-slate-100 text-slate-700",
    accent: "bg-cis-accent/20 text-cis-blue",
    success: "bg-emerald-100 text-emerald-700",
  }[tone];

  return (
    <span className={clsx("inline-block rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wide", toneClasses)}>
      {children}
    </span>
  );
}
