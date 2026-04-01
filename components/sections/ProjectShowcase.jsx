"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/cards/ProjectCard";
import SectionLabel from "@/components/ui/SectionLabel";
import { projects } from "@/lib/projects";

const featured = projects.filter((p) => p.featured).slice(0, 3);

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

export default function ProjectShowcase() {
  return (
    <section className="bg-primary-dark py-20 md:py-28">
      <div className="mx-auto max-w-content px-6 md:px-8">
        <SectionLabel className="border border-white/10 bg-white/10 text-white">
          Our Work
        </SectionLabel>
        <h2 className="mt-4 font-heading text-4xl text-white md:text-5xl">
          Recent Projects
        </h2>
        <p className="mt-4 max-w-2xl font-body text-lg text-text-muted-dark">
          A look at some of our recent landscape transformations across York
          Region.
        </p>

        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {featured.map((project) => (
            <motion.div key={project.id} variants={item}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            View All Projects
            <ArrowRight className="arrow-nudge size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
