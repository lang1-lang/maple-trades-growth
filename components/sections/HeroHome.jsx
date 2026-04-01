"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ArrowRight, CheckCircle } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { services } from "@/lib/services";
import { photos } from "@/lib/photos";
import SectionLabel from "@/components/ui/SectionLabel";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function HeroHome() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative bg-primary-dark">
      <Image
        src={photos.hero.home}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary-dark/80 to-primary-dark/60"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-content grid-cols-1 gap-12 px-6 pb-20 pt-32 md:px-8 lg:grid-cols-5 lg:gap-16 lg:pb-28 lg:pt-40">
        {/* Left — Headline */}
        <div className="flex flex-col justify-center lg:col-span-3">
          <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
            <SectionLabel className="border border-white/10 bg-white/10 text-white">
              Serving York Region Since 2012
            </SectionLabel>
          </motion.div>

          <motion.h1
            className="mt-6 font-heading text-4xl leading-tight text-white md:text-5xl lg:text-6xl"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Your lawn and landscape,{" "}
            <span className="text-accent">the way it should be</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl font-body text-lg leading-relaxed text-text-on-dark"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {siteConfig.tagline} Serving Newmarket, Aurora, Bradford, and
            surrounding communities.
          </motion.p>

          {/* Social proof */}
          <motion.div
            className="mt-8 flex items-center gap-3"
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="size-4 fill-accent text-accent"
                  aria-hidden
                />
              ))}
            </div>
            <span className="font-body text-sm text-text-muted-dark">
              4.9 from 200+ reviews
            </span>
          </motion.div>
        </div>

        {/* Right — Form */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="rounded-2xl bg-white p-8 shadow-card">
            <h2 className="font-heading text-2xl text-text">
              Get Your Free Estimate
            </h2>
            <p className="mt-1 font-body text-sm text-text-secondary">
              No obligation &mdash; we&apos;ll get back to you within 24 hours.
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
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
                <select
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({ ...formData, service: e.target.value })
                  }
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
                >
                  <option value="">Select a Service</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="btn-primary flex w-full items-center justify-center gap-2"
                >
                  Request Estimate
                  <ArrowRight className="size-4" aria-hidden />
                </button>
              </form>
            )}

            <p className="mt-4 text-center font-body text-xs text-text-muted">
              Free consultation &bull; No obligation
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
