"use client";

import { motion } from "framer-motion";
import TestimonialCard from "@/components/cards/TestimonialCard";
import SectionLabel from "@/components/ui/SectionLabel";
import { testimonials } from "@/lib/testimonials";

const featured = testimonials.slice(0, 3);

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

export default function TestimonialsSection() {
  return (
    <section className="bg-background-alt py-20 md:py-28">
      <div className="mx-auto max-w-content px-6 md:px-8">
        <div className="text-center">
          <SectionLabel>Reviews</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl text-text md:text-5xl">
            What Our Clients Say
          </h2>
        </div>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {featured.map((t) => (
            <motion.div key={t.name} variants={item}>
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
