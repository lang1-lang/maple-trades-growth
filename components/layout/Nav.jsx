"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Leaf, Menu, X, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/metadata";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-primary shadow-nav" : "bg-primary/90"
      )}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="size-6 text-accent" aria-hidden />
          <span className="font-heading text-xl text-white">
            Maple Grounds
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href={siteConfig.phoneHref}
            className="flex items-center gap-2 font-body text-sm text-white/80 transition-colors hover:text-white"
          >
            <Phone className="size-4" aria-hidden />
            {siteConfig.phone}
          </Link>
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-2 py-3 px-6 text-sm"
          >
            Free Estimate
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 md:hidden",
          mobileOpen ? "max-h-96 pb-6" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-4 px-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-body text-base text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={siteConfig.phoneHref}
            className="flex items-center gap-2 font-body text-sm text-white/80"
          >
            <Phone className="size-4" aria-hidden />
            {siteConfig.phone}
          </Link>
          <Link
            href="/contact"
            className="btn-primary mt-2 inline-flex items-center justify-center gap-2 py-3 px-6 text-sm"
            onClick={() => setMobileOpen(false)}
          >
            Free Estimate
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </nav>
  );
}
