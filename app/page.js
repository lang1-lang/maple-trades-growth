import Link from "next/link";
import SectionWrapper from "../components/SectionWrapper";
import ServiceCard from "../components/ServiceCard";
import TestimonialCard from "../components/TestimonialCard";
import SectionLabel from "../components/SectionLabel";
import TrustBadge from "../components/TrustBadge";
import {
  IconAlert,
  IconWrench,
  IconFlame,
  IconPipe,
  IconShower,
  IconBuilding,
  IconArrowRight,
  IconCheck,
  IconPhone,
  IconShield,
} from "../components/Icons";

export const metadata = {
  title: "Newmarket Plumber | Maple Trades Co. | 24/7 Emergency",
  description: "Licensed plumber in Newmarket, ON. Emergency service, drain cleaning, water heaters. Call (905) 555-0147.",
};

const services = [
  {
    title: "Emergency Plumbing",
    description: "Burst pipes, flooding, and urgent repairs. We respond fast, any time of day or night.",
    href: "/services/emergency-plumbing",
    icon: <IconAlert className="w-5 h-5" />,
  },
  {
    title: "Drain Cleaning",
    description: "Slow drains, clogs, and backups cleared with professional equipment.",
    href: "/services/drain-cleaning",
    icon: <IconWrench className="w-5 h-5" />,
  },
  {
    title: "Water Heaters",
    description: "Installation, repair, and replacement of tank and tankless water heaters.",
    href: "/services/water-heaters",
    icon: <IconFlame className="w-5 h-5" />,
  },
  {
    title: "Pipe Repair",
    description: "Leak detection, pipe patching, and full re-piping for residential properties.",
    href: "/services/pipe-repair",
    icon: <IconPipe className="w-5 h-5" />,
  },
  {
    title: "Fixture Installation",
    description: "Faucets, toilets, sinks, and showers installed correctly the first time.",
    href: "/services/fixture-installation",
    icon: <IconShower className="w-5 h-5" />,
  },
  {
    title: "Bathroom Rough-in",
    description: "New construction and renovation rough-in plumbing for bathrooms.",
    href: "/services",
    icon: <IconBuilding className="w-5 h-5" />,
  },
];

