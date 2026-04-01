# Master Plan — Maple Grounds Co.

**5 pages**: Homepage (DONE), Services, Portfolio, About, Contact
**Stack**: Next.js 14 (App Router) + Tailwind CSS + shadcn/ui + Framer Motion + lucide-react

> **RULE**: Do NOT start the next phase until the previous phase is approved.
> After each phase, run `npm run build` — zero errors required.

---

## Phase 1 — Photo Infrastructure & Shared Components

### What to do
Set up Unsplash image support, create a curated photo library, build the reusable sub-page hero, and update the homepage to use real photos instead of placeholders.

### Agent Prompt
```
READ .cursorrules before starting. Phase 1: Photo infrastructure and shared components.

TASK 1: Update next.config.mjs to allow Unsplash images:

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

TASK 2: Create lib/photos.js with curated Unsplash URLs.

Search Unsplash for high-quality landscape/outdoor photos and create this file:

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

IMPORTANT: Test each URL in your browser. If any 404, replace it with a working
Unsplash landscape/garden/outdoor photo. Search terms to use:
- "landscaping backyard patio" for projects/hero
- "green lawn mowing" for lawn care
- "stone patio outdoor" for hardscaping
- "flower garden design" for garden design
- "landscape lighting night" for lighting
- "sprinkler irrigation lawn" for irrigation

TASK 3: Create components/sections/HeroSub.jsx — reusable sub-page hero:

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

TASK 4: Update the homepage components to use real photos.

Update ServiceCard.jsx — replace the img-placeholder div with next/image:
- Import Image from "next/image" and photos from "@/lib/photos"
- In the image area: if photos.services[service.slug] exists, render
  <Image src={photos.services[service.slug]} alt={service.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
  Otherwise keep the img-placeholder fallback with Camera icon.

Update ProjectCard.jsx — same approach:
- Use photos.projects[index] as src (pass index as prop or use project.id - 1)
- Keep the gradient overlay and text at bottom

Update Footer.jsx — replace the img-placeholder grid with real photos:
- Import Image from "next/image" and photos from "@/lib/photos"
- Map over photos.footer array, render <Image> in each grid cell

Update HeroHome.jsx — add a background photo:
- Import Image from "next/image" and photos from "@/lib/photos"
- Replace the img-placeholder div with:
  <Image src={photos.hero.home} alt="" fill className="object-cover" sizes="100vw" priority />

Run `npm run build` — zero errors.
```

---

## Phase 2 — Services Hub Page

### What to do
Build the services hub page with all 6 services, a "How It Works" process section, FAQs, and CTA.

### Agent Prompt
```
READ .cursorrules before starting. Phase 2: Services hub page.

Create app/services/page.js with these sections in order:

SECTION 1 — HeroSub
- Import HeroSub from @/components/sections/HeroSub
- Import photos from @/lib/photos
- Props: title="Our Services", subtitle="Everything your property needs — from weekly maintenance to full landscape transformations.", label="What We Do", image={photos.hero.services}

SECTION 2 — Services Grid (reuse from homepage)
- Import ServicesGrid from @/components/sections/ServicesGrid
- Renders the same 6-card grid

SECTION 3 — How It Works (dark section)
- Create components/sections/HowItWorks.jsx ("use client")
- Dark bg (bg-primary-dark), centered content
- SectionLabel: "Our Process" (dark variant: border border-white/10 bg-white/10 text-white)
- H2: "How It Works" (text-white)
- 3 steps in a 3-column grid (grid-cols-1 md:grid-cols-3 gap-8)
  Step 1: number "01" in accent color (font-heading text-5xl text-accent), title "Book a Consultation", description "Walk your property with our team. We'll discuss your goals, assess the space, and outline a plan."
  Step 2: "02", "We Design & Quote", "Receive a detailed proposal with clear pricing, timeline, and material specs — no surprises."
  Step 3: "03", "We Build It", "Our crew handles everything. You get progress updates and a final walkthrough before we wrap up."
- Each step: number at top, h3 title (text-white font-heading text-xl), p description (text-text-muted-dark text-sm)
- Use Framer Motion stagger on the 3 steps

SECTION 4 — FAQ
- Create components/sections/FaqSection.jsx ("use client")
- Light bg (bg-background-alt)
- SectionLabel: "FAQ", H2: "Common Questions"
- Use shadcn Accordion component (already installed at @/components/ui/accordion)
- 6 questions with answers about landscaping services:
  1. "How much does landscaping cost?" — "Every property is different. We provide free, detailed estimates..."
  2. "Do you offer maintenance plans?" — "Yes. Weekly, bi-weekly, and seasonal packages..."
  3. "Are you licensed and insured?" — "Absolutely. We carry full liability insurance..."
  4. "What areas do you serve?" — "Newmarket, Aurora, Bradford, King City..."
  5. "How long does a typical project take?" — "Lawn care: same day. Hardscaping: 1-3 weeks..."
  6. "When should I start planning my landscaping project?" — "Ideally in early spring..."
- Style the accordion items:
  - Trigger: font-body text-base font-semibold text-text, py-4, border-b border-border
  - Content: font-body text-sm text-text-secondary leading-relaxed, pt-2 pb-4
  - ChevronDown icon from lucide-react that rotates on open

SECTION 5 — CTA
- Import CtaSection from @/components/sections/CtaSection

PAGE METADATA:
export const metadata = {
  title: "Landscaping Services | Maple Grounds Co.",
  description: "Lawn care, hardscaping, garden design, irrigation, landscape lighting, and seasonal cleanup in York Region, Ontario.",
};

Run `npm run build` — zero errors.
```

