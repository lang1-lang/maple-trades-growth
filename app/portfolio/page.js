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
