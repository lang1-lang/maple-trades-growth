"use client";

import { motion } from "framer-motion";
import ServiceCard from "@/components/cards/ServiceCard";
import SectionLabel from "@/components/ui/SectionLabel";
import { services } from "@/lib/services";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesGrid() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-content px-6 md:px-8">
        <div className="text-center">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl text-text md:text-5xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-text-secondary">
            From weekly lawn care to full backyard transformations &mdash;
            everything your property needs to look its best.
          </p>
        </div>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {services.map((service) => (
            <motion.div key={service.slug} variants={item}>
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
