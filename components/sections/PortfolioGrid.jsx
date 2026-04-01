"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { photos } from "@/lib/photos";
import { projects } from "@/lib/projects";

const categories = [
  "All",
  "Hardscaping",
  "Full Landscape",
  "Garden",
  "Lawn",
  "Irrigation",
  "Lighting",
];

export default function PortfolioGrid() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-content px-6 md:px-8">
        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={
                activeFilter === cat
                  ? "btn-primary py-2 px-5 text-sm"
                  : "rounded-[10px] border border-border bg-background-alt px-5 py-2 font-body text-sm text-text-secondary transition-all hover:border-text-muted"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative h-96 overflow-hidden rounded-2xl shadow-image card-lift"
              >
                {/* Background Photo */}
                <Image
                  src={photos.projects[project.id - 1]}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Gradient Overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/20 to-transparent transition-opacity duration-300 group-hover:from-primary-dark/70"
                  aria-hidden
                />

                {/* Content at Bottom */}
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h3 className="font-heading text-2xl text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-body text-sm text-text-muted-dark">
                    {project.location} &middot; {project.category}
                  </p>
                  <p className="mt-2 line-clamp-2 font-body text-sm leading-relaxed text-text-on-dark">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
