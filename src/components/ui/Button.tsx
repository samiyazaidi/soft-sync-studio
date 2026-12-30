import type { ReactNode } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { phoneHref } from "../../data/links";

export const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-5 py-3 text-[12px] font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";

export function Button({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      className={`${buttonClass} ${light ? "bg-primary text-dark-primary hover:bg-accent-soft" : "bg-dark-primary text-on-dark hover:bg-dark-secondary"}`}
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}

/** Secondary outline button. Used for in-page links like "Our services". */
export function OutlineButton({
  href,
  children,
  compact = false,
}: {
  href: string;
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <a
      href={href}
      className={`${buttonClass} ${compact ? "min-h-10 px-3 py-2 text-[11px] sm:px-4" : ""} border border-accent/50 bg-surface text-dark-primary hover:bg-secondary`}
    >
      {children}
    </a>
  );
}

/**
 * Opens the visitor's phone dialer. The number is never shown on the page;
 * on desktop the browser hands the tel: link to any installed calling app.
 */
export function CallButton({
  compact = false,
  light = false,
  label = "Call us",
}: {
  compact?: boolean;
  light?: boolean;
  label?: string;
}) {
  const classes = `${buttonClass} ${compact ? "min-h-10 px-3 py-2 text-[11px] sm:px-4" : ""} ${light ? "border border-on-dark/35 text-on-dark hover:bg-on-dark/10 focus-visible:outline-on-dark" : "border border-accent/50 bg-surface text-dark-primary hover:bg-secondary"}`;

  return (
    <a href={phoneHref} className={classes} aria-label={label}>
      <span className={compact ? "hidden whitespace-nowrap sm:inline" : "whitespace-nowrap"}>{label}</span>
      <Phone size={14} aria-hidden="true" />
    </a>
  );
}
