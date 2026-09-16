import clsx from "clsx";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  to?: string;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-cis-accent text-cis-blue shadow-md shadow-cis-accent/30 hover:shadow-lg hover:shadow-cis-accent/40",
  secondary: "bg-cis-blue text-white shadow-md shadow-cis-blue/30 hover:shadow-lg hover:shadow-cis-blue/40",
  ghost: "border border-cis-blue text-cis-blue hover:bg-cis-blueLight",
};

export function Button({ to, href, variant = "primary", children, className, onClick, type = "button" }: ButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold",
    "transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
    variantClasses[variant],
    className
  );

  // `href` : lien externe (ouvre dans le même onglet, hors app) — `to` : route interne (React Router).
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
