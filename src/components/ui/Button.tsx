import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-center text-base font-semibold transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-px active:translate-y-0 active:scale-[0.98] disabled:translate-y-0 disabled:scale-100 disabled:cursor-wait disabled:opacity-70 disabled:shadow-none";

const variants = {
  primary:
    "bg-lime text-navy-950 shadow-[0_1px_0_rgba(16,30,48,0.06)] hover:bg-lime-700 hover:shadow-[0_10px_22px_-14px_rgba(16,30,48,0.7)]",
  secondary:
    "border border-navy-900 bg-transparent text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-white hover:shadow-[0_10px_22px_-14px_rgba(16,30,48,0.55)]",
  inverse:
    "bg-white text-navy-950 hover:bg-lime-100 hover:shadow-[0_10px_22px_-12px_rgba(16,30,48,0.55)]",
  navy: "bg-navy-950 text-white hover:bg-navy-800 hover:shadow-[0_10px_22px_-14px_rgba(16,30,48,0.65)]",
} as const;

export function buttonClasses(
  variant: keyof typeof variants = "primary",
  className = "",
) {
  return `${base} ${variants[variant]} ${className}`;
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  const classes = buttonClasses(variant, className);
  const external = href.startsWith("http://") || href.startsWith("https://");

  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