const reviews = [
  {
    name: "Sarah M.",
    location: "Newmarket",
    service: "Emergency Plumbing",
    text: "Called at 11pm with a burst pipe and they were here within 40 minutes. Professional, fast, and fair pricing. Can't recommend enough.",
    rating: 5,
  },
  {
    name: "James T.",
    location: "Aurora",
    service: "Water Heater Replacement",
    text: "Replaced our old tank water heater with a new tankless unit. The team was clean, on time, and explained everything before starting.",
    rating: 5,
  },
  {
    name: "Lisa K.",
    location: "Bradford",
    service: "Drain Cleaning",
    text: "Had a persistent kitchen drain clog that two other plumbers couldn't fix. Maple Trades cleared it in under an hour. Excellent work.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <main>
      {/* SECTION 1: Hero — angled bottom edge */}
      <section
        className="bg-bg-dark relative"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 0 100%)" }}
      >
        <div className="max-w-[1160px] mx-auto px-6 py-16 md:py-24 pb-24 md:pb-32">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left side */}
            <div className="flex-1 text-center lg:text-left">
              <span className="inline-block rounded-pill bg-amber/10 text-amber text-sm font-semibold tracking-wide px-5 py-2 mb-6">
                24/7 Emergency Service
              </span>
              <h1 className="font-heading font-extrabold text-5xl md:text-6xl lg:text-[72px] text-text-on-dark leading-[1.05] mb-6">
                Newmarket&apos;s Most <span className="text-amber">Reliable</span> Plumber.
              </h1>
              <p className="text-base text-text-muted-dark max-w-[440px] mx-auto lg:mx-0 mb-8 leading-relaxed">
                Licensed plumber serving Newmarket, Aurora, and York Region. Upfront pricing, same-day service, and 24/7 emergency response.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="h-12 px-8 rounded-pill bg-amber text-bg-dark text-sm font-bold tracking-wide hover:bg-amber-hover transition-colors inline-flex items-center justify-center gap-2 shadow-btn"
                >
                  Get a free quote
                  <IconArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:9055550147"
                  className="h-12 px-8 rounded-pill border-2 border-white/20 text-text-on-dark text-sm font-medium hover:border-amber transition-colors inline-flex items-center justify-center gap-2"
                >
                  <IconPhone className="w-4 h-4" />
                  Call (905) 555-0147
                </a>
              </div>
            </div>

            {/* Right side — circular trust stats */}
            <div className="flex flex-row lg:flex-col gap-6 items-center">
              <TrustBadge value="12+" label="Years Experience" />
              <TrustBadge value="800+" label="Jobs Completed" />
              <TrustBadge value="4.9" label="Average Rating" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Amber Trust Strip */}
      <section className="bg-amber">
        <div className="max-w-[1160px] mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8">
            {[
              "Licensed & fully insured",
              "Same-day service",
              "Upfront pricing",
              "Serving York Region",
            ].map((item) => (
              <div
                key={item}
                className="text-bg-dark text-base font-heading font-bold text-center inline-flex items-center gap-2"
              >
                <IconCheck className="w-4 h-4 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Services Grid — Bento Layout */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-text mt-3">
            Plumbing Services in Newmarket
          </h2>
          <p className="text-text-2 text-base mt-4 max-w-[540px] mx-auto leading-relaxed">
            From emergency repairs to new installations, we handle every plumbing job with precision and care.
          </p>
        </div>
        {/* Bento: row1 = 2-col + 1-col, row2 = 1-col + 2-col, row3 = 3 regular */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First card spans 2 cols on lg */}
          <div className="lg:col-span-2">
            <ServiceCard {...services[0]} />
          </div>
          <ServiceCard {...services[1]} />
          <ServiceCard {...services[2]} />
          <div className="lg:col-span-2">
            <ServiceCard {...services[3]} />
          </div>
          <ServiceCard {...services[4]} />
          <ServiceCard {...services[5]} />
        </div>
      </SectionWrapper>

      {/* SECTION 4: Why Us */}
      <SectionWrapper dark>
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left side */}
          <div className="lg:w-[380px] flex-shrink-0">
            <SectionLabel>Why Maple Trades</SectionLabel>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-text-on-dark mt-3">
              Why Homeowners Trust Us
            </h2>
            <p className="text-text-muted-dark text-base mt-4 leading-relaxed">
              We built this business on doing things the right way — showing up on time, pricing honestly, and standing behind every job.
            </p>
          </div>

          {/* Right side — 4 numbered reasons */}
          <div className="flex-1">
            {[
              {
                num: "01",
                title: "We Show Up On Time",
                desc: "Your time matters. We confirm appointments and arrive within the scheduled window — every time.",
              },
              {
                num: "02",
                title: "Upfront, Honest Pricing",
                desc: "No surprise bills. We provide a clear quote before any work starts so you know exactly what to expect.",
              },
              {
                num: "03",
                title: "Licensed & Fully Insured",
                desc: "Every technician is licensed, insured, and background-checked for your safety and peace of mind.",
              },
              {
                num: "04",
                title: "We Stand Behind Our Work",
                desc: "All repairs and installations come with a satisfaction guarantee. If something isn't right, we fix it.",
              },
            ].map((item, i, arr) => (
              <div
                key={item.num}
                className={`flex gap-6 py-6 ${i < arr.length - 1 ? "border-b border-bg-dark3" : ""}`}
              >
                <div className="w-10 h-10 rounded-full bg-amber text-bg-dark flex items-center justify-center font-heading font-bold text-sm flex-shrink-0">
                  {item.num}
                </div>
                <div>
                  <div className="font-bold text-text-on-dark text-base">
                    {item.title}
                  </div>
                  <div className="text-text-muted-dark text-sm mt-1 leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* SECTION 5: Reviews */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <SectionLabel>Reviews</SectionLabel>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-text mt-3">
            What Our Customers Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <TestimonialCard key={review.name} {...review} />
          ))}
        </div>
      </SectionWrapper>

      {/* SECTION 6: Final CTA */}
      <SectionWrapper dark>
        <div className="text-center max-w-[600px] mx-auto">
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-text-on-dark">
            Need a Plumber in Newmarket?
          </h2>
          <p className="text-text-muted-dark text-base mt-4 leading-relaxed">
            Get a free, no-obligation quote. We respond within 30 minutes during business hours.
          </p>
          <Link
            href="/contact"
            className="h-12 px-8 rounded-pill bg-amber text-bg-dark text-sm font-bold tracking-wide hover:bg-amber-hover transition-colors inline-flex items-center justify-center gap-2 shadow-btn mt-8"
          >
            Get a free quote
            <IconArrowRight className="w-4 h-4" />
          </Link>
          <div className="mt-6 inline-flex items-center gap-2">
            <IconPhone className="w-5 h-5 text-amber" />
            <a
              href="tel:9055550147"
              className="text-amber font-heading font-bold text-2xl hover:text-amber-hover transition-colors"
            >
              (905) 555-0147
            </a>
          </div>
          {/* Trust badge */}
          <div className="mt-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-pill bg-white/5 px-4 py-2 text-xs text-text-muted-dark">
              <IconShield className="w-4 h-4 text-amber" />
              Licensed &amp; Insured
            </div>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
