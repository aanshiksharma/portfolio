import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  target?: string;
  variant?: "default";
  className?: string;
};

export function Button({
  children,
  href,
  target,
  variant = "default",
  className,
}: Props) {
  const styles = {
    base: "flex items-center gap-2 px-8 py-4 w-fit rounded-2xl leading-none cursor-pointer active:scale-80 transition ease-out duration-300",
    variant: {
      default: "bg-primary hover:bg-primary/80 text-primary-foreground",
    },
  };

  if (href) {
    if (target)
      return (
        <a
          href={href}
          className={`${styles.base} ${styles.variant[variant]} ${className}`}
        >
          {children}
        </a>
      );
    return (
      <Link
        href={href}
        className={`${styles.base} ${styles.variant[variant]} ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={`${styles.base} ${styles.variant[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
