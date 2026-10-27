import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
  className?: string;
};

export function Button({
  children,
  href,
  variant = "primary",
  showArrow = false,
  className = "",
}: ButtonProps) {
  const styles = {
    primary:
      "bg-(--lime) text-black hover:bg-(--lime-hover)",
    secondary:
      "bg-white text-black hover:bg-[#eeeeea]",
    ghost:
      "border border-white/20 bg-white/5 text-white hover:bg-white/10",
  };

  const classes = `
    inline-flex h-12 items-center justify-center gap-3
    rounded-full px-6 text-sm font-semibold
    transition-all duration-200
    ${styles[variant]}
    ${className}
  `;

  const content = (
    <>
      {children}

      {showArrow && (
        <ArrowUpRight
          size={17}
          strokeWidth={2}
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button className={classes}>
      {content}
    </button>
  );
}