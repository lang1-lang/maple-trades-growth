"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";

export default function HeroSub({ title, subtitle, label, image }) {
  return (
    <section className="relative flex min-h-[50vh] items-end bg-primary-dark">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      ) : (
        <div className="absolute inset-0 img-placeholder" aria-hidden />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/50 to-primary-dark/30" aria-hidden />
      <div className="relative mx-auto w-full max-w-content px-6 pb-16 pt-32 md:px-8 md:pb-20">
        {label && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <SectionLabel className="border border-white/10 bg-white/10 text-white">
              {label}
            </SectionLabel>
          </motion.div>
        )}
        <motion.h1
          className="mt-4 font-heading text-4xl text-white md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="mt-4 max-w-2xl font-body text-lg text-text-muted-dark"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
