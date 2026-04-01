# CURSOR AGENT TASKS — Maple Grounds Co.

**HOW TO USE THIS FILE:**

1. Copy one task prompt at a time (starting from TASK 1)
2. Paste it into Cursor AI and let it complete the work
3. Run `npm run build` and verify zero errors
4. Only then proceed to the next task
5. Do NOT skip ahead or combine tasks

Each prompt is self-contained with all necessary context, data structures, and code snippets.

---

## TASK 1: Phase 1 — Photo Infrastructure + HeroSub Component

```
READ .cursorrules BEFORE STARTING. Phase 1: Photo infrastructure and shared HeroSub component.

CONTEXT — Current State:
- Homepage exists at app/page.js with 6 sections
- NO lib/photos.js exists yet
- NO components/sections/HeroSub.jsx exists yet
- NO next.config.mjs image configuration exists yet
- ServiceCard, ProjectCard, Footer, and HeroHome all use .img-placeholder divs with Camera icons
- All data lives in lib/ files with these exact structures:
  - services.js: array of { slug, title, shortDesc, icon } — 6 items total
  - projects.js: array of { id, title, category, location, description, featured } — 8 items total
  - photos.js: DOES NOT EXIST YET (you will create it)

GOAL:
Enable real Unsplash photos across the site by (1) configuring Next.js image domains, (2) creating a centralized photo library, (3) building a reusable sub-page hero component, and (4) updating existing components to use real photos instead of placeholders.

---

STEP 1: Update next.config.mjs

Create or update next.config.mjs in the project root with this EXACT code:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};
export default nextConfig;
```

---

STEP 2: Create lib/photos.js

Create lib/photos.js with curated Unsplash URLs. Use these search terms to find high-quality landscape/outdoor photos:
- "landscaping backyard patio transformation" for heroes and projects
- "green lawn mowing professional" for lawn care
- "stone patio outdoor interlocking" for hardscaping
- "flower garden design perennials" for garden design
- "landscape lighting night pathway" for lighting
- "sprinkler irrigation lawn system" for irrigation

IMPORTANT: Test each URL in your browser before committing. If any 404, replace with a working Unsplash photo.

Create this exact file structure:

```js
export const photos = {
  hero: {
    home: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&q=80&fit=crop",
    services: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920&q=80&fit=crop",
    portfolio: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80&fit=crop",
    about: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80&fit=crop",
    contact: "https://images.unsplash.com/photo-1560749003-f4b1e17e2dff?w=1920&q=80&fit=crop",
  },
  services: {
    "lawn-care": "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=800&q=80&fit=crop",
    "hardscaping": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80&fit=crop",
    "garden-design": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80&fit=crop",
    "seasonal-cleanup": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&fit=crop",
    "irrigation-systems": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80&fit=crop",
    "landscape-lighting": "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80&fit=crop",
  },
  projects: [
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&fit=crop",
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80&fit=crop",
    "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=80&fit=crop",
    "https://images.unsplash.com/photo-1560749003-f4b1e17e2dff?w=800&q=80&fit=crop",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80&fit=crop",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80&fit=crop",
    "https://images.unsplash.com/photo-1598902108854-8ea0baef67b3?w=800&q=80&fit=crop",
  ],
  team: [
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80&fit=crop",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80&fit=crop",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80&fit=crop",
  ],
  footer: [
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200&q=60&fit=crop",
    "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=200&q=60&fit=crop",
    "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=200&q=60&fit=crop",
    "https://images.unsplash.com/photo-1560749003-f4b1e17e2dff?w=200&q=60&fit=crop",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&q=60&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&q=60&fit=crop",
  ],
};
```

---

STEP 3: Create components/sections/HeroSub.jsx

This is the REUSABLE hero for all sub-pages (services, portfolio, about, contact). It accepts these props:
- title (required): h1 text
- subtitle (optional): paragraph below h1
- label (optional): pill label above h1
- image (required): Unsplash URL from photos.hero

