# Master Plan — Maple Grounds Co.

**Company**: Maple Grounds Co. — Residential & commercial landscaping, York Region ON
**Stack**: Next.js 14 (App Router) + Tailwind CSS + shadcn/ui + Framer Motion
**Pages**: 14 total (homepage, 6 services, about, contact, portfolio, blog index, blog post, 3 locations)

> **CRITICAL RULE**: Do NOT start the next phase until the previous phase is explicitly approved.
> After each phase, run `npm run build` and confirm zero errors before requesting approval.

---

## Sitemap & Content Architecture

| Page | Route | Purpose |
|------|-------|---------|
| Homepage | `/` | Hero, services overview, project gallery, testimonials, CTA |
| Services Hub | `/services` | All 6 services grid + how-it-works + FAQ |
| Lawn Care | `/services/lawn-care` | Detail page |
| Hardscaping | `/services/hardscaping` | Detail page |
| Garden Design | `/services/garden-design` | Detail page |
| Seasonal Cleanup | `/services/seasonal-cleanup` | Detail page |
| Irrigation | `/services/irrigation-systems` | Detail page |
| Landscape Lighting | `/services/landscape-lighting` | Detail page |
| Portfolio | `/portfolio` | Project gallery with filterable categories |
| About | `/about` | Story, team, values, stats |
| Contact | `/contact` | Form + info card |
| Blog Index | `/blog` | Article cards |
| Blog Post | `/blog/[slug]` | Individual article |
| Newmarket | `/locations/newmarket` | Local SEO page |
| Aurora | `/locations/aurora` | Local SEO page |
| Bradford | `/locations/bradford` | Local SEO page |

---

## Phase 0 — Project Scaffold

### What to do
Set up a fresh Next.js 14 project (or refactor the existing one). Install dependencies, configure Tailwind with our design tokens, set up fonts, folder structure, and path aliases.

### Agent Prompt
```
You are building a landscaping company website for "Maple Grounds Co." in Newmarket, Ontario.

READ .cursorrules first — follow every rule exactly.

PHASE 0 TASKS:
1. Initialize Next.js 14 with App Router (or clean the existing project — remove all plumbing content)
2. Install dependencies: tailwindcss, framer-motion, @shadcn/ui (init with: npx shadcn@latest init)
3. Install shadcn components: button, input, select, textarea, accordion, badge
4. Configure tailwind.config.js with these EXACT design tokens from .cursorrules:
   - All colors (primary, accent, background, text, border — see .cursorrules section 2)
   - Font families: heading = "DM Serif Display", body = "Inter"
   - Shadows: card, card-hover, nav, image (exact values in .cursorrules)
   - Border radius: 2xl = 20px (keep Tailwind defaults for the rest)
   - Max-width: content = 1200px
5. Set up next/font/google for DM Serif Display (weight 400) and Inter (weights 400, 500, 600, 700)
6. Configure jsconfig.json with "@/*" path alias pointing to project root
7. Create the folder structure from .cursorrules section 1 (components/layout, components/ui, components/sections, components/cards, components/icons, lib/)
8. Write globals.css with:
   - Tailwind directives
   - body { color and background from tokens }
   - .card-lift transition + hover transform
   - .arrow-nudge transition + group-hover transform
   - .img-placeholder (dark bg with diagonal amber pattern — see .cursorrules)
   - .btn-primary and .btn-secondary classes (exact CSS from .cursorrules section 2 "Buttons")
9. Create a minimal app/layout.js that wraps children with font variables and metadata
10. Create a blank app/page.js that just renders <main>Maple Grounds Co.</main>

Run `npm run build` and confirm zero errors. Do NOT proceed further.
```

---

## Phase 1 — Design System Components

### What to do
Build the reusable atoms and molecules: Button, icons, badges, section wrapper, nav, footer. These are the building blocks every page will use.

