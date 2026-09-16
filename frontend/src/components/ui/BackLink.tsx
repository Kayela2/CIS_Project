import clsx from "clsx";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function BackLink({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={clsx(
        "group inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-cis-blue",
        className
      )}
    >
      <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
      {children}
    </Link>
  );
}
