import Link from "next/link";
import { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
};

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  const styles =
    variant === "primary"
      ? "border-agar-gold bg-agar-gold text-agar-night shadow-glow hover:border-agar-cream hover:bg-agar-cream"
      : "border-agar-cream/35 bg-agar-night/25 text-agar-cream hover:border-agar-gold hover:bg-agar-gold/10";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border px-7 text-sm font-semibold uppercase tracking-[0.18em] transition duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-agar-gold/60 focus:ring-offset-2 focus:ring-offset-agar-night ${styles} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