### Agent Prompt
```
READ .cursorrules before starting. You are in Phase 1 of the Maple Grounds Co. build.

BUILD THESE COMPONENTS (one file each, under 200 lines):

1. components/icons/index.jsx
   - 20 inline SVG icons (24px, stroke-based, currentColor):
     Leaf, Tree, Sun, Droplet, Shovel, Fence, LampFloor, Snowflake,
     Clock, DollarSign, Shield, Star (filled), ChevronDown, X, Check,
     Phone, Mail, MapPin, ArrowRight, Camera
   - Each is a named export. Use a shared defaults object for common SVG attrs.

2. components/ui/Button.jsx
   - Wraps a <button> or <Link> (accepts `href` prop to switch)
   - Variants: "primary" (uses .btn-primary class), "secondary" (uses .btn-secondary class)
   - Sizes: "default" (py-4 px-8), "sm" (py-3 px-6), "lg" (py-5 px-10)
   - Always renders children + optional IconArrowRight when `arrow` prop is true
   - Uses forwardRef. Clean, composable.

3. components/ui/SectionLabel.jsx
   - Pill badge: rounded-full, bg-primary/10, text-primary, uppercase, tracking-widest, text-xs, font-semibold, px-4 py-1.5
   - Just wraps children text.

4. components/ui/Badge.jsx
   - Small inline badge for trust indicators (e.g., "Licensed & Insured")
   - Circular icon left + text right, subtle bg, small text

5. components/layout/SectionWrapper.jsx
   - Props: children, className, dark (bool), id, noPadding (bool)
   - When dark: bg-primary-dark text-on-dark
   - Default padding: py-20 md:py-28, max-w-[1200px] mx-auto px-6 md:px-8

6. components/layout/Nav.jsx ("use client")
   - Sticky, transparent initially → gets bg + shadow-nav on scroll (useEffect scrollY > 10)
   - Logo: "Maple Grounds" in font-heading + leaf icon in accent color
   - Desktop links: Home, Services, Portfolio, About, Contact
   - CTA button: "Free Estimate" — btn-primary style
   - Mobile: hamburger → slide-in overlay with X close icon
   - Mobile menu transitions with CSS translate-x (not instant appear/disappear)

7. components/layout/Footer.jsx
   - Dark bg (#0B2920)
   - 4 columns: Brand+description, Services links, Areas links, Contact info
   - Phone number prominent (text-2xl) with Phone icon
   - Email with Mail icon
   - Column headings get small accent underline
   - Copyright with dynamic year
   - "Licensed & Insured" badge at bottom

Run `npm run build` — zero errors. Do NOT build any pages yet.
```

---

## Phase 2 — Data Files

### What to do
Create all the content data in `/lib/` files so page components stay clean.