---

## Phase 3 — Portfolio Page

### What to do
Build a filterable project gallery showcasing all 8 projects with large photo cards.

### Agent Prompt
```
READ .cursorrules before starting. Phase 3: Portfolio page.

Create app/portfolio/page.js ("use client" — needs filter state):

SECTION 1 — HeroSub
- title="Our Work", subtitle="A look at landscape transformations across York Region.", label="Portfolio", image={photos.hero.portfolio}

SECTION 2 — Filter Bar + Project Grid
- Import projects from @/lib/projects and photos from @/lib/photos
- Filter bar: horizontal row of buttons
  Categories: "All", "Hardscaping", "Full Landscape", "Garden", "Lawn", "Irrigation", "Lighting"
  Active filter: btn-primary style (py-2 px-5 text-sm)
  Inactive: bg-background-alt border border-border text-text-secondary py-2 px-5 text-sm rounded-[10px] hover:border-text-muted transition
  Use useState for active filter. "All" selected by default.
- Project grid: grid-cols-1 md:grid-cols-2 gap-6
  - Taller cards than homepage: h-96 (384px)
  - Each card: relative, overflow-hidden, rounded-2xl
  - Background: <Image src={photos.projects[index]} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
  - Gradient overlay: bg-gradient-to-t from-primary-dark/80 via-primary-dark/20 to-transparent
  - Bottom content (absolute, p-8): h3 title (font-heading text-2xl text-white), category + location (text-sm text-text-muted-dark), 2-line description (text-sm text-text-on-dark mt-2)
  - card-lift hover
- Filter: when a category is selected, show only matching projects. "All" shows everything.
- Use Framer Motion AnimatePresence for smooth filter transitions:
  - Wrap grid items in <motion.div layout> with fade in/out
  - layoutId={project.id} for smooth reflow

SECTION 3 — CTA
- Import and render CtaSection

PAGE METADATA (set at top, outside the client component — OR use generateMetadata):
Since the page is "use client", move metadata to a separate layout.js in app/portfolio/
OR render the filter section as a separate client component and keep page.js as server component.

RECOMMENDED APPROACH: Keep page.js as a SERVER component. Create a client component
components/sections/PortfolioGrid.jsx for the filter + grid logic. Import it into page.js.

page.js structure:
- export metadata
- HeroSub (server)
- PortfolioGrid (client — filter state)
- CtaSection (client)

Run `npm run build` — zero errors.
```

---

## Phase 4 — About Page

### What to do
Build the about page: company story with photo, team section, values/stats, and CTA.

