import { cn } from "@/lib/utils";

export default function SectionLabel({ children, className }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full bg-primary/10 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-widest text-primary",
        className
      )}
    >
      {children}
    </span>
  );
}