### Agent Prompt
```
READ .cursorrules. Phase 2: Create data files in /lib/ directory.

1. lib/services.js — Export an array of 6 service objects:
   [
     { slug: "lawn-care", title: "Lawn Care & Maintenance", shortDesc: "Weekly mowing, edging, fertilization, and weed control to keep your lawn green all season.", icon: "Leaf", image: null },
     { slug: "hardscaping", title: "Hardscaping & Patios", shortDesc: "Interlocking stone patios, retaining walls, walkways, and outdoor living spaces built to last.", icon: "Fence", image: null },
     { slug: "garden-design", title: "Garden Design & Planting", shortDesc: "Custom garden beds, native plantings, and seasonal color designed by our landscape team.", icon: "Tree", image: null },
     { slug: "seasonal-cleanup", title: "Seasonal Cleanup", shortDesc: "Spring and fall cleanups — leaf removal, bed preparation, and property detailing.", icon: "Snowflake", image: null },
     { slug: "irrigation-systems", title: "Irrigation Systems", shortDesc: "Sprinkler installation, repair, and winterization to protect your investment year-round.", icon: "Droplet", image: null },
     { slug: "landscape-lighting", title: "Landscape Lighting", shortDesc: "Low-voltage path lights, accent uplighting, and deck lighting for safety and ambiance.", icon: "LampFloor", image: null }
   ]

2. lib/projects.js — Export an array of 8 portfolio project objects:
   Each has: { id, title, category (one of: "Patio", "Garden", "Full Landscape", "Lighting", "Lawn"), location, description (2 sentences), image: null, featured: bool }
   Make 3 of them featured:true. Use realistic Newmarket/Aurora/Bradford addresses (just city names). Write compelling but short descriptions.

3. lib/testimonials.js — Export 6 review objects:
   { name, location, service, text (1-2 sentences, natural voice), rating: 5 }
   Spread across services. Real-sounding names. Mention specific details (not generic).

4. lib/team.js — Export 3 team member objects:
   { name, role, bio (2 sentences), image: null }
   Roles: Owner/Lead Designer, Operations Manager, Senior Installer

5. lib/locations.js — Export 3 location objects for Newmarket, Aurora, Bradford:
   { slug, city, title, metaTitle, metaDescription, intro (2 paragraphs about serving that area), neighborhoods: string[] (3-4 local neighborhood/area names) }

6. lib/blog-posts.js — Export 3 blog post objects:
   { slug, title, date, excerpt, readTime, body: string[] (4 paragraphs each) }
   Topics: "5 Signs Your Lawn Needs Professional Help", "Hardscaping Ideas That Add Value to Your Home", "How to Prepare Your Garden for Ontario Winters"

7. lib/metadata.js — Export helper:
   export const siteConfig = { name: "Maple Grounds Co.", phone: "(905) 555-0234", email: "hello@maplegrounds.ca", city: "Newmarket", region: "York Region, ON" }

Run `npm run build` — zero errors. Data files only, no page changes.
```

---

## Phase 3 — Homepage

### What to do
Build the full homepage with all sections. This is the most important page — it sets the visual bar.

