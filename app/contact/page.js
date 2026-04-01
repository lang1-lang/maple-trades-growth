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
