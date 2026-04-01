import { Star } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <div className="flex flex-col rounded-2xl bg-white p-8 shadow-card card-lift">
      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={
              i < testimonial.rating
                ? "size-4 fill-accent text-accent"
                : "size-4 text-border"
            }
            aria-hidden
          />
        ))}
      </div>

      {/* Quote */}
      <p className="mt-4 flex-1 font-body text-base leading-relaxed text-text-secondary">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
        <div className="flex size-10 items-center justify-center rounded-full bg-background-alt">
          <span className="font-body text-sm font-semibold text-text">
            {initials}
          </span>
        </div>
        <div>
          <p className="font-body text-sm font-semibold text-text">
            {testimonial.name}
          </p>
          <p className="font-body text-xs text-text-muted">
            Review on {testimonial.source}
          </p>
        </div>
      </div>
    </div>
  );
}
