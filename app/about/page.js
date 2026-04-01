"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, DollarSign, Shield } from "lucide-react";
import HeroSub from "@/components/sections/HeroSub";
import CtaSection from "@/components/sections/CtaSection";
import TeamCard from "@/components/cards/TeamCard";
import SectionLabel from "@/components/ui/SectionLabel";
import { photos } from "@/lib/photos";
import { aboutStats } from "@/lib/aboutStats";
import { aboutValues } from "@/lib/aboutValues";
import { team } from "@/lib/team";

const valueIcons = [Clock, DollarSign, Shield];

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

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <HeroSub
        title="About Maple Grounds Co."
        subtitle="York Region&apos;s trusted landscaping partner since 2012."
        label="Our Story"
        image={photos.hero.about}
      />

      {/* Story Section */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: Text */}
            <div>
              <SectionLabel>Who We Are</SectionLabel>
              <h2 className="mt-4 font-heading text-4xl text-text md:text-5xl">
                Built on Reputation, Grown by Referrals
              </h2>
              <p className="mt-6 font-body text-base leading-relaxed text-text-secondary">
                Maple Grounds started in 2012 when Marcus Reid left a corporate
                desk job to pursue what he loved — transforming outdoor spaces.
                What began as a one-man operation with a borrowed trailer has
                grown into York Region&apos;s go-to landscaping team.
              </p>
              <p className="mt-4 font-body text-base leading-relaxed text-text-secondary">
                Today, we serve homeowners across Newmarket, Aurora, and
                Bradford with a simple promise: show up on time, communicate
                clearly, and leave your property looking better than you
                imagined. Eighty percent of our work comes from referrals — and
                we intend to keep it that way.
              </p>
            </div>

            {/* Right: Photo */}
            <div className="relative h-[400px] overflow-hidden rounded-2xl shadow-image md:h-[500px]">
              <Image
                src={photos.hero.about}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-background-alt py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-8">
          <motion.div
            className="grid grid-cols-2 gap-8 md:grid-cols-4"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {aboutStats.map((stat) => (
              <motion.div key={stat.label} variants={item} className="text-center">
                <p className="font-heading text-4xl text-accent">
                  {stat.number}
                </p>
                <p className="mt-1 font-body text-sm text-text-secondary">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Section (Dark) */}
      <section className="bg-primary-dark py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-8">
          <div className="text-center">
            <SectionLabel className="border border-white/10 bg-white/10 text-white">
              Our Values
            </SectionLabel>
            <h2 className="mt-4 font-heading text-4xl text-white md:text-5xl">
              What Drives Us
            </h2>
          </div>

          <motion.div
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {aboutValues.map((value, i) => {
              const Icon = valueIcons[i];
              return (
                <motion.div
                  key={value.title}
                  variants={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-8"
                >
                  <Icon className="size-8 text-accent" aria-hidden />
                  <h3 className="mt-4 font-heading text-xl text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-text-muted-dark">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-8">
          <div className="text-center">
            <SectionLabel>Our Team</SectionLabel>
            <h2 className="mt-4 font-heading text-4xl text-text md:text-5xl">
              The People Behind the Work
            </h2>
          </div>

          <motion.div
            className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {team.map((member, i) => (
              <motion.div key={member.name} variants={item}>
                <TeamCard member={member} image={photos.team[i]} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection />
    </main>
  );
}