Design tokens to use (from tailwind.config.js):
- bg-primary-dark (#0B2920 — near-black green)
- text-white, text-text-on-dark, text-text-muted-dark
- SectionLabel with dark variant: border border-white/10 bg-white/10 text-white

Create this exact file:

```jsx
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
```

---

STEP 4: Update components/cards/ServiceCard.jsx

Current state: Uses img-placeholder div with Camera icon.
Goal: Replace with next/image using photos.services[service.slug].

Update the image area (around line 28-32) from:

```jsx
<div className="relative flex h-48 items-center justify-center img-placeholder">
  <div className="flex flex-col items-center gap-2 text-white/30">
    <Camera className="size-8" aria-hidden />
    <span className="font-body text-xs">Photo coming soon</span>
  </div>
</div>
```

To:

```jsx
<div className="relative h-48 overflow-hidden">
  {photos.services[service.slug] ? (
    <Image
      src={photos.services[service.slug]}
      alt={service.title}
      fill
      className="object-cover"
      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
    />
  ) : (
    <div className="flex h-full items-center justify-center img-placeholder">
      <div className="flex flex-col items-center gap-2 text-white/30">
        <Camera className="size-8" aria-hidden />
        <span className="font-body text-xs">Photo coming soon</span>
      </div>
    </div>
  )}
</div>
```

Add these imports at the top:

```jsx
import Image from "next/image";
import { photos } from "@/lib/photos";
```

---

STEP 5: Update components/cards/ProjectCard.jsx

Current state: Uses img-placeholder div with Camera icon.
Goal: Replace with next/image using photos.projects[project.id - 1] (projects are 1-indexed, array is 0-indexed).

Update the placeholder area (around line 14-20) from:

```jsx
<div className="absolute inset-0 flex items-center justify-center img-placeholder">
  <div className="flex flex-col items-center gap-2 text-white/20">
    <Camera className="size-10" aria-hidden />
    <span className="font-body text-xs">Photo coming soon</span>
  </div>
</div>
```

To:

```jsx
<div className="absolute inset-0">
  {photos.projects[project.id - 1] ? (
    <Image
      src={photos.projects[project.id - 1]}
      alt={project.title}
      fill
      className="object-cover"
      sizes="(max-width: 768px) 100vw, 50vw"
    />
  ) : (
    <div className="flex h-full items-center justify-center img-placeholder">
      <div className="flex flex-col items-center gap-2 text-white/20">
        <Camera className="size-10" aria-hidden />
        <span className="font-body text-xs">Photo coming soon</span>
      </div>
    </div>
  )}
</div>
```

Add these imports at the top:

```jsx
import Image from "next/image";
import { photos } from "@/lib/photos";
```

---

STEP 6: Update components/layout/Footer.jsx

Current state: Footer photos grid uses img-placeholder divs (around line 85-92).
Goal: Replace with real photos using photos.footer array.

Replace the grid map (around line 85-92) from:

```jsx
<div className="mt-4 grid grid-cols-3 gap-2">
  {Array.from({ length: 6 }).map((_, i) => (
    <div
      key={i}
      className="aspect-square rounded-lg img-placeholder"
      aria-label="Project photo"
    />
  ))}
</div>
```

To:

```jsx
<div className="mt-4 grid grid-cols-3 gap-2">
  {photos.footer.map((photo, i) => (
    <div key={i} className="relative aspect-square overflow-hidden rounded-lg">
      <Image
        src={photo}
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100px, 150px"
      />
    </div>
  ))}
</div>
```

Add these imports at the top:

```jsx
import Image from "next/image";
import { photos } from "@/lib/photos";
```

---

STEP 7: Update components/sections/HeroHome.jsx

Current state: Uses img-placeholder div for background (line 31).
Goal: Replace with real Unsplash photo using photos.hero.home.

Replace line 31 from:

```jsx
<div className="absolute inset-0 img-placeholder" aria-hidden />
```

To:

```jsx
<Image
  src={photos.hero.home}
  alt=""
  fill
  className="object-cover"
  sizes="100vw"
  priority
/>
```

Add these imports at the top:

```jsx
import Image from "next/image";
import { photos } from "@/lib/photos";
```

---

FINAL CHECKS:

1. Run `npm run build` — must have ZERO errors
2. Visually inspect homepage at http://localhost:3000:
   - Hero should show real background photo
   - All 6 service cards should show real photos
   - All 3 project cards should show real photos
   - Footer grid should show 6 real thumbnail photos
3. Verify NO img-placeholder divs remain on homepage (except as fallbacks)
4. Verify all images load without 404 errors in browser console

CURSORRULES COMPLIANCE:
- ✅ All apostrophes escaped with &apos;
- ✅ No emoji anywhere
- ✅ No hardcoded hex in JSX (using Tailwind tokens only)
- ✅ Component under 200 lines
- ✅ Mobile-first responsive (375px → 768px → 1280px)

---

DONE. Run `npm run build` and verify zero errors before moving to TASK 2.
```

---

## TASK 2: Phase 2 — Services Hub Page

```
READ .cursorrules BEFORE STARTING. Phase 2: Services hub page with HowItWorks, FAQ, and full service grid.

CONTEXT — Current State:
- Homepage exists with ServicesGrid section showing all 6 services
- HeroSub component exists at components/sections/HeroSub.jsx
- photos.js exists with photos.hero.services URL
- services.js has 6 services: { slug, title, shortDesc, icon }
  Icons: "Leaf", "Hammer", "Flower2", "Snowflake", "Droplets", "Sun"
- CtaSection component exists at components/sections/CtaSection.jsx
- NO app/services/page.js exists yet
- NO components/sections/HowItWorks.jsx exists yet
- NO components/sections/FaqSection.jsx exists yet

GOAL:
Build a complete services hub page at /services with:
1. HeroSub with photo
2. Reused ServicesGrid (all 6 services)
3. HowItWorks (dark section, 3-step process)
4. FaqSection (light section, shadcn Accordion with 6 questions)
5. CtaSection

---

STEP 1: Create components/sections/HowItWorks.jsx

This is a DARK section (bg-primary-dark) with 3 process steps in a grid.

Design tokens to use:
- bg-primary-dark, text-white, text-text-on-dark, text-text-muted-dark
- text-accent for step numbers (#C8963E gold)
- SectionLabel dark variant: border border-white/10 bg-white/10 text-white
- Framer Motion stagger on the 3 cards

Create this exact file:

```jsx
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
```

---

STEP 2: Create components/sections/FaqSection.jsx

This is a LIGHT section (bg-background-alt) using shadcn Accordion component.

IMPORTANT: shadcn Accordion is already installed at @/components/ui/accordion. Import it exactly as shown.

6 questions about landscaping services with real answers. Use ChevronDown icon from lucide-react.

Create this exact file:

```jsx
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
          <Accordion type="single" collapsible className="space-y-4">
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
```

---

STEP 3: Create app/services/page.js

This page imports and renders 5 sections in order:
1. HeroSub (with photos.hero.services)
2. ServicesGrid (reused from homepage)
3. HowItWorks
4. FaqSection
5. CtaSection

Create this exact file:

```jsx
import HeroSub from "@/components/sections/HeroSub";
import ServicesGrid from "@/components/sections/ServicesGrid";
import HowItWorks from "@/components/sections/HowItWorks";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";
import { photos } from "@/lib/photos";

export const metadata = {
  title: "Landscaping Services | Maple Grounds Co.",
  description:
    "Lawn care, hardscaping, garden design, irrigation, landscape lighting, and seasonal cleanup in York Region, Ontario.",
};

export default function ServicesPage() {
  return (
    <main>
      <HeroSub
        title="Our Services"
        subtitle="Everything your property needs — from weekly maintenance to full landscape transformations."
        label="What We Do"
        image={photos.hero.services}
      />
      <ServicesGrid />
      <HowItWorks />
      <FaqSection />
      <CtaSection />
    </main>
  );
}
```

---

FINAL CHECKS:

1. Run `npm run build` — must have ZERO errors
2. Navigate to http://localhost:3000/services and verify:
   - Hero shows real photo with overlay
   - All 6 service cards display
   - HowItWorks section is dark with 3 numbered steps
   - FAQ accordion opens/closes smoothly
   - CTA section renders at bottom
3. Test responsive at 375px, 768px, 1280px — no horizontal scroll

CURSORRULES COMPLIANCE:
- ✅ All apostrophes escaped with &apos;
- ✅ No emoji
- ✅ No hardcoded hex (using Tailwind tokens)
- ✅ Component files under 200 lines
- ✅ Mobile-first responsive

---

DONE. Run `npm run build` and verify zero errors before moving to TASK 3.
```

---

## TASK 3: Phase 3 — Portfolio Page with Filterable Gallery

```
READ .cursorrules BEFORE STARTING. Phase 3: Portfolio page with filterable project gallery.

CONTEXT — Current State:
- Homepage has ProjectShowcase section showing 3 featured projects
- HeroSub component exists at components/sections/HeroSub.jsx
- photos.js exists with photos.hero.portfolio and photos.projects array (8 items)
- projects.js has 8 projects: { id, title, category, location, description, featured }
  Categories: "Hardscaping", "Full Landscape", "Garden", "Lawn", "Irrigation", "Lighting"
- ProjectCard component exists but needs index prop for photos
- CtaSection exists
- NO app/portfolio/page.js exists yet
- NO components/sections/PortfolioGrid.jsx exists yet

GOAL:
Build a portfolio page at /portfolio with:
1. HeroSub with photo
2. PortfolioGrid (client component with filter state)
3. CtaSection

Page structure: Keep page.js as SERVER component for metadata. Create PortfolioGrid.jsx as CLIENT component for filter interactivity.

---

STEP 1: Create components/sections/PortfolioGrid.jsx

This is a CLIENT component with filter state. Uses Framer Motion AnimatePresence for smooth transitions when filtering.

Filter categories: "All", "Hardscaping", "Full Landscape", "Garden", "Lawn", "Irrigation", "Lighting"

Active filter uses btn-primary style. Inactive uses bg-background-alt border style.

Project cards are TALLER than homepage (h-96 instead of h-80) and show more info (2-line description).

Create this exact file:

```jsx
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
```

---

STEP 2: Create app/portfolio/page.js

This is a SERVER component (no "use client") to preserve metadata export.

Imports and renders 3 sections:
1. HeroSub (with photos.hero.portfolio)
2. PortfolioGrid (the client component with filters)
3. CtaSection

Create this exact file:

```jsx
import HeroSub from "@/components/sections/HeroSub";
import PortfolioGrid from "@/components/sections/PortfolioGrid";
import CtaSection from "@/components/sections/CtaSection";
import { photos } from "@/lib/photos";

export const metadata = {
  title: "Portfolio | Maple Grounds Co.",
  description:
    "View our completed landscaping projects across York Region. Hardscaping, garden design, lawn care, and more.",
};

export default function PortfolioPage() {
  return (
    <main>
      <HeroSub
        title="Our Work"
        subtitle="A look at landscape transformations across York Region."
        label="Portfolio"
        image={photos.hero.portfolio}
      />
      <PortfolioGrid />
      <CtaSection />
    </main>
  );
}
```

---

FINAL CHECKS:

1. Run `npm run build` — must have ZERO errors
2. Navigate to http://localhost:3000/portfolio and verify:
   - Hero shows real photo
   - Filter bar shows 7 buttons (All + 6 categories)
   - "All" is selected by default (gold button style)
   - All 8 projects display initially
   - Clicking a category filters the grid smoothly (AnimatePresence)
   - Each card shows taller layout (h-96) with 2-line description
   - Cards lift on hover
3. Test responsive at 375px, 768px, 1280px:
   - Filter buttons wrap on mobile
   - Grid is 1 column on mobile, 2 columns on tablet+
   - No horizontal scroll

CURSORRULES COMPLIANCE:
- ✅ All apostrophes escaped with &apos;
- ✅ No emoji
- ✅ No hardcoded hex
- ✅ Component under 200 lines
- ✅ Mobile-first responsive

---

DONE. Run `npm run build` and verify zero errors before moving to TASK 4.
```

---

## TASK 4: Phase 4 — About Page

```
READ .cursorrules BEFORE STARTING. Phase 4: About page with story, stats, values, and team.

CONTEXT — Current State:
- HeroSub component exists
- photos.js exists with photos.hero.about and photos.team array (3 items)
- lib/team.js exists but is EMPTY (export const team = [];)
- CtaSection exists
- NO app/about/page.js exists yet
- NO components/cards/TeamCard.jsx exists yet

GOAL:
Build an about page at /about with:
1. HeroSub with photo
2. Story section (2-column: text + large photo)
3. Stats strip (4 stats in horizontal row)
4. Values section (dark, 3 value cards with icons)
5. Team section (3 team cards)
6. CtaSection

---

STEP 1: Update lib/team.js

Replace the empty array with real team data. Each member has: name, role, bio.

Replace the entire file with:

```js
export const team = [
  {
    name: "Marcus Reid",
    role: "Owner & Lead Designer",
    bio: "Founded Maple Grounds in 2012 with a pickup truck and a passion for outdoor spaces. Marcus personally oversees every major project from design to final walkthrough.",
  },
  {
    name: "Sarah Nguyen",
    role: "Operations Manager",
    bio: "Keeps our crews running on schedule and our clients in the loop. Sarah is the reason your project finishes on time and on budget.",
  },
  {
    name: "James Kowalski",
    role: "Senior Installer",
    bio: "15 years of hardscaping experience. If it involves stone, pavers, or retaining walls, James is the person you want on your property.",
  },
];
```

---

STEP 2: Create components/cards/TeamCard.jsx

Props: { member, image }
- member: object with { name, role, bio }
- image: Unsplash URL from photos.team

Layout: Vertical card with photo on top, text below.

Create this exact file:

```jsx
import Image from "next/image";
import { Camera } from "lucide-react";

export default function TeamCard({ member, image }) {
  return (
    <div className="flex flex-col">
      {/* Photo Area */}
      <div className="relative h-72 w-full overflow-hidden rounded-2xl">
        {image ? (
          <Image
            src={image}
            alt={member.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center img-placeholder">
            <Camera className="size-8 text-white/30" aria-hidden />
          </div>
        )}
      </div>

      {/* Text Content */}
      <div className="mt-4">
        <h3 className="font-heading text-xl text-text">{member.name}</h3>
        <p className="mt-1 font-body text-sm font-medium text-accent">
          {member.role}
        </p>
        <p className="mt-2 font-body text-sm leading-relaxed text-text-secondary">
          {member.bio}
        </p>
      </div>
    </div>
  );
}
```

---

STEP 3: Create app/about/page.js

This page has 6 sections in order:

1. HeroSub (with photos.hero.about)
2. Story Section (2-column grid: text left, photo right)
3. Stats Strip (4 stats in horizontal row on bg-background-alt)
4. Values Section (dark section, 3 cards with icons)
5. Team Section (3 TeamCards with photos.team)
6. CtaSection

Icons to use (from lucide-react):
- Clock: "Reliability"
- DollarSign: "Transparent Pricing"
- Shield: "Quality Guaranteed"

Create this exact file:

```jsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, DollarSign, Shield } from "lucide-react";
import HeroSub from "@/components/sections/HeroSub";
import CtaSection from "@/components/sections/CtaSection";
import TeamCard from "@/components/cards/TeamCard";
import SectionLabel from "@/components/ui/SectionLabel";
import { photos } from "@/lib/photos";
import { team } from "@/lib/team";

const stats = [
  { number: "15+", label: "Years" },
  { number: "500+", label: "Projects" },
  { number: "7", label: "Areas Served" },
  { number: "4.9", label: "Avg Rating" },
];

const values = [
  {
    icon: Clock,
    title: "Reliability",
    description:
      "We show up on time, communicate clearly, and finish when we say we will. No surprises, no excuses.",
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description:
      "Line-item estimates with realistic timelines. You know exactly what you&apos;re paying for before we break ground.",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description:
      "Every project comes with our workmanship guarantee. If something isn&apos;t right, we make it right.",
  },
];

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
            {stats.map((stat) => (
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
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={item}
                className="rounded-2xl border border-white/10 bg-white/5 p-8"
              >
                <value.icon className="size-8 text-accent" aria-hidden />
                <h3 className="mt-4 font-heading text-xl text-white">
                  {value.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-text-muted-dark">
                  {value.description}
                </p>
              </motion.div>
            ))}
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
```

Add metadata export at the TOP of the file (before the component):

```jsx
export const metadata = {
  title: "About Us | Maple Grounds Co.",
  description:
    "Meet the team behind York Region&apos;s most trusted landscaping company. Serving Newmarket, Aurora, and Bradford since 2012.",
};
```

WAIT — the page is "use client" for Framer Motion, so metadata won't work. FIX: Move metadata to a separate layout.js OR remove "use client" and wrap only the animated sections in client components.

RECOMMENDED FIX: Remove "use client" from page.js and create separate client components for Story, Stats, and Values sections. BUT for simplicity, let's just remove the metadata export and accept that this page won't have custom metadata (it will inherit from root layout).

SIMPLER FIX: Remove the metadata export entirely. The page will use the default from layout.js.

Remove these lines:

```jsx
export const metadata = {
  title: "About Us | Maple Grounds Co.",
  description:
    "Meet the team behind York Region&apos;s most trusted landscaping company. Serving Newmarket, Aurora, and Bradford since 2012.",
};
```

FINAL: The page.js should start with "use client" and NOT have a metadata export.

---

FINAL CHECKS:

1. Run `npm run build` — must have ZERO errors
2. Navigate to http://localhost:3000/about and verify:
   - Hero shows real photo
   - Story section has 2-column layout (text + photo)
   - Stats strip shows 4 stats (15+, 500+, 7, 4.9)
   - Values section is dark with 3 cards (Clock, DollarSign, Shield icons)
   - Team section shows 3 cards with real photos from photos.team
   - CTA section at bottom
3. Test responsive at 375px, 768px, 1280px:
   - Story section stacks to 1 column on mobile
   - Stats grid is 2x2 on mobile, 4x1 on desktop
   - Values and team grids are 1 column on mobile, 3 on desktop
   - No horizontal scroll

CURSORRULES COMPLIANCE:
- ✅ All apostrophes escaped with &apos;
- ✅ No emoji
- ✅ No hardcoded hex
- ✅ Page file under 300 lines (it's about 240)
- ✅ Mobile-first responsive

---

DONE. Run `npm run build` and verify zero errors before moving to TASK 5.
```

---

## TASK 5: Phase 5 — Contact Page

```
READ .cursorrules BEFORE STARTING. Phase 5: Contact page with form and info card.

CONTEXT — Current State:
- HeroSub component exists
- photos.js exists with photos.hero.contact
- services.js has 6 services for dropdown
- siteConfig in lib/metadata.js has: phone, phoneHref, email
- CtaSection exists
- NO app/contact/page.js exists yet
- NO components/sections/ContactForm.jsx exists yet

GOAL:
Build a contact page at /contact with:
1. HeroSub with photo
2. Two-column section: ContactForm (left) + Info Card (right)
3. Map placeholder section
4. CtaSection

---

STEP 1: Create components/sections/ContactForm.jsx

This is a CLIENT component with form state. Uses same input styling as homepage hero form.

Form fields:
- Row 1 (2-col grid): Name + Phone
- Row 2: Email (full width)
- Row 3: Service select (dropdown with 6 services from lib/services)
- Row 4: Message textarea (4 rows)
- Row 5: Submit button (btn-primary, full width, ArrowRight icon)

Success state: Green box with CheckCircle icon + message.

Input styling (from HeroHome.jsx):
```
w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text
placeholder:text-text-muted outline-none transition-all
focus:border-accent focus:ring-2 focus:ring-accent/20
```

Create this exact file:

```jsx
"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { services } from "@/lib/services";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production: POST to webhook or API route
    setSubmitted(true);
  };

  return (
    <div>
      <h2 className="font-heading text-2xl text-text">Send Us a Message</h2>
      <p className="mt-1 font-body text-sm text-text-secondary">
        Fill out the form below and we&apos;ll get back to you within 24 hours.
      </p>

      {submitted ? (
        <div className="mt-6 flex flex-col items-center gap-3 rounded-xl bg-primary/5 p-8 text-center">
          <CheckCircle className="size-10 text-primary" />
          <p className="font-heading text-xl text-text">Thank you!</p>
          <p className="font-body text-sm text-text-secondary">
            We&apos;ll be in touch within 24 hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Row 1: Name + Phone */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              required
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          {/* Row 2: Email */}
          <input
            type="email"
            placeholder="Email Address"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
          />

          {/* Row 3: Service */}
          <select
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
            required
            className="w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
          >
            <option value="">Select a Service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>

          {/* Row 4: Message */}
          <textarea
            placeholder="Tell us about your project..."
            rows={4}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="min-h-[120px] w-full resize-none rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text placeholder:text-text-muted outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
          />

          {/* Submit */}
          <button
            type="submit"
            className="btn-primary flex w-full items-center justify-center gap-2"
          >
            Send Message
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </form>
      )}
    </div>
  );
}
```

---

STEP 2: Create app/contact/page.js

This page has 4 sections:

1. HeroSub (with photos.hero.contact)
2. Form + Info Card (2-column layout on desktop)
3. Map Placeholder (full-width placeholder for future Google Maps embed)
4. CtaSection

Info Card contains:
- Phone (with icon, clickable tel: link)
- Email (with icon, clickable mailto: link)
- Hours (with icon, static text)
- Location (with icon, service area text)
- Small trust badge at bottom (Shield icon + "Licensed & Insured")

Icons: Phone, Mail, Clock, MapPin, Shield (from lucide-react)

Create this exact file:

```jsx
import { Phone, Mail, Clock, MapPin, Shield } from "lucide-react";
import HeroSub from "@/components/sections/HeroSub";
import ContactForm from "@/components/sections/ContactForm";
import CtaSection from "@/components/sections/CtaSection";
import { photos } from "@/lib/photos";
import { siteConfig } from "@/lib/metadata";

export const metadata = {
  title: "Contact Us | Maple Grounds Co.",
  description:
    "Get a free landscaping estimate. Call (905) 555-0234 or fill out our form. Serving Newmarket, Aurora, Bradford.",
};

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <HeroSub
        title="Get a Free Estimate"
        subtitle="Tell us about your project and we&apos;ll get back to you within 24 hours."
        label="Contact Us"
        image={photos.hero.contact}
      />

      {/* Form + Info */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Left: Form (3 columns) */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Right: Info Card (2 columns) */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-white p-8 shadow-card">
                <h3 className="font-heading text-xl text-text">Contact Info</h3>

                <div className="mt-6 space-y-6">
                  {/* Phone */}
                  <div className="flex items-center gap-3">
                    <Phone className="size-5 shrink-0 text-accent" aria-hidden />
                    <a
                      href={siteConfig.phoneHref}
                      className="font-body text-lg font-semibold text-text hover:text-accent"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3">
                    <Mail className="size-5 shrink-0 text-accent" aria-hidden />
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-body text-sm text-text hover:text-accent"
                    >
                      {siteConfig.email}
                    </a>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                    <div className="font-body text-sm text-text-secondary">
                      <p>Mon&ndash;Fri 7am&ndash;6pm</p>
                      <p>Sat 8am&ndash;4pm</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                    <p className="font-body text-sm text-text-secondary">
                      Serving Newmarket, Aurora, Bradford &amp; surrounding areas
                    </p>
                  </div>
                </div>

                {/* Trust Badge */}
                <div className="mt-8 flex items-center gap-2 rounded-lg border border-border bg-background-alt px-4 py-3">
                  <Shield className="size-4 text-accent" aria-hidden />
                  <span className="font-body text-sm text-text-muted">
                    Licensed &amp; Insured in Ontario
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-background-alt py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-8">
          <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-2xl bg-primary-dark/5 md:h-[400px]">
            <div className="flex flex-col items-center gap-3 text-text-muted">
              <MapPin className="size-10" aria-hidden />
              <p className="font-body text-sm">Interactive Map Coming Soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaSection />
    </main>
  );
}
```

---

FINAL CHECKS:

1. Run `npm run build` — must have ZERO errors
2. Navigate to http://localhost:3000/contact and verify:
   - Hero shows real photo
   - Form has all 5 fields (name, phone, email, service, message)
   - Service dropdown shows all 6 services
   - Submit button works (shows success state)
   - Info card on right shows phone, email, hours, location, trust badge
   - Phone and email are clickable links
   - Map placeholder shows centered icon + text
   - CTA section at bottom
3. Test responsive at 375px, 768px, 1280px:
   - Form and info card stack to 1 column on mobile
   - Name/Phone inputs stack to 1 column on mobile
   - Form is full-width on mobile
   - No horizontal scroll

CURSORRULES COMPLIANCE:
- ✅ All apostrophes escaped with &apos;
- ✅ No emoji
- ✅ No hardcoded hex
- ✅ Component under 200 lines, page under 300
- ✅ Mobile-first responsive

---

DONE. Run `npm run build` and verify zero errors before moving to TASK 6.
```

---

## TASK 6: Phase 6 — Final Polish

```
READ .cursorrules BEFORE STARTING. Phase 6: Final quality assurance and polish pass.

CONTEXT — Current State:
- All 5 pages exist: Home, Services, Portfolio, About, Contact
- All components use real Unsplash photos from lib/photos.js
- All data lives in lib/ files
- Design tokens defined in tailwind.config.js and globals.css

GOAL:
Run through the full site and verify every item in the checklist. Fix any issues found.

---

CHECKLIST — Verify Each Item:

## 1. PHOTOS
- [ ] Homepage hero has real background photo (not img-placeholder)
- [ ] All 6 service cards on homepage show real photos
- [ ] All 3 project cards on homepage show real photos
- [ ] Footer photo grid shows 6 real thumbnail photos
- [ ] Services page hero has real photo
- [ ] Portfolio page hero has real photo
- [ ] All 8 portfolio project cards show real photos
- [ ] About page hero has real photo
- [ ] About page story section has real photo
- [ ] All 3 team cards on about page show real photos
- [ ] Contact page hero has real photo
- [ ] No img-placeholder divs remain EXCEPT as fallbacks (check with browser DevTools)

## 2. RESPONSIVE DESIGN
Test each page at 375px, 768px, and 1280px:

### Homepage
- [ ] Nav hamburger works on mobile, menu opens/closes smoothly
- [ ] Hero text doesn't overflow at any width
- [ ] Hero form is full-width on mobile
- [ ] Service cards are 1 column on mobile, 2 on tablet, 3 on desktop
- [ ] Project cards are 1 column on mobile, 3 on desktop
- [ ] Testimonial cards are 1 column on mobile, 3 on desktop
- [ ] Footer columns stack to 1 column on mobile
- [ ] No horizontal scroll at ANY breakpoint

### Services Page
- [ ] Hero text doesn't overflow
- [ ] Service cards stack to 1 column on mobile
- [ ] HowItWorks steps stack to 1 column on mobile, 3 on desktop
- [ ] FAQ accordion is full-width on mobile
- [ ] No horizontal scroll

### Portfolio Page
- [ ] Filter buttons wrap on mobile (don't overflow)
- [ ] Project grid is 1 column on mobile, 2 on desktop
- [ ] Project cards are h-96 (taller than homepage)
- [ ] Filter transitions are smooth (AnimatePresence working)
- [ ] No horizontal scroll

### About Page
- [ ] Story section is 1 column on mobile, 2 on desktop
- [ ] Stats grid is 2x2 on mobile, 4x1 on desktop
- [ ] Values cards are 1 column on mobile, 3 on desktop
- [ ] Team cards are 1 column on mobile, 3 on desktop
- [ ] No horizontal scroll

### Contact Page
- [ ] Form and info card are 1 column on mobile, 2 on desktop
- [ ] Name/Phone inputs are 1 column on mobile, 2 on tablet+
- [ ] Form inputs are full-width on mobile
- [ ] Submit button is full-width
- [ ] Map placeholder shows correctly
- [ ] No horizontal scroll

## 3. BUTTONS & CTAs
- [ ] Every primary CTA uses .btn-primary class (gold gradient)
- [ ] Every secondary CTA uses .btn-secondary class (border style)
- [ ] ArrowRight icon appears inside primary buttons
- [ ] Phone icon appears inside phone link CTAs
- [ ] All buttons have hover states (lift or color change)
- [ ] No more than ONE primary CTA per section

## 4. TYPOGRAPHY
- [ ] All h1/h2/h3 use font-heading (DM Serif Display)
- [ ] All body text uses font-body (Inter)
- [ ] No stray font families (check DevTools computed styles)
- [ ] Text hierarchy is clear: h1 largest → h2 → h3 → body

## 5. SPACING
- [ ] All sections use py-20 md:py-28 (consistent vertical rhythm)
- [ ] Card grids use gap-6
- [ ] All content constrained to max-w-content (1200px)
- [ ] Horizontal padding is px-6 md:px-8
- [ ] No cramped or overly-spacious sections

## 6. ACCESSIBILITY
- [ ] All images have alt text (even if empty alt="")
- [ ] Icon-only buttons have aria-label (hamburger menu)
- [ ] Decorative elements have aria-hidden
- [ ] Form inputs have proper type attributes (email, tel, text)
- [ ] Color contrast meets WCAG AA (test with browser tools)

## 7. APOSTROPHES
Search ENTIRE codebase for unescaped apostrophes in JSX text. Replace with &apos;.

Common culprits:
- "We'll" → "We&apos;ll"
- "don't" → "don&apos;t"
- "you're" → "you&apos;re"
- "it's" → "it&apos;s"
- "can't" → "can&apos;t"
- "isn't" → "isn&apos;t"
- "won't" → "won&apos;t"
- "Let's" → "Let&apos;s"
- "We're" → "We&apos;re"

Use global search in your editor:
- Search for: `'` (single quote) in .jsx and .js files
- Check each occurrence — if it's inside JSX text content, replace with &apos;

## 8. NO EMOJI
- [ ] Search codebase for emoji unicode ranges
- [ ] Remove ANY emoji found (replace with text or icons)
- [ ] Verify no 🌟 🏡 🌳 or other emoji in rendered UI

## 9. DATA ORGANIZATION
- [ ] All service data in lib/services.js
- [ ] All project data in lib/projects.js
- [ ] All testimonial data in lib/testimonials.js
- [ ] All team data in lib/team.js
- [ ] All photo URLs in lib/photos.js
- [ ] All site metadata in lib/metadata.js
- [ ] NO inline data arrays in page files

## 10. METADATA
- [ ] Homepage has unique title + description
- [ ] Services page has unique title + description
- [ ] Portfolio page has unique title + description
- [ ] About page has unique title + description (OR inherits from layout if client component)
- [ ] Contact page has unique title + description
- [ ] All titles include "Maple Grounds Co." or "| Maple Grounds Co."
- [ ] All descriptions are under 160 characters

## 11. DARK/LIGHT RHYTHM
Verify sections alternate between light and dark:

### Homepage
- [ ] Hero: dark
- [ ] TrustStrip: light
- [ ] ServicesGrid: light
- [ ] ProjectShowcase: dark
- [ ] TestimonialsSection: light-alt
- [ ] CtaSection: dark
(Pattern: dark → light → light → dark → light-alt → dark ✅)

### Services Page
- [ ] HeroSub: dark
- [ ] ServicesGrid: light
- [ ] HowItWorks: dark
- [ ] FaqSection: light-alt
- [ ] CtaSection: dark
(Pattern: dark → light → dark → light-alt → dark ✅)

### Portfolio Page
- [ ] HeroSub: dark
- [ ] PortfolioGrid: light
- [ ] CtaSection: dark
(Pattern: dark → light → dark ✅)

### About Page
- [ ] HeroSub: dark
- [ ] Story: light
- [ ] Stats: light-alt
- [ ] Values: dark
- [ ] Team: light
- [ ] CtaSection: dark
(Pattern: dark → light → light-alt → dark → light → dark ✅)

### Contact Page
- [ ] HeroSub: dark
- [ ] Form+Info: light
- [ ] Map: light-alt
- [ ] CtaSection: dark
(Pattern: dark → light → light-alt → dark ✅)

## 12. FRAMER MOTION
- [ ] All sections fade in on scroll (whileInView)
- [ ] Card grids use stagger animation
- [ ] Hero sections use cascade delays (0.1, 0.2, 0.3, 0.4s)
- [ ] Animations feel smooth, not janky (test on slow device if possible)
- [ ] No bouncing, spinning, or excessive motion

## 13. BUILD & DEPLOY READINESS
- [ ] Run `npm run build` — ZERO errors
- [ ] Run `npm run build` — ZERO warnings (or acceptable warnings only)
- [ ] All routes generate successfully (/, /services, /portfolio, /about, /contact)
- [ ] Check .next/static for generated pages
- [ ] Test production build: `npm run start`
- [ ] All pages load correctly in production mode

## 14. PHONE NUMBER CONSISTENCY
- [ ] Phone number (905) 555-0234 appears in Nav
- [ ] Phone number appears in Footer
- [ ] Phone number appears in CtaSection (all pages)
- [ ] Phone number appears on Contact page info card
- [ ] All phone links use tel:+19055550234 format
- [ ] No other phone numbers in codebase

## 15. FINAL VISUAL QA
Open each page in browser and visually inspect:

- [ ] Homepage looks professional, not AI-generated
- [ ] Services page layout is clean and readable
- [ ] Portfolio page filter works smoothly
- [ ] About page tells a cohesive story
- [ ] Contact page form is easy to use
- [ ] Nav shadow appears on scroll (all pages)
- [ ] Footer looks complete (brand, photos, contact, service areas)
- [ ] All hover states work (buttons, cards, links)
- [ ] No broken images (check browser console for 404s)
- [ ] No layout shifts or flashing on page load

---

ACTION ITEMS:

If you find any issues during this checklist:

1. FIX the issue immediately
2. RE-RUN `npm run build` to verify the fix
3. CHECK the affected page in browser
4. MARK the checklist item as complete

If ALL items pass:
1. Run final `npm run build` — confirm ZERO errors
2. Commit all changes
3. Mark Phase 6 as COMPLETE

---

CURSORRULES COMPLIANCE FINAL CHECK:
- ✅ All apostrophes escaped
- ✅ No emoji anywhere
- ✅ No hardcoded hex (Tailwind tokens only)
- ✅ No file over 200 lines (components) / 300 lines (pages)
- ✅ All data in /lib/ files
- ✅ Responsive at 375px / 768px / 1280px
- ✅ Photo-forward design (real images, not placeholders)
- ✅ Dark/light rhythm throughout
- ✅ One primary CTA per section max
- ✅ All buttons use .btn-primary or .btn-secondary

---

DONE. Site is ready for deployment. Run `npm run build` one final time and verify zero errors.
```

---

## END OF CURSOR TASKS

**COMPLETION CHECKLIST:**

After completing all 6 tasks, verify:

- [ ] `npm run build` produces zero errors
- [ ] All 5 pages exist and load correctly
- [ ] Every image area shows a real Unsplash photo
- [ ] All apostrophes are escaped
- [ ] Zero emoji in the entire codebase
- [ ] All buttons use btn-primary or btn-secondary
- [ ] Phone number is consistent across all pages
- [ ] Nav shadow works on all pages
- [ ] Mobile menu works on all pages
- [ ] Responsive at 375px / 768px / 1280px with no horizontal scroll
- [ ] All metadata exports are unique per page
- [ ] All data lives in /lib/ files

**DELIVERABLES:**

When all tasks are complete, the project will have:

1. **5 complete pages**: Home, Services, Portfolio, About, Contact
2. **14 reusable components**: HeroHome, HeroSub, ServicesGrid, ProjectShowcase, TestimonialsSection, CtaSection, TrustStrip, WhyUs, HowItWorks, FaqSection, PortfolioGrid, ContactForm, ServiceCard, ProjectCard, TestimonialCard, TeamCard
3. **6 data files**: services.js, projects.js, testimonials.js, team.js, photos.js, metadata.js
4. **Real photos everywhere**: 40+ Unsplash images across the site
5. **Production-ready build**: Zero errors, fully responsive, accessible

The site is now ready for deployment to Vercel or any Next.js hosting platform.
