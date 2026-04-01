import { cn } from "@/lib/utils";

export default function SectionWrapper({ children, className, dark = false, id }) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28",
        dark ? "bg-primary-dark text-text-on-dark" : "bg-background text-text",
        className
      )}
    >
      <div className="mx-auto max-w-content px-6 md:px-8">{children}</div>
    </section>
  );
}
