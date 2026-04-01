import Link from "next/link";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProjectCard({ project, className }) {
  return (
    <Link
      href="/portfolio"
      className={cn(
        "group relative block h-80 overflow-hidden rounded-2xl shadow-image card-lift",
        className
      )}
    >
      {/* Image placeholder */}
      <div className="absolute inset-0 flex items-center justify-center img-placeholder">
        <div className="flex flex-col items-center gap-2 text-white/20">
          <Camera className="size-10" aria-hidden />
          <span className="font-body text-xs">Photo coming soon</span>
        </div>
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/20 to-transparent transition-opacity duration-300 group-hover:from-primary-dark/70"
        aria-hidden
      />

      {/* Content at bottom */}
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="font-heading text-xl text-white">{project.title}</h3>
        <p className="mt-1 font-body text-sm text-text-muted-dark">
          {project.location} &middot; {project.category}
        </p>
      </div>
    </Link>
  );
}
