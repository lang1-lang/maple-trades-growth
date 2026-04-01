"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { services } from "@/lib/services";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production: POST to webhook or API route
    setSubmitted(true);
  };

  return (
    <div>
      <h2 className="font-heading text-2xl text-text">Send Us a Message</h2>
      <p className="mt-1 font-body text-sm text-text-secondary">
        Fill out the form below and we&apos;ll get back to you within 24 hours.
      </p>

      {submitted ? (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-xl bg-primary/5 p-8 text-center">
          <CheckCircle className="size-10 text-primary" />
          <p className="font-heading text-xl text-text">Thank you!</p>
          <p className="font-body text-sm text-text-secondary">
            We&apos;ll be in touch within 24 hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Row 1: Name + Phone */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              required
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          {/* Row 2: Email */}
          <input
            type="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
          />

          {/* Row 3: Service */}
          <select
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            required
            className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            <option value="">Select a Service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>

          {/* Row 4: Message */}
          <textarea
            placeholder="Tell us about your project..."
            rows={4}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="min-h-[120px] w-full resize-none rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
          />

          {/* Submit */}
          <button
            type="submit"
            className="btn-primary flex w-full items-center justify-center gap-2"
          >
            Send Message
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </form>
      )}
    </div>
  );
}
