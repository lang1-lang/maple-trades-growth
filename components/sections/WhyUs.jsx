"use client";

import { motion } from "framer-motion";

import SectionWrapper from "@/components/layout/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import { whyUsContent } from "@/lib/why-us";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function WhyUs() {
  return (
    <SectionWrapper>
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <SectionLabel>Why Maple Grounds</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl text-text md:text-5xl">
            Why Homeowners Choose Us
          </h2>
          <p className="mt-6 font-body text-lg leading-relaxed text-text-secondary">
            {whyUsContent.intro}
          </p>
        </div>
        <motion.ul
          className="divide-y divide-border"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {whyUsContent.reasons.map((reason, index) => (
            <motion.li
              key={reason.title}
              variants={item}
              className="flex gap-4 py-6 first:pt-0 last:pb-0"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent font-body text-sm font-bold text-primary-dark">
                {index + 1}
              </span>
              <div>
                <h3 className="font-heading text-xl text-text">{reason.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-text-secondary">
                  {reason.description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </SectionWrapper>
  );
}
