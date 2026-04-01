import Link from "next/link";
import Image from "next/image";
import { Leaf, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { photos } from "@/lib/photos";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const serviceAreas = [
  "Newmarket",
  "Aurora",
  "Bradford",
  "King City",
  "East Gwillimbury",
  "Georgina",
];

export default function Footer() {
  return (
    <footer>
      {/* CTA Strip */}
      <div className="bg-primary">
        <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row md:px-8">
          <p className="font-heading text-2xl text-white">
            Need landscaping? Let&apos;s talk.
          </p>
          <Link
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-2 rounded-[10px] border-2 border-white px-6 py-3 font-body text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
          >
            <Phone className="size-4" aria-hidden />
            Call {siteConfig.phone}
          </Link>
        </div>
      </div>

      {/* Footer Body */}
      <div className="bg-background">
        <div className="mx-auto grid max-w-content grid-cols-1 gap-12 px-6 py-16 md:grid-cols-3 md:px-8">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="size-6 text-accent" aria-hidden />
              <span className="font-heading text-xl text-text">
                Maple Grounds
              </span>
            </Link>
            <p className="mt-4 font-body text-sm leading-relaxed text-text-secondary">
              Professional landscaping for homeowners who care about curb
              appeal. Serving York Region since 2012.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="text-text-muted transition-colors hover:text-accent"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="text-text-muted transition-colors hover:text-accent"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Project Photos Grid */}
          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-wider text-text">
              Our Work
            </h4>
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
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-wider text-text">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 font-body text-sm text-text-secondary">
              <li className="flex items-center gap-2">
                <Phone
                  className="size-4 shrink-0 text-accent"
                  aria-hidden
                />
                <a
                  href={siteConfig.phoneHref}
                  className="hover:text-text"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail
                  className="size-4 shrink-0 text-accent"
                  aria-hidden
                />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-text"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  aria-hidden
                />
                <span>
                  Mon&ndash;Fri 7am&ndash;6pm
                  <br />
                  Sat 8am&ndash;4pm
                </span>
              </li>
            </ul>

            <h4 className="mt-6 font-body text-sm font-semibold uppercase tracking-wider text-text">
              Service Areas
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-primary/5 px-3 py-1 font-body text-xs text-text-secondary"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border">
          <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row md:px-8">
            <p className="font-body text-xs text-text-muted">
              &copy; {new Date().getFullYear()} Maple Grounds Co. All rights
              reserved. Licensed &amp; Insured.
            </p>
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-xs text-text-muted transition-colors hover:text-text"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
