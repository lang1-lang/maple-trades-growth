import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Button({
  children,
  href,
  variant = "primary",
  arrow = false,
  className,
  ...props
}) {
  const base = variant === "primary" ? "btn-primary" : "btn-secondary";

  const classes = cn(
    base,
    "inline-flex items-center justify-center gap-2 font-body",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
        {arrow && <ArrowRight className="size-4" aria-hidden />}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
      {arrow && <ArrowRight className="size-4" aria-hidden />}
    </button>
  );
}
