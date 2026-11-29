import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "light";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 rounded-full text-[0.95rem] font-semibold tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-bone hover:bg-pine shadow-[0_10px_30px_-12px_rgb(14_27_43/0.55)] hover:shadow-[0_14px_34px_-12px_rgb(30_91_87/0.6)]",
  secondary:
    "border border-ink/15 bg-transparent text-ink hover:border-ink/40 hover:bg-white/60",
  ghost: "text-ink hover:text-pine",
  light: "bg-bone text-ink hover:bg-white",
};

const sizes = {
  md: "h-12 px-6",
  lg: "h-14 px-7 text-base",
  sm: "h-10 px-4.5 text-sm",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  ...rest
}: ButtonLinkProps) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export const buttonClasses = (variant: Variant = "primary", size: keyof typeof sizes = "md") =>
  cn(base, variants[variant], sizes[size]);
