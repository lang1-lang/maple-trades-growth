import HeroHome from "@/components/sections/HeroHome";
import TrustStrip from "@/components/sections/TrustStrip";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProjectShowcase from "@/components/sections/ProjectShowcase";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CtaSection from "@/components/sections/CtaSection";

export const metadata = {
  title: "Maple Grounds Co. | Professional Landscaping in York Region",
  description:
    "Professional landscaping for homeowners in Newmarket, Aurora, and Bradford. Lawn care, hardscaping, garden design, and more. Free estimates.",
};

export default function HomePage() {
  return (
    <main>
      <HeroHome />
      <TrustStrip />
      <ServicesGrid />
      <ProjectShowcase />
      <TestimonialsSection />
      <CtaSection />
    </main>
  );
}