### Agent Prompt
```
READ .cursorrules before starting. Phase 4: About page.

TASK 1: Create lib/team.js:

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

TASK 2: Create components/cards/TeamCard.jsx:
- Import Image from "next/image"
- Props: { member, image }
- Photo area: relative h-72 w-full overflow-hidden rounded-2xl
  - If image: <Image src={image} alt={member.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
  - Else: img-placeholder with Camera icon
- Below photo: mt-4
  - Name: font-heading text-xl text-text
  - Role: font-body text-sm text-accent font-medium
  - Bio: mt-2 font-body text-sm text-text-secondary leading-relaxed

TASK 3: Create app/about/page.js with these sections:

SECTION 1 — HeroSub
- title="About Maple Grounds Co.", subtitle="York Region's trusted landscaping partner since 2012.", label="Our Story", image={photos.hero.about}

SECTION 2 — Story Section (light bg)
- Two-column layout: lg:grid-cols-2 gap-12 items-center
- Left column: text content
  - SectionLabel: "Who We Are"
  - H2: "Built on Reputation, Grown by Referrals"
  - Two paragraphs of company story (font-body text-base text-text-secondary leading-relaxed):
    P1: "Maple Grounds started in 2012 when Marcus Reid left a corporate desk job to pursue what he loved — transforming outdoor spaces. What began as a one-man operation with a borrowed trailer has grown into York Region's go-to landscaping team."
    P2: "Today, we serve homeowners across Newmarket, Aurora, and Bradford with a simple promise: show up on time, communicate clearly, and leave your property looking better than you imagined. Eighty percent of our work comes from referrals — and we intend to keep it that way."
- Right column: large photo
  - relative h-[400px] md:h-[500px] overflow-hidden rounded-2xl shadow-image
  - <Image src={photos.hero.about} fill className="object-cover" sizes="50vw" />

SECTION 3 — Stats Strip (bg-background-alt)
- 4 stats in a horizontal row (grid-cols-2 md:grid-cols-4 gap-8)
- Each stat:
  - Number: font-heading text-4xl text-accent (e.g., "15+", "500+", "7", "4.9")
  - Label: font-body text-sm text-text-secondary mt-1 (e.g., "Years", "Projects", "Areas Served", "Avg Rating")
- Use Framer Motion fade-in-up with stagger

SECTION 4 — Values (dark section)
- bg-primary-dark
- SectionLabel (dark variant): "Our Values"
- H2: "What Drives Us" (text-white)
- 3 value cards in grid-cols-1 md:grid-cols-3 gap-6
  Each card: bg-white/5 border border-white/10 rounded-2xl p-8
  - Icon: lucide icon in text-accent size-8 (Clock = "Reliability", DollarSign = "Transparent Pricing", Shield = "Quality Guaranteed")
  - H3: font-heading text-xl text-white mt-4
  - P: text-text-muted-dark text-sm leading-relaxed mt-2
  - Short description for each value

SECTION 5 — Team Section (light bg)
- SectionLabel: "Our Team"
- H2: "The People Behind the Work"
- 3 TeamCards in grid-cols-1 md:grid-cols-3 gap-8
- Import photos.team array for images

SECTION 6 — CTA
- CtaSection component

METADATA:
export const metadata = {
  title: "About Us | Maple Grounds Co.",
  description: "Meet the team behind York Region's most trusted landscaping company. Serving Newmarket, Aurora, and Bradford since 2012.",
};

Run `npm run build` — zero errors.
```

---

## Phase 5 — Contact Page

### What to do
Build the contact page with a form and business info card.