### Agent Prompt
```
READ .cursorrules. Phase 3: Build the homepage at app/page.js.

The homepage has 6 sections. Build each as a component in components/sections/:

SECTION 1 — HeroHome.jsx
- Full viewport height (min-h-[85vh]) with .img-placeholder background
- Dark gradient overlay: linear-gradient(to bottom, rgba(11,41,32,0.3) 0%, rgba(11,41,32,0.85) 100%)
- Content centered-left on desktop, centered on mobile
- Eyebrow: SectionLabel with "Newmarket's Premier Landscaping"
- H1 (font-heading text-5xl md:text-6xl lg:text-[68px] text-white leading-tight):
  "Your Property, Our <span className="text-accent">Craft</span>."
- Subtitle: "Professional landscaping for homeowners who care about curb appeal. Serving York Region since 2012."
- Two buttons side by side:
  - Primary: "Get a Free Estimate" with ArrowRight icon (btn-primary)
  - Secondary: "Call (905) 555-0234" with Phone icon (btn-secondary, text-white border-white/25)
- Trust row at bottom of hero: 3 small badges in a row — "15+ Years", "Licensed & Insured", "500+ Projects"
  These use Badge component with circular icon + text, semi-transparent white bg
- Use Framer Motion: h1 fades in (delay 0.1), subtitle (delay 0.2), buttons (delay 0.3), badges (delay 0.5)

SECTION 2 — ServicesGrid.jsx
- Light bg (default)
- SectionLabel: "What We Do"
- H2: "Landscaping Services"
- Subtitle: "From weekly lawn care to full backyard transformations."
- Import services from @/lib/services
- BENTO GRID (not uniform 3-col!):
  - Row 1: one large card (col-span-2) + one regular
  - Row 2: one regular + one large card (col-span-2)
  - On mobile: single column, all same size
- Each card: ServiceCard component (see below)
- Build components/cards/ServiceCard.jsx:
  - Image area top (h-[180px] .img-placeholder with gradient overlay)
  - Icon floating on the image area (bottom-left, circular bg, accent-colored icon)
  - Content area: h3 title, short description, "Learn more" link with arrow-nudge
  - Left accent border (4px border-l-accent)
  - shadow-card, rounded-2xl, card-lift on hover
  - Wraps in a Link to /services/[slug]

SECTION 3 — ProjectShowcase.jsx
- Dark bg (primary-dark)
- SectionLabel: "Our Work" (on dark, use accent bg/text)
- H2: "Recent Projects" (text-white)
- Show 3 featured projects from @/lib/projects
- Build components/cards/ProjectCard.jsx:
  - Full image card (h-[320px]) with .img-placeholder
  - Gradient overlay from bottom (transparent → primary-dark 80%)
  - Text at bottom: project title (text-white font-heading text-xl), location + category in small text
  - On hover: overlay lightens slightly, card lifts
  - rounded-2xl, shadow-image, overflow-hidden
- Grid: 3 columns on desktop, 1 on mobile
- Below grid: centered link "View All Projects →" as btn-secondary

SECTION 4 — WhyUs.jsx
- Light bg, two-column layout (text left, visual right)
- Left: SectionLabel "Why Maple Grounds", H2 "Why Homeowners Choose Us", paragraph
- Right: 4 numbered reasons in a list
  - Each number: circular accent bg (w-10 h-10 rounded-full bg-accent text-primary-dark font-bold)
  - Title + short description
  - Separated by subtle borders
- Use Framer Motion stagger on the 4 items (fade-in-up, 0.1s apart)

SECTION 5 — TestimonialsSection.jsx
- Slightly different bg (bg-alt)
- SectionLabel: "Reviews", H2: "What Our Clients Say"
- 3 testimonial cards in a row
- Build components/cards/TestimonialCard.jsx:
  - White bg, rounded-2xl, shadow-card, card-lift
  - Decorative quote mark (font-heading text-6xl text-accent/10, absolute top-right)
  - Star icons (filled, accent color)
  - Quote text (italic)
  - Author: border-t separator, avatar circle with initials, name + location
- Use Framer Motion stagger on cards

SECTION 6 — CtaSection.jsx (reusable — used on multiple pages)
- Dark bg with .img-placeholder pattern
- Centered text: H2 "Ready to Transform Your Property?", subtitle
- Primary CTA button + phone number with icon
- Small trust badge: Shield icon + "Licensed & Insured"
- Use Framer Motion fade-in

HOMEPAGE page.js:
- Import all 6 section components
- Render them in order
- Add metadata export: title + description for SEO
- ZERO data logic in page.js — all data lives in section components importing from /lib/

Run `npm run build` — zero errors.
```

---

## Phase 4 — Services Pages

### Agent Prompt
```
READ .cursorrules. Phase 4: Build the services hub and 6 detail pages.

FILE 1: app/services/page.js
- Hero component (reusable — build components/sections/HeroSub.jsx):
  - Shorter than homepage hero (py-20 md:py-28)
  - .img-placeholder bg with dark gradient overlay
  - clip-path angled bottom edge: polygon(0 0, 100% 0, 100% 92%, 0 100%)
  - H1 + optional subtitle, centered
- Services grid: all 6 services from @/lib/services, same ServiceCard from Phase 3
  - Use 3-column grid here (not bento — save bento for homepage)
- "How It Works" section (dark bg):
  - 3 steps: "1. Book a Consultation" / "2. We Design & Plan" / "3. We Build It"
  - Numbers in circular accent badges (w-12 h-12 rounded-full bg-accent font-heading font-bold text-lg)
- FAQ section using shadcn Accordion component (style to match: accent left-border on open items, ChevronDown icon rotates)
  - 6 landscaping FAQs
- CTA section (reuse CtaSection from Phase 3)

FILE 2-7: app/services/[slug]/page.js (dynamic route)
- Uses generateStaticParams() to pre-render all 6 slugs
- Gets service data from @/lib/services by matching params.slug
- Layout for each:
  1. HeroSub with service title
  2. "What's Included" section: left = description paragraph, right = checklist with IconCheck items
  3. "How We Handle It" section (dark bg): 3 steps with circular numbered badges (content varies per service — define step data in lib/services.js for each)
  4. Transparent pricing blurb (centered, short paragraph)
  5. Related services (3 cards, filtered to exclude current service)
  6. CtaSection

Add to lib/services.js: expand each service object to include:
  - longDesc: 2-3 sentence description
  - checklist: string[] (6 items)
  - steps: [{ title, desc }] (3 steps)
  - metaTitle, metaDescription

Run `npm run build` — zero errors.
```

