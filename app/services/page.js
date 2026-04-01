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
