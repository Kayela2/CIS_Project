import clsx from "clsx";
import type { ReactNode } from "react";

export function Card({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  /** Ajoute l'effet de survol (lift + ombre) pour les cartes cliquables. */
  interactive?: boolean;
}) {
  return (
    <div
      className={clsx(
        "rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200",
        interactive && "hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5",
        className
      )}
    >
      {children}
    </div>
  );
}