---

## Phase 5 — Portfolio Page

### Agent Prompt
```
READ .cursorrules. Phase 5: Build the portfolio page.

app/portfolio/page.js:
- HeroSub: "Our Work"
- Filter bar: horizontal row of category buttons ("All", "Patio", "Garden", "Full Landscape", "Lighting", "Lawn")
  - "use client" for filter state
  - Active filter: btn-primary style (smaller). Inactive: btn-secondary style (smaller).
- Project grid: 2 columns on desktop, 1 on mobile
  - Use ProjectCard from Phase 3
  - Cards should be taller here (h-[360px]) since this is the gallery page
  - Filter animates cards in/out (Framer Motion AnimatePresence, fade + scale)
- All 8 projects from @/lib/projects
- CtaSection at bottom

Run `npm run build` — zero errors.
```

---

## Phase 6 — About & Contact Pages

### Agent Prompt
```
READ .cursorrules. Phase 6: Build About and Contact pages.

FILE 1: app/about/page.js
- HeroSub: "About Maple Grounds Co."
- Story section: two columns — text left (2 paragraphs from lib), .img-placeholder right (team photo area, rounded-2xl shadow-image)
- Stats strip (bg-alt): 4 stat cards in a row
  - "15+/Years", "500+/Projects", "7/Areas Served", "4.9/Avg Rating"
  - Each: white bg, shadow-card, card-lift, rounded-2xl
  - Number in accent color, font-heading text-3xl
- Values section: 3 value cards
  - Icons: IconClock (Reliable), IconDollarSign (Fair Pricing), IconShield (Licensed)
  - Card style: white bg, shadow-card, card-lift, border-l-4 border-l-accent
- Team section: 3 team cards (components/cards/TeamCard.jsx)
  - .img-placeholder for photo (square, rounded-2xl)
  - Name, role, short bio below
- CtaSection

FILE 2: app/contact/page.js
- HeroSub: "Get a Free Estimate"
- Two-column layout: form (60%) + info card (40%)
- Form: uses shadcn Input, Select, Textarea components
  - Fields: name, phone, email, service (dropdown of 6 services), message
  - Submit button: full-width btn-primary with ArrowRight
  - Inputs: rounded-xl, focus ring-2 ring-accent/20
- Info card: shadow-card rounded-2xl, no border
  - Phone (large, with icon), email (with icon), hours (with clock icon)
  - 24/7 emergency row highlighted: bg-accent/5 rounded px-3
- Form handler: POST to process.env.NEXT_PUBLIC_GHL_WEBHOOK (same as before)
- Success: green box with IconCheck
- Error: red box with phone fallback

Run `npm run build` — zero errors.
```

---

## Phase 7 — Location Pages

### Agent Prompt
```
READ .cursorrules. Phase 7: Build 3 location pages.

app/locations/[slug]/page.js (dynamic route)
- generateStaticParams for: newmarket, aurora, bradford
- Pull data from @/lib/locations by matching slug

Layout per page:
1. HeroSub with city-specific title ("Landscaping in Newmarket, ON")
2. Intro section: max-w-[720px] centered, 2 paragraphs about serving that area
3. Services checklist: 6 items with IconCheck, 3-column grid
4. "Why Choose Local" section (dark bg): paragraph about local advantage
5. 2 testimonials filtered by that location (from @/lib/testimonials — add location field if missing)
6. Map placeholder: .img-placeholder with "[City] Service Area" centered text, rounded-2xl
7. CtaSection with city name: "Need Landscaping in [City]?"

Make sure phone numbers are correct: (905) 555-0234 everywhere.
Escape all apostrophes in JSX text with &apos;

Run `npm run build` — zero errors.
```

