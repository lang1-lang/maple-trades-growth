"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How much does landscaping cost?",
    answer:
      "Every property is different. We provide free, detailed estimates after walking your lot. Lawn care starts around $40/visit, while full landscape projects range from $3,000 to $30,000+ depending on size and scope.",
  },
  {
    question: "Do you offer maintenance plans?",
    answer:
      "Yes. We offer weekly, bi-weekly, and seasonal maintenance packages. Most homeowners choose weekly lawn care from April to October, then add spring and fall cleanups.",
  },
  {
    question: "Are you licensed and insured?",
    answer:
      "Absolutely. We carry full liability insurance and are licensed to operate in Ontario. You&apos;ll receive proof of insurance before any work begins.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve all of York Region including Newmarket, Aurora, Bradford, King City, East Gwillimbury, and Georgina. If you&apos;re nearby, give us a call — we&apos;ll let you know if we can help.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Lawn care is same-day. Garden bed installations take 1-2 days. Hardscaping projects (patios, retaining walls) typically run 1-3 weeks depending on size and weather.",
  },
  {
    question: "When should I start planning my landscaping project?",
    answer:
      "Ideally in early spring (March-April) for summer installation, or late summer for fall projects. Hardscaping can happen anytime the ground isn&apos;t frozen. We book up fast in peak season, so reach out early.",
  },
];

export default function FaqSection() {
  return (
    <section className="bg-background-alt py-20 md:py-28">
      <div className="mx-auto max-w-content px-6 md:px-8">
        <div className="text-center">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-4 font-heading text-4xl text-text md:text-5xl">
            Common Questions
          </h2>
        </div>

        <motion.div
          className="mx-auto mt-12 max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border">
                <AccordionTrigger className="py-4 text-left font-body text-base font-semibold text-text hover:text-accent">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 pt-2 font-body text-sm leading-relaxed text-text-secondary">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
