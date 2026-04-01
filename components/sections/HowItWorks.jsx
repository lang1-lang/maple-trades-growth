"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";

const steps = [
  {
    number: "01",
    title: "Book a Consultation",
    description:
      "Walk your property with our team. We&apos;ll discuss your goals, assess the space, and outline a plan.",
  },
  {
    number: "02",
    title: "We Design & Quote",
    description:
      "Receive a detailed proposal with clear pricing, timeline, and material specs — no surprises.",
  },
  {
    number: "03",
    title: "We Build It",
    description:
      "Our crew handles everything. You get progress updates and a final walkthrough before we wrap up.",
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function HowItWorks() {
  return (
    <section className="bg-primary-dark py-20 md:py-28">
      <div className="mx-auto max-w-content px-6 md:px-8">
        <div className="text-center">
          <SectionLabel className="border border-white/10 bg-white/10 text-white">
            Our Process
          </SectionLabel>
          <h2 className="mt-4 font-heading text-4xl text-white md:text-5xl">
            How It Works
          </h2>
        </div>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {steps.map((step) => (
            <motion.div key={step.number} variants={item} className="text-center">
              <p className="font-heading text-5xl text-accent">{step.number}</p>
              <h3 className="mt-4 font-heading text-xl text-white">
                {step.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-text-muted-dark">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