---

## Phase 8 — Blog Pages

### Agent Prompt
```
READ .cursorrules. Phase 8: Build blog index and blog post template.

FILE 1: app/blog/page.js
- HeroSub: "Landscaping Tips & Guides"
- 3 blog cards in a grid (from @/lib/blog-posts)
- Blog card design:
  - .img-placeholder top area (h-[200px], rounded-t-2xl)
  - Content area: date, h2 title, excerpt, "Read more" with arrow-nudge
  - shadow-card, rounded-2xl, card-lift
- CtaSection

FILE 2: app/blog/[slug]/page.js
- generateMetadata from blog post data
- Back link with rotated ArrowRight icon
- Article: max-w-[720px], h1, date + read time, body paragraphs
- Related posts at bottom: 2 cards, shadow-card rounded-2xl
- CtaSection

Escape all apostrophes in JSX text content with &apos;

Run `npm run build` — zero errors.
```

---

## Phase 9 — Polish & Animation Pass

### Agent Prompt
```
READ .cursorrules. Phase 9: Final polish pass across the entire site.

TASKS:
1. ANIMATION: Add Framer Motion scroll-triggered fade-in-up to every section:
   - Wrap each section's inner content in a <motion.div> with:
     initial={{ opacity: 0, y: 30 }}
     whileInView={{ opacity: 1, y: 0 }}
     viewport={{ once: true, margin: "-50px" }}
     transition={{ duration: 0.5, ease: "easeOut" }}
   - Stagger children on card grids (staggerChildren: 0.1)
   - Do NOT animate Nav or Footer
   - Create a reusable components/ui/FadeIn.jsx wrapper to avoid repeating motion props

2. VERIFY all buttons:
   - Every CTA uses btn-primary or btn-secondary from globals.css
   - Every primary button has the gradient, multi-shadow, hover lift effect
   - Test hover states actually work (transform + shadow change)

3. VERIFY zero emoji in the entire codebase:
   Run a search for unicode emoji ranges. Fix any found.

4. VERIFY all image areas:
   - Every placeholder uses .img-placeholder class
   - No bare gray divs or bg-gray boxes
   - Each placeholder has centered IconCamera + "Photo coming soon" text (muted)

5. RESPONSIVE CHECK: Verify at 375px, 768px, 1280px:
   - Nav hamburger works, menu slides in
   - Hero text doesn't overflow
   - Card grids stack properly
   - Buttons are full-width on mobile where appropriate
   - No horizontal scroll at any breakpoint

6. ACCESSIBILITY: Add aria-labels to icon-only buttons, ensure form labels, check color contrast.

7. Run `npm run build` — zero errors.
8. Run the dev server and visually verify the homepage top-to-bottom.
```

---

## Verification Checklist (Run After Phase 9)

- [ ] `npm run build` — zero errors
- [ ] Zero emoji characters in entire codebase
- [ ] All buttons use btn-primary/btn-secondary (gradient + shadow + hover lift)
- [ ] Hero is min-h-[85vh] with dark overlay on img-placeholder
- [ ] Services grid uses bento layout on homepage
- [ ] All cards have shadow + hover lift
- [ ] All image placeholders use .img-placeholder (not gray)
- [ ] Nav shows shadow on scroll
- [ ] Mobile menu slides (not instant appear)
- [ ] Framer Motion fade-in on all sections
- [ ] Every page has metadata export
- [ ] Phone number is (905) 555-0234 everywhere
- [ ] All apostrophes in JSX text escaped with &apos;
- [ ] No file over 200 lines (components) / 300 lines (pages)
- [ ] All data lives in /lib/ files, not inline in pages
