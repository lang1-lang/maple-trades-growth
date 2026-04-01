"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Shield, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { photos } from "@/lib/photos";

export default function CtaSection() {
  return (
    <section className="relative min-h-[280px] overflow-hidden py-20 md:py-28">
      <Image
        src={photos.cta}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-primary-dark/90" aria-hidden />

      <motion.div
        className="relative mx-auto max-w-content px-6 text-center md:px-8"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-heading text-4xl text-white md:text-5xl">
          Ready to transform your outdoor space?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-text-muted-dark">
          Book a free walkthrough with our team. We&apos;ll assess your property
          and provide a detailed estimate &mdash; no obligation.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-2"
          >
            Get a Free Estimate
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-white transition-colors hover:text-accent"
          >
            <Phone className="size-4" aria-hidden />
            {siteConfig.phone}
          </Link>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-text-muted-dark">
          <Shield className="size-4" aria-hidden />
          <span className="font-body text-sm">Licensed &amp; Insured</span>
        </div>
      </motion.div>
    </section>
  );
}
