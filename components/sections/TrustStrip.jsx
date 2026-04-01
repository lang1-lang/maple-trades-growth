import { Clock, CheckCircle, Shield, Star } from "lucide-react";

const stats = [
  { icon: Clock, label: "15+ Years Experience" },
  { icon: CheckCircle, label: "500+ Projects Completed" },
  { icon: Shield, label: "Licensed & Insured" },
  { icon: Star, label: "4.9 Average Rating" },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-border bg-background py-8">
      <div className="mx-auto grid max-w-content grid-cols-2 gap-6 px-6 md:grid-cols-4 md:gap-8 md:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-3">
            <stat.icon
              className="size-5 shrink-0 text-accent"
              aria-hidden
            />
            <span className="font-body text-sm font-semibold text-text">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
