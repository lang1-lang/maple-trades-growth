import Link from "next/link";
import {
  Leaf,
  Hammer,
  Flower2,
  Snowflake,
  Droplets,
  Sun,
  ArrowRight,
  Camera,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = { Leaf, Hammer, Flower2, Snowflake, Droplets, Sun };

export default function ServiceCard({ service, className }) {
  const Icon = iconMap[service.icon] ?? Leaf;

  return (
    <Link
      href="/services"
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card card-lift",
        className
      )}
    >
      {/* Image placeholder */}
      <div className="relative flex h-48 items-center justify-center img-placeholder">
        <div className="flex flex-col items-center gap-2 text-white/30">
          <Camera className="size-8" aria-hidden />
          <span className="font-body text-xs">Photo coming soon</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2">
          <Icon className="size-5 text-accent" aria-hidden />
          <h3 className="font-heading text-xl text-text">{service.title}</h3>
        </div>
        <p className="mt-3 font-body text-sm leading-relaxed text-text-secondary">
          {service.shortDesc}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 font-body text-sm font-semibold text-accent">
          Learn more
          <ArrowRight className="arrow-nudge size-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