### Agent Prompt
```
READ .cursorrules before starting. Phase 5: Contact page.

Create app/contact/page.js:

SECTION 1 — HeroSub
- title="Get a Free Estimate", subtitle="Tell us about your project and we'll get back to you within 24 hours.", label="Contact Us", image={photos.hero.contact}

SECTION 2 — Form + Info (light bg)
- Two-column layout: lg:grid-cols-5 gap-12
- Left column (lg:col-span-3): Contact form
  Create components/sections/ContactForm.jsx ("use client"):
  - H2: "Send Us a Message" (font-heading text-2xl text-text)
  - Form with fields:
    - Row 1 (2-col grid): Name input + Phone input
    - Row 2: Email input (full width)
    - Row 3: Service select dropdown (6 services from @/lib/services)
    - Row 4: Message textarea (4 rows)
    - Row 5: Submit button (btn-primary, full width, "Send Message" + ArrowRight icon)
  - Input styling (same as homepage hero form):
    w-full rounded-xl border border-border bg-white px-4 py-3 font-body text-sm text-text
    placeholder:text-text-muted outline-none transition-all
    focus:border-accent focus:ring-2 focus:ring-accent/20
  - Select: same styling
  - Textarea: same styling, min-h-[120px] resize-none
  - Success state: green box with CheckCircle icon + "Thank you! We'll be in touch within 24 hours."
  - Form handler: POST to process.env.NEXT_PUBLIC_GHL_WEBHOOK (or just setState for demo)

- Right column (lg:col-span-2): Info card
  - bg-white rounded-2xl shadow-card p-8
  - H3: "Contact Info" (font-heading text-xl text-text)
  - Contact items (space-y-6, mt-6):
    - Phone: Phone icon (text-accent) + "(905) 555-0234" as tel: link, font-semibold text-lg
    - Email: Mail icon (text-accent) + "hello@maplegrounds.ca" as mailto: link
    - Hours: Clock icon (text-accent) + "Mon–Fri 7am–6pm / Sat 8am–4pm"
    - Location: MapPin icon (text-accent) + "Serving Newmarket, Aurora, Bradford & surrounding areas"
  - Below contact items (mt-8):
    - Small trust row: Shield icon + "Licensed & Insured in Ontario" (text-sm text-text-muted)

SECTION 3 — Map Placeholder (bg-background-alt)
- Full-width section with max-w-content
- Rounded-2xl overflow-hidden, h-[300px] md:h-[400px]
- Content: bg-primary-dark/5 with centered text "Interactive Map Coming Soon" + MapPin icon
  (This is where a Google Maps embed would go later)

SECTION 4 — CTA
- CtaSection component

METADATA:
export const metadata = {
  title: "Contact Us | Maple Grounds Co.",
  description: "Get a free landscaping estimate. Call (905) 555-0234 or fill out our form. Serving Newmarket, Aurora, Bradford.",
};

Run `npm run build` — zero errors.
```

---

## Phase 6 — Final Polish

### Agent Prompt
```
READ .cursorrules before starting. Phase 6: Final polish pass.

CHECKLIST — verify each item:

1. PHOTOS: Every image area on every page uses a real Unsplash photo via next/image.
   - Homepage hero, service cards, project cards, footer grid
   - Sub-page heroes (services, portfolio, about, contact)
   - About page story section, team cards
   Check that no img-placeholder divs remain UNLESS there's truly no photo for that spot.

2. RESPONSIVE: Open each page at 375px, 768px, and 1280px:
   - Nav hamburger works, mobile menu opens/closes smoothly
   - Hero text doesn't overflow at any width
   - Card grids stack to single column on mobile
   - Form inputs are full-width on mobile
   - Footer columns stack on mobile
   - No horizontal scroll at ANY breakpoint

3. BUTTONS: Every CTA uses btn-primary or btn-secondary.
   - ArrowRight icon inside primary buttons
   - Phone icon inside call links
   - One primary CTA per section maximum

4. TYPOGRAPHY: Verify font-heading on all h1/h2/h3, font-body on all body text.
   No stray font changes.

5. SPACING: Consistent section padding (py-20 md:py-28), card gaps (gap-6),
   content width (max-w-content).

6. ACCESSIBILITY: aria-labels on icon-only buttons, alt text on all images,
   form labels (even if visually hidden).

7. APOSTROPHES: Search entire codebase for unescaped ' in JSX text.
   Replace with &apos; — common in: "We'll", "don't", "you're", "it's", etc.

8. ZERO EMOJI: Search for unicode emoji ranges. Remove any found.

9. DATA: All content lives in /lib/ files. No inline data arrays in page files.

10. METADATA: Every page has unique title + description export.

Run `npm run build` — zero errors on all routes.
```

---

## Verification Checklist (Run After Phase 6)

- [ ] `npm run build` — zero errors, all routes generate
- [ ] Every image area has a real Unsplash photo (check each page visually)
- [ ] Zero emoji characters in codebase
- [ ] All buttons use btn-primary / btn-secondary
- [ ] Phone number (905) 555-0234 on every page with a CTA
- [ ] All apostrophes escaped with `&apos;`
- [ ] Nav shadow appears on scroll
- [ ] Mobile menu works on all pages
- [ ] Framer Motion fade-in on all sections
- [ ] Every page has unique metadata
- [ ] No file over 200 lines (components) / 300 lines (pages)
- [ ] All data in /lib/ files
- [ ] Responsive at 375px / 768px / 1280px — no horizontal scroll
